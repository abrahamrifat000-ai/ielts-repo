/* IELTS Academic Reading — 12 Structures, Paraphrase/Inference/Repetition & Live Index
   Styled as a clean DOCX editorial paper sheet matching #lw-sheet-view (Writing Notes · Linking Words) */
(function () {
  'use strict';

  const STRUCTURES_DETAIL = [
    {
      num: 1,
      name: 'Negative Words',
      signal: 'not, never, no, hardly, rarely, neither, few, fail to',
      ask: 'Is the meaning reversed or turned negative?',
      how: 'Look closely at words like not, never, hardly, rarely, and few. Even without "not", words like "hardly", "rarely", and "few" turn a positive-looking sentence into a negative meaning.',
      howBn: 'বাক্যে "not" না থাকলেও hardly, rarely, few-এর মতো শব্দ পুরো অর্থকে negative করে দেয়।',
      example: 'Few plants can survive in salty mud.',
      exampleBn: 'খুব কম গাছই লবণাক্ত কাদায় টিকে থাকতে পারে।',
      tip: 'rarely ≠ never. "Rarely" means almost never (sometimes happens); "never" means 0%.'
    },
    {
      num: 2,
      name: 'Extreme Words',
      signal: 'always, all, every, only, entirely, none, the most',
      ask: 'Is the claim 100% absolute?',
      how: 'Strong words make a claim 100% absolute with no exceptions. Check whether the passage really says it with complete certainty.',
      howBn: 'সবসময়, সব বা একমাত্র—এরকম চূড়ান্ত দাবি passage-এ সত্যিই আছে কিনা মিলিয়ে দেখুন।',
      example: 'Every bottle is inspected before it leaves.',
      exampleBn: 'প্রতিটি বোতল কারখানা ছাড়ার আগে পরীক্ষা করা হয়।',
      tip: 'If the passage says "some" and the question says "all", the answer is FALSE.'
    },
    {
      num: 3,
      name: 'Time Words',
      signal: 'in 1450, later, by the 1800s, until, since, ago, nowadays',
      ask: 'When did it happen, and what changed?',
      how: 'Dates and time phrases build the timeline of the paragraph and show the exact order of events.',
      howBn: 'সাল ও সময়ের শব্দ ঘটনাগুলোর ধারাবাহিকতা এবং পরিবর্তন দেখায়।',
      example: 'Paper was not common until the fourth century.',
      exampleBn: 'চতুর্থ শতাব্দীর আগে কাগজ সহজলভ্য ছিল না।',
      tip: 'until = up to that time, since = from that time onward, by = before or at that time.'
    },
    {
      num: 4,
      name: 'Comparison',
      signal: 'more than, whereas, unlike, similar to, -er, -est',
      ask: 'Which two things are compared?',
      how: 'Two or more things are measured against each other. Notice which side is larger, faster, older, or opposite.',
      howBn: 'দুটি বিষয়, সময় বা বস্তুর মধ্যে কোনটি বেশি, কম বা ভিন্ন—তা চিহ্নিত করুন।',
      example: 'Unlike paper, glass can be recycled without losing quality.',
      exampleBn: 'কাগজের মতো নয়, কাচ মান না হারিয়েই পুনর্ব্যবহার করা যায়।',
      tip: 'Check carefully which side is compared to which so you never reverse the answer.'
    },
    {
      num: 5,
      name: 'Process',
      signal: 'first, then, next, after this, finally',
      ask: 'What are the ordered steps?',
      how: 'Describes stages in order, often using passive verbs such as "is heated", "is crushed", and "is shaped".',
      howBn: 'কোনো কিছু কীভাবে তৈরি হয় বা কাজ করে তা ধাপে ধাপে (প্রায়ই passive verb দিয়ে) দেখানো হয়।',
      example: 'The glass is crushed, then melted and finally shaped.',
      exampleBn: 'কাচ প্রথমে গুঁড়ো করা হয়, তারপর গলানো হয় এবং শেষে আকার দেওয়া হয়।',
      tip: 'Number the steps 1, 2, 3 — this directly solves flow-chart and diagram questions.'
    },
    {
      num: 6,
      name: 'Example or Examples',
      signal: 'for example, such as, for instance, including',
      ask: 'Which general idea is this supporting?',
      how: 'Examples support a general statement, usually written right before them. The main idea is the sentence, not the example.',
      howBn: 'উদাহরণ মূল ধারণাকে সমর্থন করে; মূল উত্তর সাধারণত উদাহরণের আগের বাক্যেই থাকে।',
      example: 'Several countries, such as Israel and Singapore, use desalination.',
      exampleBn: 'ইসরায়েল ও সিঙ্গাপুরের মতো বেশ কয়েকটি দেশ সমুদ্রের লবণাক্ত পানি বিশুদ্ধ করে।',
      tip: 'For Matching Headings, skip names like Israel and Singapore and choose the main idea.'
    },
    {
      num: 7,
      name: 'Linkers',
      signal: 'however, moreover, although, therefore, also',
      ask: 'Addition, contrast, or result?',
      how: 'Linkers connect two ideas logically: addition (moreover), contrast (however, although), or result (therefore).',
      howBn: 'Linker শব্দ দুটি বাক্যের সম্পর্ক দেখায়—যোগ, বৈপরীত্য, নাকি ফলাফল।',
      example: 'Trees cool streets. However, they need water.',
      exampleBn: 'গাছ রাস্তা ঠান্ডা রাখে। তবে, এগুলোর পানির প্রয়োজন হয়।',
      tip: 'Always pay extra attention to the sentence immediately after "however".'
    },
    {
      num: 8,
      name: 'Cause/ Effect',
      signal: 'because, due to, as a result, leads to, since, so',
      ask: 'What is the cause, and what is the effect?',
      how: 'Connects a reason to its outcome. Ask "why?" for the cause and "what happened?" for the effect.',
      howBn: 'কেন ঘটল (কারণ) এবং এর ফলে কী হলো (ফলাফল)—এই দুই অংশ আলাদা করে ধরুন।',
      example: 'Dark roads absorb sunlight, so cities become hotter.',
      exampleBn: 'কালো রাস্তা সূর্যের আলো শোষণ করে, তাই শহরগুলো বেশি গরম হয়ে ওঠে।',
      tip: '"since" can mean either "because" (cause) or "from that time" (time).'
    },
    {
      num: 9,
      name: 'Shift',
      signal: 'but, yet, recently, however, now',
      ask: 'Where does the paragraph turn?',
      how: 'Begins with an old view or common idea, then turns sharply to a newer finding or contrasting reality.',
      howBn: 'প্রথমে একটি পুরোনো ধারণা দিয়ে শুরু হয়ে পরে "but/yet/recently/now" দিয়ে নতুন মোড় নেয়।',
      example: 'Many once saw sleep as rest. Now we know the brain is busy.',
      exampleBn: 'অনেকে আগে ঘুমকে শুধু বিশ্রাম ভাবতেন। এখন আমরা জানি মস্তিষ্ক তখন বেশ সক্রিয় থাকে।',
      tip: 'The main idea usually sits after the turning point.'
    },
    {
      num: 10,
      name: 'Paraphrase',
      signal: 'in other words, that is (often no signal word)',
      ask: 'Is the same meaning said in new words?',
      how: 'The same meaning is repeated using synonyms, different word forms, or active ↔ passive voice.',
      howBn: 'একই অর্থ ভিন্ন শব্দ, ভিন্ন word form বা ভিন্ন বাক্যগঠনে পুনরায় প্রকাশ করা হয়।',
      example: 'Demand soared. People wanted far more of it.',
      exampleBn: 'চাহিদা হু হু করে বেড়ে গেল। মানুষ এটি আরও অনেক বেশি চাইছিল।',
      tip: 'Every IELTS question paraphrases the passage — match meaning, not identical words.'
    },
    {
      num: 11,
      name: 'Inference',
      signal: 'may, suggests, appears, probably (often no signal word)',
      ask: 'What is strongly implied by the clues?',
      how: 'The writer hints at a conclusion without stating it directly. Use only the clues inside the passage.',
      howBn: 'লেখক সরাসরি না বলে ইঙ্গিত দেন; passage-এর তথ্যের ওপর ভিত্তি করে যৌক্তিক সিদ্ধান্ত নিতে হয়।',
      example: 'When the library closed for the night, one lamp on the third floor stayed on.',
      exampleBn: 'রাতে লাইব্রেরি বন্ধ হয়ে গেলেও তিনতলায় একটি বাতি জ্বলছিল।',
      tip: 'Do not over-guess in TRUE/FALSE/NOT GIVEN — choose NOT GIVEN if the claim is not proved.'
    },
    {
      num: 12,
      name: 'Repetition',
      signal: 'key word + synonym + pronoun (it, this, they)',
      ask: 'Which core idea keeps returning?',
      how: 'One central idea returns across sentences through the same word, synonyms, or pronouns.',
      howBn: 'একই মূল ধারণা পুরো paragraph জুড়ে মূল শব্দ, synonym বা pronoun দিয়ে বারবার ফিরে আসে।',
      example: 'Water shapes the land, water feeds the crops, and water decides where people live.',
      exampleBn: 'পানি ভূমির রূপ দেয়, পানি ফসল ফলায় এবং পানি ঠিক করে মানুষ কোথায় বাস করবে।',
      tip: 'The repeated idea is your fastest clue for Matching Headings.'
    }
  ];

  const DEEP_DIVE = [
    {
      id: 'paraphrase',
      num: 1,
      title: 'Paraphrase',
      coreIdea: 'একই অর্থ ভিন্ন শব্দ বা ভিন্ন গঠনে বলা। (Same meaning, different words.)',
      question: 'একই কথা কি অন্যভাবে বলা হয়েছে?',
      rules: [
        'দুটি বাক্য (বা question ও passage-এর line) পাশাপাশি মিলিয়ে পড়ুন।',
        'শব্দ বদলে গেলেও মূল অর্থ একই আছে কি না দেখুন।',
        'অনেক সময় কোনো signal word থাকে না — সরাসরি অর্থ মিলিয়ে paraphrase ধরতে হয়।',
        'সবচেয়ে কমন ৩টি উপায়: synonym (big → large), word form (decide → decision), এবং active ↔ passive।'
      ],
      levels: [
        ['Easy', 'The task was difficult. It was a hard job.', 'difficult = hard, task = job (সহজ synonym বদল)'],
        ['Medium', 'Prices rose sharply. There was a steep increase in cost.', 'verb "rose" → noun "increase" (word form বদল)'],
        ['Hard', 'Few residents backed the plan. The proposal won little local support.', 'few residents backed = little local support (পুরো কাঠামো বদল)']
      ],
      paragraph: 'Many young people are leaving villages. Rural areas are losing their youth to towns. Those born in the countryside increasingly seek a life elsewhere.',
      paragraphNote: 'তিনটি বাক্যেই একই কথা ভিন্ন শব্দে বলা হয়েছে: young people = youth = those born in the countryside। এভাবে পুরো paragraph-এ paraphrase কাজ করে।',
      ieltsRows: [
        ['Passage', 'Children who read for pleasure tend to have a wider vocabulary.'],
        ['Question', 'Young readers who enjoy books usually know more words. (TRUE / FALSE / NOT GIVEN)'],
        ['Answer', 'TRUE। read for pleasure = enjoy books, wider vocabulary = know more words। খেয়াল করুন: "tend to" (সাধারণত) আর "always" (সবসময়) এক নয় — "always" থাকলে FALSE হতো!']
      ],
      drill: '(ক) "The factory shut down." / "The plant ceased operations." — এই দুটি কি paraphrase?   (খ) "Sales fell." / "Sales fell because of the rain." — এটি কি paraphrase?',
      drillAns: '(ক) হ্যাঁ, এটি নিখুঁত paraphrase (factory = plant, shut down = ceased operations)।  (খ) না, দ্বিতীয় বাক্যে নতুন একটি কারণ ("because of the rain") যোগ করা হয়েছে।'
    },
    {
      id: 'inference',
      num: 2,
      title: 'Inference',
      coreIdea: 'সরাসরি না বলে ইঙ্গিত দেওয়া তথ্য থেকে যৌক্তিক সিদ্ধান্ত নেওয়া।',
      question: 'লেখক সরাসরি না বলে কী বোঝাতে চাইছেন?',
      rules: [
        'আগে Passage-এ ঠিক কী লেখা আছে তা ভালো করে পড়ুন।',
        'নিজেকে প্রশ্ন করুন: "এই তথ্যগুলো থেকে কোন কথাটি স্বাভাবিকভাবেই বোঝা যাচ্ছে?"',
        'কখনও line-এর বাইরে গিয়ে আন্দাজে guess করবেন না।',
        'সতর্ক শব্দগুলো লক্ষ্য করুন: may, suggests, appears, probably।'
      ],
      levels: [
        ['Easy', 'Rina took her umbrella and looked at the dark sky.', 'বোঝা যাচ্ছে, সে বৃষ্টির আশঙ্কা করছে।'],
        ['Medium', 'After the new bridge opened, the ferry company sold its boats.', 'বোঝা যাচ্ছে, bridge হওয়ার পর ফেরির যাত্রী কমে গিয়েছিল।'],
        ['Hard', 'Tools made of a stone found only on the mainland were dug up on the island.', 'বোঝা যাচ্ছে, দ্বীপের মানুষদের mainland-এর সাথে যাতায়াত বা ব্যবসা ছিল।']
      ],
      paragraph: 'The café used to close at five. This year it stays open until midnight, has hired six more staff and has added a second room.',
      paragraphNote: 'কোথাও সরাসরি লেখা নেই যে "customer বেড়েছে", কিন্তু তিনটি তথ্য মিলেই পরিষ্কার বোঝা যাচ্ছে যে ক্যাফেটি এখন আগের চেয়ে অনেক ব্যস্ত।',
      ieltsRows: [
        ['Passage', 'The café has hired six more staff and added a second room.'],
        ['Question 1', 'The café has probably become busier. → সঠিক inference (তথ্য দিয়ে সমর্থিত)।'],
        ['Question 2', 'The café now earns twice as much. → NOT GIVEN (দ্বিগুণ আয়ের কোনো প্রমাণ নেই)।']
      ],
      drill: '(ক) "All the shops had their shutters down and the streets were empty." — এ থেকে কী বোঝা যায়?   (খ) আপনি কি নিশ্চিতভাবে বলতে পারেন কেন দোকান বন্ধ?',
      drillAns: '(ক) এলাকাটি বন্ধ বা অস্বাভাবিকভাবে ফাঁকা ছিল।  (খ) না — passage-এ না বলা থাকলে "curfew"-এর মতো নির্দিষ্ট কোনো কারণ ধরে নেওয়া যাবে না।'
    },
    {
      id: 'repetition',
      num: 3,
      title: 'Repetition',
      coreIdea: 'একই মূল idea পুরো paragraph-এ বারবার ফিরে আসা।',
      question: 'কোন মূল idea বারবার ফিরে আসছে?',
      rules: [
        'একই মূল শব্দ বা ধারণা একাধিক বাক্যে আসছে কি না খুঁজুন।',
        'শুধু হুবহু শব্দ নয়, synonym এবং pronoun ("it, this, they") ও গণনায় ধরুন।',
        'the, is, and-এর মতো ছোট grammar শব্দ বাদ দিয়ে মূল শব্দ দেখুন।',
        'যে idea সবচেয়ে বেশি ফিরে আসে, সেটিই সাধারণত paragraph-এর title বা heading।'
      ],
      levels: [
        ['Easy', 'Sleep helps memory. Sleep helps mood. Sleep helps health.', 'বারবার আসা শব্দ: sleep'],
        ['Medium', 'The forest feeds villages. These woods also shelter birds.', 'forest = woods (synonym দিয়ে repetition)'],
        ['Hard', 'Trust takes years to build. Once lost, this confidence rarely returns, and without it no deal survives.', 'trust = this confidence = it']
      ],
      paragraph: 'Noise follows city dwellers everywhere. Traffic noise wakes them, building noise interrupts their work, and even at night the din rarely stops.',
      paragraphNote: 'এখানে "noise" এবং তার synonym "din" প্রতিটি বাক্যে ফিরে এসেছে। তাই এই paragraph-এর সবচেয়ে ভালো heading হলো: "A constant problem of city noise"।',
      ieltsRows: [
        ['Task', 'Matching headings: এই paragraph-এর সবচেয়ে সঠিক title কোনটি?'],
        ['Options', '(i) Traffic rules   (ii) The sound that never stops   (iii) Night workers'],
        ['Answer', '(ii)। কারণ traffic ও night শুধু ছোট detail — পুরো paragraph-এর মূল repeated idea হলো না থামা শব্দ বা noise।']
      ],
      drill: '(ক) "Water is scarce here. Farmers ration water, families store it, and leaders argue over every drop." — এখানে কোন idea বারবার এসেছে?   (খ) water-এর বদলে কোন কোন শব্দ ব্যবহার হয়েছে?',
      drillAns: '(ক) পানির সংকট (water scarcity)।  (খ) "it" এবং "every drop"।'
    }
  ];

  const QUIZ = [
    ['The museum was founded in 1890 and moved in 1952.', 'Time Words'],
    ['Owls hunt at night, whereas hawks hunt by day.', 'Comparison'],
    ['The road was blocked; as a result, deliveries were late.', 'Cause/ Effect'],
    ['Visitors rarely stay for more than an hour.', 'Negative Words'],
    ['The beans are dried, then roasted and finally packed.', 'Process'],
    ['The shop was once empty. Recently, it has become very popular.', 'Shift']
  ];

  let activeTab = 'structures';
  let fontSize = 15;

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function buildLiveStructureIndex() {
    const passages = (typeof READING_SKILLS_PASSAGES !== 'undefined') ? READING_SKILLS_PASSAGES : [];
    const map = {};
    STRUCTURES_DETAIL.forEach(function (s) { map[s.name] = []; });
    passages.forEach(function (p) {
      (p.paragraphs || []).forEach(function (para) {
        const st = String(para.structure || '').trim();
        if (!st) return;
        if (!map[st]) map[st] = [];
        map[st].push(p.number + String(para.letter || '').toUpperCase());
      });
    });
    return STRUCTURES_DETAIL.map(function (s) {
      return { structure: s.num + '. ' + s.name, refs: map[s.name] || [] };
    });
  }

  function renderStructuresDoc() {
    return `
      <p class="rsd-intro">Every paragraph in IELTS Academic Reading follows one or more clear structures. Spot the signal words first, then check what the paragraph is actually doing.</p>

      <div class="rsd-table-wrap">
        <table class="rsd-table">
          <thead>
            <tr>
              <th style="width:40px;">#</th>
              <th style="width:22%;">Structure</th>
              <th style="width:38%;">Signal words</th>
              <th>What to ask?</th>
            </tr>
          </thead>
          <tbody>
            ${STRUCTURES_DETAIL.map(function (s) {
              return `<tr>
                <td class="rsd-lbl">${s.num}</td>
                <td><strong>${esc(s.name)}</strong></td>
                <td>${esc(s.signal)}</td>
                <td>${esc(s.ask)}</td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>

      ${STRUCTURES_DETAIL.map(function (s) {
        return `<section class="rsd-section">
          <h2>${s.num}. ${esc(s.name)}</h2>
          <table class="rsd-table rsd-kv">
            <tbody>
              <tr><td class="rsd-lbl">Signal</td><td>${esc(s.signal)}</td></tr>
              <tr><td class="rsd-lbl">How it works</td><td>${esc(s.how)}<small class="rsd-bn">${esc(s.howBn)}</small></td></tr>
              <tr><td class="rsd-lbl">Example</td><td>${esc(s.example)}<small class="rsd-bn">${esc(s.exampleBn)}</small></td></tr>
              <tr><td class="rsd-lbl">Exam tip</td><td>${esc(s.tip)}</td></tr>
            </tbody>
          </table>
        </section>`;
      }).join('')}

      <section class="rsd-section">
        <h2>Quick Practice</h2>
        <ol class="rsd-quiz-ol">
          ${QUIZ.map(function (item) {
            return `<li>${esc(item[0])}<br><span class="rsd-blank">Structure: _______________</span></li>`;
          }).join('')}
        </ol>
        <p class="rsd-ans-line"><strong>Answers:</strong> ${QUIZ.map(function (item, i) { return (i + 1) + '. ' + esc(item[1]); }).join(' &nbsp;&middot;&nbsp; ')}</p>
      </section>
    `;
  }

  function renderDeepDiveDoc() {
    return `
      <p class="rsd-intro rsd-bn">এই তিনটি structure-এ সাধারণত আলাদা কোনো signal word থাকে না — তাই এগুলো ভালোভাবে বুঝলে <strong>TRUE / FALSE / NOT GIVEN</strong> এবং <strong>Matching Headings</strong> অনেক সহজ হয়ে যায়।</p>

      <div class="rsd-table-wrap">
        <table class="rsd-table">
          <thead>
            <tr>
              <th style="width:20%;">Structure</th>
              <th style="width:45%;">মূল কথা (Core idea)</th>
              <th>নিজেকে কী প্রশ্ন করবেন?</th>
            </tr>
          </thead>
          <tbody>
            ${DEEP_DIVE.map(function (d) {
              return `<tr>
                <td class="rsd-lbl">${esc(d.title)}</td>
                <td class="rsd-bn">${esc(d.coreIdea)}</td>
                <td class="rsd-bn">${esc(d.question)}</td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>

      ${DEEP_DIVE.map(function (d) {
        return `<section class="rsd-section">
          <h2>${d.num}. ${esc(d.title)}</h2>
          <p class="rsd-note rsd-bn"><strong>মূল কথা:</strong> ${esc(d.coreIdea)}</p>
          <ol class="rsd-rules rsd-bn">${d.rules.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('')}</ol>

          <h3>উদাহরণ (Examples)</h3>
          <div class="rsd-table-wrap">
            <table class="rsd-table">
              <thead>
                <tr><th style="width:95px;">Level</th><th>English</th><th style="width:38%;">বাংলায় বুঝুন</th></tr>
              </thead>
              <tbody>
                ${d.levels.map(function (lv) {
                  return `<tr><td class="rsd-lbl">${esc(lv[0])}</td><td>${esc(lv[1])}</td><td class="rsd-bn">${esc(lv[2])}</td></tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>

          <h3>Paragraph-এ কীভাবে কাজ করে</h3>
          <p class="rsd-para">&ldquo;${esc(d.paragraph)}&rdquo;</p>
          <p class="rsd-note rsd-bn">${esc(d.paragraphNote)}</p>

          <h3>IELTS-এ যেভাবে আসে</h3>
          <table class="rsd-table rsd-kv">
            <tbody>
              ${d.ieltsRows.map(function (row) {
                return `<tr><td class="rsd-lbl">${esc(row[0])}</td><td class="rsd-bn">${esc(row[1])}</td></tr>`;
              }).join('')}
            </tbody>
          </table>

          <p class="rsd-drill rsd-bn"><strong>অনুশীলন:</strong> ${esc(d.drill)}</p>
          <p class="rsd-ans-line rsd-bn"><strong>উত্তর:</strong> ${esc(d.drillAns)}</p>
        </section>`;
      }).join('')}

      <section class="rsd-section">
        <h2>একই Paragraph-এ তিনটি একসাথে</h2>
        <p class="rsd-para">&ldquo;Bees are disappearing. These vital insects are vanishing from fields. Some farmers now rent hives to pollinate their crops.&rdquo;</p>
        <table class="rsd-table rsd-kv">
          <tbody>
            <tr><td class="rsd-lbl">Paraphrase</td><td class="rsd-bn">Bees are disappearing = insects are vanishing (একই কথা ভিন্ন শব্দে)</td></tr>
            <tr><td class="rsd-lbl">Repetition</td><td class="rsd-bn">bees &rarr; these insects &rarr; hives (একই মূল ধারণা বারবার এসেছে)</td></tr>
            <tr><td class="rsd-lbl">Inference</td><td class="rsd-bn">বন্য মৌমাছি কমে যাওয়ায় কৃষকেরা প্রাকৃতিক পরাগায়ন হারাচ্ছেন, তাই টাকা দিয়ে hives ভাড়া নিতে হচ্ছে।</td></tr>
          </tbody>
        </table>
      </section>
    `;
  }

  function renderIndexDoc() {
    const idxData = buildLiveStructureIndex();
    const total = (typeof READING_SKILLS_PASSAGES !== 'undefined') ? READING_SKILLS_PASSAGES.length : 60;
    return `
      <p class="rsd-intro">Jump straight to any paragraph across all <strong>${total} passages</strong>. Click a badge (for example <strong>21B</strong> = Day 21, Paragraph B) to open that exact paragraph.</p>
      <div class="rsd-table-wrap">
        <table class="rsd-table rsd-index-tbl">
          <thead>
            <tr>
              <th style="width:210px;">Structure</th>
              <th>Passages &amp; Paragraphs</th>
            </tr>
          </thead>
          <tbody>
            ${idxData.map(function (item) {
              return `<tr>
                <td class="rsd-lbl">${esc(item.structure)}</td>
                <td class="rsd-idx-cells">
                  ${item.refs.map(function (ref) {
                    return `<button type="button" class="rsd-ref-link" onclick="window.ieltsApp.openReadingSkillByRef('${esc(ref)}')">${esc(ref)}</button>`;
                  }).join('')}
                </td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function applyFont() {
    const host = document.getElementById('rs-guide-panel');
    if (host) host.style.fontSize = fontSize + 'px';
  }

  function adjustFont(delta) {
    fontSize = Math.max(13, Math.min(20, fontSize + delta));
    applyFont();
  }

  function render(panel) {
    const target = panel || document.getElementById('rs-guide-panel');
    if (!target) return;

    let heading = '12 Reading Paragraph Structures';
    let eyebrow = 'IELTS ACADEMIC READING · 12 STRUCTURES & INDEX';
    let body = '';

    if (activeTab === 'deep') {
      heading = 'Paraphrase, Inference, Repetition';
      eyebrow = 'IELTS ACADEMIC READING · DEEP DIVE';
      body = renderDeepDiveDoc();
    } else if (activeTab === 'index') {
      heading = 'Structure Index';
      eyebrow = 'IELTS ACADEMIC READING · ALL 60 PASSAGES';
      body = renderIndexDoc();
    } else {
      body = renderStructuresDoc();
    }

    target.innerHTML = `
      <p class="running-head">Reading Structures Guide</p>
      <p class="eyebrow">${eyebrow}</p>
      <h1>${heading}</h1>
      <hr class="rule">

      <div class="rsd-switch" role="tablist" aria-label="Guide sections">
        <button type="button" role="tab" aria-selected="${activeTab === 'structures'}" class="rsd-sw-btn${activeTab === 'structures' ? ' is-active' : ''}" onclick="window.ReadingSkillsGuideUI.switchTab('structures')">12 Structures</button>
        <button type="button" role="tab" aria-selected="${activeTab === 'deep'}" class="rsd-sw-btn${activeTab === 'deep' ? ' is-active' : ''}" onclick="window.ReadingSkillsGuideUI.switchTab('deep')">Paraphrase, Inference &amp; Repetition</button>
        <button type="button" role="tab" aria-selected="${activeTab === 'index'}" class="rsd-sw-btn${activeTab === 'index' ? ' is-active' : ''}" onclick="window.ReadingSkillsGuideUI.switchTab('index')">Passage Index</button>
      </div>

      <div class="rsd-body">${body}</div>
    `;
    applyFont();
  }

  function switchTab(tab) {
    activeTab = tab || 'structures';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  window.ReadingSkillsGuideUI = {
    render,
    switchTab,
    adjustFont
  };
})();
