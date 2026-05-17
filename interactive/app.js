(function () {
  const D = window.SECP_DATA;
  const UR = window.SECP_UR;
  const I18N = window.SECP_I18N;
  const SPEECH = window.SECP_SPEECH;
  const MODE_KEY = 'secpGuideMode';
  const LANG_KEY = 'secpLang';

  let mode = localStorage.getItem(MODE_KEY);
  let lang = localStorage.getItem(LANG_KEY) || 'en';
  let kidsCurrentCh = null;
  let kidsSlideIdx = 0;
  let quizIdx = 0;
  let normalInited = false;
  let kidsInited = false;

  const earned = new Set(JSON.parse(localStorage.getItem('secpKidsStars') || '[]'));

  const picker = document.getElementById('modePicker');
  const kidsApp = document.getElementById('kidsApp');
  const normalApp = document.getElementById('normalApp');
  const modeToggle = document.getElementById('modeToggle');
  const langToggle = document.getElementById('langToggle');

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function getChapter(i) {
    const ch = D.chapters[i];
    if (lang !== 'ur' || !UR?.chapters?.[i]) return ch;
    const u = UR.chapters[i];
    return {
      ...ch,
      kidsTitle: u.kidsTitle,
      kidsMascot: u.kidsMascot,
      kidsSlides: u.kidsSlides,
      kidsBubbles: u.kidsBubbles,
      kidsStrip: u.kidsStrip,
      simple: u.simple || ch.simple
    };
  }

  function applyLangUI() {
    document.body.classList.toggle('lang-ur', lang === 'ur');
    document.documentElement.lang = lang === 'ur' ? 'ur' : 'en';
    if (langToggle) langToggle.textContent = t('switchLang');
    const plt = document.getElementById('pickerLangToggle');
    if (plt) plt.textContent = t('switchLang');

    const pickerTitle = document.getElementById('pickerTitle');
    const pickerSub = document.getElementById('pickerSub');
    const pickKidsTitle = document.getElementById('pickKidsTitle');
    const pickKidsDesc = document.getElementById('pickKidsDesc');
    const pickNormalTitle = document.getElementById('pickNormalTitle');
    const pickNormalDesc = document.getElementById('pickNormalDesc');
    if (pickerTitle) pickerTitle.textContent = t('pickerTitle');
    if (pickerSub) pickerSub.textContent = t('pickerSub');
    if (pickKidsTitle) pickKidsTitle.textContent = t('pickerKids');
    if (pickKidsDesc) pickKidsDesc.textContent = t('pickerKidsDesc');
    if (pickNormalTitle) pickNormalTitle.textContent = t('pickerNormal');
    if (pickNormalDesc) pickNormalDesc.textContent = t('pickerNormalDesc');
    const foot = document.querySelector('.picker-foot');
    if (foot) {
      foot.innerHTML = t('pickerFoot').replace(
        t('changeModeLater'),
        '<a href="#" id="changeModeLink">' + t('changeModeLater') + '</a>'
      );
    }

    const kh = document.querySelector('#kidsHome .hero h1');
    const ks = document.querySelector('#kidsHome .hero .sub');
    const kw = document.querySelector('.glossary-section h2');
    const kf = document.querySelector('#kidsApp footer');
    if (kh) kh.textContent = t('kidsHero');
    if (ks) ks.textContent = t('kidsSub');
    if (kw) kw.textContent = t('wordCards');
    if (kf) kf.textContent = t('footerKids') + ' · SECP Companies Regulations, 2024';

    const search = document.getElementById('search');
    if (search) search.placeholder = t('searchPh');

    const gl = document.querySelector('#normalApp .section-title#glossary');
    if (gl) gl.textContent = t('glossary');
    const pl = document.querySelector('#normalApp .progress-label');
    if (pl) pl.textContent = t('progress');

    const kra = document.getElementById('kidsReadAloud');
    if (kra) updateReadAloudBtn(kra);

    if (kidsInited) rebuildKidsGrid();
    if (kidsInited) rebuildWordCards();
    if (kidsCurrentCh !== null && document.getElementById('storyCard')?.classList.contains('active')) {
      const ch = getChapter(kidsCurrentCh);
      document.getElementById('storyTitle').textContent = ch.emoji + ' ' + ch.kidsTitle;
      renderKidsSlides(ch);
      updateKidsNav(ch);
      setMascot(ch.kidsMascot, ch.emoji);
    } else if (kidsInited) {
      setMascot(t('mascotHome'), '🤖');
    }

    if (normalInited) applyNormalLang();
  }

  function setLang(l) {
    lang = l;
    localStorage.setItem(LANG_KEY, l);
    SPEECH.stop();
    applyLangUI();
  }


  function openModePicker() {
    SPEECH.stop();
    picker.classList.remove('hidden');
    document.getElementById('topBar')?.classList.add('hidden');
    kidsApp.classList.add('hidden');
    normalApp.classList.add('hidden');
    document.body.dataset.mode = '';
  }

  function toggleLang() {
    setLang(lang === 'en' ? 'ur' : 'en');
  }

  langToggle?.addEventListener('click', toggleLang);

  function updateReadAloudBtn(btn) {
    if (!btn) return;
    btn.textContent = SPEECH.isSpeaking() ? t('stopReading') : t('readAloud');
    btn.classList.toggle('speaking', SPEECH.isSpeaking());
  }

  document.addEventListener('secp-speech-end', () => {
    document.querySelectorAll('.read-aloud-btn').forEach(updateReadAloudBtn);
  });
  document.addEventListener('secp-speech-start', () => {
    document.querySelectorAll('.read-aloud-btn').forEach(updateReadAloudBtn);
  });

  function bindReadAloud(btn, getText) {
    btn.addEventListener('click', () => {
      if (SPEECH.isSpeaking()) {
        SPEECH.stop();
        return;
      }
      const text = typeof getText === 'function' ? getText() : getText;
      SPEECH.speak(text, lang);
      updateReadAloudBtn(btn);
    });
  }

  function confetti() {
    const colors = ['#ff8a80', '#ffd54f', '#81c784', '#64b5f6', '#b39ddb', '#f48fb1'];
    for (let i = 0; i < 50; i++) {
      const c = document.createElement('div');
      c.className = 'confetti';
      c.style.left = Math.random() * 100 + 'vw';
      c.style.background = colors[i % colors.length];
      c.style.animationDelay = Math.random() * 0.5 + 's';
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 3500);
    }
  }

  function setMode(m) {
    mode = m;
    localStorage.setItem(MODE_KEY, m);
    document.body.dataset.mode = m;
    picker.classList.add('hidden');
    document.getElementById('topBar')?.classList.remove('hidden');
    kidsApp.classList.toggle('hidden', m !== 'kids');
    normalApp.classList.toggle('hidden', m !== 'normal');
    if (modeToggle) modeToggle.textContent = m === 'kids' ? '📖 ' + t('pickerNormal') : '🌈 ' + t('pickerKids');
    applyLangUI();
    if (m === 'kids') initKids();
    if (m === 'normal') initNormal();
    window.scrollTo(0, 0);
  }

  document.getElementById('pickKids')?.addEventListener('click', () => setMode('kids'));
  document.getElementById('pickNormal')?.addEventListener('click', () => setMode('normal'));
  modeToggle?.addEventListener('click', () => setMode(mode === 'kids' ? 'normal' : 'kids'));
  document.getElementById('changeModeLink')?.addEventListener('click', (e) => {
    e.preventDefault();
    openModePicker();
  });

  function setMascot(msg, face) {
    const el = document.getElementById('mascotText');
    const f = document.getElementById('mascotFace');
    if (el) el.innerHTML = msg;
    if (f) f.textContent = face || '🤖';
  }

  function rebuildKidsGrid() {
    const grid = document.getElementById('chapterGrid');
    if (!grid) return;
    grid.innerHTML = '';
    D.chapters.forEach((ch, i) => {
      const c = getChapter(i);
      const b = document.createElement('button');
      b.className = 'ch-btn' + (earned.has(i) ? ' done' : '');
      b.innerHTML = `<span class="emoji">${c.emoji}</span>${c.kidsTitle}`;
      b.onclick = () => openKidsChapter(i);
      grid.appendChild(b);
    });
  }

  function rebuildWordCards() {
    const wc = document.getElementById('wordCards');
    if (!wc) return;
    const list = lang === 'ur' && UR?.glossaryKids ? UR.glossaryKids : D.glossaryKids;
    wc.innerHTML = '';
    list.forEach(([w, d]) => {
      const card = document.createElement('div');
      card.className = 'word-card';
      const inner = document.createElement('div');
      inner.className = 'word-inner';
      const front = document.createElement('div');
      front.className = 'word-front';
      front.textContent = w;
      const back = document.createElement('div');
      back.className = 'word-back';
      back.textContent = d;
      inner.append(front, back);
      card.append(inner);
      card.onclick = () => card.classList.toggle('flipped');
      wc.appendChild(card);
    });
  }

  function initKids() {
    if (kidsInited) {
      applyLangUI();
      return;
    }
    kidsInited = true;

    const floaters = document.getElementById('floaters');
    if (floaters && !floaters.children.length) {
      ['⭐', '📘', '🏢', '✨', '🎈', '🇵🇰'].forEach((em, i) => {
        const s = document.createElement('span');
        s.className = 'floater';
        s.textContent = em;
        s.style.left = (i * 14 + 8) + '%';
        s.style.top = (i * 11 + 5) + '%';
        s.style.animationDelay = i * 0.6 + 's';
        floaters.appendChild(s);
      });
    }

    const starsRow = document.getElementById('starsRow');
    starsRow.innerHTML = '';
    D.chapters.forEach((_, i) => {
      const s = document.createElement('span');
      s.className = 'star' + (earned.has(i) ? ' earned' : '');
      s.textContent = '⭐';
      s.id = 'star-' + i;
      starsRow.appendChild(s);
    });

    rebuildKidsGrid();
    rebuildWordCards();

    const kra = document.getElementById('kidsReadAloud');
    if (kra) {
      bindReadAloud(kra, () => {
        const ch = getChapter(kidsCurrentCh);
        const sl = ch.kidsSlides[kidsSlideIdx];
        if (!sl) return '';
        let text = SPEECH.stripHtml(sl.t);
        if (kidsSlideIdx === ch.kidsSlides.length - 1 && ch.kidsBubbles) {
          text += '. ' + ch.kidsBubbles.map(b => b.h + ': ' + b.p).join('. ');
        }
        return text;
      });
    }

    setMascot(t('mascotHome'), '🤖');
  }

  function openKidsChapter(i) {
    kidsCurrentCh = i;
    kidsSlideIdx = 0;
    SPEECH.stop();
    const ch = getChapter(i);
    setMascot(ch.kidsMascot, ch.emoji);
    document.getElementById('kidsHome').classList.add('hidden');
    document.getElementById('storyCard').classList.add('active');
    document.getElementById('storyTitle').textContent = ch.emoji + ' ' + ch.kidsTitle;
    document.getElementById('storyOfficial').textContent = ch.official;
    renderKidsSlides(ch);
    updateKidsNav(ch);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeKidsChapter() {
    SPEECH.stop();
    document.getElementById('kidsHome').classList.remove('hidden');
    document.getElementById('storyCard').classList.remove('active');
    setMascot(t('mascotCards'), '🤖');
  }

  function renderKidsSlides(ch) {
    const box = document.getElementById('slideContainer');
    let html = '';
    ch.kidsSlides.forEach((sl, i) => {
      html += `<div class="slide ${i === kidsSlideIdx ? 'active' : ''}">
        <div class="slide-big-emoji">${sl.e}</div>
        <p class="slide-text">${sl.t}</p>`;
      if (i === ch.kidsSlides.length - 1 && ch.kidsBubbles) {
        html += '<div class="bubbles">';
        ch.kidsBubbles.forEach((b, j) => {
          html += `<div class="bubble" style="animation-delay:${j * 0.1}s"><span class="b-emoji">${b.e}</span><div><h4>${b.h}</h4><p>${b.p}</p></div></div>`;
        });
        html += '</div>';
      }
      if (i === 0 && ch.kidsStrip) {
        html += '<div class="pic-strip">';
        ch.kidsStrip.forEach((s, j) => {
          if (s === '→') html += '<span class="pic-arrow">→</span>';
          else html += `<span class="pic-step">${s}</span>`;
        });
        html += '</div>';
      }
      html += '</div>';
    });
    box.innerHTML = html;

    const dots = document.getElementById('dots');
    dots.innerHTML = '';
    ch.kidsSlides.forEach((_, i) => {
      const d = document.createElement('span');
      d.className = 'dot' + (i === kidsSlideIdx ? ' on' : '');
      dots.appendChild(d);
    });
  }

  function updateKidsNav(ch) {
    document.getElementById('btnBack').textContent = kidsSlideIdx === 0 ? t('home') : t('back');
    const next = document.getElementById('btnNext');
    if (kidsSlideIdx >= ch.kidsSlides.length - 1) {
      next.textContent = t('finish');
      next.className = 'btn btn-finish';
    } else {
      next.textContent = t('next');
      next.className = 'btn btn-next';
    }
    updateReadAloudBtn(document.getElementById('kidsReadAloud'));
  }

  document.getElementById('btnBack')?.addEventListener('click', () => {
    if (kidsSlideIdx > 0) {
      kidsSlideIdx--;
      renderKidsSlides(getChapter(kidsCurrentCh));
      updateKidsNav(getChapter(kidsCurrentCh));
    } else closeKidsChapter();
  });

  document.getElementById('btnNext')?.addEventListener('click', () => {
    const ch = getChapter(kidsCurrentCh);
    if (kidsSlideIdx < ch.kidsSlides.length - 1) {
      kidsSlideIdx++;
      renderKidsSlides(ch);
      updateKidsNav(ch);
    } else {
      earned.add(kidsCurrentCh);
      localStorage.setItem('secpKidsStars', JSON.stringify([...earned]));
      document.getElementById('star-' + kidsCurrentCh)?.classList.add('earned');
      document.querySelectorAll('#chapterGrid .ch-btn')[kidsCurrentCh]?.classList.add('done');
      confetti();
      setMascot(t('starEarned'), '🏆');
      setTimeout(closeKidsChapter, 1600);
    }
  });

  function applyNormalLang() {
    document.querySelectorAll('#normalApp .plain-box[data-en]').forEach(box => {
      box.textContent = lang === 'ur' ? box.dataset.ur : box.dataset.en;
    });
    const gg = document.getElementById('glossaryGrid');
    if (!gg) return;
    const list = lang === 'ur' && UR?.glossaryNormal ? UR.glossaryNormal : D.glossaryNormal;
    gg.innerHTML = '';
    list.forEach(([w, d]) => {
      const c = document.createElement('div');
      c.className = 'glossary-card';
      const inner = document.createElement('div');
      inner.className = 'glossary-inner';
      const front = document.createElement('div');
      front.className = 'glossary-front';
      front.textContent = w;
      const back = document.createElement('div');
      back.className = 'glossary-back';
      back.textContent = d;
      inner.append(front, back);
      c.append(inner);
      c.onclick = () => c.classList.toggle('flipped');
      gg.appendChild(c);
    });
  }

  function initNormal() {
    if (normalInited) {
      applyNormalLang();
      return;
    }
    normalInited = true;

    const nav = document.getElementById('nav');
    nav.innerHTML = '';
    D.chapters.forEach(ch => {
      const a = document.createElement('a');
      a.href = '#' + ch.id;
      a.className = 'nav-chapter';
      a.dataset.id = ch.id;
      a.innerHTML = `<span class="ch-num">${ch.num}</span> ${ch.normalTitle}`;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById(ch.id)?.scrollIntoView({ behavior: 'smooth' });
        document.getElementById('sidebar')?.classList.remove('open');
      });
      nav.appendChild(a);
    });

    const qg = document.getElementById('quickGrid');
    qg.innerHTML = '';
    D.quickTips.forEach(q => {
      const d = document.createElement('div');
      d.className = 'quick-card';
      d.innerHTML = `<div class="icon">${q.icon}</div><h3>${q.title}</h3><p>${q.text}</p>`;
      d.onclick = () => document.getElementById(q.target)?.scrollIntoView({ behavior: 'smooth' });
      qg.appendChild(d);
    });

    const container = document.getElementById('chapters');
    container.innerHTML = '';
    D.chapters.forEach((ch, idx) => {
      const sec = document.createElement('section');
      sec.className = 'chapter';
      sec.id = ch.id;

      const header = document.createElement('div');
      header.className = 'chapter-header';
      const num = document.createElement('div');
      num.className = 'chapter-num';
      num.textContent = ch.num;
      const meta = document.createElement('div');
      const h2 = document.createElement('h2');
      h2.textContent = ch.emoji + ' ' + ch.normalTitle;
      const off = document.createElement('div');
      off.className = 'official';
      off.textContent = ch.official;
      meta.append(h2, off);
      header.append(num, meta);

      const plainWrap = document.createElement('div');
      plainWrap.className = 'plain-box-wrap';
      const plain = document.createElement('div');
      plain.className = 'plain-box';
      plain.dataset.en = ch.simple;
      plain.dataset.ur = UR?.chapters?.[idx]?.simple || ch.simple;
      plain.textContent = lang === 'ur' ? plain.dataset.ur : plain.dataset.en;

      const readBtn = document.createElement('button');
      readBtn.type = 'button';
      readBtn.className = 'read-aloud-btn plain-read-aloud';
      readBtn.textContent = t('readAloud');
      bindReadAloud(readBtn, () => plain.textContent);

      plainWrap.append(plain, readBtn);
      sec.append(header, plainWrap);

      if (ch.flow) {
        const flow = document.createElement('div');
        flow.className = 'flow';
        ch.flow.forEach(s => {
          if (s === '→') {
            const ar = document.createElement('span');
            ar.className = 'flow-arrow';
            ar.textContent = '→';
            flow.appendChild(ar);
          } else {
            const st = document.createElement('span');
            st.className = 'flow-step';
            st.textContent = s;
            flow.appendChild(st);
          }
        });
        sec.appendChild(flow);
      }

      const ul = document.createElement('ul');
      ul.className = 'rule-list';
      ch.rules.forEach(r => {
        const li = document.createElement('li');
        li.className = 'rule-item';
        const icon = document.createElement('div');
        icon.className = 'rule-icon';
        icon.textContent = r.icon;
        const body = document.createElement('div');
        const h4 = document.createElement('h4');
        h4.textContent = r.title;
        const p = document.createElement('p');
        p.textContent = r.text;
        const ref = document.createElement('div');
        ref.className = 'reg-ref';
        ref.textContent = r.ref;
        const rb = document.createElement('button');
        rb.type = 'button';
        rb.className = 'read-aloud-btn';
        rb.style.marginTop = '.4rem';
        rb.style.fontSize = '.72rem';
        rb.textContent = t('readAloud');
        bindReadAloud(rb, () => r.title + '. ' + r.text);
        body.append(h4, p, ref, rb);
        li.append(icon, body);
        ul.appendChild(li);
      });
      sec.appendChild(ul);
      container.appendChild(sec);
    });

    applyNormalLang();

    renderQuiz();
    document.getElementById('nextQuiz')?.addEventListener('click', () => {
      quizIdx = (quizIdx + 1) % D.quiz.length;
      renderQuiz();
    });

    document.querySelectorAll('#normalApp .chapter').forEach(el => {
      new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
      }, { threshold: 0.08 }).observe(el);
    });

    window.addEventListener('scroll', () => {
      const sections = [...document.querySelectorAll('#normalApp .chapter')];
      if (!sections.length) return;
      const scrolled = window.scrollY + window.innerHeight * 0.4;
      let done = 0;
      sections.forEach(s => { if (s.offsetTop < scrolled) done++; });
      const fill = document.getElementById('progressFill');
      if (fill) fill.style.width = Math.min(100, Math.round((done / sections.length) * 100)) + '%';
    }, { passive: true });

    document.querySelectorAll('#normalApp .chapter').forEach(s => {
      new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            document.querySelectorAll('#nav .nav-chapter').forEach(a => {
              a.classList.toggle('active', a.dataset.id === e.target.id);
            });
          }
        });
      }, { rootMargin: '-30% 0px -60% 0px' }).observe(s);
    });

    document.getElementById('search')?.addEventListener('input', e => {
      const q = e.target.value.toLowerCase().trim();
      document.querySelectorAll('#normalApp .chapter').forEach(ch => {
        ch.classList.toggle('hidden', !!(q && !ch.textContent.toLowerCase().includes(q)));
      });
    });
  }

  function renderQuiz() {
    const q = D.quiz[quizIdx];
    const qq = document.getElementById('quizQuestion');
    if (qq) qq.textContent = q.q;
    const opts = document.getElementById('quizOptions');
    const fb = document.getElementById('quizFeedback');
    if (!opts) return;
    opts.innerHTML = '';
    if (fb) fb.textContent = '';
    q.opts.forEach((o, i) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt';
      btn.textContent = o;
      btn.onclick = () => {
        opts.querySelectorAll('.quiz-opt').forEach((b, j) => {
          b.disabled = true;
          if (j === q.ans) b.classList.add('correct');
          else if (j === i && i !== q.ans) b.classList.add('wrong');
        });
        if (fb) {
          fb.textContent = (i === q.ans ? '✓ ' : '✗ ') + q.exp;
          fb.style.color = i === q.ans ? 'var(--n-accent)' : 'var(--n-danger)';
        }
      };
      opts.appendChild(btn);
    });
    const nq = document.getElementById('nextQuiz');
    if (nq) nq.textContent = t('nextQuiz');
  }

  document.getElementById('menuBtn')?.addEventListener('click', () => {
    document.getElementById('sidebar')?.classList.toggle('open');
  });

  if (mode === 'kids' || mode === 'normal') {
    setMode(mode);
  } else {
    applyLangUI();
  }
})();
