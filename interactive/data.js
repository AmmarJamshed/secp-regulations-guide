/** Shared chapter data — kids (slides) + standard (detailed rules) */
window.SECP_DATA = {
  chapters: [
    {
      id: 'ch1', num: 'I', emoji: '🏁',
      kidsTitle: 'Start Here!', normalTitle: 'The Basics',
      official: 'Chapter I — Preliminary',
      kidsMascot: "Let's learn what these rule books are! 📖",
      kidsSlides: [
        { e: '📘', t: 'Imagine a <span class="highlight">company</span> is like a club. SECP is the <span class="highlight">teacher</span> who makes sure every club follows the rules!' },
        { e: '📅', t: 'These rules are called <span class="highlight">Companies Regulations 2024</span>. They started in 2024. Everyone must follow them!' },
        { e: '👑', t: 'If your club\'s old rules disagree with SECP — <span class="highlight">SECP wins!</span> The new rules are the boss.' },
        { e: '🎉', t: 'You did it! These rules help businesses be <span class="highlight">fair and safe</span> for everyone in Pakistan! 🇵🇰' }
      ],
      kidsBubbles: [
        { e: '📜', h: 'What is SECP?', p: 'A government team that watches companies so nobody cheats.' },
        { e: '⚡', h: 'When?', p: 'Rules are ON now. No waiting!' }
      ],
      kidsStrip: ['📘 Rules exist', '→', '👑 SECP is boss', '→', '✅ Be fair'],
      simple: 'These are the official SECP rules for all companies in Pakistan (2024). They are in force now. If anything in your old company documents conflicts with these rules, the regulations win.',
      rules: [
        { icon: '📜', title: 'What is this?', text: 'Companies Regulations, 2024 — detailed rules under the Companies Act, 2017.', ref: 'Reg. 1' },
        { icon: '⚡', title: 'Already active', text: 'Regulations are in force. You must comply now.', ref: 'Reg. 1(2)' },
        { icon: '👑', title: 'Regulations override', text: 'Conflicting MOA, AOA, contracts, or resolutions become void to that extent.', ref: 'Reg. 1(3)' },
        { icon: '📖', title: 'Definitions', text: '46+ defined terms. Undefined words use the Companies Act meaning.', ref: 'Reg. 2' }
      ],
      flow: null
    },
    {
      id: 'ch2', num: 'II', emoji: '🏷️',
      kidsTitle: 'Pick a Name', normalTitle: 'Company Name',
      official: 'Chapter II — Reservation & Change of Name',
      kidsMascot: 'Your company needs a name — like naming your pet! 🐶',
      kidsSlides: [
        { e: '✏️', t: 'Ask SECP: <span class="highlight">"Can I use this name?"</span> You can suggest 3 names!' },
        { e: '⏰', t: 'If SECP says YES — you have <span class="highlight">60 days</span> to finish starting your company!' },
        { e: '🚫', t: 'You CANNOT use words like <span class="highlight">Bank, President, Army</span> without special permission.' },
        { e: '🏦', t: 'Words like <span class="highlight">Finance, Islamic, University</span> need extra approval first.' },
        { e: '✅', t: 'Got your name? Now you can <span class="highlight">register your company</span>! ⭐' }
      ],
      kidsBubbles: [
        { e: '📝', h: 'App-1', p: 'Form to request a name.' },
        { e: '60', h: '60 days', p: 'How long your reserved name lasts.' }
      ],
      kidsStrip: ['💡 Names', '→', '📮 App-1', '→', '✅ Reserved', '→', '🏢 Register'],
      simple: 'Before incorporation, reserve your company name with SECP (App-1). Propose up to 3 names in priority order. If approved, the name is held for 60 days — incorporate and pay fees within that window or lose the name.',
      rules: [
        { icon: '📝', title: 'Reserve a name', text: 'File App-1 online (e-service) or physically with the non-refundable fee.', ref: 'Reg. 3' },
        { icon: '⏱️', title: '60-day window', text: 'Name reserved for 60 days from availability letter. Incorporate in time.', ref: 'Reg. 3(4)-(5)' },
        { icon: '🚫', title: 'Prohibited names', text: 'Cannot use Bank, President, Parliament, UN, SBP, etc. without special approval.', ref: 'Reg. 5(1)' },
        { icon: '🏦', title: 'Restricted words', text: 'Finance, Insurance, Islamic, University, Group — need prior regulatory approval.', ref: 'Reg. 5(2)' },
        { icon: '✏️', title: 'Change name later', text: 'Special resolution + name availability letter + amended MOA/AOA.', ref: 'Reg. 6-7' }
      ],
      flow: ['Choose 3 names', '→', 'File App-1', '→', 'Name letter (60 days)', '→', 'Incorporate']
    },
    {
      id: 'ch3', num: 'III', emoji: '🎂',
      kidsTitle: 'Birth of a Company', normalTitle: 'Incorporation',
      official: 'Chapter III — Incorporation of a Company',
      kidsMascot: "Time to officially 'birth' your company! 🎂",
      kidsSlides: [
        { e: '📋', t: 'Fill <span class="highlight">Form-1</span> with MOA & AOA — your company\'s purpose book and rule book.' },
        { e: '🪪', t: 'Show <span class="highlight">CNIC</span> for owners and directors. Foreigners use passport.' },
        { e: '💻', t: 'File <span class="highlight">online</span> on SECP e-services or in person at the registrar office.' },
        { e: '🎓', t: 'Get your <span class="highlight">Certificate of Incorporation</span> — your company birth certificate! 🎉' }
      ],
      kidsBubbles: [
        { e: '📄', h: 'MOA', p: 'What the company can do.' },
        { e: '📑', h: 'AOA', p: 'How the company runs.' }
      ],
      kidsStrip: ['📋 Form-1', '→', '🪪 IDs', '→', '🔍 Review', '→', '🎂 Certificate'],
      simple: 'File Form-1 with memorandum & articles, ID copies of subscribers/directors/CEO, fees, and any regulatory NOCs. SECP examines documents and issues Certificate of Incorporation. Can be done online via e-services.',
      rules: [
        { icon: '📋', title: 'Form-1', text: 'Separate or combined with name reservation (online for companies limited by shares).', ref: 'Reg. 8' },
        { icon: '📄', title: 'Documents', text: 'MOA, AOA, CNIC/NICOP/passport, fee payment, NOCs for specialized businesses.', ref: 'Reg. 8(2)' },
        { icon: '👤', title: 'Single member', text: 'Extra nominee CNIC/passport required.', ref: 'Reg. 17' },
        { icon: '🤝', title: 'Not-for-profit', text: 'Section 42 license required first (see Chapter VII).', ref: 'Reg. 18' },
        { icon: '🎉', title: 'Certificate', text: 'Registrar issues Certificate of Incorporation (Annexure-C).', ref: 'Reg. 15-16' }
      ],
      flow: ['Prepare MOA/AOA', '→', 'Form-1 + IDs', '→', 'Registrar review', '→', 'Certificate + CUIN']
    },
    {
      id: 'ch4', num: 'IV', emoji: '🌍',
      kidsTitle: 'Companies from Abroad', normalTitle: 'Foreign Companies',
      official: 'Chapter IV — Foreign Companies',
      kidsMascot: 'A company from another country wants an office here! 🌏',
      kidsSlides: [
        { e: '🛬', t: 'A <span class="highlight">foreign company</span> from another country wants to work in Pakistan.' },
        { e: '📝', t: 'Must <span class="highlight">register</span> with SECP — Form-2 and home-country papers.' },
        { e: '🔍', t: 'Must declare <span class="highlight">ultimate beneficial owners</span> (who really owns it).' },
        { e: '📊', t: 'File <span class="highlight">annual accounts</span>. Give 30 days notice before leaving Pakistan.' }
      ],
      kidsBubbles: [
        { e: '🏢', h: 'Form-2', p: 'Registration form for foreign companies.' },
        { e: '👤', h: 'UBO', p: 'Real owner with 25%+ control.' }
      ],
      kidsStrip: ['🌍 Foreign co.', '→', '📝 Register', '→', '📊 Annual reports'],
      simple: 'Foreign companies establishing a place of business in Pakistan must register with SECP, maintain UBO records, file annual accounts, and notify SECP 30 days before ceasing operations.',
      rules: [
        { icon: '🏢', title: 'Who applies', text: 'Foreign companies (not NPOs) establishing place of business or liaison office.', ref: 'Reg. 20' },
        { icon: '📝', title: 'Registration', text: 'Form-2 with certified home-country incorporation documents.', ref: 'Reg. 21-22' },
        { icon: '🔍', title: 'UBO records', text: 'Maintain records of ultimate beneficial owners (25%+ ownership/control).', ref: 'Reg. 23' },
        { icon: '🚪', title: 'Ceasing business', text: '30 days notice via Form-6 before closing Pakistan office.', ref: 'Reg. 26' }
      ],
      flow: ['Reserve name', '→', 'Form-2', '→', 'Certificate', '→', 'Annual filings']
    },
    {
      id: 'ch5', num: 'V', emoji: '📬',
      kidsTitle: 'Sending Reports', normalTitle: 'Compliance & Reporting',
      official: 'Chapter V — Compliance and Reporting',
      kidsMascot: 'Running a company means homework for SECP! 📬',
      kidsSlides: [
        { e: '📅', t: 'Every year: <span class="highlight">Annual Return</span> (Form-A) — your company report card!' },
        { e: '👔', t: 'Director change? New address? New shares? Each needs a <span class="highlight">special form</span>.' },
        { e: '👁️', t: 'Declare <span class="highlight">who really owns shares</span> — UBO transparency forms.' },
        { e: '💻', t: 'File on <span class="highlight">e-services</span> on time!' }
      ],
      kidsBubbles: [
        { e: '📋', h: 'Form-A', p: 'Yearly return.' },
        { e: '👔', h: 'Form-9', p: 'Director changes.' }
      ],
      kidsStrip: ['📌 Change happens', '→', '🔎 Find form', '→', '💻 File online'],
      simple: 'Companies must file statutory forms on time: annual returns, director changes, share allotments, address changes, charges, and beneficial ownership declarations. Formats are specified in Regulation 30.',
      rules: [
        { icon: '📅', title: 'Form-A', text: 'Annual Return every year (or Form-24 if nothing changed).', ref: 'Form-A' },
        { icon: '👔', title: 'Form-9', text: 'Director, CEO, secretary, CFO, auditor changes.', ref: 'Form-9' },
        { icon: '📈', title: 'Form-3', text: 'Share allotment or 25%+ change in shareholding.', ref: 'Form-3' },
        { icon: '🏠', title: 'Form-21', text: 'Registered office or books of account address change.', ref: 'Form-21' },
        { icon: '👁️', title: 'UBO forms', text: 'Forms 11, 16-19 for beneficial ownership.', ref: 'Regs. 48, 63' }
      ],
      flow: ['Event occurs', '→', 'Select form', '→', 'File on e-service']
    },
    {
      id: 'ch6', num: 'VI', emoji: '🗺️',
      kidsTitle: 'SECP Offices', normalTitle: 'Registration Offices',
      official: 'Chapter VI — Company Registration Offices',
      kidsMascot: 'SECP offices in big cities — like post offices! 📮',
      kidsSlides: [
        { e: '🏛️', t: 'Offices in <span class="highlight">Karachi, Lahore, Islamabad</span> and more — near your registered address.' },
        { e: '🔢', t: 'Every company gets a <span class="highlight">CUIN</span> — your unique ID number.' },
        { e: '🚚', t: 'Move office? Files transfer to the new city\'s office in <span class="highlight">7 days</span>.' }
      ],
      kidsBubbles: [{ e: '🔢', h: 'CUIN', p: 'Company registration ID.' }],
      kidsStrip: ['📍 Your city', '→', '🔢 CUIN', '→', '✅ Done'],
      simple: 'SECP has regional Company Registration Offices. Your company is assigned a CUIN. If registered office moves to another region, records transfer within 7 days.',
      rules: [
        { icon: '🗺️', title: '9 offices', text: 'Faisalabad, Gilgit, Islamabad, Karachi, Lahore, Multan, Peshawar, Quetta, Sukkur.', ref: 'Reg. 70' },
        { icon: '🔢', title: 'CUIN', text: 'Corporate Unique Identification Number assigned at incorporation.', ref: 'Reg. 73' },
        { icon: '📦', title: 'Transfer records', text: 'Physical records sent to new registrar within 7 days of office move.', ref: 'Reg. 74' }
      ],
      flow: null
    },
    {
      id: 'ch7', num: 'VII', emoji: '💚',
      kidsTitle: 'Charity Companies', normalTitle: 'Section 42 / NPO',
      official: 'Chapter VII — Charitable & Not-for-Profit',
      kidsMascot: 'Help people, not profit? Special license rules! 💚',
      kidsSlides: [
        { e: '🤝', t: '<span class="highlight">Charity companies</span> need a Section 42 <span class="highlight">license</span> first!' },
        { e: '👥', t: 'At least <span class="highlight">3 founders</span> — educated, tax-paying, experienced.' },
        { e: '💰', t: 'All money for <span class="highlight">helping people</span> — no politics!' },
        { e: '⏰', t: '<span class="highlight">90 days</span> to register after license.' }
      ],
      kidsBubbles: [
        { e: '📋', h: 'App-3', p: 'License application.' },
        { e: '🚫', h: 'No politics', p: 'Cannot fund political parties.' }
      ],
      kidsStrip: ['💡 Idea', '→', '📋 App-3', '→', '✅ License', '→', '🎂 Register'],
      simple: 'Associations seeking charitable objects need a Section 42 license (App-3), then must incorporate within 90 days. Strict rules on use of funds, no profit distribution, fit & proper directors, and no political activity.',
      rules: [
        { icon: '📋', title: 'App-3 license', text: 'Apply with supporting documents; can use standard object clauses (Annexure-U).', ref: 'Reg. 97' },
        { icon: '👥', title: 'Promoters', text: 'Min 3 promoters; 3 graduates; active taxpayers; relevant experience.', ref: 'Reg. 97(6)' },
        { icon: '⏰', title: '90 days', text: 'Incorporate within 90 days of license (extendable max 90 more).', ref: 'Reg. 99' },
        { icon: '💰', title: 'Use of funds', text: 'All income for objects only; no distribution to members.', ref: 'Reg. 100' },
        { icon: '🔒', title: 'Foreign directors', text: 'Ministry of Interior security clearance required.', ref: 'Reg. 106' }
      ],
      flow: ['App-3', '→', 'License', '→', 'Incorporate (90 days)', '→', 'Ongoing compliance']
    },
    {
      id: 'ch8', num: 'VIII', emoji: '📈',
      kidsTitle: 'More Shares', normalTitle: 'Further Issue of Shares',
      official: 'Chapter VIII — Unlisted Companies',
      kidsMascot: 'Selling more pieces of your company! 🧩',
      kidsSlides: [
        { e: '🧩', t: 'Companies issue more <span class="highlight">shares</span> — like more pizza slices!' },
        { e: '👨‍👩‍👧', t: '<span class="highlight">Right shares</span> — current owners get first chance.' },
        { e: '🎁', t: '<span class="highlight">Bonus shares</span> — free slices from company reserves.' },
        { e: '🆕', t: 'Selling to <span class="highlight">outsiders</span>? Special resolution + SECP approval may be needed.' }
      ],
      kidsBubbles: [
        { e: '📊', h: 'Right issue', p: 'Owners buy first, proportionally.' },
        { e: '🎁', h: 'Bonus', p: 'Free shares from reserves.' }
      ],
      kidsStrip: ['🧩 More shares', '→', '👥 Approvals', '→', '📈 File Form-3'],
      simple: 'Unlisted companies issuing more capital must follow rules for right issues, bonus shares, issues to outsiders, employee stock options, and preference shares. Board approval, member resolutions, and SECP approval where required.',
      rules: [
        { icon: '📊', title: 'Right issue', text: 'Board approves; Form-12 offer to members; 30-day allotment window.', ref: 'Reg. 108' },
        { icon: '🎁', title: 'Bonus shares', text: 'From reserves; board approval; cannot cancel once announced.', ref: 'Reg. 109' },
        { icon: '🆕', title: 'Other than right', text: 'Public unlisted: special resolution + SECP approval.', ref: 'Reg. 110' },
        { icon: '⭐', title: 'Preference shares', text: 'Different rights must be in articles; special resolution.', ref: 'Reg. 111' }
      ],
      flow: ['Board decides', '→', 'Approvals', '→', 'Offer letter', '→', 'Form-3']
    },
    {
      id: 'ch9', num: 'IX', emoji: '↩️',
      kidsTitle: 'Buying Own Shares', normalTitle: 'Buy-Back of Shares',
      official: 'Chapter IX — Buy-Back (Unlisted)',
      kidsMascot: 'Company buys its own slices back! ↩️',
      kidsSlides: [
        { e: '🍕', t: '<span class="highlight">Buy-back</span> = company repurchases its own shares from owners.' },
        { e: '💵', t: 'Need <span class="highlight">distributable profits</span>. Board + members must vote yes.' },
        { e: '📬', t: 'Fair offer to all owners. Pay within <span class="highlight">10 days</span> of acceptance.' }
      ],
      kidsBubbles: [{ e: '↩️', h: 'Buy-back', p: 'Company buys its own shares.' }],
      kidsStrip: ['💡 Decide', '→', '🗳️ Vote', '→', '💵 Pay'],
      simple: 'Unlisted companies can buy back own shares if they have distributable profits, board and special resolution approval, and follow the 60-day purchase procedure. Payment within 10 days; file Form-27.',
      rules: [
        { icon: '💵', title: 'Profits required', text: 'Distributable profits/reserves needed (startups may have exceptions).', ref: 'Reg. 118' },
        { icon: '✅', title: 'Approvals', text: 'Board recommendation + member special resolution within 45 days.', ref: 'Reg. 119' },
        { icon: '📬', title: 'Offer process', text: 'Pro-rata offer; 7+ days to accept; pay within 10 days.', ref: 'Reg. 119(4)-(7)' },
        { icon: '📄', title: 'Form-27', text: 'Final return after buy-back completed.', ref: 'Form-27' }
      ],
      flow: ['Board + vote', '→', 'Offer letter', '→', 'Payment', '→', 'Form-27']
    },
    {
      id: 'ch10', num: 'X', emoji: '🧑‍💼',
      kidsTitle: 'Paper Helpers', normalTitle: 'Intermediaries',
      official: 'Chapter X — Registration of Intermediary',
      kidsMascot: 'Filing helpers must be registered! 📄',
      kidsSlides: [
        { e: '🧑‍💼', t: '<span class="highlight">Intermediaries</span> file SECP forms for you — lawyers, accountants.' },
        { e: '🎓', t: 'Must be <span class="highlight">SECP registered</span> (App-5).' },
        { e: '⚠️', t: 'You remain <span class="highlight">responsible</span> for their filings.' }
      ],
      kidsBubbles: [{ e: '📋', h: 'App-5', p: 'Registration for filers.' }],
      kidsStrip: ['🎓 Register', '→', '📄 File for you'],
      simple: 'Only SECP-registered intermediaries may file documents on behalf of companies under Section 455. Companies remain liable for intermediary acts.',
      rules: [
        { icon: '🚫', title: 'Registration mandatory', text: 'No person may act as intermediary without SECP registration.', ref: 'Reg. 123' },
        { icon: '🎓', title: 'Who qualifies', text: 'ICAP, ICMAP, ACCA, CPA, company secretaries, lawyers with valid practice.', ref: 'Reg. 124' },
        { icon: '⚠️', title: 'Company liability', text: 'Company/promoters responsible for intermediary omissions.', ref: 'Reg. 137' }
      ],
      flow: null
    },
    {
      id: 'ch11', num: 'XI', emoji: '👨‍👩‍👧‍👦',
      kidsTitle: 'Family of Companies', normalTitle: 'Group Companies',
      official: 'Chapter XI — Groups',
      kidsMascot: 'Parent company + child companies = Group! 👨‍👩‍👧‍👦',
      kidsSlides: [
        { e: '🏠', t: '<span class="highlight">Holding company</span> owns <span class="highlight">subsidiaries</span> = a Group.' },
        { e: '📝', t: 'Register with <span class="highlight">App-6</span> at SECP.' },
        { e: '💼', t: 'May apply for <span class="highlight">group taxation</span> relief.' }
      ],
      kidsBubbles: [{ e: '👨‍👩‍👧', h: 'Holding', p: 'Parent company.' }],
      kidsStrip: ['🏠 Parent+subs', '→', '📋 App-6', '→', '✅ Registered'],
      simple: 'Holding companies and subsidiaries can register as a Group (App-6). Holding company ensures compliance. Can apply for group taxation or group relief designation.',
      rules: [
        { icon: '🏗️', title: 'Register Group', text: 'Holding company files App-6 with subsidiary details and board resolutions.', ref: 'Reg. 138-139' },
        { icon: '🔄', title: 'Changes', text: 'Inform SECP immediately when Group composition changes.', ref: 'Reg. 140' },
        { icon: '💼', title: 'Tax designation', text: 'App-6 for group taxation or group relief under Income Tax Ordinance.', ref: 'Reg. 143' }
      ],
      flow: ['Parent + subs', '→', 'App-6', '→', 'Certificate', '→', 'Tax option']
    },
    {
      id: 'ch12', num: 'XII', emoji: '😴',
      kidsTitle: 'Sleeping Company', normalTitle: 'Easy Exit',
      official: 'Chapter XII — Defunct Company Strike-Off',
      kidsMascot: 'Close a company that does nothing! 😴',
      kidsSlides: [
        { e: '😴', t: '<span class="highlight">Defunct</span> = no business, no debts, no legal trouble.' },
        { e: '📋', t: 'File <span class="highlight">App-4</span> to remove name from register.' },
        { e: '📰', t: '<span class="highlight">90 days</span> notice — then name struck off.' },
        { e: '🚫', t: 'Not if you owe banks, taxes, or have court cases!' }
      ],
      kidsBubbles: [
        { e: '😴', h: 'Defunct', p: 'Inactive, no assets/liabilities.' },
        { e: '90', h: '90 days', p: 'Waiting period.' }
      ],
      kidsStrip: ['😴 Defunct', '→', '📋 App-4', '→', '👋 Struck off'],
      simple: 'Defunct private/public unlisted companies with no liabilities can apply to strike off register (App-4). 90-day gazette notice. Excludes companies with debts, investigations, or restricted types.',
      rules: [
        { icon: '✅', title: 'Who qualifies', text: 'No business, no known assets/liabilities, no outstanding debts or cases.', ref: 'Reg. 144' },
        { icon: '📋', title: 'App-4', text: 'Member resolution, director indemnity, auditor/CA certificate.', ref: 'Reg. 145' },
        { icon: '⏰', title: '90 days', text: 'Gazette notice; no objection → name struck off.', ref: 'Reg. 146' }
      ],
      flow: ['Defunct check', '→', 'App-4', '→', '90-day notice', '→', 'Dissolved']
    },
    {
      id: 'ch13', num: 'XIII', emoji: '⚖️',
      kidsTitle: 'Oops & Goodbye', normalTitle: 'Penalties & Repeal',
      official: 'Chapter XIII — Miscellaneous',
      kidsMascot: 'Break rules = fines. Old rules replaced! ⚖️',
      kidsSlides: [
        { e: '⚠️', t: 'Break rules → <span class="highlight">penalties</span> under Section 512.' },
        { e: '🗑️', t: '2017–2023 regulations <span class="highlight">repealed</span> — only 2024 rules apply.' },
        { e: '🏆', t: 'You finished everything! Champion! 🏆' }
      ],
      kidsBubbles: [{ e: '⚖️', h: 'Penalty', p: 'Fine for non-compliance.' }],
      kidsStrip: ['📖 Comply', '→', '🏆 Done'],
      simple: 'Non-compliance attracts penalties under Section 512. Prior regulations from 2017–2023 are repealed and replaced by Companies Regulations, 2024.',
      rules: [
        { icon: '⚖️', title: 'Penalties', text: 'Contravention punishable under Section 512(2) of the Act.', ref: 'Reg. 147' },
        { icon: '🗑️', title: 'Repeal', text: 'Incorporation 2017, General Provisions 2018, Foreign Cos 2018, NPO 2018, etc. repealed.', ref: 'Reg. 148' }
      ],
      flow: null
    }
  ],
  glossaryKids: [
    ['SECP', 'Government helpers who watch companies in Pakistan.'],
    ['Company', 'A business registered with the government.'],
    ['MOA', 'Says WHAT the company can do.'],
    ['AOA', 'Says HOW the company runs.'],
    ['CUIN', 'Company ID number.'],
    ['Shares', 'Pieces of the company — pizza slices!']
  ],
  glossaryNormal: [
    ['SECP', 'Securities and Exchange Commission of Pakistan — corporate regulator.'],
    ['CUIN', 'Corporate Unique Identification Number assigned at registration.'],
    ['MOA', 'Memorandum of Association — objects and scope of the company.'],
    ['AOA', 'Articles of Association — internal governance rules.'],
    ['UBO', 'Ultimate Beneficial Owner — natural person with 25%+ ownership/control.'],
    ['Right issue', 'Shares offered to existing members in proportion to holdings.'],
    ['Section 42', 'License for companies with charitable/non-profit objects.'],
    ['e-service', 'SECP online portal for filings.'],
    ['Intermediary', 'SECP-registered person who files on behalf of companies.'],
    ['Defunct company', 'Not carrying on business; no assets/liabilities.'],
    ['Special resolution', 'Member resolution passed with 75%+ majority.']
  ],
  quiz: [
    { q: 'How long is a reserved company name valid?', opts: ['30 days', '60 days', '90 days', '1 year'], ans: 1, exp: 'Regulation 3: name reserved for 60 days from availability letter.' },
    { q: 'What overrides conflicting MOA or AOA provisions?', opts: ['The MOA', 'Companies Regulations 2024', 'Board resolution', 'Shareholders agreement'], ans: 1, exp: 'Regulation 1(3): regulations prevail over conflicting documents.' },
    { q: 'Section 42 companies must incorporate within how many days of license?', opts: ['30', '60', '90', '180'], ans: 2, exp: 'Regulation 99: 90 days from license (extendable max 90 more).' },
    { q: 'Which form is the Annual Return?', opts: ['Form-1', 'Form-A', 'Form-9', 'App-1'], ans: 1, exp: 'Form-A is the Annual Return under Sections 130 and 424.' }
  ],
  quickTips: [
    { icon: '🏷️', title: 'Name first', text: 'Reserve your name for 60 days before incorporating.', target: 'ch2' },
    { icon: '📋', title: 'Forms matter', text: 'Every change needs the correct statutory form on e-services.', target: 'ch5' },
    { icon: '⏰', title: 'Watch deadlines', text: '60-day name window; 90-day Section 42 incorporation.', target: 'ch2' },
    { icon: '🔢', title: 'Know your CUIN', text: 'Your company\'s permanent registration identifier.', target: 'ch6' },
    { icon: '👑', title: 'Regulations win', text: '2024 rules override conflicting older company documents.', target: 'ch1' }
  ]
};
