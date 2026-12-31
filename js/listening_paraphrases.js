/* Cambridge IELTS Listening Paraphrases, Verbs & Synonyms — 60 Days
   Days 1–30:  269 Cambridge IELTS Listening Paraphrases (9/day, Day 30 has 8)
   Days 31–40: 80 IELTS Verbs with Bangla meanings & Present/Past/Future (8/day)
   Days 41–60: 200 IELTS Synonym Pairs (10/day)
   IELTS Warriors Design: Forest Green (#0e332d) · White · Crimson Red (#be123c) */
(function () {
  'use strict';

  const DATA = [
    [1, "max", "no more than"],
    [2, "understanding", "learn about"],
    [3, "information", "everything you need to know"],
    [4, "club members", "members / join the club"],
    [5, "all inclusive", "everything's included"],
    [6, "useful", "really good / helpful"],
    [7, "at the end of the course", "on completion of the course"],
    [8, "bring", "need to bring / might want to bring"],
    [9, "suitable clothing", "swimming trunks, old trainers"],
    [10, "course participants", "people"],
    [11, "travel expenses", "transport costs"],
    [12, "expect to get", "make sure ... covered"],
    [13, "difficult", "impatient / unhappy"],
    [14, "dealing with", "work with"],
    [15, "very shy", "could hardly speak"],
    [16, "basic kit", "just the essentials"],
    [17, "always", "at all times"],
    [18, "carry", "have with them"],
    [19, "permission", "approval"],
    [20, "quickly", "without wasting any time"],
    [21, "well-organised", "kept in good order"],
    [22, "flexible", "willing to do whatever is asked"],
    [23, "quickly", "swift pace"],
    [24, "broad", "wide-ranging"],
    [25, "issues", "things / threats"],
    [26, "type", "more long-term"],
    [27, "new technology", "improvements in systems, robots"],
    [28, "large range", "so many"],
    [29, "specialists", "experts"],
    [30, "range", "different backgrounds"],
    [31, "insufficient", "didn't ... much"],
    [32, "evidence", "information"],
    [33, "rather outdated", "showing its age"],
    [34, "predictable", "obvious"],
    [35, "useful", "get anything out of it"],
    [36, "clear explanation", "well-written summary"],
    [37, "problems", "issues"],
    [38, "very specialist", "way above my head"],
    [39, "not balanced", "one-sided"],
    [40, "account", "picture"],
    [41, "resources", "natural resource"],
    [42, "essential", "without which ... could not exist"],
    [43, "growth", "start producing"],
    [44, "adjusted", "change"],
    [45, "increasing", "rising"],
    [46, "decreasing", "falling"],
    [47, "near", "around"],
    [48, "only grows", "can't be grown ... only"],
    [49, "after production", "when we've finished using them"],
    [50, "lack of", "very little"],
    [51, "danger", "vulnerable / threat"],
    [52, "new", "last few years / recent"],
    [53, "extreme", "extreme types"],
    [54, "events", "hit by"],
    [55, "less ... than", "not anything like as ... compared with"],
    [56, "wild flower", "wild plant with yellow flowers"],
    [57, "has rubber", "contain rubber"],
    [58, "many locations", "all sorts of places"],
    [59, "does not require", "don't need"],
    [60, "good", "rich"],
    [61, "trained", "did her training"],
    [62, "bring", "take ... to the class"],
    [63, "used as presents", "make really good presents"],
    [64, "only natural", "all made out of natural"],
    [65, "apron", "something to protect their clothing"],
    [66, "old", "that you don't use any more"],
    [67, "beginners", "learn how to"],
    [68, "use", "how to use"],
    [69, "put up a shelf", "fixing a shelf to a wall"],
    [70, "Don't worry about getting lost", "don't even need to take a map"],
    [71, "ruins", "just a pile of stones"],
    [72, "certain building", "a castle"],
    [73, "on the site of", "situated where there was once"],
    [74, "older structure", "seventeenth century hunting lodge"],
    [75, "exhibition", "history of the mine, photos"],
    [76, "baths", "bathhouse / tin baths"],
    [77, "early tools", "hand implements"],
    [78, "vehicles", "wagons"],
    [79, "accessed", "approached"],
    [80, "ponies", "field with ponies"],
    [81, "education centre", "where school groups go"],
    [82, "new information", "hadn't realised / had no idea"],
    [83, "number of diseases", "more than 200 different diseases"],
    [84, "contaminated food", "unsafe food"],
    [85, "result of", "partly because"],
    [86, "treating animals with antibiotics", "animals are treated with antibiotics"],
    [87, "project aiming to prevent", "project to prevent"],
    [88, "food fraud", "incorrect information to consumers"],
    [89, "variety of", "so many different"],
    [90, "dietary requirements", "religious rules, vegetarians, vegans"],
    [91, "multiple tests", "tests ... at different stages"],
    [92, "food items", "food's journey"],
    [93, "recommend", "would be a good topic"],
    [94, "sustainable fishing", "keeping seafood stocks up"],
    [95, "global differences", "variety around the world"],
    [96, "consumption", "eating habits"],
    [97, "initial aim", "wanted to create"],
    [98, "easy to decide on", "made up our minds pretty quickly"],
    [99, "guidelines provided", "handout with advice"],
    [100, "helped by", "very useful"],
    [101, "selecting", "decided to use"],
    [102, "new ingredient", "never tasted before"],
    [103, "challenging", "harder than I expected"],
    [104, "enjoyable", "had a lot of fun"],
    [105, "challenges / problems", "issues"],
    [106, "worst", "among the greatest threats"],
    [107, "being introduced", "imposing"],
    [108, "reduce numbers", "deter enough people"],
    [109, "limit", "limit / manageable level"],
    [110, "nearby port", "port of Zeebrugge"],
    [111, "many shops", "shops"],
    [112, "stocking", "selling"],
    [113, "managing", "control"],
    [114, "arrivals", "entries to the port"],
    [115, "perception", "image / perceived"],
    [116, "associated with", "perceived as"],
    [117, "assumption", "survey showed / don't realise"],
    [118, "too many", "lots of"],
    [119, "elderly", "retirees / older generations"],
    [120, "younger customers", "age range of 21 to 45"],
    [121, "wide range", "variety"],
    [122, "diverse selection of food", "updated menus"],
    [123, "reliable", "can be relied upon"],
    [124, "providing", "guarantee"],
    [125, "marketing", "TV ads / social media"],
    [126, "high quality", "first rate"],
    [127, "ferries depart", "ferry leaving"],
    [128, "a little less than", "just under"],
    [129, "cancellation", "cancel"],
    [130, "receive", "give"],
    [131, "required", "you just need to provide"],
    [132, "children", "kids"],
    [133, "try to see", "keeping a lookout for"],
    [134, "if time", "rather than hang around"],
    [135, "visit", "go"],
    [136, "nearby village", "village nearby"],
    [137, "popularity", "continues to grow"],
    [138, "freshly made", "prepared in front of them"],
    [139, "unusual food", "something different"],
    [140, "new businesses", "start"],
    [141, "second-hand equipment", "hobs and fridges second hand"],
    [142, "it's best to", "I'd try to"],
    [143, "presentation", "how you're going to serve it"],
    [144, "important factor", "got to look attractive"],
    [145, "very long hours", "working til midnight"],
    [146, "too expensive", "price was so high"],
    [147, "took a long time", "more than 15 minutes"],
    [148, "meals", "dishes"],
    [149, "permit to sell food", "special licence"],
    [150, "difficult", "complicated process"],
    [151, "often used imprecisely", "deliberately vague"],
    [152, "definitions", "difference"],
    [153, "long-lasting", "lasts a long time"],
    [154, "easy to recycle", "can be recycled"],
    [155, "involves few chemicals", "doesn't use many chemicals"],
    [156, "less environmental damage", "better for the environment"],
    [157, "livestock", "cattle"],
    [158, "disagree", "wasn't convinced / couldn't find any evidence"],
    [159, "chemicals", "dissolving agents"],
    [160, "reused", "used again"],
    [161, "least sustainable", "doesn't compare favourably"],
    [162, "in a certain way", "only organic"],
    [163, "fuel efficient", "half as much energy"],
    [164, "wholly sustainable", "fundamentally sustainable"],
    [165, "source", "cork trees"],
    [166, "health benefits", "protect from the sun, antibacterial"],
    [167, "additional", "also"],
    [168, "causes harm", "harmful"],
    [169, "introduces", "bring"],
    [170, "takes food from", "losing their sources of food"],
    [171, "threatens", "puts its survival at risk"],
    [172, "entire", "ecosystem"],
    [173, "accidentally", "accidental"],
    [174, "returning", "come back"],
    [175, "intentionally", "deliberately / intentional"],
    [176, "pest control", "control pests"],
    [177, "damaging", "destroying"],
    [178, "widespread", "found all over"],
    [179, "poisonous", "toxic at every stage, they will die"],
    [180, "popular among gardeners", "considered it beautiful"],
    [181, "prevent from reaching", "block out"],
    [182, "native plants", "native wild flowers"],
    [183, "reduce sources of food", "outcompeted, eat the same food"],
    [184, "spread", "carry"],
    [185, "kills", "deadly to"],
    [186, "understand", "learning about"],
    [187, "impact", "negative impact"],
    [188, "national", "for the whole country"],
    [189, "track", "keep track of"],
    [190, "asking the public", "public ... should be encouraged"],
    [191, "report them", "report when and where"],
    [192, "today's journey", "how did you get into town today"],
    [193, "used", "I'm on"],
    [194, "purpose", "reason"],
    [195, "visited", "been to"],
    [196, "looking for", "on my way to buy"],
    [197, "collecting", "pick up / ready for collection"],
    [198, "repair", "get it fixed"],
    [199, "preferred", "choose / prefer"],
    [200, "excellent service", "what I like best is the service"],
    [201, "too many places", "too many of them"],
    [202, "selling", "shops"],
    [203, "would like more", "nice to have a choice"],
    [204, "likes best", "favourite thing"],
    [205, "unnecessary", "can't see any advantage"],
    [206, "promote", "raised our corporate profile"],
    [207, "all members", "every member"],
    [208, "exhibiting companies", "your organisation"],
    [209, "food", "grocery chains"],
    [210, "clothing", "fashion outlets"],
    [211, "unexpectedly", "rather to his surprise"],
    [212, "rapid expansion", "in a remarkably short time, 76 restaurants"],
    [213, "charities", "organisations helping those in need"],
    [214, "contributions", "donations"],
    [215, "global", "around the world"],
    [216, "business experiences", "business practices"],
    [217, "job seekers", "people gain employment"],
    [218, "supporting", "helping"],
    [219, "changing markets", "new directions"],
    [220, "developing", "turned around"],
    [221, "personal problems", "obstacles in people's own lives"],
    [222, "dealing with", "overcome"],
    [223, "concerned about", "a bit concerned / a lot of work"],
    [224, "suitable examples", "specific cases"],
    [225, "family groups", "different generations living together"],
    [226, "single people", "accommodation for one person"],
    [227, "old people", "the elderly"],
    [228, "demand be met", "meeting that demand"],
    [229, "tall buildings", "multi-storey apartment blocks"],
    [230, "constructing", "building up"],
    [231, "city residents", "urban high-rise"],
    [232, "beneficial", "greatly improve how you feel"],
    [233, "encourage creativity", "new ideas get generated"],
    [234, "moveable", "can be adapted"],
    [235, "new members of a household", "elderly relative moves in"],
    [236, "existing members", "children ... live with their parents"],
    [237, "unnecessary anxiety", "worry about conditions which aren't serious"],
    [238, "environmental benefits", "better for the planet"],
    [239, "restriction of cars", "cars had to be left outside"],
    [240, "certain areas", "pedestrianised area"],
    [241, "cause problems for others", "wouldn't be so good for people"],
    [242, "retired people", "older people no longer working"],
    [243, "share a project", "doing something together"],
    [244, "surgical patients", "patients who undergo surgery"],
    [245, "discomfort", "feel uncomfortable"],
    [246, "unwelcome changes", "routine disturbed"],
    [247, "current strategies", "main strategy"],
    [248, "pain relief", "medication to control pain"],
    [249, "reviewed", "assess"],
    [250, "data", "evidence"],
    [251, "about 100", "nearly a hundred"],
    [252, "sense of wellbeing", "happier and more satisfied"],
    [253, "reduced", "shorter"],
    [254, "effect", "quality"],
    [255, "mostly", "more often"],
    [256, "played through", "mode of delivery"],
    [257, "absence or low levels", "no feelings ... only slight"],
    [258, "medical records", "medical notes"],
    [259, "confirmed", "cross-checked"],
    [260, "needed less", "didn't need as much"],
    [261, "best results", "positive effects were greater"],
    [262, "concluded", "came to the conclusion"],
    [263, "served as", "worked by"],
    [264, "recommend", "should be available"],
    [265, "all surgical patients", "all patients undergoing operations"],
    [266, "sounds from", "recordings taken from"],
    [267, "future study", "next research"],
    [268, "investigate", "focus on"],
    [269, "best", "most appropriate"]
  ];

  // Days 31–40: 80 IELTS Verbs grouped into 10 sections (8 verbs per day)
  const VERB_DAYS = [
  {
    "title": "Task 1 Trend Verbs",
    "rows": [
      [
        1,
        "Rise",
        "বাড়া",
        "Prices rise every winter.",
        "প্রতি শীতে দাম বাড়ে",
        "Prices rose in 2015.",
        "Prices will rise by 2030."
      ],
      [
        2,
        "Fall",
        "কমা",
        "Sales fall after Eid.",
        "ঈদের পর বিক্রি কমে যায়",
        "Sales fell in June.",
        "Sales will fall next year."
      ],
      [
        3,
        "Grow",
        "বৃদ্ধি পাওয়া",
        "Dhaka grows every year.",
        "ঢাকা প্রতি বছর বড় হচ্ছে",
        "Dhaka grew fast in 2000.",
        "Dhaka will grow further."
      ],
      [
        4,
        "Drop",
        "নেমে যাওয়া",
        "Rainfall drops in winter.",
        "শীতে বৃষ্টিপাত কমে যায়",
        "Rainfall dropped to 10mm.",
        "Rainfall will drop in 2040."
      ],
      [
        5,
        "Increase",
        "বৃদ্ধি পাওয়া",
        "Car use increases yearly.",
        "গাড়ির ব্যবহার প্রতি বছর বাড়ছে",
        "Car use increased by 20%.",
        "Car use will increase again."
      ],
      [
        6,
        "Decrease",
        "হ্রাস পাওয়া",
        "Birth rates decrease slowly.",
        "জন্মহার ধীরে ধীরে কমছে",
        "Birth rates decreased by 5%.",
        "Birth rates will decrease more."
      ],
      [
        7,
        "Climb",
        "ধীরে ধীরে উঠা",
        "Exports climb steadily.",
        "রপ্তানি ধীরে ধীরে বাড়ছে",
        "Exports climbed to $50bn.",
        "Exports will climb further."
      ],
      [
        8,
        "Decline",
        "কমে যাওয়া",
        "Paper use declines yearly.",
        "কাগজের ব্যবহার প্রতি বছর কমছে",
        "Paper use declined in 2020.",
        "Paper use will decline again."
      ]
    ]
  },
  {
    "title": "More Trend Verbs",
    "rows": [
      [
        9,
        "Soar",
        "হু হু করে বাড়া",
        "Onion prices soar in autumn.",
        "শরতে পেঁয়াজের দাম হু হু করে বাড়ে",
        "Prices soared in 2019.",
        "Prices will soar again."
      ],
      [
        10,
        "Plunge",
        "হঠাৎ পড়ে যাওয়া",
        "Profits plunge in a crisis.",
        "সংকটে মুনাফা হঠাৎ পড়ে যায়",
        "Profits plunged in 2020.",
        "Profits will plunge if costs rise."
      ],
      [
        11,
        "Peak",
        "সর্বোচ্চে পৌঁছানো",
        "Traffic peaks at 9 a.m.",
        "সকাল ৯টায় যানজট সর্বোচ্চ হয়",
        "Traffic peaked at 9 a.m.",
        "Traffic will peak at 6 p.m."
      ],
      [
        12,
        "Recover",
        "ঘুরে দাঁড়ানো",
        "Tourism recovers slowly.",
        "পর্যটন ধীরে ধীরে ঘুরে দাঁড়াচ্ছে",
        "Tourism recovered in 2022.",
        "Tourism will recover fully."
      ],
      [
        13,
        "Fluctuate",
        "ওঠানামা করা",
        "Gold prices fluctuate daily.",
        "সোনার দাম প্রতিদিন ওঠানামা করে",
        "Prices fluctuated all year.",
        "Prices will fluctuate again."
      ],
      [
        14,
        "Remain",
        "একই থাকা",
        "Rent remains high in Dhaka.",
        "ঢাকায় বাসাভাড়া বেশিই থাকে",
        "Rent remained stable in 2018.",
        "Rent will remain high."
      ],
      [
        15,
        "Level off",
        "স্থির হয়ে যাওয়া",
        "Growth levels off after 2025.",
        "2025 সালের পর প্রবৃদ্ধি স্থির হয়",
        "Growth levelled off in 2010.",
        "Growth will level off soon."
      ],
      [
        16,
        "Double",
        "দ্বিগুণ হওয়া",
        "Users double every year.",
        "ব্যবহারকারী প্রতি বছর দ্বিগুণ হয়",
        "Users doubled in 2021.",
        "Users will double by 2030."
      ]
    ]
  },
  {
    "title": "Describing Data",
    "rows": [
      [
        17,
        "Show",
        "দেখানো",
        "The chart shows car sales.",
        "চার্টটি গাড়ি বিক্রি দেখায়",
        "The chart showed a rise.",
        "The chart will show a fall."
      ],
      [
        18,
        "Compare",
        "তুলনা করা",
        "The graph compares two cities.",
        "গ্রাফটি দুটি শহরের তুলনা করে",
        "We compared both years.",
        "We will compare the data."
      ],
      [
        19,
        "Account for",
        "অংশ হওয়া",
        "Rice accounts for 70%.",
        "মোট অংশের 70% চাল",
        "Rice accounted for 70%.",
        "Rice will account for 60%."
      ],
      [
        20,
        "Reach",
        "পৌঁছানো",
        "Sales reach a peak in May.",
        "মে মাসে বিক্রি সর্বোচ্চে পৌঁছায়",
        "Sales reached 5 million.",
        "Sales will reach 8 million."
      ],
      [
        21,
        "Exceed",
        "ছাড়িয়ে যাওয়া",
        "Demand exceeds supply.",
        "চাহিদা জোগানকে ছাড়িয়ে যায়",
        "Demand exceeded supply.",
        "Demand will exceed supply."
      ],
      [
        22,
        "Stand at",
        "অবস্থানে থাকা",
        "Unemployment stands at 5%.",
        "বেকারত্বের হার 5%-এ আছে",
        "It stood at 5% in 2015.",
        "It will stand at 4%."
      ],
      [
        23,
        "Make up",
        "গঠন করা",
        "Women make up half the class.",
        "ক্লাসের অর্ধেক নারী শিক্ষার্থী",
        "Women made up 40%.",
        "Women will make up 55%."
      ],
      [
        24,
        "Represent",
        "প্রতিনিধিত্ব করা",
        "Each bar represents a year.",
        "প্রতিটি বার একটি বছরকে বোঝায়",
        "The bar represented 2010.",
        "This will represent growth."
      ]
    ]
  },
  {
    "title": "Process & Map Verbs",
    "rows": [
      [
        25,
        "Build",
        "নির্মাণ করা",
        "They build roads every year.",
        "তারা প্রতি বছর রাস্তা নির্মাণ করে",
        "They built a bridge in 2022.",
        "They will build a metro line."
      ],
      [
        26,
        "Become",
        "হয়ে ওঠা",
        "The village becomes a town.",
        "গ্রামটি একটি শহরে পরিণত হয়",
        "The farm became a park.",
        "The park will become a mall."
      ],
      [
        27,
        "Replace",
        "প্রতিস্থাপন করা",
        "Shops replace old houses.",
        "দোকান পুরোনো বাড়ির জায়গা নেয়",
        "Shops replaced the houses.",
        "Flats will replace the shops."
      ],
      [
        28,
        "Produce",
        "উৎপাদন করা",
        "The factory produces bricks.",
        "কারখানাটি ইট উৎপাদন করে",
        "It produced 1,000 bricks.",
        "It will produce more bricks."
      ],
      [
        29,
        "Begin",
        "শুরু হওয়া",
        "The process begins with seeds.",
        "প্রক্রিয়াটি বীজ দিয়ে শুরু হয়",
        "Work began in 2019.",
        "Work will begin next month."
      ],
      [
        30,
        "Develop",
        "গড়ে তোলা",
        "Towns develop near rivers.",
        "নদীর কাছে শহর গড়ে ওঠে",
        "The area developed quickly.",
        "The area will develop further."
      ],
      [
        31,
        "Convert",
        "রূপান্তর করা",
        "Mills convert cane to sugar.",
        "কলে আখ থেকে চিনি তৈরি হয়",
        "They converted the school.",
        "They will convert the hall."
      ],
      [
        32,
        "Demolish",
        "ভেঙে ফেলা",
        "They demolish old buildings.",
        "তারা পুরোনো ভবন ভেঙে ফেলে",
        "They demolished the market.",
        "They will demolish the shed."
      ]
    ]
  },
  {
    "title": "Task 2 Opinion Verbs",
    "rows": [
      [
        33,
        "Think",
        "মনে করা",
        "I think exams are useful.",
        "আমি মনে করি পরীক্ষা উপকারী",
        "I thought it was easy.",
        "I will think about it."
      ],
      [
        34,
        "Believe",
        "বিশ্বাস করা",
        "Many believe tests help.",
        "অনেকে বিশ্বাস করেন পরীক্ষা উপকারী",
        "People believed the news.",
        "People will believe facts."
      ],
      [
        35,
        "Argue",
        "যুক্তি দেওয়া",
        "Some argue fees are high.",
        "কেউ কেউ যুক্তি দেন খরচ বেশি",
        "Critics argued against it.",
        "Experts will argue for it."
      ],
      [
        36,
        "Agree",
        "একমত হওয়া",
        "I agree with this view.",
        "আমি এই মতের সাথে একমত",
        "Most people agreed.",
        "Few people will agree."
      ],
      [
        37,
        "Suggest",
        "প্রস্তাব করা",
        "Experts suggest more trees.",
        "বিশেষজ্ঞরা আরও গাছ লাগানোর পরামর্শ দেন",
        "She suggested a new plan.",
        "I will suggest two ideas."
      ],
      [
        38,
        "Claim",
        "দাবি করা",
        "Some claim AI is harmful.",
        "কেউ কেউ দাবি করেন AI ক্ষতিকর",
        "He claimed it was true.",
        "They will claim success."
      ],
      [
        39,
        "Feel",
        "অনুভব করা",
        "I feel this law is fair.",
        "আমার মনে হয় আইনটি ন্যায্য",
        "I felt nervous before IELTS.",
        "I will feel confident."
      ],
      [
        40,
        "Hold",
        "মত পোষণ করা",
        "Others hold a different view.",
        "অন্যরা ভিন্ন মত পোষণ করেন",
        "He held the same view.",
        "They will hold a meeting."
      ]
    ]
  },
  {
    "title": "Cause & Effect Verbs",
    "rows": [
      [
        41,
        "Cause",
        "সৃষ্টি করা",
        "Smoke causes lung disease.",
        "ধোঁয়া ফুসফুসের রোগ সৃষ্টি করে",
        "The storm caused damage.",
        "Heat will cause problems."
      ],
      [
        42,
        "Lead to",
        "ঘটানো",
        "Stress leads to poor sleep.",
        "মানসিক চাপে ঘুম খারাপ হয়",
        "It led to a crisis.",
        "It will lead to job losses."
      ],
      [
        43,
        "Result in",
        "ফলাফলে হওয়া",
        "Speeding results in accidents.",
        "অতিরিক্ত গতিতে দুর্ঘটনা ঘটে",
        "It resulted in floods.",
        "It will result in higher costs."
      ],
      [
        44,
        "Affect",
        "প্রভাবিত করা",
        "Noise affects our health.",
        "শব্দ আমাদের স্বাস্থ্যকে প্রভাবিত করে",
        "The war affected prices.",
        "AI will affect many jobs."
      ],
      [
        45,
        "Lose",
        "হারানো",
        "Farmers lose crops to floods.",
        "কৃষকরা বন্যায় ফসল হারান",
        "Many lost their jobs.",
        "We will lose forests."
      ],
      [
        46,
        "Spread",
        "ছড়িয়ে পড়া",
        "Fake news spreads fast.",
        "ভুয়া খবর দ্রুত ছড়ায়",
        "The virus spread quickly.",
        "The idea will spread widely."
      ],
      [
        47,
        "Bring",
        "নিয়ে আসা",
        "Tourism brings income.",
        "পর্যটন আয় নিয়ে আসে",
        "The bridge brought jobs.",
        "Trade will bring growth."
      ],
      [
        48,
        "Make",
        "তৈরি করা",
        "Phones make life easier.",
        "ফোন জীবনকে সহজ করে",
        "It made travel faster.",
        "It will make us lazy."
      ]
    ]
  },
  {
    "title": "Solution Verbs",
    "rows": [
      [
        49,
        "Solve",
        "সমাধান করা",
        "Laws solve some problems.",
        "আইন কিছু সমস্যার সমাধান করে",
        "They solved the issue.",
        "We will solve this together."
      ],
      [
        50,
        "Reduce",
        "কমানো",
        "Trees reduce heat.",
        "গাছ গরম কমায়",
        "The ban reduced waste.",
        "Metro will reduce traffic."
      ],
      [
        51,
        "Prevent",
        "প্রতিরোধ করা",
        "Vaccines prevent disease.",
        "টিকা রোগ প্রতিরোধ করে",
        "Dams prevented floods.",
        "Rules will prevent accidents."
      ],
      [
        52,
        "Improve",
        "উন্নত করা",
        "Practice improves fluency.",
        "অনুশীলনে সাবলীলতা বাড়ে",
        "Her score improved a lot.",
        "Your band will improve."
      ],
      [
        53,
        "Provide",
        "প্রদান করা",
        "Schools provide free books.",
        "স্কুল বিনামূল্যে বই দেয়",
        "The NGO provided food.",
        "The state will provide aid."
      ],
      [
        54,
        "Encourage",
        "উৎসাহিত করা",
        "Parents encourage reading.",
        "বাবা-মা পড়তে উৎসাহ দেন",
        "Teachers encouraged us.",
        "Prizes will encourage students."
      ],
      [
        55,
        "Protect",
        "রক্ষা করা",
        "Laws protect wildlife.",
        "আইন বন্যপ্রাণী রক্ষা করে",
        "Dams protected the town.",
        "Walls will protect the coast."
      ],
      [
        56,
        "Tackle",
        "মোকাবিলা করা",
        "Cities tackle pollution.",
        "শহরগুলো দূষণ মোকাবিলা করছে",
        "They tackled the crisis.",
        "We will tackle climate change."
      ]
    ]
  },
  {
    "title": "Study & Work Verbs",
    "rows": [
      [
        57,
        "Teach",
        "শেখানো",
        "She teaches English.",
        "তিনি ইংরেজি শেখান",
        "He taught me maths.",
        "They will teach online."
      ],
      [
        58,
        "Learn",
        "শেখা",
        "I learn new words daily.",
        "আমি প্রতিদিন নতুন শব্দ শিখি",
        "I learned a lot in class.",
        "I will learn French."
      ],
      [
        59,
        "Spend",
        "খরচ করা",
        "Students spend a lot on books.",
        "শিক্ষার্থীরা বইয়ে অনেক খরচ করে",
        "I spent 2 hours on it.",
        "I will spend less on food."
      ],
      [
        60,
        "Earn",
        "উপার্জন করা",
        "Freelancers earn in dollars.",
        "ফ্রিল্যান্সাররা ডলারে আয় করেন",
        "She earned her first salary.",
        "He will earn more abroad."
      ],
      [
        61,
        "Pay",
        "পরিশোধ করা",
        "Students pay high fees.",
        "শিক্ষার্থীরা বেশি ফি দেন",
        "I paid the exam fee.",
        "I will pay the rent."
      ],
      [
        62,
        "Choose",
        "বাছাই করা",
        "Many choose Canada.",
        "অনেকে কানাডা বেছে নেন",
        "She chose a UK university.",
        "I will choose my subject."
      ],
      [
        63,
        "Find",
        "খুঁজে পাওয়া",
        "Graduates find jobs online.",
        "স্নাতকরা অনলাইনে চাকরি খুঁজে পান",
        "He found a part-time job.",
        "You will find it useful."
      ],
      [
        64,
        "Leave",
        "ছেড়ে যাওয়া",
        "Many leave home to study.",
        "অনেকে পড়তে ঘর ছেড়ে যায়",
        "She left for Australia.",
        "I will leave next year."
      ]
    ]
  },
  {
    "title": "Speaking Verbs",
    "rows": [
      [
        65,
        "Go",
        "যাওয়া",
        "I go to the gym daily.",
        "আমি প্রতিদিন জিমে যাই",
        "I went to Sylhet last year.",
        "I will go abroad soon."
      ],
      [
        66,
        "Visit",
        "বেড়াতে যাওয়া",
        "I visit my village on Eid.",
        "ঈদে আমি গ্রামে বেড়াতে যাই",
        "I visited Cox's Bazar.",
        "I will visit London."
      ],
      [
        67,
        "Read",
        "পড়া",
        "I read novels at night.",
        "আমি রাতে উপন্যাস পড়ি",
        "I read a great book last week.",
        "I will read more this year."
      ],
      [
        68,
        "Write",
        "লেখা",
        "I write a diary.",
        "আমি ডায়েরি লিখি",
        "I wrote an essay yesterday.",
        "I will write a blog."
      ],
      [
        69,
        "Speak",
        "বলা",
        "I speak three languages.",
        "আমি তিনটি ভাষায় কথা বলি",
        "I spoke to my teacher.",
        "I will speak fluently."
      ],
      [
        70,
        "Meet",
        "দেখা করা",
        "I meet friends on Fridays.",
        "আমি শুক্রবারে বন্ধুদের সাথে দেখা করি",
        "I met him at university.",
        "I will meet my cousin."
      ],
      [
        71,
        "Buy",
        "কেনা",
        "I buy books online.",
        "আমি অনলাইনে বই কিনি",
        "I bought a laptop.",
        "I will buy a new phone."
      ],
      [
        72,
        "Eat",
        "খাওয়া",
        "I eat rice every day.",
        "আমি প্রতিদিন ভাত খাই",
        "I ate biryani at a wedding.",
        "I will eat healthier food."
      ]
    ]
  },
  {
    "title": "More Speaking Verbs",
    "rows": [
      [
        73,
        "Travel",
        "ভ্রমণ করা",
        "I travel by bus.",
        "আমি বাসে যাতায়াত করি",
        "I travelled to India.",
        "I will travel to Japan."
      ],
      [
        74,
        "Enjoy",
        "উপভোগ করা",
        "I enjoy cooking.",
        "আমি রান্না করতে উপভোগ করি",
        "I enjoyed the trip.",
        "You will enjoy the city."
      ],
      [
        75,
        "Live",
        "বসবাস করা",
        "I live in Dhaka.",
        "আমি ঢাকায় থাকি",
        "I lived in Khulna before.",
        "I will live abroad."
      ],
      [
        76,
        "Grow up",
        "বেড়ে ওঠা",
        "Kids grow up fast now.",
        "শিশুরা এখন দ্রুত বড় হয়",
        "I grew up in a village.",
        "My son will grow up in Dhaka."
      ],
      [
        77,
        "Keep",
        "রাখা",
        "I keep a study plan.",
        "আমি একটি পড়ার পরিকল্পনা রাখি",
        "I kept all my notes.",
        "I will keep practising."
      ],
      [
        78,
        "Forget",
        "ভুলে যাওয়া",
        "I forget names easily.",
        "আমি সহজে নাম ভুলে যাই",
        "I forgot my pen.",
        "I will never forget it."
      ],
      [
        79,
        "Win",
        "জেতা",
        "Our team wins often.",
        "আমাদের দল প্রায়ই জেতে",
        "I won a debate prize.",
        "We will win next time."
      ],
      [
        80,
        "Cook",
        "রান্না করা",
        "My mother cooks fish curry.",
        "আমার মা মাছের তরকারি রান্না করেন",
        "I cooked dinner yesterday.",
        "I will cook for my friends."
      ]
    ]
  }
];

  // Days 41–60: 200 IELTS Synonym Pairs (10 per day)
  const SYNONYMS = [[1,"Happy","Joyful"],[2,"Sad","Unhappy"],[3,"Big","Large"],[4,"Small","Tiny"],[5,"Fast","Quick"],[6,"Slow","Sluggish"],[7,"Smart","Clever"],[8,"Beautiful","Pretty"],[9,"Angry","Furious"],[10,"Brave","Courageous"],[11,"Begin","Start"],[12,"End","Finish"],[13,"Easy","Simple"],[14,"Hard","Difficult"],[15,"Rich","Wealthy"],[16,"Poor","Needy"],[17,"Old","Ancient"],[18,"New","Modern"],[19,"Strong","Powerful"],[20,"Weak","Feeble"],[21,"Calm","Peaceful"],[22,"Noisy","Loud"],[23,"Quiet","Silent"],[24,"Clean","Tidy"],[25,"Dirty","Filthy"],[26,"Help","Assist"],[27,"Buy","Purchase"],[28,"Sell","Vend"],[29,"Give","Donate"],[30,"Get","Obtain"],[31,"Keep","Retain"],[32,"Leave","Depart"],[33,"Come","Arrive"],[34,"Look","Glance"],[35,"See","Observe"],[36,"Say","State"],[37,"Ask","Inquire"],[38,"Answer","Reply"],[39,"Think","Ponder"],[40,"Know","Understand"],[41,"Like","Enjoy"],[42,"Hate","Detest"],[43,"Love","Adore"],[44,"Want","Desire"],[45,"Need","Require"],[46,"Show","Display"],[47,"Hide","Conceal"],[48,"Make","Create"],[49,"Break","Shatter"],[50,"Fix","Repair"],[51,"Important","Crucial"],[52,"Famous","Renowned"],[53,"Funny","Amusing"],[54,"Serious","Solemn"],[55,"Kind","Generous"],[56,"Cruel","Brutal"],[57,"Honest","Truthful"],[58,"Polite","Courteous"],[59,"Rude","Impolite"],[60,"Lazy","Idle"],[61,"Busy","Occupied"],[62,"Tired","Weary"],[63,"Hungry","Starving"],[64,"Afraid","Scared"],[65,"Shy","Timid"],[66,"Proud","Pleased"],[67,"Humble","Modest"],[68,"Wise","Sensible"],[69,"Foolish","Silly"],[70,"Correct","Accurate"],[71,"Wrong","Incorrect"],[72,"True","Genuine"],[73,"False","Untrue"],[74,"Safe","Secure"],[75,"Dangerous","Risky"],[76,"Bright","Radiant"],[77,"Dark","Gloomy"],[78,"Hot","Scorching"],[79,"Cold","Chilly"],[80,"Wet","Damp"],[81,"Dry","Arid"],[82,"Full","Packed"],[83,"Empty","Vacant"],[84,"Near","Close"],[85,"Far","Distant"],[86,"Wide","Broad"],[87,"Narrow","Slim"],[88,"Tall","Lofty"],[89,"Short","Brief"],[90,"Thick","Dense"],[91,"Thin","Lean"],[92,"Heavy","Weighty"],[93,"Cheap","Inexpensive"],[94,"Expensive","Costly"],[95,"Common","Usual"],[96,"Rare","Scarce"],[97,"Strange","Odd"],[98,"Normal","Regular"],[99,"Certain","Sure"],[100,"Doubtful","Uncertain"],[101,"Huge","Enormous"],[102,"Allow","Permit"],[103,"Forbid","Prohibit"],[104,"Accept","Receive"],[105,"Refuse","Reject"],[106,"Agree","Consent"],[107,"Argue","Debate"],[108,"Praise","Commend"],[109,"Blame","Accuse"],[110,"Increase","Expand"],[111,"Decrease","Reduce"],[112,"Improve","Enhance"],[113,"Damage","Harm"],[114,"Protect","Defend"],[115,"Attack","Assault"],[116,"Gather","Collect"],[117,"Scatter","Disperse"],[118,"Choose","Select"],[119,"Decide","Determine"],[120,"Explain","Clarify"],[121,"Describe","Portray"],[122,"Discover","Find"],[123,"Invent","Devise"],[124,"Build","Construct"],[125,"Destroy","Demolish"],[126,"Join","Connect"],[127,"Separate","Divide"],[128,"Continue","Proceed"],[129,"Stop","Halt"],[130,"Delay","Postpone"],[131,"Hurry","Rush"],[132,"Try","Attempt"],[133,"Succeed","Triumph"],[134,"Fail","Flop"],[135,"Win","Conquer"],[136,"Lose","Misplace"],[137,"Remember","Recall"],[138,"Forget","Overlook"],[139,"Learn","Study"],[140,"Teach","Instruct"],[141,"Advise","Counsel"],[142,"Warn","Caution"],[143,"Promise","Pledge"],[144,"Deny","Dispute"],[145,"Admit","Confess"],[146,"Change","Alter"],[147,"Remain","Stay"],[148,"Seem","Appear"],[149,"Vanish","Disappear"],[150,"Shout","Yell"],[151,"Ability","Skill"],[152,"Aim","Goal"],[153,"Advice","Guidance"],[154,"Area","Region"],[155,"Attempt","Effort"],[156,"Benefit","Advantage"],[157,"Problem","Issue"],[158,"Chance","Opportunity"],[159,"Choice","Option"],[160,"Danger","Peril"],[161,"Idea","Concept"],[162,"Error","Mistake"],[163,"Fear","Terror"],[164,"Joy","Delight"],[165,"Sorrow","Grief"],[166,"Anger","Rage"],[167,"Peace","Harmony"],[168,"Friend","Companion"],[169,"Enemy","Foe"],[170,"Leader","Chief"],[171,"Job","Occupation"],[172,"Home","Residence"],[173,"Road","Path"],[174,"Journey","Voyage"],[175,"Gift","Present"],[176,"Goods","Merchandise"],[177,"Money","Cash"],[178,"Reward","Prize"],[179,"Rule","Law"],[180,"Result","Outcome"],[181,"Reason","Cause"],[182,"Method","Technique"],[183,"Part","Portion"],[184,"Whole","Entire"],[185,"Story","Tale"],[186,"Truth","Fact"],[187,"Power","Strength"],[188,"Courage","Bravery"],[189,"Wealth","Riches"],[190,"Freedom","Liberty"],[191,"Honor","Respect"],[192,"Habit","Custom"],[193,"Purpose","Intention"],[194,"Success","Achievement"],[195,"Failure","Defeat"],[196,"Question","Query"],[197,"Scene","View"],[198,"Sign","Signal"],[199,"Talent","Gift"],[200,"Task","Duty"]];

  const TOTAL_DAYS = 60;
  const STORAGE_KEY = 'ielts_lp_done_v1';

  let currentDay = 1;
  let currentRange = 'all';
  let fontSize = 16;
  let hideAnswers = false;

  function getDoneDays() {
    try {
      const arr = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function saveDoneDays(arr) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
    } catch (_) {}
  }

  function getDayType(day) {
    if (day <= 30) return 'paraphrase';
    if (day <= 40) return 'verb';
    return 'synonym';
  }

  function getDayItems(day) {
    const type = getDayType(day);
    if (type === 'paraphrase') {
      const start = (day - 1) * 9;
      return DATA.slice(start, start + 9);
    }
    if (type === 'verb') {
      const sec = VERB_DAYS[day - 31];
      return sec ? sec.rows : [];
    }
    const sStart = (day - 41) * 10;
    return SYNONYMS.slice(sStart, sStart + 10);
  }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function hideAllViews() {
    document.querySelectorAll('.view-screen').forEach(function (v) {
      v.classList.remove('active-view');
    });
  }

  function renderGrid() {
    const grid = document.getElementById('lp-days-grid');
    if (!grid) return;
    const done = getDoneDays();
    let startD = 1, endD = TOTAL_DAYS;
    if (currentRange === '1-10') { startD = 1; endD = 10; }
    else if (currentRange === '11-20') { startD = 11; endD = 20; }
    else if (currentRange === '21-30') { startD = 21; endD = 30; }
    else if (currentRange === '31-40') { startD = 31; endD = 40; }
    else if (currentRange === '41-50') { startD = 41; endD = 50; }
    else if (currentRange === '51-60') { startD = 51; endD = 60; }

    let html = '';
    for (let d = startD; d <= endD; d++) {
      const isDone = done.includes(d);
      const count = getDayItems(d).length;
      const type = getDayType(d);
      const label = type === 'verb'
        ? 'Day ' + d + ': ' + (VERB_DAYS[d - 31] ? VERB_DAYS[d - 31].title : 'IELTS Verbs') + ' (' + count + ' verbs)'
        : type === 'synonym'
          ? 'Day ' + d + ': IELTS Synonyms (' + count + ' pairs)'
          : 'Day ' + d + ' (' + count + ' paraphrases)';
      html += `<button type="button" class="lp-day-btn${isDone ? ' is-done' : ''}" aria-pressed="${isDone ? 'true' : 'false'}" onclick="window.ListeningParaphrases.openDay(${d})" title="${esc(label)}">${d}</button>`;
    }
    grid.innerHTML = html;

    document.querySelectorAll('#listening-paraphrase-view .lp-filter-pill').forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.range === currentRange);
    });

    const pct = Math.round((done.length / TOTAL_DAYS) * 100);
    const pctEl = document.getElementById('lp-progress-pct');
    const barEl = document.getElementById('lp-progress-bar');
    const txtEl = document.getElementById('lp-progress-text');
    if (pctEl) pctEl.textContent = pct + '%';
    if (barEl) barEl.style.width = pct + '%';
    if (txtEl) txtEl.textContent = done.length + ' of ' + TOTAL_DAYS + ' days done';
  }

  function filterRange(range) {
    currentRange = range || 'all';
    renderGrid();
  }

  function openNextDay() {
    const done = getDoneDays();
    for (let d = 1; d <= TOTAL_DAYS; d++) {
      if (!done.includes(d)) { openDay(d); return; }
    }
    openDay(1);
  }

  function syncMarkDoneBtn(day) {
    const btn = document.getElementById('lp-mark-done-btn');
    if (!btn) return;
    const isDone = getDoneDays().includes(day);
    if (isDone) {
      btn.textContent = '✓ Marked as Done';
      btn.classList.add('is-done');
      btn.setAttribute('aria-pressed', 'true');
    } else {
      btn.textContent = 'Mark as Done';
      btn.classList.remove('is-done');
      btn.setAttribute('aria-pressed', 'false');
    }
  }

  function renderDayTable(filterText) {
    const tbody = document.getElementById('lp-table-body');
    const table = document.getElementById('lp-table');
    if (!tbody || !table) return;
    const thead = table.querySelector('thead');
    const type = getDayType(currentDay);
    const items = getDayItems(currentDay);
    const q = (filterText || '').trim().toLowerCase();

    if (thead) {
      if (type === 'verb') {
        thead.innerHTML = '<tr><th>#</th><th>Verb</th><th>Present · Past · Future</th></tr>';
      } else if (type === 'synonym') {
        thead.innerHTML = '<tr><th>#</th><th>Word</th><th>Synonym</th></tr>';
      } else {
        thead.innerHTML = '<tr><th>#</th><th>Question</th><th>Audio</th></tr>';
      }
    }

    const filtered = q
      ? items.filter(function (row) {
          return row.some(function (cell) { return String(cell).toLowerCase().includes(q); });
        })
      : items;

    table.classList.toggle('lp-hide-ans', hideAnswers);

    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="3" class="lp-empty">No matching items in Day ' + currentDay + '.</td></tr>';
      return;
    }

    if (type === 'verb') {
      tbody.innerHTML = filtered.map(function (row) {
        const bnHtml = row[2] ? `<span class="lp-bn-sub">${esc(row[2])}</span>` : '';
        const presBnHtml = row[4] ? ` <span class="lp-bn-inline">(${esc(row[4])})</span>` : '';
        const examples =
          `<div><b>Present:</b> ${esc(row[3])}${presBnHtml}</div>` +
          `<div><b>Past:</b> ${esc(row[5])}</div>` +
          `<div><b>Future:</b> ${esc(row[6])}</div>`;
        return `<tr><td class="lp-num">${row[0]}</td><td class="lp-q"><strong>${esc(row[1])}</strong>${bnHtml}</td><td class="lp-a lp-verb-ex" onclick="this.classList.toggle('is-revealed')" title="${hideAnswers ? 'Tap to reveal' : ''}">${examples}</td></tr>`;
      }).join('');
      return;
    }

    tbody.innerHTML = filtered.map(function (row) {
      return `<tr><td class="lp-num">${row[0]}</td><td class="lp-q">${esc(row[1])}</td><td class="lp-a" onclick="this.classList.toggle('is-revealed')" title="${hideAnswers ? 'Tap to reveal' : ''}">${esc(row[2])}</td></tr>`;
    }).join('');
  }

  function openHub() {
    hideAllViews();
    const v = document.getElementById('listening-paraphrase-view');
    if (v) v.classList.add('active-view');
    renderGrid();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function backToListening() {
    hideAllViews();
    const v = document.getElementById('listening-view');
    if (v) v.classList.add('active-view');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openDay(day) {
    currentDay = Math.max(1, Math.min(TOTAL_DAYS, Number(day) || 1));
    hideAllViews();
    const v = document.getElementById('lp-day-view');
    if (v) v.classList.add('active-view');

    const type = getDayType(currentDay);
    const items = getDayItems(currentDay);
    const first = items[0] ? items[0][0] : 1;
    const last = items[items.length - 1] ? items[items.length - 1][0] : first;

    const ey = document.getElementById('lp-day-eyebrow');
    const ti = document.getElementById('lp-day-title');
    const sub = document.getElementById('lp-day-sub');
    const sr = document.getElementById('lp-search-input');
    const hc = document.getElementById('lp-hide-cb');
    const prevBtn = document.getElementById('lp-prev-day-btn');
    const nextBtn = document.getElementById('lp-next-day-btn');

    if (type === 'verb') {
      const sec = VERB_DAYS[currentDay - 31];
      if (ey) ey.textContent = `IELTS VERBS · DAY ${currentDay} OF ${TOTAL_DAYS}`;
      if (ti) ti.textContent = `Day ${currentDay}: ${sec ? sec.title : 'IELTS Verbs'}`;
      if (sub) sub.textContent = `Verbs #${first}–#${last} (${items.length} verbs) · Bangla meaning with Present, Past & Future examples`;
    } else if (type === 'synonym') {
      if (ey) ey.textContent = `IELTS SYNONYMS · DAY ${currentDay} OF ${TOTAL_DAYS}`;
      if (ti) ti.textContent = `Day ${currentDay}: Synonym Pairs`;
      if (sub) sub.textContent = `Synonyms #${first}–#${last} (${items.length} pairs) · Core word vs. Synonym`;
    } else {
      if (ey) ey.textContent = `CAMBRIDGE IELTS LISTENING · DAY ${currentDay} OF ${TOTAL_DAYS}`;
      if (ti) ti.textContent = `Day ${currentDay}: Listening Paraphrases`;
      if (sub) sub.textContent = `Paraphrases #${first}–#${last} (${items.length} pairs) · Question wording vs. Audio wording`;
    }

    if (sr) sr.value = '';
    if (hc) hc.checked = hideAnswers;
    if (prevBtn) prevBtn.disabled = currentDay <= 1;
    if (nextBtn) nextBtn.disabled = currentDay >= TOTAL_DAYS;

    applyFontSize();
    syncMarkDoneBtn(currentDay);
    renderDayTable('');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function toggleHideAnswers(checked) {
    hideAnswers = !!checked;
    const table = document.getElementById('lp-table');
    if (table) {
      table.classList.toggle('lp-hide-ans', hideAnswers);
      table.querySelectorAll('.is-revealed').forEach(function (el) {
        el.classList.remove('is-revealed');
      });
    }
  }

  function searchDay(val) {
    renderDayTable(val);
  }

  function toggleDone() {
    let done = getDoneDays();
    if (done.includes(currentDay)) {
      done = done.filter(function (d) { return d !== currentDay; });
    } else {
      done.push(currentDay);
    }
    saveDoneDays(done);
    syncMarkDoneBtn(currentDay);
    renderGrid();
  }

  function applyFontSize() {
    const sheet = document.getElementById('lp-sheet');
    if (sheet) sheet.style.setProperty('--lp-fs', fontSize + 'px');
  }

  function adjustFont(delta) {
    fontSize = Math.max(13, Math.min(22, fontSize + delta));
    applyFontSize();
  }

  window.ListeningParaphrases = {
    openHub,
    backToListening,
    openDay,
    openNextDay,
    filterRange,
    toggleHideAnswers,
    searchDay,
    toggleDone,
    adjustFont
  };
})();
