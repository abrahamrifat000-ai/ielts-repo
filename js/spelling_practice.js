/* Spelling Practice — 1,000 Commonly Misspelled English Words (17 words/day)
   Integrated into IELTS Warrior Vocabulary Section */
(function () {
  const W = ["synagogue", "compel", "righteous", "brilliant", "occupancy", "oppose", "reconnaissance", "financier", "stubborn", "scheme", "planned", "acquaint", "frequency", "prairie", "misspelled", "sufficient", "successful", "yacht", "feasible", "convalescent", "parallelogram", "anonymous", "emigrate", "philosophy", "imminence", "doctor", "witnessed", "volleyball", "associate", "intelligible", "unmanageable", "phenomenon", "appellate", "assurance", "funeral", "cigarette", "comprehension", "beneficial", "reveille", "ridiculous", "cemetery", "formally", "commitment", "shellac", "dependent", "extravagant", "unassuming", "susceptible", "dietary", "desert", "millennium", "deficient", "possessive", "rivalry", "scintillate", "signature", "interrupt", "illegible", "propeller", "shallow", "accurate", "aggressive", "predecessor", "alphabet", "further", "aggravate", "occurring", "unbearable", "exceed", "riddance", "prognosis", "magnificent", "yours", "nevertheless", "transient", "thoroughly", "aisle", "hurricane", "enormous", "synchronize", "erroneous", "wreathe", "moral", "luxuries", "monotonous", "pamphlet", "effervescent", "suspense", "coincidence", "supplement", "compassion", "reminiscent", "controlled", "allusion", "unbelievable", "affect", "abbreviate", "irreversible", "appearance", "haughtiness", "strenuous", "anxiety", "permanent", "affidavit", "collapse", "malignant", "discoveries", "hobbies", "preconceive", "personal", "succession", "believing", "mosquitoes", "trousseau", "occasionally", "wave", "casserole", "village", "formerly", "really", "titillate", "therefore", "siege", "hypnosis", "indispensable", "congratulations", "primitive", "consequence", "attack", "persuade", "conscience", "prescription", "priceless", "carrying", "specimen", "condemn", "irrepressible", "assassination", "grammar", "important", "discuss", "technique", "autumn", "column", "passenger", "influence", "mysterious", "pottery", "sponsor", "proficient", "supplicate", "reinstate", "galloping", "allot", "fallible", "practically", "zinc", "incorrigible", "symmetry", "vitamin", "past", "basically", "unimpeachable", "height", "occurrence", "suppose", "prepare", "horrible", "embarrass", "annihilate", "inefficient", "vicinity", "sceptical", "ingenious", "contempt", "deliverance", "capital", "difference", "emptiness", "irreplaceable", "attendance", "treacherous", "shining", "niece", "surprise", "messenger", "athletic", "surrogate", "admittance", "approach", "rhinoceros", "pittance", "juggernaut", "procedure", "manageable", "ascend", "consistent", "characteristic", "recognize", "impatient", "relieve", "guarantee", "wrench", "chose", "gullible", "sheriff", "seamstress", "pandemonium", "until", "villain", "huge", "goggles", "concession", "wilderness", "punctuation", "surrender", "probably", "inaccessible", "cafeteria", "circumstance", "recognition", "personnel", "aroused", "squeamish", "forward", "noticeable", "allegiance", "lengthening", "occasion", "twentieth", "corrugated", "occupation", "intolerance", "incandescent", "all right", "indignant", "supervisor", "audience", "silhouette", "oscillate", "magnanimous", "happening", "alleviate", "profession", "wholly", "license", "accessible", "accuse", "ventilate", "infallible", "collaborate", "tyrannical", "choose", "either", "preferred", "curiosity", "courageous", "inaccurate", "peace", "innocuous", "interpretation", "vaccinate", "mathematics", "exhilarate", "beautiful", "business", "escape", "concurrent", "theories", "irreparable", "irresponsible", "fictitious", "achievement", "encompass", "beginning", "sequence", "hindrance", "psychology", "instructor", "designate", "kaleidoscope", "penicillin", "dissatisfied", "shepherd", "specifically", "quarter", "physician", "sycophant", "quintessence", "unfeigned", "commence", "fulfillment", "proboscis", "vaudeville", "inconceivable", "gallery", "indictment", "dilemma", "facilities", "fourth", "fourteen", "renowned", "hallucination", "meant", "irritable", "secretary", "gossiping", "installation", "periphery", "bachelorette", "author", "visible", "grandeur", "correspondence", "receive", "reconnoiter", "vengeance", "manufacturing", "accelerate", "prejudice", "recurrence", "professional", "dispensable", "dessert", "valleys", "unintelligible", "tremendous", "irrational", "recipient", "resources", "hypocrite", "chauffeur", "usual", "especially", "guidance", "vacillate", "enrollment", "undeterred", "permit", "illiterate", "rheumatism", "satellite", "effect", "exhibit", "passionate", "pneumatic", "marriage", "eloquently", "impeccable", "adjacent", "transmission", "possessions", "connoisseur", "chandelier", "omitted", "millionaire", "academic", "permission", "unnecessary", "twelfth", "view", "vacuum", "satisfaction", "kindergarten", "regretted", "depression", "particularly", "immovable", "sovereignty", "barrier", "villainous", "principle", "valuable", "commercial", "neighbor", "commission", "repellent", "caffeine", "unhappiness", "successor", "quiescent", "apparatus", "reimburse", "councilor", "unnoticed", "omit", "politician", "cappuccino", "perceive", "neighborhood", "repercussion", "uneasiness", "criticism", "counterfeit", "paralyze", "discipline", "reiterate", "irreverent", "helpful", "lieutenant", "alliance", "curriculum", "unconscionable", "colleague", "bachelor", "surreal", "emphasize", "intermittent", "technical", "forgettable", "committed", "iridescent", "terrible", "heinous", "scholarship", "flabbergasted", "sophomore", "potassium", "antidote", "exaggerate", "peculiarities", "dignitary", "faithfulness", "remittance", "almost", "permeable", "sentence", "spaghetti", "typography", "schedule", "unnatural", "hardiness", "ecclesiastical", "sorrowful", "renaissance", "introductory", "unwittingly", "absence", "righteousness", "allowance", "shatter", "solemnity", "trappings", "companies", "undoubtedly", "preoccupy", "streptococcus", "unwarranted", "hygienic", "commemorate", "stenographer", "disagreeable", "applicable", "already", "multiplication", "scurrilous", "marriageable", "tenant", "cheerfulness", "privilege", "psychiatrist", "penniless", "admissible", "descendant", "seismograph", "efficient", "monologue", "familiar", "petticoat", "science", "handicapped", "forerunner", "physiology", "obstacle", "raspberry", "across", "all together", "elliptical", "succeed", "restaurant", "pessimism", "inconvenience", "stationery", "quiet", "odyssey", "xylophone", "anniversary", "ignorance", "omniscient", "essential", "accept", "wrapper", "summarize", "discrepancy", "scientific", "necessarily", "possibility", "describe", "disappoint", "leniency", "considerable", "actual", "mayonnaise", "surreptitious", "patience", "saccharin", "jealousy", "disapprove", "intelligent", "concern", "scissors", "resignation", "effortless", "analyze", "transcend", "pseudonym", "miscellany", "psychic", "research", "piece", "excessive", "distinguished", "perennial", "pirouette", "symmetrical", "ingredient", "enough", "reminisce", "opinion", "collateral", "dissertation", "commendable", "Wednesday", "tonsillitis", "reinforce", "dormitories", "advise", "luscious", "repugnant", "referring", "knickknack", "poinsettia", "remission", "its", "according", "persistent", "conceivable", "decidedly", "hippopotamus", "fascinating", "tyranny", "pronounce", "language", "permissible", "wealthiest", "detriment", "hygiene", "o\u2019clock", "plaintiff", "changeable", "assistance", "initiative", "labeled", "celebrate", "magnitude", "undesirable", "convertible", "wriggle", "appraisal", "heavier", "diagnosis", "suffocate", "grievance", "currency", "serviceable", "pantomime", "zigzag", "commodity", "rhododendron", "eventually", "distillery", "incidentally", "subtle", "lightening", "gaiety", "recession", "omission", "aggression", "syllogism", "windshield", "regrettable", "illustrate", "patrolling", "argue", "edition", "harass", "supersede", "gymnasium", "necessity", "straighten", "delinquent", "dining room", "dissimilar", "basis", "prefer", "possible", "mechanics", "territory", "propriety", "hemorrhage", "excellent", "earring", "collision", "collectible", "piecemeal", "irreconcilable", "unobtrusive", "physical", "appreciate", "equipped", "applied", "thirtieth", "professor", "healthy", "medicine", "assignment", "indifferent", "appropriate", "lightning", "wonderful", "recollect", "weather", "unforgettable", "contentious", "malfeasance", "zenith", "loyalty", "discernible", "enemies", "together", "whether", "procession", "wretched", "succulent", "neither", "increase", "plebiscite", "suddenness", "compelled", "diminish", "perspiration", "apparently", "immaculate", "embellish", "liveliest", "expedient", "moustache", "similar", "community", "clientele", "vicissitude", "comfortably", "transgress", "seize", "hoping", "missionary", "inflammable", "inexperience", "ascertain", "enthusiasm", "colonnade", "unfettered", "reverend", "typical", "challenge", "yield", "several", "corroborate", "syllable", "inauguration", "apprehend", "disguise", "disseminate", "caterpillar", "innocence", "emissary", "loneliness", "disciple", "rebellious", "centennial", "flammable", "campaign", "Fahrenheit", "families", "emission", "shoulder", "affiliate", "arrangement", "foreword", "mischievous", "accommodate", "unaccustomed", "impression", "overwhelming", "spontaneity", "friendliness", "genuine", "ecstasy", "doesn\u2019t", "narcissism", "conspicuous", "answer", "vegetable", "triennial", "incredible", "catalogue", "illegitimate", "advice", "precedent", "significance", "resuscitate", "interrogate", "adolescent", "awkward", "counselor", "permitted", "etiquette", "reincarnation", "island", "bureaucracy", "adventurous", "ache", "recommend", "proceed", "metropolitan", "auxiliary", "varieties", "amateur", "temperature", "scrimmage", "foreigner", "synopsis", "accommodation", "conscious", "dominant", "environment", "accumulate", "interest", "January", "newsstand", "succeeding", "volume", "malleable", "insistence", "irrelevant", "intellectual", "condescend", "trafficking", "redoubtable", "sovereign", "continually", "accomplishment", "miscellaneous", "becoming", "written", "subterfuge", "passed", "insufferable", "generally", "ineffable", "you\u2019re", "dangerous", "scenery", "concede", "guillotine", "exhausted", "persimmon", "diarrhea", "obedience", "competence", "terrier", "February", "among", "incessant", "mezzanine", "officious", "opposition", "synonymous", "advertisement", "peaceable", "grievous", "contemporary", "whenever", "knowledge", "devices", "democracy", "saucer", "invariable", "arctic", "innovation", "picnicking", "menagerie", "immediately", "notoriety", "descent", "sisterhood", "hurriedly", "parallel", "leisurely", "representative", "subservient", "equally", "communicate", "opportunities", "drunkenness", "tragedy", "desiccate", "disastrous", "pneumonia", "necessitate", "assessment", "necessary", "suspicious", "kidnapped", "illusion", "presence", "tomorrow", "exercise", "separate", "realize", "attendant", "whose", "committee", "altar", "superannuated", "studying", "existence", "stopping", "exaggerating", "muscle", "temporarily", "decaffeinated", "breathe", "proprietor", "vignette", "dismissal", "convenience", "conscientious", "humiliate", "subterranean", "passable", "resurrect", "surveillance", "illuminate", "chronological", "veteran", "mischief", "occupied", "phase", "activities", "laboratory", "variegated", "sapphire", "apprentice", "dissipate", "excess", "cordially", "resilient", "analysis", "playwright", "upholstery", "whole", "sabbatical", "irresistible", "acquisition", "unassailable", "scene", "underrate", "accompanying", "fluorescent", "efficiency", "shriek", "optimistic", "opportune", "attitude", "fission", "compliment", "extinguish", "fulfill", "excellence", "previous", "disillusion", "champagne", "noticing", "victim", "numerous", "summary", "percussion", "sandwich", "continuous", "eighth", "significant", "apology", "eccentric", "annoyance", "government", "misshapen", "witticism", "deceive", "obsession", "calendar", "disappear", "imaginary", "thought", "access", "session", "origin", "happiness", "jewelry", "alter", "gauge", "rhythm", "scarcity", "unconscious", "altogether", "omnipotent", "handkerchief", "individual", "acquaintance", "foreign", "maneuver", "vinegar", "immense", "submission", "pugnacious", "clearance", "pedagogue", "weird", "it\u2019s", "tenement", "mannequin", "article", "immigrate", "except", "appliance", "portrayed", "religion", "viewpoint", "catastrophe", "narrative", "financially", "cylinder", "questionnaire", "wherever", "obtrusive", "morale", "writing", "trespass", "colloquial", "convenient", "transferred", "somnolent", "submitted", "circumference", "antiseptic", "ninth", "chosen", "illogical", "repetition", "waive", "qualities", "syllabus", "possession", "experience", "stationary", "maintenance", "terrestrial", "disobedient", "inadequate", "safety", "substantiate", "hierarchy", "disease", "advantageous", "useful", "breath", "eligible", "principal", "naturally", "reference", "referred", "secession", "conceive", "enforceable", "guerrilla", "wittingly", "everybody", "strength", "impermeable", "miniature"];

  const H = {
    accept: "to receive or agree", except: "leaving out", affect: "verb: to influence", effect: "noun: the result",
    allusion: "an indirect mention", illusion: "a false image", altar: "table in a place of worship", alter: "to change",
    capital: "main city, or money", capitol: "government building", complement: "something that completes", compliment: "praise",
    councilor: "member of a council", counselor: "adviser", desert: "dry sandy land", dessert: "sweet food",
    foreword: "introduction of a book", forward: "toward the front", formally: "in a formal way", formerly: "in the past",
    its: "belonging to it", "it's": "short for “it is”", lightening: "making less heavy or dark", lightning: "flash in the sky",
    passed: "past form of pass", past: "time before now", peace: "no war", piece: "a part",
    personal: "private", personnel: "staff", principal: "head of a school, or main", principle: "a rule or belief",
    stationary: "not moving", stationery: "paper and pens", weather: "rain, sun, wind", whether: "if",
    waive: "to give up a right", wave: "water or hand movement", yours: "belonging to you", "you're": "short for “you are”",
    currant: "a small dried fruit", current: "present, or a flow", council: "a group that governs", counsel: "advice",
    cite: "to quote as a source", their: "belonging to them", there: "in that place", "they're": "short for “they are”",
    weak: "not strong", week: "seven days", weigh: "measure heaviness", way: "road or method",
    which: "what one", witch: "woman with magic", right: "correct", rite: "a ceremony",
    sight: "ability to see", site: "a place", waist: "middle of the body", waste: "rubbish"
  };

  const KEY = "spell17";
  const $ = function (id) { return document.getElementById(id); };

  let S = { day: 0, ses: null, rev: {}, miss: {}, dates: [], doneDays: [], set: { reps: 5, rreps: 3, per: 17, rate: 0.85, voice: "", hard: false }, pos: 0, repsV2: 1 };
  let cur = null;
  let locked = false;
  let initialized = false;

  function loadState() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          S = Object.assign({}, S, parsed);
          if (!S.set) S.set = { reps: 5, rreps: 3, per: 17, rate: 0.85, voice: "", hard: false };
          if (!S.repsV2) {
            if (S.set.reps === 10) S.set.reps = 5;
            S.repsV2 = 1;
            if (S.ses && Array.isArray(S.ses.q)) {
              S.ses.q.forEach(function (item) {
                if (item.t === "n" && item.n === 10) item.n = 5;
              });
            }
          }
          if (!S.rev) S.rev = {};
          if (!S.miss) S.miss = {};
          if (!Array.isArray(S.dates)) S.dates = [];
          if (!Array.isArray(S.doneDays)) S.doneDays = [];
        }
      }
    } catch (e) {}
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {
      if ($("sp-top")) $("sp-top").textContent = "Progress cannot be saved in this browser mode.";
    }
  }

  function dateStr(n) {
    const d = new Date();
    d.setDate(d.getDate() + (n || 0));
    return d.toLocaleDateString("en-CA");
  }

  function norm(s) {
    return String(s || "").trim().toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ");
  }

  function streak() {
    let n = 0;
    let i = S.dates.includes(dateStr()) ? 0 : -1;
    while (S.dates.includes(dateStr(i))) { n++; i--; }
    return n;
  }

  function due() {
    const today = dateStr();
    return Object.keys(S.rev).filter(function (w) { return S.rev[w] && S.rev[w].due <= today; });
  }

  function msg(t, c) {
    const el = $("sp-msg");
    if (!el) return;
    el.textContent = t || "";
    el.className = "sp-msg" + (c ? " " + c : "");
  }

  function getDaySlice(dayNum) {
    // Evenly distribute all 1,000 words across 60 days (Days 1-40: 17 words, Days 41-60: 16 words)
    const totalDays = 60;
    const base = Math.floor(W.length / totalDays);
    const rem = W.length % totalDays;
    const idx = Math.max(1, Math.min(totalDays, dayNum)) - 1;
    const start = idx * base + Math.min(idx, rem);
    const count = base + (idx < rem ? 1 : 0);
    return { dayNum: idx + 1, start: start, end: start + count, words: W.slice(start, start + count) };
  }

  let activeDayRange = "all";

  function renderDaysGrid() {
    const grid = $("sp-days-grid");
    if (!grid) return;
    const doneSet = new Set(S.doneDays || []);
    let startD = 1, endD = 60;
    if (activeDayRange === "1-20") { startD = 1; endD = 20; }
    else if (activeDayRange === "21-40") { startD = 21; endD = 40; }
    else if (activeDayRange === "41-60") { startD = 41; endD = 60; }

    let html = "";
    for (let d = startD; d <= endD; d++) {
      const sl = getDaySlice(d);
      const isDone = doneSet.has(d);
      html += '<button type="button" aria-pressed="' + (isDone ? "true" : "false") + '" onclick="window.spellingPracticeApp.openDay(' + d + ')" title="Day ' + d + ': words ' + (sl.start + 1) + '–' + sl.end + ' (' + sl.words.length + ' words)">' + d + '</button>';
    }
    grid.innerHTML = html;

    const pct = Math.round((doneSet.size / 60) * 100);
    if ($("sp-progress-pct")) $("sp-progress-pct").textContent = pct + "%";
    if ($("sp-progress-bar")) $("sp-progress-bar").style.width = pct + "%";
    if ($("sp-days-summary")) {
      $("sp-days-summary").textContent = doneSet.size + " of 60 days done";
    }
  }

  let pendingExitAction = null;

  function requestExit(actionFn) {
    if ($("sp-play-wrap") && !$("sp-play-wrap").hidden && $("sp-exit-modal")) {
      pendingExitAction = typeof actionFn === "function" ? actionFn : function () { home(); };
      if (window.speechSynthesis) speechSynthesis.cancel();
      $("sp-exit-modal").hidden = false;
      return;
    }
    if (typeof actionFn === "function") actionFn();
  }

  function cancelExit() {
    pendingExitAction = null;
    if ($("sp-exit-modal")) $("sp-exit-modal").hidden = true;
    if ($("sp-box") && $("sp-play-wrap") && !$("sp-play-wrap").hidden) {
      $("sp-box").focus();
    }
  }

  function confirmExit() {
    const fn = pendingExitAction;
    pendingExitAction = null;
    if ($("sp-exit-modal")) $("sp-exit-modal").hidden = true;
    if (window.speechSynthesis) speechSynthesis.cancel();
    if (typeof fn === "function") fn();
    else home();
  }

  function filterDays(range) {
    const apply = function () {
      activeDayRange = range || "all";
      document.querySelectorAll("#sp-nav-filters .sp-filter-btn").forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-sp-range") === activeDayRange);
      });
      if ($("sp-play-wrap") && !$("sp-play-wrap").hidden) {
        home();
      } else {
        renderDaysGrid();
      }
    };
    if ($("sp-play-wrap") && !$("sp-play-wrap").hidden) {
      requestExit(apply);
    } else {
      apply();
    }
  }

  function setNavBackState(inPractice) {
    const backBtn = $("sp-nav-back-btn");
    if (!backBtn) return;
    const span = backBtn.querySelector("span") || backBtn;
    if (inPractice) {
      span.innerHTML = "&larr; All 60 Days";
    } else {
      span.innerHTML = "&larr; Back to Vocabulary";
    }
  }

  function openDay(dayNum) {
    const sl = getDaySlice(dayNum);
    const q = sl.words.map(function (w) {
      return { w: w, t: "n", n: S.set.reps, d: 0 };
    });
    S.ses = { q: q, i: 0, extra: false, add: 0, dayNum: sl.dayNum };
    S.day = sl.dayNum - 1;
    save();
    loadWord();
  }

  function home() {
    if (!$("sp-start") || !$("sp-play-wrap")) return;
    $("sp-play-wrap").hidden = true;
    $("sp-start").hidden = false;
    setNavBackState(false);
    const pct = Math.round((S.pos / W.length) * 100);
    if ($("sp-top")) {
      $("sp-top").textContent = "Day " + (S.day + 1) + " · " + S.pos + " of " + W.length + " words done (" + pct + "%) · Streak: " + streak() + " day(s)";
    }
    if ($("sp-bar")) {
      $("sp-bar").max = W.length;
      $("sp-bar").value = S.pos;
    }
    if ($("sp-stat-day")) $("sp-stat-day").textContent = "Day " + (S.day + 1);
    if ($("sp-stat-done")) $("sp-stat-done").textContent = S.pos + " / " + W.length;
    if ($("sp-stat-streak")) $("sp-stat-streak").textContent = streak() + "d";
    if ($("sp-stat-due")) $("sp-stat-due").textContent = due().length;

    if ($("sp-intro")) {
      $("sp-intro").textContent = S.ses
        ? ("Day " + (S.ses.dayNum || (S.day + 1)) + " session in progress. Click Continue Session to resume.")
        : (S.dates.includes(dateStr()) ? "Today’s practice is done. Pick any day (1–60) to practise more." : "Click any day card (1–60) or Start Practice.");
    }
    if ($("sp-go")) {
      $("sp-go").textContent = S.ses ? "Continue Session →" : "Start Practice →";
    }
    const m = Object.entries(S.miss).sort(function (a, b) { return b[1] - a[1]; });
    if ($("sp-list")) {
      $("sp-list").textContent = m.length ? m.map(function (kv) { return kv[0] + " (" + kv[1] + ")"; }).join(", ") : "No mistakes recorded yet.";
    }
    renderDaysGrid();
  }

  function make(extra) {
    let q = [];
    if (extra) {
      q = Object.keys(S.miss).sort(function (a, b) { return S.miss[b] - S.miss[a]; }).slice(0, 17).map(function (w) {
        return { w: w, t: "x", n: S.set.rreps, d: 0 };
      });
    } else {
      const nw = W.slice(S.pos, S.pos + S.set.per);
      q = due().filter(function (w) { return !nw.includes(w); }).slice(0, 20).map(function (w) {
        return { w: w, t: "r", n: S.set.rreps, d: 0 };
      }).concat(nw.map(function (w) {
        return { w: w, t: "n", n: S.set.reps, d: 0 };
      }));
    }
    return q.length ? { q: q, i: 0, extra: !!extra, add: extra ? 0 : q.filter(function (x) { return x.t === "n"; }).length } : null;
  }

  function speak(r) {
    if (!cur) return;
    if (!window.speechSynthesis) {
      msg("This browser cannot play sound. Please use Chrome or Edge.", "bad");
      return;
    }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(cur.w);
    u.rate = r || +S.set.rate;
    u.lang = "en-US";
    const v = speechSynthesis.getVoices().find(function (vv) { return vv.name === S.set.voice; });
    if (v) { u.voice = v; u.lang = v.lang; }
    speechSynthesis.speak(u);
    if ($("sp-box")) $("sp-box").focus();
  }

  function tally() {
    if (!cur || !S.ses) return;
    if ($("sp-tally")) {
      $("sp-tally").innerHTML = "<i class=\"on\"></i>".repeat(cur.d) + "<i></i>".repeat(Math.max(0, cur.n - cur.d));
    }
    if ($("sp-left")) {
      $("sp-left").textContent = "Word " + (S.ses.i + 1) + " of " + S.ses.q.length +
        (cur.t === "n" ? "" : " (review)") + " · Written " + cur.d + " of " + cur.n + " times.";
    }
  }

  function loadWord() {
    if (!S.ses || !S.ses.q || !S.ses.q[S.ses.i]) { home(); return; }
    cur = S.ses.q[S.ses.i];
    locked = false;
    $("sp-start").hidden = true;
    $("sp-play-wrap").hidden = false;
    setNavBackState(true);
    if ($("sp-day-eyebrow")) {
      $("sp-day-eyebrow").textContent = S.ses.extra ? "MISTAKE REVIEW SESSION" : ("DAILY AUDIO DICTATION · DAY " + (S.ses.dayNum || (S.day + 1)) + " OF 60");
    }
    if ($("sp-day-title")) {
      $("sp-day-title").textContent = S.ses.extra ? "Practise My Mistakes" : ("Day " + (S.ses.dayNum || (S.day + 1)) + " Spelling Practice");
    }
    if ($("sp-top")) {
      $("sp-top").textContent = "Day " + (S.ses.dayNum || (S.day + 1)) + " · " + S.pos + " of " + W.length + " words done · Streak: " + streak() + " day(s)";
    }
    if ($("sp-stat-day")) $("sp-stat-day").textContent = "Day " + (S.ses.dayNum || (S.day + 1));
    if ($("sp-stat-done")) $("sp-stat-done").textContent = S.pos + " / " + W.length;
    if ($("sp-stat-streak")) $("sp-stat-streak").textContent = streak() + "d";
    if ($("sp-stat-due")) $("sp-stat-due").textContent = due().length;
    $("sp-box").value = "";
    $("sp-word").innerHTML = "";
    $("sp-show").textContent = "Show word";
    const meaning = H[norm(cur.w)];
    $("sp-hint").textContent = meaning ? ("Meaning: " + meaning) : "";
    msg("");
    tally();
    speak();
  }

  function finish() {
    const s = S.ses;
    if (s && !s.extra) {
      if (s.dayNum) {
        if (!Array.isArray(S.doneDays)) S.doneDays = [];
        if (!S.doneDays.includes(s.dayNum)) S.doneDays.push(s.dayNum);
        S.pos = Math.min(W.length, S.doneDays.reduce(function (acc, dn) { return acc + getDaySlice(dn).words.length; }, 0));
        S.day = Math.min(59, s.dayNum);
      } else if (s.add) {
        S.pos += s.add;
        S.day++;
      }
      const today = dateStr();
      if (!S.dates.includes(today)) S.dates.push(today);
    }
    S.ses = null;
    save();
    home();
    if ($("sp-intro")) {
      $("sp-intro").textContent = "Well done! Day " + ((s && s.dayNum) || S.day) + " finished. " + $("sp-intro").textContent;
    }
  }

  function doneWord() {
    const w = cur.w;
    const r = S.rev[w];
    const gap = [1, 3, 7, 14];
    if (cur.bad) {
      S.rev[w] = { s: 0, due: dateStr(1) };
    } else if (r && cur.t === "r") {
      r.s++;
      if (r.s >= gap.length) delete S.rev[w];
      else r.due = dateStr(gap[r.s]);
    }
    S.ses.i++;
    save();
    if (S.ses.i >= S.ses.q.length) finish();
    else loadWord();
  }

  function check() {
    if (locked || !cur || !S.ses) return;
    const a = norm($("sp-box").value);
    if (!a) return;
    const t = norm(cur.w);
    if (a === t) {
      cur.d++;
      tally();
      $("sp-box").value = "";
      if (cur.d >= cur.n) {
        locked = true;
        msg("Correct! Next word coming...", "good");
        setTimeout(doneWord, 900);
      } else {
        msg("Correct. Write it " + (cur.n - cur.d) + " more time(s).", "good");
        speak();
      }
    } else {
      let k = 0;
      while (a[k] && a[k] === t[k]) k++;
      cur.bad = true;
      S.miss[cur.w] = (S.miss[cur.w] || 0) + 1;
      if (S.set.hard) cur.d = 0;
      tally();
      msg("Not right yet. The first " + k + " letter(s) are correct. Listen and write it again.", "bad");
      $("sp-box").select();
      speak();
    }
    save();
  }

  function fillSettings() {
    ["reps", "rreps", "per", "rate", "voice"].forEach(function (k) {
      const el = $("sp-" + k);
      if (el) el.value = S.set[k];
    });
    if ($("sp-hard")) $("sp-hard").checked = !!S.set.hard;
  }

  function populateVoices() {
    const sel = $("sp-voice");
    if (!sel || !window.speechSynthesis) return;
    sel.innerHTML = '<option value="">Default (US English)</option>';
    speechSynthesis.getVoices().filter(function (v) { return v.lang && v.lang.startsWith("en"); }).forEach(function (v) {
      sel.add(new Option(v.name + " (" + v.lang + ")", v.name));
    });
    sel.value = S.set.voice || "";
  }

  function applySettingsFromUI(showNotice) {
    ["reps", "rreps", "per", "rate", "voice", "hard"].forEach(function (k) {
      const el = $("sp-" + k);
      if (!el) return;
      if (k === "hard") {
        S.set[k] = !!el.checked;
      } else if (k === "voice") {
        S.set[k] = el.value || "";
      } else if (k === "rate") {
        const rv = parseFloat(el.value);
        S.set[k] = isNaN(rv) ? 0.85 : Math.min(1.2, Math.max(0.5, rv));
      } else {
        const min = parseInt(el.min, 10) || 1;
        const max = parseInt(el.max, 10) || 50;
        const val = parseInt(el.value, 10);
        S.set[k] = isNaN(val) ? (k === "reps" ? 5 : k === "rreps" ? 3 : 17) : Math.min(max, Math.max(min, val));
      }
    });
    S.repsV2 = 1;
    fillSettings();

    // Update active session & currently visible word immediately
    if (S.ses && Array.isArray(S.ses.q)) {
      S.ses.q.forEach(function (item) {
        if (item.t === "n") item.n = S.set.reps;
        else item.n = S.set.rreps;
      });
      if (cur) {
        cur.n = cur.t === "n" ? S.set.reps : S.set.rreps;
        if (cur.d >= cur.n) cur.d = Math.max(0, cur.n - 1);
      }
    }
    save();

    if ($("sp-play-wrap") && !$("sp-play-wrap").hidden && cur) {
      tally();
    } else {
      home();
    }

    if (showNotice && $("sp-save-status")) {
      $("sp-save-status").textContent = "Saved! New: " + S.set.reps + "x · Review: " + S.set.rreps + "x · Daily: " + S.set.per;
      $("sp-save-status").className = "sp-save-status ok";
    }
  }

  function bindOnce() {
    if (initialized) return;
    if (!$("sp-go")) return;
    initialized = true;
    loadState();

    $("sp-go").onclick = function () {
      S.ses = S.ses || make(false);
      if (S.ses) { save(); loadWord(); }
      else if ($("sp-intro")) $("sp-intro").textContent = "All 1,000 words are done and no review is due today.";
    };
    $("sp-mist").onclick = function () {
      if (S.ses && !S.ses.extra) {
        $("sp-intro").textContent = "Finish the current session first before practising mistakes.";
        return;
      }
      S.ses = S.ses || make(true);
      if (S.ses) loadWord();
      else $("sp-intro").textContent = "You have no mistakes to practise yet.";
    };
    $("sp-say").onclick = function () { speak(); };
    $("sp-slow").onclick = function () { speak(0.5); };
    $("sp-check").onclick = check;
    $("sp-box").onkeydown = function (e) { if (e.key === "Enter") check(); };
    $("sp-box").onpaste = $("sp-box").ondrop = function (e) { e.preventDefault(); };
    const META_KEY = "spell17_meta_v2";
    let metaCache = {};
    try { metaCache = JSON.parse(localStorage.getItem(META_KEY) || "{}") || {}; } catch (e) { metaCache = {}; }

    function escSp(s) {
      return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }

    function shortDef(raw) {
      const s = String(raw || "").trim().replace(/\s+/g, " ");
      if (!s) return "";
      const first = s.split(/(?<=[.!?])\s+/)[0];
      return first.length > 105 ? (first.slice(0, 102).replace(/\s+\S*$/, "") + "…") : first;
    }

    function renderWordReveal(word, info) {
      const el = $("sp-word");
      if (!el || !cur || norm(cur.w) !== norm(word)) return;
      const mLine = info && info.m ? info.m : "Loading simple meaning…";
      el.innerHTML =
        '<div class="sp-reveal-word">' + escSp(word) + '</div>' +
        '<div class="sp-word-meta">' +
          '<div class="sp-meta-line"><b>Meaning:</b> ' + escSp(mLine) + '</div>' +
        '</div>';
    }

    $("sp-show").onclick = function () {
      const on = !$("sp-word").innerHTML.trim();
      if (!on) {
        $("sp-word").innerHTML = "";
        $("sp-show").textContent = "Show word";
        $("sp-box").focus();
        return;
      }
      const w = cur.w;
      const k = norm(w);
      $("sp-show").textContent = "Hide word";

      const localHint = H[k] || "";
      if (metaCache[k] && metaCache[k].m) {
        renderWordReveal(w, { m: metaCache[k].m });
        $("sp-box").focus();
        return;
      }

      renderWordReveal(w, { m: localHint || "Loading simple meaning…" });
      $("sp-box").focus();

      fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(k))
        .then(function (r) { return r.ok ? r.json() : null; })
        .catch(function () { return null; })
        .then(function (data) {
          let def = localHint || "";
          if (Array.isArray(data)) {
            for (let i = 0; i < data.length; i++) {
              const meanings = (data[i] && data[i].meanings) || [];
              for (let j = 0; j < meanings.length; j++) {
                const defs = (meanings[j] && meanings[j].definitions) || [];
                for (let d = 0; d < defs.length; d++) {
                  if (!def && defs[d].definition) def = shortDef(defs[d].definition);
                }
              }
            }
          }
          const finalInfo = { m: def || localHint || "Practice spelling this word from its sound." };
          metaCache[k] = finalInfo;
          try { localStorage.setItem(META_KEY, JSON.stringify(metaCache)); } catch (e) {}
          if ($("sp-word").innerHTML.trim()) {
            renderWordReveal(w, finalInfo);
          }
        });
    };
    if ($("sp-back-start")) {
      $("sp-back-start").onclick = function () {
        requestExit(function () { home(); });
      };
    }

    if ($("sp-save-settings")) {
      $("sp-save-settings").onclick = function () {
        applySettingsFromUI(true);
      };
    }

    if ($("sp-reset-settings")) {
      $("sp-reset-settings").onclick = function () {
        S.set = { reps: 5, rreps: 3, per: 17, rate: 0.85, voice: "", hard: false };
        fillSettings();
        applySettingsFromUI(true);
      };
    }

    ["reps", "rreps", "per", "rate", "voice", "hard"].forEach(function (k) {
      const el = $("sp-" + k);
      if (!el) return;
      el.onchange = function () {
        applySettingsFromUI(true);
      };
    });

    if (window.speechSynthesis) speechSynthesis.onvoiceschanged = populateVoices;
    $("sp-exp").onclick = function () {
      $("sp-bk").value = JSON.stringify(S);
      $("sp-bk").select();
    };
    $("sp-imp").onclick = function () {
      try {
        const o = JSON.parse($("sp-bk").value);
        if (!("pos" in o)) throw new Error("invalid");
        S = Object.assign({}, S, o);
        save();
        fillSettings();
        home();
      } catch (e) {
        $("sp-bk").value = "This backup text is not valid. Paste the full backup JSON text and try again.";
      }
    };

    populateVoices();
    fillSettings();
    home();
  }

  window.spellingPracticeApp = {
    init: function () {
      bindOnce();
      populateVoices();
      fillSettings();
      home();
    },
    startOrContinue: function () {
      bindOnce();
      if ($("sp-go")) $("sp-go").click();
    },
    openDay: function (dayNum) {
      bindOnce();
      openDay(dayNum);
    },
    filterDays: function (range) {
      bindOnce();
      filterDays(range);
    },
    handleBack: function () {
      if ($("sp-play-wrap") && !$("sp-play-wrap").hidden) {
        requestExit(function () { home(); });
      } else {
        if (window.speechSynthesis) speechSynthesis.cancel();
        if (window.ieltsApp && window.ieltsApp.backFromSpellingPractice) {
          window.ieltsApp.backFromSpellingPractice();
        }
      }
    },
    cancelExit: cancelExit,
    confirmExit: confirmExit
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindOnce);
  } else {
    bindOnce();
  }
})();
