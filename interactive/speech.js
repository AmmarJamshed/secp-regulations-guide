/** Text-to-speech (Web Speech API) */
window.SECP_SPEECH = (function () {
  let current = null;

  function stripHtml(html) {
    const d = document.createElement('div');
    d.innerHTML = html;
    return (d.textContent || d.innerText || '').replace(/\s+/g, ' ').trim();
  }

  function pickVoice(lang) {
    const voices = speechSynthesis.getVoices();
    const want = lang === 'ur' ? ['ur', 'hi'] : ['en'];
    for (const prefix of want) {
      const v = voices.find(x => x.lang.toLowerCase().startsWith(prefix));
      if (v) return v;
    }
    return voices[0] || null;
  }

  function speak(htmlOrText, lang) {
    stop();
    if (!('speechSynthesis' in window)) {
      alert(lang === 'ur' ? 'آپ کے براؤزر میں آواز سپورٹ نہیں ہے۔' : 'Read aloud is not supported in this browser.');
      return false;
    }
    const text = stripHtml(htmlOrText);
    if (!text) return false;

    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'ur' ? 'ur-PK' : 'en-US';
    u.rate = lang === 'ur' ? 0.88 : 0.95;
    u.pitch = 1;
    const voice = pickVoice(lang);
    if (voice) u.voice = voice;

    u.onend = u.onerror = () => {
      current = null;
      document.dispatchEvent(new CustomEvent('secp-speech-end'));
    };
    current = u;
    speechSynthesis.speak(u);
    document.dispatchEvent(new CustomEvent('secp-speech-start'));
    return true;
  }

  function stop() {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    current = null;
    document.dispatchEvent(new CustomEvent('secp-speech-end'));
  }

  function isSpeaking() {
    return !!speechSynthesis?.speaking;
  }

  if ('speechSynthesis' in window) {
    speechSynthesis.onvoiceschanged = () => pickVoice('en');
    pickVoice('en');
  }

  return { speak, stop, isSpeaking, stripHtml };
})();
