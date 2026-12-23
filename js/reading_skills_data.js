// Reading Skills Builder: 40 Curated Academic Passages across 4 Band Levels (Band 5.5, 6-6.5, 7, 8)
// Built on the 12 Reading Paragraph Structures with Structure Maps, A1-A2 Summaries, and Bangla Vocabulary Tables.

const READING_SKILLS_GUIDE = {
  "howToUse": [
    "Read the passage once quickly (about 2 minutes) and ask: what is each paragraph about?",
    "Read it again slowly. For each paragraph, decide which of the 12 structures it uses. The coloured bold words are your clues.",
    "Check the Structure Map under the passage. Read the simple summary and compare it with your own idea.",
    "Study the 8 vocabulary words. Say each synonym aloud and try to use one word in a sentence of your own.",
    "Move up a level only when Band 5.5 passages feel easy. Finish all 40 and come back to Level 1: you will notice how much faster you read."
  ],
  "structures": [
    {
      "name": "1. Negative Words",
      "lookFor": "not, never, no, hardly, rarely, neither, un-/in- words",
      "whyItMatters": "Negatives can flip the meaning of a statement. Many False/Not Given traps hide here."
    },
    {
      "name": "2. Extreme Words",
      "lookFor": "always, all, every, only, entirely, none, the most",
      "whyItMatters": "Strong words make a claim absolute. Check whether the passage is really that certain."
    },
    {
      "name": "3. Time Words",
      "lookFor": "in 1450, later, by the 1800s, until, since, nowadays",
      "whyItMatters": "Dates and time phrases show the order of events and what changed when."
    },
    {
      "name": "4. Comparison",
      "lookFor": "more than, whereas, unlike, similar to, -er / -est",
      "whyItMatters": "Two or more things are measured against each other. Note which one is bigger or better."
    },
    {
      "name": "5. Process",
      "lookFor": "first, then, next, after this, finally",
      "whyItMatters": "A series of stages. Useful for flow-chart and diagram completion questions."
    },
    {
      "name": "6. Example or Examples",
      "lookFor": "for example, such as, for instance, a case in point",
      "whyItMatters": "Examples support a general idea. The general idea is usually the answer."
    },
    {
      "name": "7. Linkers",
      "lookFor": "however, moreover, although, therefore, despite",
      "whyItMatters": "Linking words show how ideas connect: adding, contrasting or concluding."
    },
    {
      "name": "8. Cause/ Effect",
      "lookFor": "because, due to, as a result, leads to, consequently",
      "whyItMatters": "One thing makes another happen. Questions often ask \"why\"."
    },
    {
      "name": "9. Shift",
      "lookFor": "but, yet, however, recently, on the other hand",
      "whyItMatters": "The paragraph starts with one idea, then turns. The idea after the turn matters most."
    },
    {
      "name": "10. Paraphrase",
      "lookFor": "same idea, different words (scarce = in short supply)",
      "whyItMatters": "IELTS answers are almost always paraphrased. Train yourself to match meanings, not words."
    },
    {
      "name": "11. Inference",
      "lookFor": "meaning is suggested, not said directly",
      "whyItMatters": "You must work out what the writer means. Common in Band 7+ questions."
    },
    {
      "name": "12. Repetition",
      "lookFor": "a key word or idea repeated or echoed",
      "whyItMatters": "Repeated words point to the topic of the paragraph. Great for matching headings."
    }
  ],
  "structureIndex": [
    {
      "structure": "1. Negative Words",
      "refs": [
        "2C",
        "4C",
        "7C",
        "14D",
        "17D",
        "19C",
        "20C",
        "23D",
        "25B",
        "29C",
        "33D",
        "34B",
        "39A"
      ]
    },
    {
      "structure": "2. Extreme Words",
      "refs": [
        "4B",
        "6D",
        "9B",
        "10B",
        "12B",
        "15D",
        "18A",
        "22A",
        "24D",
        "27D",
        "32C",
        "37A",
        "39C"
      ]
    },
    {
      "structure": "3. Time Words",
      "refs": [
        "1A",
        "3A",
        "6A",
        "13A",
        "15A",
        "16B",
        "20A",
        "21A",
        "25A",
        "29B",
        "31A",
        "35A",
        "38A",
        "40D"
      ]
    },
    {
      "structure": "4. Comparison",
      "refs": [
        "1B",
        "5B",
        "9D",
        "10A",
        "13B",
        "15B",
        "17B",
        "23C",
        "26C",
        "28A",
        "30C",
        "31C",
        "34C",
        "37C"
      ]
    },
    {
      "structure": "5. Process",
      "refs": [
        "2A",
        "4A",
        "8B",
        "12A",
        "14B",
        "17A",
        "21B",
        "23B",
        "28B",
        "30B",
        "33B",
        "35B",
        "37B",
        "40A"
      ]
    },
    {
      "structure": "6. Example or Examples",
      "refs": [
        "1C",
        "5C",
        "8C",
        "11B",
        "17C",
        "18B",
        "22B",
        "25C",
        "27B",
        "33A",
        "36D",
        "38B"
      ]
    },
    {
      "structure": "7. Linkers",
      "refs": [
        "3C",
        "6C",
        "8A",
        "11C",
        "15C",
        "18C",
        "23A",
        "26D",
        "29D",
        "32D",
        "35D",
        "39B"
      ]
    },
    {
      "structure": "8. Cause/ Effect",
      "refs": [
        "2B",
        "4D",
        "7B",
        "10C",
        "11A",
        "12C",
        "16C",
        "20B",
        "21C",
        "26B",
        "28C",
        "31B",
        "36B",
        "38C"
      ]
    },
    {
      "structure": "9. Shift",
      "refs": [
        "1D",
        "5A",
        "7A",
        "12D",
        "14A",
        "19B",
        "20D",
        "21D",
        "24B",
        "27A",
        "30A",
        "32A",
        "34A",
        "36C"
      ]
    },
    {
      "structure": "10. Paraphrase",
      "refs": [
        "3B",
        "6B",
        "9C",
        "13C",
        "16A",
        "19D",
        "24A",
        "26A",
        "29A",
        "32B",
        "35C",
        "39D"
      ]
    },
    {
      "structure": "11. Inference",
      "refs": [
        "2D",
        "5D",
        "8D",
        "11D",
        "13D",
        "18D",
        "22C",
        "24C",
        "27C",
        "31D",
        "34D",
        "37D",
        "40B"
      ]
    },
    {
      "structure": "12. Repetition",
      "refs": [
        "3D",
        "7D",
        "9A",
        "10D",
        "14C",
        "16D",
        "19A",
        "22D",
        "25D",
        "28D",
        "30D",
        "33C",
        "36A",
        "38D",
        "40C"
      ]
    }
  ]
};

const READING_SKILLS_PASSAGES = [
  {
    "id": "initial-1",
    "number": 1,
    "band": "BAND 5.5",
    "level": "initial",
    "levelLabel": "Level 1 · Band 5.5",
    "levelColor": "blue",
    "title": "The Long Road of the Bicycle",
    "topic": "History / Technology",
    "estimatedMinutes": 5,
    "wordCount": 369,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "The bicycle did not appear in its modern form all at once. In 1817, a German inventor named Karl von Drais built a wooden machine with two wheels and no pedals. Riders sat on it and pushed themselves along the ground with their feet. Later, in the 1860s, French makers added pedals to the front wheel. By the 1870s, a new design with a very large front wheel had become fashionable in Britain. Then, in 1885, John Kemp Starley produced the Rover, which used a chain to turn the back wheel. Since that time, the basic shape has changed very little.",
        "structure": "Time Words",
        "clues": [
          "In 1817",
          "Later, in the 1860s",
          "By the 1870s",
          "Then, in 1885"
        ],
        "howItWorks": "Dates and time phrases like 'In 1817', 'By the 1870s' and 'Since that time' show how the bicycle changed over the years.",
        "paraSummaryA1": "The first bicycle had no pedals. Over many years, people added pedals, a big wheel and a chain."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "The high-wheeled bicycle, often called the penny-farthing, was faster than earlier machines because one turn of the pedals moved the large wheel a long way. However, it was also much more dangerous. The rider sat higher than a person on a horse, and a small stone could throw him over the handlebars. In contrast to this, the Rover had two wheels of similar size, so the rider sat lower and closer to the ground. It was slower to start but far safer, and unlike the penny-farthing, it could be ridden easily by beginners.",
        "structure": "Comparison",
        "clues": [
          "faster than",
          "more dangerous",
          "higher than",
          "In contrast to"
        ],
        "howItWorks": "Words like 'faster than', 'in contrast to' and 'unlike' compare the penny-farthing with the safer Rover.",
        "paraSummaryA1": "The big-wheel bicycle was fast but dangerous. The Rover was slower but much safer."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Once bicycles became cheap and safe, they changed daily life in many ways. For example, workers could now live further from factories and still arrive on time. Doctors, postmen and police officers also used them to travel around towns more quickly. The bicycle gave new freedom to women in particular. For instance, many women in the 1890s began to wear shorter skirts or loose trousers so that they could ride. Some armies, such as the British and French armies, even formed special cycling units to carry messages.",
        "structure": "Example or Examples",
        "clues": [
          "For example",
          "For instance",
          "such as"
        ],
        "howItWorks": "The phrases 'For example', 'For instance' and 'such as' introduce examples of how bicycles changed people's lives.",
        "paraSummaryA1": "Bicycles helped many people. Workers, doctors, women and soldiers all used them."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "During the twentieth century, the bicycle lost much of its importance in rich countries. As cars became cheaper, more and more families bought one, and roads were planned mainly for motor traffic. Cycling began to look old-fashioned. Recently, however, this has started to change. Cities such as Amsterdam and Copenhagen have built wide, separate lanes for cyclists, and many people there now ride to work every day. Concern about traffic, air pollution and health has also brought the bicycle back into fashion in other parts of the world.",
        "structure": "Shift",
        "clues": [
          "During the twentieth century",
          "Recently, however, this has started to change"
        ],
        "howItWorks": "The paragraph first says bicycles became less popular, then 'Recently, however' turns to their return.",
        "paraSummaryA1": "Cars replaced bicycles for many years. Now bicycles are popular again in many cities."
      }
    ],
    "overallSummaryA1": "The first bicycle had no pedals. Over many years, people added pedals, a big wheel and a chain. The big-wheel bicycle was fast but dangerous. The Rover was slower but much safer. Bicycles helped many people. Workers, doctors, women and soldiers all used them. Cars replaced bicycles for many years. Now bicycles are popular again in many cities.",
    "keyVocab": [
      {
        "word": "fashionable",
        "type": "adj.",
        "meaning": "popular at a particular time",
        "bangla": "ফ্যাশনদুরস্ত, জনপ্রিয়",
        "synonyms": "popular, stylish, trendy"
      },
      {
        "word": "basic",
        "type": "adj.",
        "meaning": "simple and main, without extra parts",
        "bangla": "মৌলিক",
        "synonyms": "fundamental, essential, simple"
      },
      {
        "word": "handlebars",
        "type": "n.",
        "meaning": "the bar you hold to steer a bicycle",
        "bangla": "সাইকেলের হাতল",
        "synonyms": "grips, steering bar"
      },
      {
        "word": "beginner",
        "type": "n.",
        "meaning": "a person who is just starting to learn",
        "bangla": "নবীন, শিক্ষানবিশ",
        "synonyms": "learner, novice, newcomer"
      },
      {
        "word": "in particular",
        "type": "phr.",
        "meaning": "especially",
        "bangla": "বিশেষ করে",
        "synonyms": "especially, particularly, specifically"
      },
      {
        "word": "unit",
        "type": "n.",
        "meaning": "a small group within an army",
        "bangla": "দল, ইউনিট",
        "synonyms": "group, team, squad"
      },
      {
        "word": "old-fashioned",
        "type": "adj.",
        "meaning": "no longer modern or popular",
        "bangla": "সেকেলে",
        "synonyms": "outdated, dated, out of date"
      },
      {
        "word": "pollution",
        "type": "n.",
        "meaning": "dirty or harmful substances in air, water or land",
        "bangla": "দূষণ",
        "synonyms": "contamination, dirt, impurity"
      }
    ]
  },
  {
    "id": "initial-2",
    "number": 2,
    "band": "BAND 5.5",
    "level": "initial",
    "levelLabel": "Level 1 · Band 5.5",
    "levelColor": "blue",
    "title": "Honeybees and the Flowers They Visit",
    "topic": "Nature / Biology",
    "estimatedMinutes": 5,
    "wordCount": 364,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "When a honeybee visits a flower, it follows a simple series of steps. First, it lands on the petals and pushes its long tongue deep inside to drink the sweet nectar. Next, while it is feeding, tiny grains of pollen stick to the soft hairs that cover its body. The bee then flies to another flower of the same kind. After this, some of the pollen rubs off onto the new flower, which allows that flower to make seeds and fruit. Finally, when its stomach is full, the bee returns to the hive, where the nectar is slowly turned into honey.",
        "structure": "Process",
        "clues": [
          "First",
          "Next",
          "then",
          "After this"
        ],
        "howItWorks": "The words 'First', 'Next', 'After this' and 'Finally' show the steps a bee follows when it visits flowers.",
        "paraSummaryA1": "A bee drinks nectar and gets pollen on its body. It carries the pollen to other flowers."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Because bees move pollen from plant to plant, they are extremely useful to farmers. Many fruit and nut trees, such as apples, cherries and almonds, produce far more fruit when bees visit their flowers. As a result, some farmers pay beekeepers to bring hives to their fields when the trees are in flower. In California, for instance, huge numbers of hives are moved into the almond orchards every spring. If the bees did not come, the harvest would be much smaller, and consequently food prices could rise.",
        "structure": "Cause/ Effect",
        "clues": [
          "Because",
          "As a result",
          "consequently"
        ],
        "howItWorks": "The words 'Because', 'As a result' and 'consequently' show what happens because bees carry pollen.",
        "paraSummaryA1": "Bees help trees make fruit. So farmers pay to bring bees to their farms."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "There are several common beliefs about honeybees that are not correct. Not all bees make honey; in fact, most of the thousands of bee species never produce it. Honeybees are not native to the Americas either. European settlers brought them across the Atlantic in the seventeenth century. Bees also cannot see the colour red, although they can see ultraviolet light, which humans cannot. Finally, worker honeybees rarely sting unless their hive is in danger. Their sting cannot be pulled out of human skin, so a bee that stings usually dies.",
        "structure": "Negative Words",
        "clues": [
          "not correct",
          "Not all",
          "never",
          "cannot"
        ],
        "howItWorks": "Negative words like 'not', 'never', 'cannot' and 'rarely' correct wrong ideas about bees.",
        "paraSummaryA1": "Many ideas about bees are wrong. Most bees do not make honey, and bees cannot see red."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "In recent years, the number of honeybees has fallen in many parts of the world. Scientists think that disease, pesticides and the loss of wild flowers are all part of the problem. In some fruit-growing areas of south-west China, workers now climb into pear and apple trees in spring. They carry small brushes and pots of pollen, and they touch each flower by hand, one at a time. It is slow and tiring work, and in the past nobody in these valleys needed to do it.",
        "structure": "Inference",
        "clues": [
          "climb into pear and apple trees",
          "touch each flower by hand",
          "in the past nobody in these valleys needed to do it"
        ],
        "howItWorks": "The reader can infer that there are now too few bees in these areas, so people must do the bees' job.",
        "paraSummaryA1": "There are fewer bees now. In some places in China, people put pollen on flowers by hand."
      }
    ],
    "overallSummaryA1": "A bee drinks nectar and gets pollen on its body. It carries the pollen to other flowers. Bees help trees make fruit. So farmers pay to bring bees to their farms. Many ideas about bees are wrong. Most bees do not make honey, and bees cannot see red. There are fewer bees now. In some places in China, people put pollen on flowers by hand.",
    "keyVocab": [
      {
        "word": "nectar",
        "type": "n.",
        "meaning": "sweet liquid made by flowers",
        "bangla": "ফুলের মধুরস",
        "synonyms": "flower juice, sweet liquid"
      },
      {
        "word": "pollen",
        "type": "n.",
        "meaning": "fine powder that flowers use to make seeds",
        "bangla": "পরাগরেণু",
        "synonyms": "flower dust, spores"
      },
      {
        "word": "hive",
        "type": "n.",
        "meaning": "a home where bees live",
        "bangla": "মৌচাক",
        "synonyms": "beehive, nest, colony"
      },
      {
        "word": "orchard",
        "type": "n.",
        "meaning": "a piece of land with fruit trees",
        "bangla": "ফলের বাগান",
        "synonyms": "fruit garden, grove, plantation"
      },
      {
        "word": "harvest",
        "type": "n.",
        "meaning": "the crop collected from fields or trees",
        "bangla": "ফসল",
        "synonyms": "crop, yield, produce"
      },
      {
        "word": "species",
        "type": "n.",
        "meaning": "a group of similar animals or plants",
        "bangla": "প্রজাতি",
        "synonyms": "kind, type, variety"
      },
      {
        "word": "native",
        "type": "adj.",
        "meaning": "living naturally in a place from the start",
        "bangla": "স্থানীয়, দেশীয়",
        "synonyms": "local, indigenous, original"
      },
      {
        "word": "pesticide",
        "type": "n.",
        "meaning": "a chemical used to kill insects",
        "bangla": "কীটনাশক",
        "synonyms": "insecticide, bug spray, poison"
      }
    ]
  },
  {
    "id": "initial-3",
    "number": 3,
    "band": "BAND 5.5",
    "level": "initial",
    "levelLabel": "Level 1 · Band 5.5",
    "levelColor": "blue",
    "title": "From a Chinese Leaf to a World Drink",
    "topic": "History / Culture",
    "estimatedMinutes": 5,
    "wordCount": 374,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "According to an old Chinese story, tea was discovered around 2737 BC, when a few leaves fell into an emperor's pot of hot water. Nobody knows if this is true, but we do know that the Chinese were drinking tea long ago. By the time of the Tang dynasty, which lasted from 618 to 907, it had become popular across the country. In the eighth century, a writer named Lu Yu produced the first book about tea. Soon afterwards, Japanese monks who had studied in China carried tea seeds home with them.",
        "structure": "Time Words",
        "clues": [
          "around 2737 BC",
          "By the time of",
          "from 618 to 907",
          "In the eighth century"
        ],
        "howItWorks": "Time phrases such as 'around 2737 BC', 'In the eighth century' and 'Soon afterwards' show the early history of tea.",
        "paraSummaryA1": "Tea started in China long ago. Later it went to Japan."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Tea reached Europe in the early 1600s, when Dutch traders began bringing it from Asia. At first, it was extremely expensive. Because it was so costly, only wealthy families could afford to drink it, and they often kept their tea leaves in small locked boxes. In England, tea became fashionable in the 1660s after Catherine of Braganza, the Portuguese wife of King Charles II, made it popular at the royal court. For many years after that, the drink remained a luxury, something that ordinary working people could rarely buy.",
        "structure": "Paraphrase",
        "clues": [
          "extremely expensive",
          "so costly",
          "only wealthy families could afford",
          "remained a luxury"
        ],
        "howItWorks": "The idea that tea was 'extremely expensive' is repeated in other words: 'so costly' and 'a luxury'.",
        "paraSummaryA1": "Tea came to Europe in the 1600s. It cost a lot, so only rich people drank it."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Britain soon wanted more tea than any other European country. However, China sold its tea mainly for silver, and the British did not want to keep paying so much. Therefore, they looked for a way to grow tea themselves. In the 1830s, they started planting tea in Assam, in north-east India, where a local type of the plant already grew. In addition, a Scottish plant collector, Robert Fortune, secretly took tea plants and seeds out of China in the late 1840s. Although these plans took time, India eventually became one of the largest tea producers in the world.",
        "structure": "Linkers",
        "clues": [
          "However",
          "Therefore",
          "In addition",
          "Although"
        ],
        "howItWorks": "Linkers like 'However', 'Therefore', 'In addition' and 'Although' connect the ideas about how Britain began to grow its own tea.",
        "paraSummaryA1": "Britain paid China a lot for tea. So the British started growing tea in India."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Today, tea is the most popular drink in the world after water, and each country drinks tea in its own way. In Britain, tea is usually served with milk. In Morocco, green tea is mixed with fresh mint and plenty of sugar. In Turkey, strong black tea is poured into small glasses, and people may drink tea many times a day. In China, where the story of tea began, people often drink it plain, without milk or sugar. Wherever it is served, a cup of tea is often a sign of welcome to a guest.",
        "structure": "Repetition",
        "clues": [
          "tea",
          "drinks tea",
          "a cup of tea"
        ],
        "howItWorks": "The word 'tea' is repeated in almost every sentence to keep the focus on tea in different countries.",
        "paraSummaryA1": "People drink tea everywhere. Each country has its own way to drink it."
      }
    ],
    "overallSummaryA1": "Tea started in China long ago. Later it went to Japan. Tea came to Europe in the 1600s. It cost a lot, so only rich people drank it. Britain paid China a lot for tea. So the British started growing tea in India. People drink tea everywhere. Each country has its own way to drink it.",
    "keyVocab": [
      {
        "word": "emperor",
        "type": "n.",
        "meaning": "the ruler of an empire",
        "bangla": "সম্রাট",
        "synonyms": "ruler, monarch, king"
      },
      {
        "word": "dynasty",
        "type": "n.",
        "meaning": "a series of rulers from one family",
        "bangla": "রাজবংশ",
        "synonyms": "royal family, house, line"
      },
      {
        "word": "monk",
        "type": "n.",
        "meaning": "a religious man living in a special community",
        "bangla": "ভিক্ষু, সন্ন্যাসী",
        "synonyms": "brother, holy man, friar"
      },
      {
        "word": "trader",
        "type": "n.",
        "meaning": "a person who buys and sells goods",
        "bangla": "ব্যবসায়ী",
        "synonyms": "merchant, dealer, seller"
      },
      {
        "word": "wealthy",
        "type": "adj.",
        "meaning": "having a lot of money",
        "bangla": "ধনী",
        "synonyms": "rich, well-off, prosperous"
      },
      {
        "word": "luxury",
        "type": "n.",
        "meaning": "an expensive thing that is not necessary",
        "bangla": "বিলাসদ্রব্য",
        "synonyms": "extravagance, treat, indulgence"
      },
      {
        "word": "eventually",
        "type": "adv.",
        "meaning": "in the end, after a long time",
        "bangla": "অবশেষে",
        "synonyms": "finally, ultimately, at last"
      },
      {
        "word": "producer",
        "type": "n.",
        "meaning": "a person, company or country that makes goods",
        "bangla": "উৎপাদক",
        "synonyms": "maker, grower, manufacturer"
      }
    ]
  },
  {
    "id": "initial-4",
    "number": 4,
    "band": "BAND 5.5",
    "level": "initial",
    "levelLabel": "Level 1 · Band 5.5",
    "levelColor": "blue",
    "title": "How a Rainbow Is Made",
    "topic": "Science / Weather",
    "estimatedMinutes": 5,
    "wordCount": 367,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "Sunlight looks white, but it is actually a mixture of many colours. A rainbow forms when this light passes through drops of rain in a series of stages. First, a ray of sunlight enters a raindrop. As it moves from air into water, it bends. Then, because each colour bends by a slightly different amount, the white light begins to split into separate colours. Next, the light hits the back of the drop and reflects off it. Finally, it bends again as it leaves the drop, and the colours spread out even more on their way to our eyes.",
        "structure": "Process",
        "clues": [
          "First",
          "Then",
          "Next",
          "Finally"
        ],
        "howItWorks": "The words 'First', 'Then', 'Next' and 'Finally' show the stages of light passing through a raindrop.",
        "paraSummaryA1": "Light goes into a raindrop and bends. It splits into colours and comes out again."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "The colours of a rainbow always appear in the same order. Every main rainbow has red on the outside and violet on the inside, with orange, yellow, green and blue in between. A rainbow is only visible when the sun is behind the viewer and rain is falling in front of them. It always appears directly opposite the sun in the sky. In fact, all the light that forms the bow reaches the viewer's eye at almost exactly the same angle, about 42 degrees, which is why the shape is a perfect curve.",
        "structure": "Extreme Words",
        "clues": [
          "always",
          "Every",
          "only",
          "all"
        ],
        "howItWorks": "Extreme words like 'always', 'every', 'only' and 'all' show the fixed rules that every rainbow follows.",
        "paraSummaryA1": "Rainbow colours are always in the same order. You see a rainbow only with the sun behind you."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Unlike a bridge or a cloud, a rainbow is not a real object in one place. Nobody can walk to the end of it, because it moves as the viewer moves. No two people see exactly the same rainbow either, since the light reaching each person's eyes comes from different raindrops. This is also why a rainbow cannot be touched or photographed from the side. Without rain in the air and sunlight behind you, there is no rainbow at all, however hard you look.",
        "structure": "Negative Words",
        "clues": [
          "not a real object",
          "Nobody",
          "No two people",
          "cannot"
        ],
        "howItWorks": "Negative words like 'not', 'Nobody', 'No two' and 'cannot' explain what a rainbow is not.",
        "paraSummaryA1": "A rainbow is not a thing you can touch. You can never reach its end."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Rainbows are seen most often in the early morning or late afternoon. This is because the sun must be low in the sky. If the sun is higher than about 42 degrees, the bow is below the horizon, so a person on the ground cannot see it. Sometimes a second, fainter rainbow appears above the first. This happens due to light reflecting twice inside each raindrop instead of once. As a result, some light is lost, and the colours of the second bow are weaker and appear in the opposite order.",
        "structure": "Cause/ Effect",
        "clues": [
          "This is because",
          "so",
          "due to",
          "As a result"
        ],
        "howItWorks": "The words 'because', 'due to' and 'As a result' explain why rainbows appear at certain times and why double rainbows look different.",
        "paraSummaryA1": "We see rainbows when the sun is low. A second rainbow is weaker, and its colours are in the other order."
      }
    ],
    "overallSummaryA1": "Light goes into a raindrop and bends. It splits into colours and comes out again. Rainbow colours are always in the same order. You see a rainbow only with the sun behind you. A rainbow is not a thing you can touch. You can never reach its end. We see rainbows when the sun is low. A second rainbow is weaker, and its colours are in the other order.",
    "keyVocab": [
      {
        "word": "mixture",
        "type": "n.",
        "meaning": "a combination of different things",
        "bangla": "মিশ্রণ",
        "synonyms": "blend, combination, mix"
      },
      {
        "word": "ray",
        "type": "n.",
        "meaning": "a narrow line of light",
        "bangla": "রশ্মি",
        "synonyms": "beam, shaft, stream"
      },
      {
        "word": "reflect",
        "type": "v.",
        "meaning": "to send light back from a surface",
        "bangla": "প্রতিফলিত করা",
        "synonyms": "bounce back, mirror, return"
      },
      {
        "word": "visible",
        "type": "adj.",
        "meaning": "able to be seen",
        "bangla": "দৃশ্যমান",
        "synonyms": "seen, noticeable, observable"
      },
      {
        "word": "viewer",
        "type": "n.",
        "meaning": "a person who looks at something",
        "bangla": "দর্শক",
        "synonyms": "observer, watcher, onlooker"
      },
      {
        "word": "angle",
        "type": "n.",
        "meaning": "the space between two lines that meet",
        "bangla": "কোণ",
        "synonyms": "slope, slant, corner"
      },
      {
        "word": "horizon",
        "type": "n.",
        "meaning": "the line where the sky meets the land",
        "bangla": "দিগন্ত",
        "synonyms": "skyline, edge of the sky"
      },
      {
        "word": "faint",
        "type": "adj.",
        "meaning": "not strong or clear",
        "bangla": "অস্পষ্ট, ক্ষীণ",
        "synonyms": "weak, pale, dim"
      }
    ]
  },
  {
    "id": "initial-5",
    "number": 5,
    "band": "BAND 5.5",
    "level": "initial",
    "levelLabel": "Level 1 · Band 5.5",
    "levelColor": "blue",
    "title": "Public Libraries Then and Now",
    "topic": "Society / Education",
    "estimatedMinutes": 5,
    "wordCount": 365,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "For most of history, collections of books belonged to a small group of people. Kings, religious centres and rich families owned libraries, and ordinary people could not use them. Books were also rare because they had to be copied by hand. In the nineteenth century, however, this began to change. In 1850, the British government passed a law that allowed towns to open free public libraries. Later, the American businessman Andrew Carnegie paid for more than 2,500 library buildings around the world, so that anyone could borrow books.",
        "structure": "Shift",
        "clues": [
          "For most of history",
          "however, this began to change"
        ],
        "howItWorks": "The paragraph first describes libraries only for the rich, then 'however, this began to change' turns to free public libraries.",
        "paraSummaryA1": "Long ago, only rich people used libraries. In the 1800s, free libraries opened for everyone."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "A library of a hundred years ago was very different from a modern one. In the past, readers were expected to be completely silent, whereas today many libraries have areas where people can talk and work in groups. Older libraries often kept books behind a desk, unlike modern ones, where visitors can take books freely from open shelves. Libraries today also offer far more than printed books. They are brighter and more relaxed than before, and in many towns they have become more similar to community centres than to quiet reading rooms.",
        "structure": "Comparison",
        "clues": [
          "different from",
          "whereas",
          "unlike",
          "more than"
        ],
        "howItWorks": "Words like 'different from', 'whereas' and 'unlike' compare old libraries with modern ones.",
        "paraSummaryA1": "Old libraries were very quiet. Modern libraries are open, friendly places."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Modern libraries provide a wide range of services. For example, most of them lend e-books and audiobooks that readers can download at home. Many also run activities such as reading groups for children, language classes and help for people who are looking for jobs. Some go even further. For instance, a few libraries now lend tools, musical instruments or even seeds for gardens. Others offer meeting rooms that local groups can book, or quiet spaces where people can study. In this way, a library can serve almost everyone in a town, from small babies to retired people.",
        "structure": "Example or Examples",
        "clues": [
          "For example",
          "such as",
          "For instance"
        ],
        "howItWorks": "The phrases 'For example', 'such as' and 'For instance' give examples of library services.",
        "paraSummaryA1": "Libraries do many things today. They lend e-books and tools and run classes."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Some people say that libraries are no longer needed because everything can now be found online. Yet in many cities, a short line of people forms outside the library before the doors open each morning. Most of them walk straight to the public computers. Some use them to apply for jobs or fill in government forms, and students arrive after school to finish their homework there. In the evenings, the same computers are often busy again until closing time. Not all of these visitors come to borrow books.",
        "structure": "Inference",
        "clues": [
          "a short line of people forms outside the library before the doors open",
          "walk straight to the public computers",
          "Not all of these visitors come to borrow books"
        ],
        "howItWorks": "The reader can infer that many people do not have a computer or internet at home, so libraries are still needed.",
        "paraSummaryA1": "Many people wait for the library to open. They use its computers."
      }
    ],
    "overallSummaryA1": "Long ago, only rich people used libraries. In the 1800s, free libraries opened for everyone. Old libraries were very quiet. Modern libraries are open, friendly places. Libraries do many things today. They lend e-books and tools and run classes. Many people wait for the library to open. They use its computers.",
    "keyVocab": [
      {
        "word": "collection",
        "type": "n.",
        "meaning": "a group of things kept together",
        "bangla": "সংগ্রহ",
        "synonyms": "set, store, assortment"
      },
      {
        "word": "ordinary",
        "type": "adj.",
        "meaning": "normal, not special",
        "bangla": "সাধারণ",
        "synonyms": "common, average, everyday"
      },
      {
        "word": "rare",
        "type": "adj.",
        "meaning": "not common, hard to find",
        "bangla": "দুর্লভ",
        "synonyms": "scarce, uncommon, unusual"
      },
      {
        "word": "borrow",
        "type": "v.",
        "meaning": "to take something and give it back later",
        "bangla": "ধার নেওয়া",
        "synonyms": "take out, loan, use"
      },
      {
        "word": "community",
        "type": "n.",
        "meaning": "people living in the same area",
        "bangla": "সমাজ, সম্প্রদায়",
        "synonyms": "society, neighbourhood, public"
      },
      {
        "word": "a wide range of",
        "type": "phr.",
        "meaning": "many different kinds of",
        "bangla": "বিভিন্ন ধরনের",
        "synonyms": "a variety of, many, diverse"
      },
      {
        "word": "download",
        "type": "v.",
        "meaning": "to copy files from the internet to a device",
        "bangla": "ডাউনলোড করা",
        "synonyms": "transfer, get, copy"
      },
      {
        "word": "apply for",
        "type": "phr.",
        "meaning": "to formally ask for a job or service",
        "bangla": "আবেদন করা",
        "synonyms": "request, seek, put in for"
      }
    ]
  },
  {
    "id": "initial-6",
    "number": 6,
    "band": "BAND 5.5",
    "level": "initial",
    "levelLabel": "Level 1 · Band 5.5",
    "levelColor": "blue",
    "title": "The Great Wall of China",
    "topic": "History / Architecture",
    "estimatedMinutes": 5,
    "wordCount": 351,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "The Great Wall was built over a period of more than two thousand years. As early as the seventh century BC, separate Chinese states built walls of earth to protect their borders. In 221 BC, after Qin Shi Huang united China, he ordered many of these walls to be joined together. Later, during the Han dynasty, the wall was extended far to the west. However, most of the wall that tourists visit today dates from the Ming dynasty, which ruled from 1368 until 1644. During this period, builders used stone and brick.",
        "structure": "Time Words",
        "clues": [
          "As early as the seventh century BC",
          "In 221 BC",
          "Later",
          "from 1368 until 1644"
        ],
        "howItWorks": "Time phrases like 'In 221 BC', 'Later' and 'from 1368 until 1644' show how the wall was built over many centuries.",
        "paraSummaryA1": "People built the wall over 2,000 years. Most of the wall we see today is from the Ming time."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Although we speak of it as one structure, the Great Wall is not a single wall. It is really a collection of many walls, built by different rulers in different places. Some sections run side by side, while others are separated by mountains or deserts. In Chinese, it is often called the 'Ten Thousand Li Wall'. A li is an old unit of distance, but the name was never meant to be exact. It simply suggests that the wall seems endless, as if it goes on forever.",
        "structure": "Paraphrase",
        "clues": [
          "not a single wall",
          "a collection of many walls",
          "seems endless",
          "goes on forever"
        ],
        "howItWorks": "The same ideas are said twice in different words: 'not a single wall' becomes 'a collection of many walls', and 'endless' becomes 'goes on forever'.",
        "paraSummaryA1": "The Great Wall is many walls, not one. Its Chinese name means it is very, very long."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "The wall was built mainly to stop attacks from groups living to the north. However, it did not always succeed. Attackers sometimes found weak points or simply went around the end of a section. Despite this, the wall was useful in other ways. Soldiers on its towers could send warnings by using smoke during the day and fire at night. In addition, the gates allowed officials to control trade and collect taxes from merchants. Therefore, the wall was a system of communication and control as well as a barrier.",
        "structure": "Linkers",
        "clues": [
          "However",
          "Despite this",
          "In addition",
          "Therefore"
        ],
        "howItWorks": "Linkers like 'However', 'Despite this', 'In addition' and 'Therefore' connect ideas about what the wall did.",
        "paraSummaryA1": "The wall did not always stop attacks. But it helped soldiers send messages and control trade."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "The Great Wall is the longest structure ever built by humans. A survey completed in 2012 measured all its branches together at more than 21,000 kilometres. It is often claimed that the wall is the only human-made object that can be seen from the Moon. This is completely false. From that distance, no single building can be seen at all. Even from much closer, in low orbit around the Earth, astronauts have said that the wall is extremely difficult to see without help.",
        "structure": "Extreme Words",
        "clues": [
          "the longest",
          "all",
          "the only",
          "completely false"
        ],
        "howItWorks": "Extreme words like 'the longest', 'the only' and 'completely' describe the wall's size and correct a famous myth.",
        "paraSummaryA1": "The wall is the longest thing people ever built. But you cannot see it from the Moon."
      }
    ],
    "overallSummaryA1": "People built the wall over 2,000 years. Most of the wall we see today is from the Ming time. The Great Wall is many walls, not one. Its Chinese name means it is very, very long. The wall did not always stop attacks. But it helped soldiers send messages and control trade. The wall is the longest thing people ever built. But you cannot see it from the Moon.",
    "keyVocab": [
      {
        "word": "border",
        "type": "n.",
        "meaning": "the line that divides two countries or areas",
        "bangla": "সীমান্ত",
        "synonyms": "boundary, frontier, edge"
      },
      {
        "word": "unite",
        "type": "v.",
        "meaning": "to join together as one",
        "bangla": "একত্রিত করা",
        "synonyms": "join, combine, bring together"
      },
      {
        "word": "extend",
        "type": "v.",
        "meaning": "to make longer or larger",
        "bangla": "প্রসারিত করা",
        "synonyms": "lengthen, expand, stretch"
      },
      {
        "word": "section",
        "type": "n.",
        "meaning": "one part of something",
        "bangla": "অংশ",
        "synonyms": "part, piece, segment"
      },
      {
        "word": "barrier",
        "type": "n.",
        "meaning": "something that stops people from passing",
        "bangla": "প্রতিবন্ধক, বাধা",
        "synonyms": "wall, obstacle, block"
      },
      {
        "word": "merchant",
        "type": "n.",
        "meaning": "a person who buys and sells goods",
        "bangla": "বণিক",
        "synonyms": "trader, dealer, seller"
      },
      {
        "word": "survey",
        "type": "n.",
        "meaning": "a careful study or measurement of an area",
        "bangla": "জরিপ",
        "synonyms": "study, inspection, measurement"
      },
      {
        "word": "orbit",
        "type": "n.",
        "meaning": "the path around a planet in space",
        "bangla": "কক্ষপথ",
        "synonyms": "path, circuit, course"
      }
    ]
  },
  {
    "id": "initial-7",
    "number": 7,
    "band": "BAND 5.5",
    "level": "initial",
    "levelLabel": "Level 1 · Band 5.5",
    "levelColor": "blue",
    "title": "Why Teenagers Sleep Late",
    "topic": "Health / Science",
    "estimatedMinutes": 5,
    "wordCount": 349,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "Parents often complain that teenagers stay up too late at night and then cannot get out of bed in the morning. For a long time, this was seen simply as laziness or a lack of discipline. However, scientists who study sleep now believe there is a more natural explanation. During the teenage years, the body's internal clock changes. Young people do not choose to feel awake at midnight. Their bodies are actually telling them to stay up later, and this pattern often lasts until their early twenties.",
        "structure": "Shift",
        "clues": [
          "For a long time",
          "However",
          "now believe"
        ],
        "howItWorks": "The paragraph starts with the old idea that teenagers are lazy, then 'However' turns to the scientific view.",
        "paraSummaryA1": "People thought teenagers were lazy. Now scientists say their body clock is different."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "This change happens because of a hormone called melatonin, which makes people feel sleepy. In teenagers, the body releases melatonin later in the evening than it does in children or adults. As a result, many teenagers are not tired until eleven o'clock or even later. Doctors say that people of this age need between eight and ten hours of sleep. However, most schools start early, so teenagers have to wake up before their bodies are ready. Consequently, many of them lose sleep every school night.",
        "structure": "Cause/ Effect",
        "clues": [
          "because of",
          "As a result",
          "so",
          "Consequently"
        ],
        "howItWorks": "The words 'because of', 'As a result' and 'Consequently' show the causes and effects of late sleep.",
        "paraSummaryA1": "Teenagers feel sleepy later at night. But school starts early, so they do not sleep enough."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "A tired student is not a good learner. Without enough rest, young people are unable to concentrate for long, and they often cannot remember what they studied the day before. Lack of sleep can also make them unhappy or easily annoyed. Tired drivers are not safe either, and new teenage drivers have little experience to help them. Sadly, many teenagers never catch up on the sleep they lose during the week, even if they sleep late at weekends.",
        "structure": "Negative Words",
        "clues": [
          "not a good learner",
          "Without",
          "unable",
          "cannot"
        ],
        "howItWorks": "Negative words like 'not', 'Without', 'unable', 'cannot' and 'never' show the problems caused by too little sleep.",
        "paraSummaryA1": "Tired students cannot learn well. They may feel sad, and driving is not safe."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "For these reasons, some schools have decided to change their timetables to protect students' sleep. In 2019, the US state of California passed a law that stopped most public high schools from starting classes before 8:30 in the morning. Supporters hope that later start times will give students more sleep and better marks. Experts also advise teenagers to protect their sleep at home. Phones and computers give off a bright light that can delay sleep, so it is better to switch them off an hour before going to sleep. A regular sleep routine, even at weekends, can also help.",
        "structure": "Repetition",
        "clues": [
          "sleep",
          "protect",
          "students' sleep",
          "going to sleep"
        ],
        "howItWorks": "The word 'sleep' and the idea of protecting it are repeated many times to keep the focus on getting enough sleep.",
        "paraSummaryA1": "Some schools now start later. Teenagers should turn off phones before bed and sleep at the same time."
      }
    ],
    "overallSummaryA1": "People thought teenagers were lazy. Now scientists say their body clock is different. Teenagers feel sleepy later at night. But school starts early, so they do not sleep enough. Tired students cannot learn well. They may feel sad, and driving is not safe. Some schools now start later. Teenagers should turn off phones before bed and sleep at the same time.",
    "keyVocab": [
      {
        "word": "complain",
        "type": "v.",
        "meaning": "to say you are unhappy about something",
        "bangla": "অভিযোগ করা",
        "synonyms": "grumble, protest, moan"
      },
      {
        "word": "discipline",
        "type": "n.",
        "meaning": "control of your own behaviour",
        "bangla": "শৃঙ্খলা",
        "synonyms": "self-control, order, control"
      },
      {
        "word": "internal",
        "type": "adj.",
        "meaning": "inside the body or a thing",
        "bangla": "অভ্যন্তরীণ",
        "synonyms": "inner, inside, interior"
      },
      {
        "word": "hormone",
        "type": "n.",
        "meaning": "a chemical in the body that controls changes",
        "bangla": "হরমোন",
        "synonyms": "body chemical, secretion"
      },
      {
        "word": "release",
        "type": "v.",
        "meaning": "to let something go out",
        "bangla": "নিঃসরণ করা, ছেড়ে দেওয়া",
        "synonyms": "let out, produce, give off"
      },
      {
        "word": "concentrate",
        "type": "v.",
        "meaning": "to give all your attention to something",
        "bangla": "মনোযোগ দেওয়া",
        "synonyms": "focus, pay attention, think"
      },
      {
        "word": "delay",
        "type": "v.",
        "meaning": "to make something happen later",
        "bangla": "বিলম্বিত করা",
        "synonyms": "postpone, hold up, put off"
      },
      {
        "word": "routine",
        "type": "n.",
        "meaning": "a usual way of doing things every day",
        "bangla": "দৈনন্দিন নিয়ম",
        "synonyms": "habit, schedule, pattern"
      }
    ]
  },
  {
    "id": "initial-8",
    "number": 8,
    "band": "BAND 5.5",
    "level": "initial",
    "levelLabel": "Level 1 · Band 5.5",
    "levelColor": "blue",
    "title": "A Second Life for Plastic Bottles",
    "topic": "Environment",
    "estimatedMinutes": 5,
    "wordCount": 348,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "Plastic bottles are light, cheap and strong, so they are used all over the world for water and soft drinks. However, these same qualities create a serious problem. Although most bottles can be recycled, a large number are thrown away after one use. Moreover, plastic takes hundreds of years to break down. Therefore, bottles that are not recycled often end up in landfill sites, rivers and the sea. In addition, making new plastic uses oil, which is a limited resource that will not last for ever.",
        "structure": "Linkers",
        "clues": [
          "However",
          "Although",
          "Moreover",
          "Therefore"
        ],
        "howItWorks": "Linkers such as 'However', 'Although', 'Moreover' and 'Therefore' connect the good and bad points of plastic bottles.",
        "paraSummaryA1": "Plastic bottles are useful. But many are thrown away and stay in nature for a very long time."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Most drinks bottles are made of a plastic called PET, which can be recycled in several stages. First, the used bottles are collected from homes, shops and public bins. Next, at a recycling plant, they are sorted by type and colour, often by machines. After that, the bottles are washed carefully, and their labels and caps are removed. They are then cut into small pieces known as flakes. These flakes are melted and formed into tiny pellets. Finally, factories buy the pellets and use them to make new products.",
        "structure": "Process",
        "clues": [
          "First",
          "Next",
          "After that",
          "then"
        ],
        "howItWorks": "The words 'First', 'Next', 'After that' and 'Finally' show the steps in recycling a bottle.",
        "paraSummaryA1": "Old bottles are collected, cleaned and cut into small pieces. Then they are melted and used again."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Recycled PET can be turned into a surprising number of things. For example, it is often spun into polyester fibre, which is used to make clothing. Warm fleece jackets, for instance, can be made from recycled bottles. Several large sportswear companies have produced football shirts and running shoes partly from this material. Other products, such as carpets, sleeping bags and the stuffing inside cushions, can also contain old bottles. In some cases, the plastic is even made into new drinks bottles.",
        "structure": "Example or Examples",
        "clues": [
          "For example",
          "for instance",
          "such as",
          "In some cases"
        ],
        "howItWorks": "The phrases 'For example', 'for instance' and 'such as' give examples of things made from recycled bottles.",
        "paraSummaryA1": "Recycled plastic can become clothes, shoes, carpets and new bottles."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Countries deal with bottles in different ways. In Germany, shoppers pay a small extra charge, known as a deposit, when they buy most drinks in plastic bottles. They get this money back when they return the empty bottle to a shop, where a machine accepts it. Empty bottles are rarely seen lying in German streets or parks for long. In fact, some people walk around parks and stations collecting bottles that others have left behind, and then take them to the shops. A similar system now exists in several other European countries.",
        "structure": "Inference",
        "clues": [
          "get this money back",
          "rarely seen lying in German streets",
          "some people walk around parks and stations collecting bottles"
        ],
        "howItWorks": "The reader can infer that the deposit system makes people return their bottles instead of throwing them away.",
        "paraSummaryA1": "In Germany, people pay a little money for a bottle. They get it back when they return the bottle."
      }
    ],
    "overallSummaryA1": "Plastic bottles are useful. But many are thrown away and stay in nature for a very long time. Old bottles are collected, cleaned and cut into small pieces. Then they are melted and used again. Recycled plastic can become clothes, shoes, carpets and new bottles. In Germany, people pay a little money for a bottle. They get it back when they return the bottle.",
    "keyVocab": [
      {
        "word": "quality",
        "type": "n.",
        "meaning": "a feature or characteristic of something",
        "bangla": "গুণ, বৈশিষ্ট্য",
        "synonyms": "feature, property, characteristic"
      },
      {
        "word": "recycle",
        "type": "v.",
        "meaning": "to treat used things so they can be used again",
        "bangla": "পুনর্ব্যবহার করা",
        "synonyms": "reuse, reprocess, recover"
      },
      {
        "word": "landfill",
        "type": "n.",
        "meaning": "a place where rubbish is buried",
        "bangla": "ময়লা ফেলার ভাগাড়",
        "synonyms": "dump, tip, rubbish site"
      },
      {
        "word": "resource",
        "type": "n.",
        "meaning": "a useful material that a country has",
        "bangla": "সম্পদ",
        "synonyms": "supply, material, asset"
      },
      {
        "word": "sort",
        "type": "v.",
        "meaning": "to put things into groups by type",
        "bangla": "বাছাই করা",
        "synonyms": "separate, arrange, classify"
      },
      {
        "word": "melt",
        "type": "v.",
        "meaning": "to turn from solid to liquid by heat",
        "bangla": "গলানো",
        "synonyms": "heat, liquefy, dissolve"
      },
      {
        "word": "fibre",
        "type": "n.",
        "meaning": "a thin thread used to make cloth",
        "bangla": "আঁশ, তন্তু",
        "synonyms": "thread, strand, filament"
      },
      {
        "word": "deposit",
        "type": "n.",
        "meaning": "money paid that you get back later",
        "bangla": "জামানত",
        "synonyms": "security, down payment, bond"
      }
    ]
  },
  {
    "id": "initial-9",
    "number": 9,
    "band": "BAND 5.5",
    "level": "initial",
    "levelLabel": "Level 1 · Band 5.5",
    "levelColor": "blue",
    "title": "The Olympic Games, Old and New",
    "topic": "History / Sport",
    "estimatedMinutes": 5,
    "wordCount": 364,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "The Olympic Games began in ancient Greece, at a place called Olympia. According to tradition, the first Games were held there in 776 BC. Olympia was not a city but a holy site, and its most important building was a great temple to Zeus, the king of the Greek gods. The Games were part of a religious festival in honour of Zeus, and athletes made offerings to the god before competing. Every four years, people travelled to Olympia from all over the Greek world to watch the Games and to honour Zeus.",
        "structure": "Repetition",
        "clues": [
          "Olympia",
          "Zeus",
          "the Games",
          "honour"
        ],
        "howItWorks": "The words 'Olympia', 'Zeus' and 'the Games' are repeated to link the Games with the place and the god.",
        "paraSummaryA1": "The first Olympic Games were in Olympia, Greece. They were a festival for the god Zeus."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "The ancient Games followed strict rules. Only free men who spoke Greek were allowed to compete, so slaves and foreigners were completely excluded. Married women could not even watch the events. All the athletes competed without clothes. There was only one winner in each event, and no prizes were given for second or third place. The prize itself was simple: a crown made of olive leaves cut from a sacred tree. Even so, every winner returned home as a hero, and some cities gave their champions free meals for the rest of their lives.",
        "structure": "Extreme Words",
        "clues": [
          "Only",
          "completely",
          "All",
          "only one winner"
        ],
        "howItWorks": "Extreme words like 'Only', 'completely', 'All' and 'every' show how strict the rules of the ancient Games were.",
        "paraSummaryA1": "Only Greek men could take part in the old Games. The winner got a crown of olive leaves."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "The ancient Games continued for more than a thousand years. Then, near the end of the fourth century AD, they came to an end. Many historians believe the Roman emperor Theodosius I stopped them because they were linked to the old gods. For about fifteen centuries, there were no Olympics at all. In the 1890s, a French teacher, Pierre de Coubertin, decided to bring the Games back. His idea became reality in 1896, when the first modern Olympics took place in Athens. The ancient festival had been reborn.",
        "structure": "Paraphrase",
        "clues": [
          "came to an end",
          "stopped them",
          "bring the Games back",
          "had been reborn"
        ],
        "howItWorks": "The ending of the Games is said in two ways, 'came to an end' and 'stopped them', and their return as 'bring the Games back' and 'reborn'.",
        "paraSummaryA1": "The old Games ended about 1,600 years ago. A Frenchman started them again in 1896."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Today's Olympics are much larger than the ancient Games. In Olympia, there were only a few events, such as running, wrestling and chariot racing, whereas the modern Summer Games include more than three hundred. The ancient Games were for Greeks alone. In contrast, athletes now come from over two hundred countries. Unlike ancient women, modern women have competed since 1900, and today the numbers of male and female athletes are almost equal. Like the athletes of Olympia, however, modern champions still compete for glory as much as for any prize.",
        "structure": "Comparison",
        "clues": [
          "much larger than",
          "whereas",
          "In contrast",
          "Unlike"
        ],
        "howItWorks": "Words like 'larger than', 'whereas', 'In contrast' and 'Unlike' compare the ancient and modern Games.",
        "paraSummaryA1": "The modern Olympics are much bigger. Women and people from many countries can take part."
      }
    ],
    "overallSummaryA1": "The first Olympic Games were in Olympia, Greece. They were a festival for the god Zeus. Only Greek men could take part in the old Games. The winner got a crown of olive leaves. The old Games ended about 1,600 years ago. A Frenchman started them again in 1896. The modern Olympics are much bigger. Women and people from many countries can take part.",
    "keyVocab": [
      {
        "word": "ancient",
        "type": "adj.",
        "meaning": "very old, from a long time ago",
        "bangla": "প্রাচীন",
        "synonyms": "old, early, historic"
      },
      {
        "word": "holy",
        "type": "adj.",
        "meaning": "connected with God or religion",
        "bangla": "পবিত্র",
        "synonyms": "sacred, religious, blessed"
      },
      {
        "word": "in honour of",
        "type": "phr.",
        "meaning": "to show respect for someone",
        "bangla": "সম্মানে",
        "synonyms": "in tribute to, to celebrate, respecting"
      },
      {
        "word": "offering",
        "type": "n.",
        "meaning": "a gift given to a god",
        "bangla": "নৈবেদ্য, উৎসর্গ",
        "synonyms": "gift, sacrifice, present"
      },
      {
        "word": "exclude",
        "type": "v.",
        "meaning": "to not allow someone to take part",
        "bangla": "বাদ দেওয়া",
        "synonyms": "keep out, ban, leave out"
      },
      {
        "word": "crown",
        "type": "n.",
        "meaning": "a ring worn on the head as an honour",
        "bangla": "মুকুট",
        "synonyms": "wreath, garland, circlet"
      },
      {
        "word": "tradition",
        "type": "n.",
        "meaning": "a belief or custom passed down over time",
        "bangla": "ঐতিহ্য",
        "synonyms": "custom, convention, practice"
      },
      {
        "word": "glory",
        "type": "n.",
        "meaning": "great honour and fame",
        "bangla": "গৌরব",
        "synonyms": "fame, honour, praise"
      }
    ]
  },
  {
    "id": "initial-10",
    "number": 10,
    "band": "BAND 5.5",
    "level": "initial",
    "levelLabel": "Level 1 · Band 5.5",
    "levelColor": "blue",
    "title": "Camels: Built for the Desert",
    "topic": "Nature / Animals",
    "estimatedMinutes": 5,
    "wordCount": 350,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "There are two main types of camel, and they are easy to tell apart. The dromedary has one hump, whereas the Bactrian camel has two. Dromedaries live mainly in the hot deserts of the Middle East and North Africa. In contrast, Bactrian camels come from Central Asia, where deserts such as the Gobi are hot in summer but extremely cold in winter. As a result, Bactrian camels grow a thicker coat than dromedaries. They are also generally heavier and shorter, while dromedaries have longer legs.",
        "structure": "Comparison",
        "clues": [
          "whereas",
          "In contrast",
          "thicker",
          "heavier and shorter"
        ],
        "howItWorks": "Words like 'whereas', 'In contrast' and '-er' forms compare dromedaries with Bactrian camels.",
        "paraSummaryA1": "One kind of camel has one hump, and the other has two. They live in different deserts."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Many people think that a camel's hump is full of water, but this is completely wrong. The hump contains only fat, which the camel can use for energy when food is scarce. In fact, almost every part of a camel's body helps it survive in the desert. Its nostrils can close entirely to keep out blowing sand. It has two rows of extremely long eyelashes. Its wide, soft feet never sink deep into the sand. Few other large animals can live in such dry places.",
        "structure": "Extreme Words",
        "clues": [
          "completely wrong",
          "only",
          "every",
          "entirely"
        ],
        "howItWorks": "Extreme words like 'completely', 'only', 'every', 'entirely' and 'never' show how perfectly the camel suits the desert.",
        "paraSummaryA1": "A camel's hump has fat, not water. Its whole body is made for desert life."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Camels can go for many days without drinking because their bodies lose very little water. Since their body temperature can rise by several degrees during the day, they do not need to sweat until it gets very hot. As a result, they save water that other animals would lose. Their fat is stored in the hump rather than all over the body, so heat can escape easily from the rest of their skin. When they finally find water, they can drink a huge amount very quickly. Consequently, they recover from thirst much faster than most other animals.",
        "structure": "Cause/ Effect",
        "clues": [
          "because",
          "Since",
          "As a result",
          "so"
        ],
        "howItWorks": "The words 'because', 'Since', 'As a result' and 'Consequently' explain why camels need so little water.",
        "paraSummaryA1": "Camels lose very little water. So they can live many days without drinking."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "For thousands of years, people in desert regions have depended on camels. Camels carried traders and their goods across the Sahara and along the old Silk Road, which is why the camel is often called the 'ship of the desert'. Camels also provide milk, meat and wool, and their dried dung can be burned as fuel. Even today, in parts of Africa and Asia, families keep camels for these reasons. For many desert people, a family's camels are a sign of its wealth.",
        "structure": "Repetition",
        "clues": [
          "camels",
          "Camels carried",
          "Camels also provide",
          "the camel"
        ],
        "howItWorks": "The word 'camels' is repeated in almost every sentence to show how important camels are to desert people.",
        "paraSummaryA1": "Desert people use camels for travel, food and wool. Camels are very important to them."
      }
    ],
    "overallSummaryA1": "One kind of camel has one hump, and the other has two. They live in different deserts. A camel's hump has fat, not water. Its whole body is made for desert life. Camels lose very little water. So they can live many days without drinking. Desert people use camels for travel, food and wool. Camels are very important to them.",
    "keyVocab": [
      {
        "word": "hump",
        "type": "n.",
        "meaning": "a round lump on a camel's back",
        "bangla": "কুঁজ",
        "synonyms": "lump, bump, mound"
      },
      {
        "word": "tell apart",
        "type": "phr.",
        "meaning": "to see the difference between two things",
        "bangla": "পার্থক্য করা",
        "synonyms": "distinguish, differentiate, separate"
      },
      {
        "word": "scarce",
        "type": "adj.",
        "meaning": "not enough, difficult to find",
        "bangla": "দুর্লভ, অপ্রতুল",
        "synonyms": "rare, in short supply, limited"
      },
      {
        "word": "survive",
        "type": "v.",
        "meaning": "to stay alive in difficult conditions",
        "bangla": "টিকে থাকা",
        "synonyms": "live, last, endure"
      },
      {
        "word": "nostril",
        "type": "n.",
        "meaning": "one of the two holes in the nose",
        "bangla": "নাসারন্ধ্র",
        "synonyms": "nose opening, nasal passage"
      },
      {
        "word": "sweat",
        "type": "v.",
        "meaning": "to lose water through the skin when hot",
        "bangla": "ঘামা",
        "synonyms": "perspire, drip, glow"
      },
      {
        "word": "recover",
        "type": "v.",
        "meaning": "to return to a normal, healthy state",
        "bangla": "সেরে ওঠা",
        "synonyms": "get better, heal, bounce back"
      },
      {
        "word": "depend on",
        "type": "phr.",
        "meaning": "to need someone or something for support",
        "bangla": "নির্ভর করা",
        "synonyms": "rely on, count on, need"
      }
    ]
  },
  {
    "id": "easy-11",
    "number": 11,
    "band": "BAND 6-6.5",
    "level": "easy",
    "levelLabel": "Level 2 · Band 6–6.5",
    "levelColor": "green",
    "title": "Gardens Above the Streets",
    "topic": "Environment / Urban Life",
    "estimatedMinutes": 5,
    "wordCount": 355,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "Large cities are often several degrees warmer than the countryside around them. This happens because roads, roofs and walls absorb sunlight during the day and release the heat slowly at night. Green roofs can reduce this effect. Soil and leaves take in much of the sun's energy, and plants also lose water through their leaves, which cools the air. As a result, the rooms below a planted roof stay cooler in summer, so owners need less air conditioning. Soil also soaks up rainwater, and this leads to less pressure on city drains during heavy storms.",
        "structure": "Cause/ Effect",
        "clues": [
          "because",
          "As a result",
          "so",
          "leads to"
        ],
        "howItWorks": "The words 'because', 'as a result', 'so' and 'leads to' show why green roofs cool buildings and help drains.",
        "paraSummaryA1": "Cities are hot. Plants on roofs make buildings cooler and hold rainwater."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Rooftop gardens now come in many forms and sizes. Some are commercial farms. For example, Brooklyn Grange in New York grows vegetables on large roofs and sells them to local restaurants. Others are small and personal. In Dhaka, for instance, many families grow crops such as tomatoes, chillies, gourds and spinach in tubs and old paint buckets on their flat roofs. Singapore is a case in point at the national level, since its government has encouraged greenery on tall buildings for many years through grants and planning rules.",
        "structure": "Example or Examples",
        "clues": [
          "For example",
          "for instance",
          "such as",
          "a case in point"
        ],
        "howItWorks": "The phrases 'for example', 'for instance', 'such as' and 'a case in point' introduce real rooftop gardens in different places.",
        "paraSummaryA1": "There are big and small roof gardens. New York, Dhaka and Singapore have them."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "However, a garden on a roof is harder to build than one on the ground. Wet soil is heavy, and therefore an engineer must first check that the building can carry the extra load. Moreover, the roof needs a waterproof layer so that roots and water do not damage it. Although watering seems simple, plants on an exposed roof dry out quickly in strong sun and wind. In addition, carrying soil, tools and harvests up several flights of stairs can be tiring for gardeners in older buildings without lifts.",
        "structure": "Linkers",
        "clues": [
          "However",
          "therefore",
          "Moreover",
          "Although"
        ],
        "howItWorks": "Linkers like 'however', 'moreover', 'although' and 'in addition' connect the problems of roof gardens.",
        "paraSummaryA1": "Roof gardens have problems. Soil is heavy, roofs need protection and plants dry fast."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "On many streets, a single planted roof is soon followed by others on nearby buildings. People who started with three or four pots are now giving seeds and cuttings to their neighbours and answering questions about which plants grow best in the heat. Some city governments have begun offering tax reductions or free training to residents who turn their roofs green. Plant nurseries in these areas also find that lightweight containers and bags of potting soil sell out faster than they used to.",
        "structure": "Inference",
        "clues": [
          "a single planted roof is soon followed by others",
          "giving seeds and cuttings to their neighbours",
          "sell out faster than they used to"
        ],
        "howItWorks": "The paragraph does not say it directly, but the reader can infer that rooftop gardening is spreading and becoming more popular.",
        "paraSummaryA1": "More people start roof gardens. Shops sell more pots and soil."
      }
    ],
    "overallSummaryA1": "Cities are hot. Plants on roofs make buildings cooler and hold rainwater. There are big and small roof gardens. New York, Dhaka and Singapore have them. Roof gardens have problems. Soil is heavy, roofs need protection and plants dry fast. More people start roof gardens. Shops sell more pots and soil.",
    "keyVocab": [
      {
        "word": "absorb",
        "type": "v.",
        "meaning": "to take in heat, light or liquid",
        "bangla": "শোষণ করা",
        "synonyms": "soak up, take in, draw in"
      },
      {
        "word": "commercial",
        "type": "adj.",
        "meaning": "done mainly to make money",
        "bangla": "বাণিজ্যিক",
        "synonyms": "business, profit-making, trading"
      },
      {
        "word": "greenery",
        "type": "n.",
        "meaning": "green plants and leaves",
        "bangla": "সবুজ গাছপালা",
        "synonyms": "vegetation, foliage, plants"
      },
      {
        "word": "load",
        "type": "n.",
        "meaning": "the weight that something carries",
        "bangla": "ভার, বোঝা",
        "synonyms": "weight, burden, pressure"
      },
      {
        "word": "waterproof",
        "type": "adj.",
        "meaning": "not letting water pass through",
        "bangla": "জলরোধী",
        "synonyms": "watertight, water-resistant"
      },
      {
        "word": "exposed",
        "type": "adj.",
        "meaning": "not protected from sun, wind or rain",
        "bangla": "অরক্ষিত, খোলা",
        "synonyms": "unprotected, unsheltered, open"
      },
      {
        "word": "cutting",
        "type": "n.",
        "meaning": "a piece cut from a plant to grow again",
        "bangla": "গাছের কলম",
        "synonyms": "slip, shoot, clipping"
      },
      {
        "word": "nursery",
        "type": "n.",
        "meaning": "a place where young plants are grown and sold",
        "bangla": "চারাগাছের নার্সারি",
        "synonyms": "garden centre, plant shop"
      }
    ]
  },
  {
    "id": "easy-12",
    "number": 12,
    "band": "BAND 6-6.5",
    "level": "easy",
    "levelLabel": "Level 2 · Band 6–6.5",
    "levelColor": "green",
    "title": "Reefs in Hot Water",
    "topic": "Environment / Marine Science",
    "estimatedMinutes": 5,
    "wordCount": 361,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "A coral reef may look like rock, but it is built by tiny animals called polyps. The process begins when a free-swimming coral larva drifts through the sea. First, it attaches itself to a hard surface, such as an old rock. Then it changes into a polyp and starts to build a hard skeleton of calcium carbonate around its soft body. Next, the polyp divides again and again, creating a colony of identical copies. Finally, over hundreds or thousands of years, new colonies grow on top of old skeletons and slowly form a reef.",
        "structure": "Process",
        "clues": [
          "The process begins",
          "First",
          "Then",
          "Next"
        ],
        "howItWorks": "The words 'first', 'then', 'next' and 'finally' show the stages of how a coral reef is built.",
        "paraSummaryA1": "Tiny animals build coral reefs. They grow step by step over many years."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Reefs cover less than one per cent of the ocean floor, yet they are among the most crowded places on Earth. Scientists estimate that roughly a quarter of all marine species depend on them at some stage of their lives. The Great Barrier Reef off Australia, the largest reef system in the world, stretches for more than 2,000 kilometres. Almost every crack and cave in a reef gives shelter to fish, crabs or worms. Some small island communities rely almost entirely on reef fish for their food and income.",
        "structure": "Extreme Words",
        "clues": [
          "the most",
          "all",
          "the largest",
          "every"
        ],
        "howItWorks": "Extreme words such as 'the most', 'all', 'the largest' and 'every' show how important and rich reefs are.",
        "paraSummaryA1": "Reefs are small but very full of life. Many people need reef fish."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Corals get their bright colours, and most of their food, from tiny algae that live inside their tissues. This partnership works well only within a narrow range of temperatures. When the water stays too warm for several weeks, the corals become stressed and push the algae out. As a result, their white skeletons show through their clear tissue, which is why the process is called bleaching. A bleached coral is not dead, but it is starving. If the heat continues, many corals die because they cannot feed themselves for long.",
        "structure": "Cause/ Effect",
        "clues": [
          "When the water stays too warm",
          "As a result",
          "which is why",
          "because"
        ],
        "howItWorks": "The phrases 'as a result', 'which is why' and 'because' explain how warm water causes bleaching and death.",
        "paraSummaryA1": "Warm water makes corals lose their algae. They turn white and can die."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "For many years, bleaching was seen as a rare and local event. Since the 1980s, however, it has become far more common, and recent global events have damaged reefs in every major ocean. Rising sea temperatures caused by climate change are the main reason. Yet the picture is not completely hopeless. Corals can recover if the water cools quickly enough, and some damaged reefs have shown clear signs of regrowth within a decade or so. Scientists are also testing ways to breed corals that cope better with heat.",
        "structure": "Shift",
        "clues": [
          "For many years",
          "however",
          "Yet"
        ],
        "howItWorks": "The paragraph starts with an old view, then 'however' and 'yet' turn it to new problems and new hope.",
        "paraSummaryA1": "Bleaching was rare, but now it is common. Some reefs can grow back."
      }
    ],
    "overallSummaryA1": "Tiny animals build coral reefs. They grow step by step over many years. Reefs are small but very full of life. Many people need reef fish. Warm water makes corals lose their algae. They turn white and can die. Bleaching was rare, but now it is common. Some reefs can grow back.",
    "keyVocab": [
      {
        "word": "drift",
        "type": "v.",
        "meaning": "to move slowly, carried by water or air",
        "bangla": "ভেসে বেড়ানো",
        "synonyms": "float, glide, wander"
      },
      {
        "word": "attach",
        "type": "v.",
        "meaning": "to fix or join to something",
        "bangla": "সংযুক্ত করা, লেগে থাকা",
        "synonyms": "fix, fasten, stick"
      },
      {
        "word": "colony",
        "type": "n.",
        "meaning": "a group of animals living together",
        "bangla": "দলবদ্ধ বসতি, উপনিবেশ",
        "synonyms": "group, community, cluster"
      },
      {
        "word": "estimate",
        "type": "v.",
        "meaning": "to guess a number using available information",
        "bangla": "আনুমানিক হিসাব করা",
        "synonyms": "calculate, judge, reckon"
      },
      {
        "word": "shelter",
        "type": "n.",
        "meaning": "a place that gives protection",
        "bangla": "আশ্রয়",
        "synonyms": "protection, refuge, cover"
      },
      {
        "word": "tissue",
        "type": "n.",
        "meaning": "the material animal or plant bodies are made of",
        "bangla": "দেহকলা",
        "synonyms": "flesh, cells, matter"
      },
      {
        "word": "starve",
        "type": "v.",
        "meaning": "to suffer or die from lack of food",
        "bangla": "অনাহারে থাকা",
        "synonyms": "go hungry, famish"
      },
      {
        "word": "recover",
        "type": "v.",
        "meaning": "to return to a healthy state",
        "bangla": "সেরে ওঠা",
        "synonyms": "heal, revive, bounce back"
      }
    ]
  },
  {
    "id": "easy-13",
    "number": 13,
    "band": "BAND 6-6.5",
    "level": "easy",
    "levelLabel": "Level 2 · Band 6–6.5",
    "levelColor": "green",
    "title": "Promises Printed on Paper",
    "topic": "History / Economics",
    "estimatedMinutes": 5,
    "wordCount": 360,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "Paper money first appeared in China. In the 9th century, during the Tang dynasty, merchants began using paper certificates, sometimes called 'flying money', so that they did not have to carry heavy strings of coins over long distances. Later, in the early 11th century, the Song government took control of these notes and issued the first official paper currency. By the late 13th century, when the Venetian traveller Marco Polo visited China, paper money was in everyday use there. Europe was much slower: the first European banknotes were not printed until 1661, in Sweden.",
        "structure": "Time Words",
        "clues": [
          "In the 9th century",
          "Later",
          "By the late 13th century",
          "until 1661"
        ],
        "howItWorks": "Time phrases like 'in the 9th century', 'later' and 'until 1661' show the order in which paper money developed.",
        "paraSummaryA1": "Paper money started in China long ago. Europe used it much later."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Paper had clear advantages over metal. A bundle of notes was much lighter than the same value in coins, and it was easier to hide and to carry. Unlike a gold or silver coin, however, a note had almost no value as an object. A coin could be melted down and sold, whereas a piece of paper could only be burned. Paper was also cheaper to produce than metal, so rulers could make a great deal of it. This difference made paper money more convenient but also more risky than the coins it replaced.",
        "structure": "Comparison",
        "clues": [
          "much lighter than",
          "Unlike",
          "whereas",
          "cheaper to produce than"
        ],
        "howItWorks": "Words like 'lighter than', 'unlike' and 'whereas' compare paper notes with metal coins.",
        "paraSummaryA1": "Paper money is light and easy to carry. But the paper itself has no value."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "The value of a banknote depends on trust. People accept a note because they have confidence that others will accept it too. When governments print too much money, this belief can disappear. Germany in 1923 is a famous case: the state produced enormous quantities of notes, and prices rose so fast that the currency soon became almost worthless. Some workers were paid twice a day so that they could spend their wages before they lost their value. Once faith in money has gone, it is very hard to restore.",
        "structure": "Paraphrase",
        "clues": [
          "trust",
          "confidence",
          "faith",
          "print too much money"
        ],
        "howItWorks": "The idea of 'trust' is repeated as 'confidence' and 'faith', and 'print too much money' becomes 'produced enormous quantities of notes'.",
        "paraSummaryA1": "Money works when people trust it. In Germany in 1923, money lost its value."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Today, the paper note faces a new rival. In Sweden, the country that printed Europe's first banknotes, many cafés and shops display signs saying they do not accept cash, and some bank branches no longer keep any notes at all. In Bangladesh, a street vendor selling tea or fruit may simply show customers a mobile payment number written on a small piece of card. Meanwhile, children in many cities are growing up watching their parents pay for almost everything by tapping a phone.",
        "structure": "Inference",
        "clues": [
          "do not accept cash",
          "no longer keep any notes",
          "a mobile payment number",
          "by tapping a phone"
        ],
        "howItWorks": "The writer never says it directly, but the reader can infer that paper money is becoming less important.",
        "paraSummaryA1": "Many people now pay with phones. Some shops do not take cash."
      }
    ],
    "overallSummaryA1": "Paper money started in China long ago. Europe used it much later. Paper money is light and easy to carry. But the paper itself has no value. Money works when people trust it. In Germany in 1923, money lost its value. Many people now pay with phones. Some shops do not take cash.",
    "keyVocab": [
      {
        "word": "merchant",
        "type": "n.",
        "meaning": "a person who buys and sells goods",
        "bangla": "বণিক",
        "synonyms": "trader, dealer, businessman"
      },
      {
        "word": "certificate",
        "type": "n.",
        "meaning": "an official paper that proves something",
        "bangla": "সনদ, প্রত্যয়নপত্র",
        "synonyms": "document, record, voucher"
      },
      {
        "word": "issue",
        "type": "v.",
        "meaning": "to officially produce and give out",
        "bangla": "জারি করা, প্রচলন করা",
        "synonyms": "release, distribute, put out"
      },
      {
        "word": "currency",
        "type": "n.",
        "meaning": "the money used in a country",
        "bangla": "মুদ্রা",
        "synonyms": "money, cash, legal tender"
      },
      {
        "word": "convenient",
        "type": "adj.",
        "meaning": "easy to use and suitable",
        "bangla": "সুবিধাজনক",
        "synonyms": "handy, practical, easy"
      },
      {
        "word": "worthless",
        "type": "adj.",
        "meaning": "having no value",
        "bangla": "মূল্যহীন",
        "synonyms": "valueless, useless"
      },
      {
        "word": "restore",
        "type": "v.",
        "meaning": "to bring back to an earlier state",
        "bangla": "পুনরুদ্ধার করা",
        "synonyms": "bring back, rebuild, renew"
      },
      {
        "word": "vendor",
        "type": "n.",
        "meaning": "a person who sells things, often outdoors",
        "bangla": "বিক্রেতা, ফেরিওয়ালা",
        "synonyms": "seller, trader, hawker"
      }
    ]
  },
  {
    "id": "easy-14",
    "number": 14,
    "band": "BAND 6-6.5",
    "level": "easy",
    "levelLabel": "Level 2 · Band 6–6.5",
    "levelColor": "green",
    "title": "Finding the Way Home",
    "topic": "Biology / Animal Behaviour",
    "estimatedMinutes": 5,
    "wordCount": 356,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "For a long time, people in Europe could not explain why swallows and storks vanished each autumn. Some believed that small birds spent the winter asleep in the mud at the bottom of ponds. In 1822, however, a white stork was shot in a German village with an African spear stuck in its neck. The bird had clearly flown back from Africa carrying the weapon. After this, the old ideas began to fade, and scientists accepted that many birds travel thousands of kilometres every year.",
        "structure": "Shift",
        "clues": [
          "For a long time",
          "Some believed",
          "however",
          "the old ideas began to fade"
        ],
        "howItWorks": "The paragraph starts with an old belief, then 'however' turns to new evidence that changed people's minds.",
        "paraSummaryA1": "People once thought birds slept in mud in winter. A stork with an African spear proved birds fly far."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "A long journey requires careful preparation. First, in the weeks before departure, a bird eats far more than usual and stores the extra energy as fat. Then it becomes restless, especially at night, as hormones signal that it is time to leave. Once the journey begins, many species check the position of the sun during the day, while birds that fly at night use the pattern of the stars. Finally, as they get closer to their destination, they rely more on familiar landmarks, such as coastlines, rivers and mountains.",
        "structure": "Process",
        "clues": [
          "First",
          "Then",
          "Once the journey begins",
          "Finally"
        ],
        "howItWorks": "The words 'first', 'then', 'once the journey begins' and 'finally' show the stages of a bird's journey.",
        "paraSummaryA1": "Birds eat a lot before they go. They use the sun, stars and landmarks to find the way."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Birds also appear to use the Earth's magnetic field. This field is invisible to us, but it changes in strength and direction from place to place, so it can work like a map as well as a compass. Experiments have shown that when the magnetic field around caged birds is changed, the birds try to fly in a new direction. Scientists think that special proteins in the eye may let birds sense the field, perhaps even see it as a pattern of light and shade. Exactly how this magnetic sense works is still debated.",
        "structure": "Repetition",
        "clues": [
          "magnetic field",
          "This field",
          "the field",
          "magnetic sense"
        ],
        "howItWorks": "The key words 'magnetic' and 'field' are repeated again and again to keep the focus on one idea.",
        "paraSummaryA1": "Birds can feel the Earth's magnetic field. Scientists are not sure how."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "What remains most puzzling is the behaviour of young birds. A young cuckoo, for example, never meets its real parents, because it is raised by birds of another species. The adult cuckoos leave for Africa before their chicks are ready, so no adult shows the young bird the way. Yet it does not get lost. Without any help, it flies thousands of kilometres to the right part of Africa. This suggests that the basic route is not learned but inherited, although the details are still not fully understood.",
        "structure": "Negative Words",
        "clues": [
          "never",
          "no adult",
          "does not get lost",
          "Without any help"
        ],
        "howItWorks": "Negative words like 'never', 'no', 'not' and 'without' show that young cuckoos travel with no teacher.",
        "paraSummaryA1": "Young cuckoos fly to Africa alone. They know the way from birth."
      }
    ],
    "overallSummaryA1": "People once thought birds slept in mud in winter. A stork with an African spear proved birds fly far. Birds eat a lot before they go. They use the sun, stars and landmarks to find the way. Birds can feel the Earth's magnetic field. Scientists are not sure how. Young cuckoos fly to Africa alone. They know the way from birth.",
    "keyVocab": [
      {
        "word": "vanish",
        "type": "v.",
        "meaning": "to disappear suddenly",
        "bangla": "অদৃশ্য হয়ে যাওয়া",
        "synonyms": "disappear, fade, go away"
      },
      {
        "word": "departure",
        "type": "n.",
        "meaning": "the act of leaving a place",
        "bangla": "প্রস্থান",
        "synonyms": "leaving, exit, going"
      },
      {
        "word": "restless",
        "type": "adj.",
        "meaning": "unable to stay still or calm",
        "bangla": "অস্থির",
        "synonyms": "uneasy, fidgety, unsettled"
      },
      {
        "word": "landmark",
        "type": "n.",
        "meaning": "an easily seen feature that helps you find the way",
        "bangla": "পথনির্দেশক চিহ্ন",
        "synonyms": "marker, feature, sign"
      },
      {
        "word": "invisible",
        "type": "adj.",
        "meaning": "not able to be seen",
        "bangla": "অদৃশ্য",
        "synonyms": "unseen, hidden"
      },
      {
        "word": "debate",
        "type": "v.",
        "meaning": "to discuss different opinions about something",
        "bangla": "বিতর্ক করা",
        "synonyms": "argue, discuss, dispute"
      },
      {
        "word": "puzzling",
        "type": "adj.",
        "meaning": "hard to understand or explain",
        "bangla": "ধাঁধাপূর্ণ, বিভ্রান্তিকর",
        "synonyms": "confusing, mysterious, baffling"
      },
      {
        "word": "inherit",
        "type": "v.",
        "meaning": "to receive a quality from your parents at birth",
        "bangla": "উত্তরাধিকারসূত্রে পাওয়া",
        "synonyms": "receive, be born with"
      }
    ]
  },
  {
    "id": "easy-15",
    "number": 15,
    "band": "BAND 6-6.5",
    "level": "easy",
    "levelLabel": "Level 2 · Band 6–6.5",
    "levelColor": "green",
    "title": "The Office at Home",
    "topic": "Work / Society",
    "estimatedMinutes": 5,
    "wordCount": 361,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "Working from home is not a new idea, but for most of the twentieth century it was rare. In the 1970s, during a fuel crisis in the United States, the word 'telecommuting' was introduced to describe employees who worked away from the office using telephones and early computers. By the late 1990s, email and the internet had made the idea more practical. The real change came in 2020, when the COVID-19 pandemic forced millions of office workers to stay at home almost overnight. Since then, many companies have adopted a mix of home and office days.",
        "structure": "Time Words",
        "clues": [
          "In the 1970s",
          "By the late 1990s",
          "in 2020",
          "Since then"
        ],
        "howItWorks": "Time phrases like 'in the 1970s', 'by the late 1990s' and 'since then' show how remote work grew over the years.",
        "paraSummaryA1": "Working from home was rare. After 2020, many people started to do it."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Each place of work has its own strengths. At home, employees save the time and money they would otherwise spend on travel, and many find it easier to concentrate than in a noisy open-plan office. The office, in contrast, is better for quick questions and casual conversations, which often lead to new ideas. New staff tend to learn faster when they can watch experienced colleagues, whereas at home they may hesitate to ask for help. Similarly, managers often find teamwork harder to judge from a distance than face to face.",
        "structure": "Comparison",
        "clues": [
          "easier to concentrate than",
          "in contrast",
          "better for",
          "whereas"
        ],
        "howItWorks": "Words like 'easier than', 'in contrast' and 'whereas' compare working at home with working in an office.",
        "paraSummaryA1": "Home is quiet and saves travel time. The office is better for talking and learning."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "However, working from home brings problems of its own. Although video calls keep people in contact, they rarely replace the feeling of being part of a team, and some remote workers say they feel lonely. Moreover, when the kitchen table is also the desk, it becomes difficult to stop working at the end of the day. Many people therefore set fixed hours or create a separate work corner. In addition, not every home is suitable: a small flat shared with young children can be far noisier than any office.",
        "structure": "Linkers",
        "clues": [
          "However",
          "Although",
          "Moreover",
          "therefore"
        ],
        "howItWorks": "Linkers like 'however', 'although', 'moreover' and 'in addition' connect the different problems of home working.",
        "paraSummaryA1": "Home workers can feel lonely. It is hard to stop working at home."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "It is important to remember that remote work is only possible for some people. Nurses, bus drivers, builders and shop assistants must all be physically present to do their jobs, and none of these tasks can be done entirely from a laptop. Even in offices, not every role suits it equally well. The most likely future is one in which working patterns become more varied rather than completely remote, with every organisation finding its own balance between the screen at home and the desk at work.",
        "structure": "Extreme Words",
        "clues": [
          "only",
          "all",
          "none",
          "entirely"
        ],
        "howItWorks": "Extreme words like 'only', 'all', 'none' and 'entirely' show the limits of remote work.",
        "paraSummaryA1": "Many jobs cannot be done from home. Work in the future will be a mix."
      }
    ],
    "overallSummaryA1": "Working from home was rare. After 2020, many people started to do it. Home is quiet and saves travel time. The office is better for talking and learning. Home workers can feel lonely. It is hard to stop working at home. Many jobs cannot be done from home. Work in the future will be a mix.",
    "keyVocab": [
      {
        "word": "introduce",
        "type": "v.",
        "meaning": "to bring something into use for the first time",
        "bangla": "প্রচলন করা",
        "synonyms": "bring in, launch, establish"
      },
      {
        "word": "pandemic",
        "type": "n.",
        "meaning": "a disease that spreads over the whole world",
        "bangla": "বিশ্বব্যাপী মহামারি",
        "synonyms": "epidemic, outbreak, plague"
      },
      {
        "word": "adopt",
        "type": "v.",
        "meaning": "to start using a new method or idea",
        "bangla": "গ্রহণ করা",
        "synonyms": "take up, accept, embrace"
      },
      {
        "word": "concentrate",
        "type": "v.",
        "meaning": "to give all your attention to something",
        "bangla": "মনোযোগ দেওয়া",
        "synonyms": "focus, pay attention"
      },
      {
        "word": "casual",
        "type": "adj.",
        "meaning": "relaxed and informal",
        "bangla": "অনানুষ্ঠানিক",
        "synonyms": "informal, relaxed, easygoing"
      },
      {
        "word": "hesitate",
        "type": "v.",
        "meaning": "to pause before doing something because you are unsure",
        "bangla": "দ্বিধা করা",
        "synonyms": "pause, waver, hold back"
      },
      {
        "word": "suitable",
        "type": "adj.",
        "meaning": "right for a particular purpose",
        "bangla": "উপযুক্ত",
        "synonyms": "appropriate, fitting, proper"
      },
      {
        "word": "physically",
        "type": "adv.",
        "meaning": "with your body, in person",
        "bangla": "শারীরিকভাবে",
        "synonyms": "bodily, in person"
      }
    ]
  },
  {
    "id": "easy-16",
    "number": 16,
    "band": "BAND 6-6.5",
    "level": "easy",
    "levelLabel": "Level 2 · Band 6–6.5",
    "levelColor": "green",
    "title": "The Machine That Spread Ideas",
    "topic": "History / Technology",
    "estimatedMinutes": 5,
    "wordCount": 334,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "Before the middle of the fifteenth century, books in Europe were rare. Every copy had to be written out by hand, usually by monks or professional scribes, and a single long book could take months to complete. Because of this slow work, books were extremely costly, and only churches, universities and wealthy families could afford them. Ordinary people seldom saw a book at all. Written knowledge was in short supply, and it stayed in the hands of a small, privileged group.",
        "structure": "Paraphrase",
        "clues": [
          "rare",
          "in short supply",
          "extremely costly",
          "could afford them"
        ],
        "howItWorks": "The idea that books were 'rare' is said again as 'in short supply', and 'extremely costly' is restated as only the rich 'could afford them'.",
        "paraSummaryA1": "Long ago, people copied books by hand. Books were few and expensive."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Around 1440, Johannes Gutenberg, a goldsmith in the German city of Mainz, began developing a printing press that used movable metal type. Movable type had existed earlier in China and Korea, but Gutenberg combined it with a press adapted from those used to make wine, as well as an oil-based ink. By about 1455 his workshop had produced the famous Gutenberg Bible. Within a few decades, printers had set up shops in hundreds of towns, and by 1500 millions of books were circulating across Europe.",
        "structure": "Time Words",
        "clues": [
          "Around 1440",
          "earlier",
          "By about 1455",
          "Within a few decades"
        ],
        "howItWorks": "Dates and time phrases like 'around 1440', 'by about 1455' and 'by 1500' show how printing developed and spread.",
        "paraSummaryA1": "Gutenberg made a printing press around 1440. Soon there were millions of books in Europe."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "The effects were enormous. Because printed books were far cheaper, more people could buy them, and as a result more people learned to read. Ideas also travelled faster than ever before. When Martin Luther criticised the Church in 1517, printers copied his writings so quickly that they spread across Germany within weeks. This contributed to the Protestant Reformation, a religious split that changed European history. Scientists, too, could now share their findings widely, which helped lead to rapid progress in the centuries that followed.",
        "structure": "Cause/ Effect",
        "clues": [
          "Because",
          "as a result",
          "so quickly that",
          "contributed to"
        ],
        "howItWorks": "The words 'because', 'as a result' and 'contributed to' show the results of cheap printed books.",
        "paraSummaryA1": "Books became cheap, so more people could read. New ideas spread fast."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Printing also brought a new kind of sameness. Every copy of a printed book was the same as every other copy, with the same words on the same page. Before this, hand copying meant that no two books were exactly the same, since scribes often made small mistakes. Identical copies allowed readers in different cities to refer to the same page number and discuss the same passage. Over time, printers also chose standard spellings, and this sameness helped many European languages become more fixed.",
        "structure": "Repetition",
        "clues": [
          "sameness",
          "the same",
          "Identical copies",
          "the same page number"
        ],
        "howItWorks": "The word 'same' and the related words 'sameness' and 'identical' are repeated to stress that printed books were all alike.",
        "paraSummaryA1": "Printed books were all the same. This helped make spelling fixed."
      }
    ],
    "overallSummaryA1": "Long ago, people copied books by hand. Books were few and expensive. Gutenberg made a printing press around 1440. Soon there were millions of books in Europe. Books became cheap, so more people could read. New ideas spread fast. Printed books were all the same. This helped make spelling fixed.",
    "keyVocab": [
      {
        "word": "scribe",
        "type": "n.",
        "meaning": "a person who copied documents by hand",
        "bangla": "লিপিকার, নকলনবিশ",
        "synonyms": "copyist, writer, clerk"
      },
      {
        "word": "privileged",
        "type": "adj.",
        "meaning": "having special advantages that others do not have",
        "bangla": "সুবিধাভোগী",
        "synonyms": "advantaged, wealthy, elite"
      },
      {
        "word": "seldom",
        "type": "adv.",
        "meaning": "not often",
        "bangla": "কদাচিৎ",
        "synonyms": "rarely, hardly ever, infrequently"
      },
      {
        "word": "adapt",
        "type": "v.",
        "meaning": "to change something for a new use",
        "bangla": "পরিবর্তন করে মানিয়ে নেওয়া",
        "synonyms": "modify, adjust, alter"
      },
      {
        "word": "circulate",
        "type": "v.",
        "meaning": "to pass from person to person or place to place",
        "bangla": "ছড়িয়ে পড়া, প্রচারিত হওয়া",
        "synonyms": "spread, pass around, distribute"
      },
      {
        "word": "criticise",
        "type": "v.",
        "meaning": "to say what is wrong with something",
        "bangla": "সমালোচনা করা",
        "synonyms": "condemn, attack, find fault with"
      },
      {
        "word": "split",
        "type": "n.",
        "meaning": "a division into separate groups",
        "bangla": "বিভাজন",
        "synonyms": "division, break, separation"
      },
      {
        "word": "identical",
        "type": "adj.",
        "meaning": "exactly the same",
        "bangla": "হুবহু একই রকম",
        "synonyms": "same, matching, alike"
      }
    ]
  },
  {
    "id": "easy-17",
    "number": 17,
    "band": "BAND 6-6.5",
    "level": "easy",
    "levelLabel": "Level 2 · Band 6–6.5",
    "levelColor": "green",
    "title": "Fire from Below",
    "topic": "Earth Science",
    "estimatedMinutes": 5,
    "wordCount": 372,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "A volcano begins far beneath the surface. First, rock in the Earth's mantle melts, usually where tectonic plates are pulling apart or where one plate sinks below another, although some volcanoes form over hot spots in the middle of a plate. Then the melted rock, called magma, rises because it is lighter than the solid rock around it. Next, it collects in a chamber a few kilometres underground. As more magma arrives, gases dissolved in it start to form bubbles and the pressure increases. Finally, the magma forces its way up through cracks and erupts.",
        "structure": "Process",
        "clues": [
          "First",
          "Then",
          "Next",
          "As more magma arrives"
        ],
        "howItWorks": "The words 'first', 'then', 'next' and 'finally' show the stages from melting rock to an eruption.",
        "paraSummaryA1": "Rock melts deep under the ground. The hot liquid rises and comes out of a volcano."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Eruptions differ greatly from one volcano to another. Magma that is low in silica is thin and runny, so gas escapes from it easily. Volcanoes in Hawaii produce this type, and their lava flows out steadily like a hot river. Magma rich in silica is much thicker and stickier. Unlike Hawaiian lava, it traps gas inside until the pressure is released in a sudden blast. The eruption of Mount St Helens in the United States in 1980 was far more violent than a typical Hawaiian eruption, whereas Hawaiian lava flows usually move slowly enough for people to escape.",
        "structure": "Comparison",
        "clues": [
          "much thicker and stickier",
          "Unlike",
          "far more violent than",
          "whereas"
        ],
        "howItWorks": "Words like 'thicker', 'unlike', 'more violent than' and 'whereas' compare two kinds of magma and eruption.",
        "paraSummaryA1": "Some lava is thin and flows slowly. Thick lava can cause big explosions."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Most active volcanoes lie along the edges of plates. The best-known example is the Pacific 'Ring of Fire', a chain of volcanoes around the Pacific Ocean that includes Mount Fuji in Japan and many peaks in Indonesia and the Andes. Some eruptions have affected the whole world. For instance, the 1883 eruption of Krakatoa in Indonesia threw so much ash into the sky that sunsets looked unusually red in many countries. A more recent case is Eyjafjallajökull in Iceland, which in 2010 stopped flights across much of Europe for several days.",
        "structure": "Example or Examples",
        "clues": [
          "The best-known example",
          "includes",
          "For instance",
          "A more recent case"
        ],
        "howItWorks": "Phrases like 'the best-known example', 'for instance' and 'a more recent case' introduce famous volcanoes.",
        "paraSummaryA1": "Many volcanoes are around the Pacific Ocean. Some eruptions affected the whole world."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Despite modern equipment, scientists cannot say exactly when a volcano will erupt. They can measure small earthquakes, changes in the shape of the ground and the gases coming out, but these signs do not always lead to an eruption. Some volcanoes show no warning for years and then become active within weeks. A volcano that has not erupted for centuries is not necessarily dead, either. Vesuvius had been quiet for a long time before it destroyed Pompeii in AD 79, and few people living nearby understood the danger.",
        "structure": "Negative Words",
        "clues": [
          "cannot",
          "do not always",
          "no warning",
          "not necessarily"
        ],
        "howItWorks": "Negative words like 'cannot', 'not', 'no' and 'few' show what scientists and people do not know about eruptions.",
        "paraSummaryA1": "Scientists cannot know exactly when a volcano will erupt. A quiet volcano can still be dangerous."
      }
    ],
    "overallSummaryA1": "Rock melts deep under the ground. The hot liquid rises and comes out of a volcano. Some lava is thin and flows slowly. Thick lava can cause big explosions. Many volcanoes are around the Pacific Ocean. Some eruptions affected the whole world. Scientists cannot know exactly when a volcano will erupt. A quiet volcano can still be dangerous.",
    "keyVocab": [
      {
        "word": "dissolve",
        "type": "v.",
        "meaning": "to mix completely into a liquid",
        "bangla": "দ্রবীভূত হওয়া",
        "synonyms": "melt, mix, break down"
      },
      {
        "word": "erupt",
        "type": "v.",
        "meaning": "to suddenly throw out lava, ash and gas",
        "bangla": "অগ্ন্যুৎপাত হওয়া",
        "synonyms": "explode, burst, blow up"
      },
      {
        "word": "runny",
        "type": "adj.",
        "meaning": "more liquid than usual, flowing easily",
        "bangla": "পাতলা, তরল",
        "synonyms": "liquid, watery, thin"
      },
      {
        "word": "steadily",
        "type": "adv.",
        "meaning": "at an even, regular rate",
        "bangla": "অবিরামভাবে, স্থিরভাবে",
        "synonyms": "constantly, evenly, continuously"
      },
      {
        "word": "trap",
        "type": "v.",
        "meaning": "to keep something so it cannot escape",
        "bangla": "আটকে রাখা",
        "synonyms": "catch, hold, confine"
      },
      {
        "word": "violent",
        "type": "adj.",
        "meaning": "very strong and destructive",
        "bangla": "প্রচণ্ড, ভয়াবহ",
        "synonyms": "fierce, powerful, destructive"
      },
      {
        "word": "unusually",
        "type": "adv.",
        "meaning": "more than is normal or expected",
        "bangla": "অস্বাভাবিকভাবে",
        "synonyms": "extraordinarily, strangely, exceptionally"
      },
      {
        "word": "necessarily",
        "type": "adv.",
        "meaning": "in every case, as a certain result",
        "bangla": "অবশ্যই, অনিবার্যভাবে",
        "synonyms": "certainly, inevitably, automatically"
      }
    ]
  },
  {
    "id": "easy-18",
    "number": 18,
    "band": "BAND 6-6.5",
    "level": "easy",
    "levelLabel": "Level 2 · Band 6–6.5",
    "levelColor": "green",
    "title": "Forest of the Tides",
    "topic": "Geography / Ecology",
    "estimatedMinutes": 5,
    "wordCount": 356,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "The Sundarbans, which lie where the Ganges, Brahmaputra and Meghna rivers meet the Bay of Bengal, form the largest mangrove forest in the world. The forest covers about 10,000 square kilometres, and roughly 60 per cent of it lies in Bangladesh, with the rest in India. Twice every day, the tides flood large parts of the forest and then drain away completely. Few trees can live in such salty, waterlogged soil, but mangroves are perfectly suited to it. The Sundarbans are also the only mangrove forest in the world that is home to tigers.",
        "structure": "Extreme Words",
        "clues": [
          "the largest",
          "every day",
          "completely",
          "perfectly"
        ],
        "howItWorks": "Extreme words like 'the largest', 'completely' and 'the only' show what makes the Sundarbans special.",
        "paraSummaryA1": "The Sundarbans is the biggest mangrove forest. It is the only one with tigers."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "The forest supports a remarkable range of wildlife. Its most famous resident is the Royal Bengal tiger, but many other animals live there as well, such as spotted deer, wild boar, saltwater crocodiles and monitor lizards. The rivers and channels hold rare dolphins, for example the Ganges river dolphin and the Irrawaddy dolphin. Birds are everywhere, including several species of kingfisher. Even the forest's name may come from a plant: many people believe it comes from the sundari, a mangrove tree that is common in the area.",
        "structure": "Example or Examples",
        "clues": [
          "such as",
          "for example",
          "including"
        ],
        "howItWorks": "The words 'such as', 'for example' and 'including' introduce the animals and plants of the forest.",
        "paraSummaryA1": "Many animals live in the Sundarbans. There are tigers, deer, crocodiles and dolphins."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "The Sundarbans also protect millions of people. When cyclones hit the coast, the dense trees reduce the force of the wind and storm waves, and Cyclone Sidr in 2007 would probably have caused even greater damage without them. However, the forest itself is under pressure. Rising sea levels are pushing salt water further inland, and dams upstream have reduced the flow of fresh water. Moreover, illegal tree cutting and shrimp farming have damaged some areas. Therefore, large parts of the forest are now protected, although guarding such a huge area remains difficult.",
        "structure": "Linkers",
        "clues": [
          "However",
          "Moreover",
          "Therefore",
          "although"
        ],
        "howItWorks": "Linkers like 'however', 'moreover', 'therefore' and 'although' connect the benefits and the threats.",
        "paraSummaryA1": "The forest protects people from storms. But salt water and people harm the forest."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "For the people who live on the edge of the forest, entering it is a serious decision. Before honey collectors and woodcutters go in, they often pray to Bonbibi, a forest goddess believed to protect people from tigers. On the Indian side, some workers have worn face masks on the backs of their heads while collecting honey. In several villages on both sides of the border, so many women have lost their husbands in the forest that local people call them 'tiger widows'.",
        "structure": "Inference",
        "clues": [
          "pray to Bonbibi",
          "masks on the backs of their heads",
          "lost their husbands in the forest",
          "tiger widows"
        ],
        "howItWorks": "The writer does not say it directly, but the reader can infer that tigers often attack people and the forest is very dangerous.",
        "paraSummaryA1": "Local people pray before they go into the forest. Tigers kill some of them."
      }
    ],
    "overallSummaryA1": "The Sundarbans is the biggest mangrove forest. It is the only one with tigers. Many animals live in the Sundarbans. There are tigers, deer, crocodiles and dolphins. The forest protects people from storms. But salt water and people harm the forest. Local people pray before they go into the forest. Tigers kill some of them.",
    "keyVocab": [
      {
        "word": "waterlogged",
        "type": "adj.",
        "meaning": "completely full of water",
        "bangla": "জলাবদ্ধ",
        "synonyms": "soaked, saturated, flooded"
      },
      {
        "word": "drain",
        "type": "v.",
        "meaning": "to flow away",
        "bangla": "সরে যাওয়া, নিষ্কাশিত হওয়া",
        "synonyms": "flow away, empty, run off"
      },
      {
        "word": "remarkable",
        "type": "adj.",
        "meaning": "unusual and surprising in a good way",
        "bangla": "অসাধারণ, উল্লেখযোগ্য",
        "synonyms": "extraordinary, notable, striking"
      },
      {
        "word": "resident",
        "type": "n.",
        "meaning": "a person or animal that lives in a place",
        "bangla": "বাসিন্দা",
        "synonyms": "inhabitant, dweller, occupant"
      },
      {
        "word": "channel",
        "type": "n.",
        "meaning": "a narrow stretch of water",
        "bangla": "খাল, জলপথ",
        "synonyms": "waterway, creek, passage"
      },
      {
        "word": "dense",
        "type": "adj.",
        "meaning": "closely packed together",
        "bangla": "ঘন",
        "synonyms": "thick, crowded, compact"
      },
      {
        "word": "inland",
        "type": "adv.",
        "meaning": "away from the coast, towards the middle",
        "bangla": "দেশের অভ্যন্তরের দিকে",
        "synonyms": "interior, away from the coast"
      },
      {
        "word": "illegal",
        "type": "adj.",
        "meaning": "against the law",
        "bangla": "অবৈধ",
        "synonyms": "unlawful, banned, prohibited"
      }
    ]
  },
  {
    "id": "easy-19",
    "number": 19,
    "band": "BAND 6-6.5",
    "level": "easy",
    "levelLabel": "Level 2 · Band 6–6.5",
    "levelColor": "green",
    "title": "The Songs We Never Forget",
    "topic": "Psychology / Health",
    "estimatedMinutes": 5,
    "wordCount": 334,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "Most people have had the experience of hearing an old song and suddenly remembering a particular summer, a friend or a place. A song can bring back memories that seemed long forgotten. The songs that people remember most strongly are usually those they heard between their early teens and their early twenties. Memories from these years are already unusually rich, and a song from that time seems to unlock them. The song acts like a key, and the memory it opens often arrives together with strong feelings.",
        "structure": "Repetition",
        "clues": [
          "song",
          "memories",
          "remember",
          "the memory"
        ],
        "howItWorks": "The words 'song' and 'memory' (and 'remember') are repeated many times to keep the reader focused on how songs bring back memories.",
        "paraSummaryA1": "Old songs help us remember the past. Songs from our teenage years are the strongest."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "For a long time, music was thought to be handled by a single part of the brain, mostly on the right side. However, brain scanning has changed this view. When we listen to music, many different areas become active at once: some deal with sound, while others deal with movement, emotion and memory. Recently, scientists have also found that areas linked to long-term memory respond strongly to familiar tunes. Music, in other words, is spread across the brain rather than stored in one place.",
        "structure": "Shift",
        "clues": [
          "For a long time",
          "was thought",
          "However",
          "has changed this view"
        ],
        "howItWorks": "The paragraph starts with an old idea about the brain, then 'however' turns to the new view from brain scans.",
        "paraSummaryA1": "People thought one part of the brain handled music. Now we know many parts do."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "This may explain a surprising observation about dementia. People with advanced Alzheimer's disease are often unable to recognise their own children or remember what they ate for breakfast. Yet many of them have not forgotten the words of songs they learned decades ago. Some patients who no longer speak in full sentences can still sing every line of a familiar hymn. Musical memory does not disappear as quickly as other kinds of memory, although doctors do not yet fully know why it lasts so long.",
        "structure": "Negative Words",
        "clues": [
          "unable",
          "have not forgotten",
          "no longer",
          "does not disappear"
        ],
        "howItWorks": "Negative words like 'unable', 'not' and 'no longer' contrast what patients lose with what they keep.",
        "paraSummaryA1": "People with dementia forget many things. But they can often still sing old songs."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Care homes in several countries now use music as part of daily care. Staff create playlists of songs that residents loved when they were young, rather than general background music. These personal favourites can help people feel calmer, and carers often notice that residents become less agitated and anxious after listening. Music cannot cure dementia, but it can improve quality of life. In short, the tunes people enjoyed in their youth can make their later years more comfortable.",
        "structure": "Paraphrase",
        "clues": [
          "songs that residents loved when they were young",
          "personal favourites",
          "the tunes people enjoyed in their youth",
          "feel calmer"
        ],
        "howItWorks": "The same ideas are said in new words: 'songs residents loved when young' becomes 'personal favourites' and 'tunes enjoyed in their youth'.",
        "paraSummaryA1": "Care homes play old favourite songs. The music makes old people calm and happy."
      }
    ],
    "overallSummaryA1": "Old songs help us remember the past. Songs from our teenage years are the strongest. People thought one part of the brain handled music. Now we know many parts do. People with dementia forget many things. But they can often still sing old songs. Care homes play old favourite songs. The music makes old people calm and happy.",
    "keyVocab": [
      {
        "word": "particular",
        "type": "adj.",
        "meaning": "one specific person, thing or time",
        "bangla": "নির্দিষ্ট",
        "synonyms": "specific, certain, individual"
      },
      {
        "word": "unlock",
        "type": "v.",
        "meaning": "to open or release something hidden",
        "bangla": "খুলে দেওয়া, উন্মুক্ত করা",
        "synonyms": "open, release, free"
      },
      {
        "word": "familiar",
        "type": "adj.",
        "meaning": "well known to you from before",
        "bangla": "পরিচিত",
        "synonyms": "well-known, recognisable, known"
      },
      {
        "word": "observation",
        "type": "n.",
        "meaning": "something you notice by watching carefully",
        "bangla": "পর্যবেক্ষণ",
        "synonyms": "finding, notice, remark"
      },
      {
        "word": "recognise",
        "type": "v.",
        "meaning": "to know someone or something seen before",
        "bangla": "চিনতে পারা",
        "synonyms": "identify, know, recall"
      },
      {
        "word": "agitated",
        "type": "adj.",
        "meaning": "nervous, upset and unable to relax",
        "bangla": "উত্তেজিত, অস্থির",
        "synonyms": "upset, disturbed, restless"
      },
      {
        "word": "anxious",
        "type": "adj.",
        "meaning": "worried and nervous",
        "bangla": "উদ্বিগ্ন",
        "synonyms": "worried, nervous, uneasy"
      },
      {
        "word": "cure",
        "type": "v.",
        "meaning": "to make a disease go away",
        "bangla": "নিরাময় করা",
        "synonyms": "heal, treat, remedy"
      }
    ]
  },
  {
    "id": "easy-20",
    "number": 20,
    "band": "BAND 6-6.5",
    "level": "easy",
    "levelLabel": "Level 2 · Band 6–6.5",
    "levelColor": "green",
    "title": "The True Cost of Cheap Clothes",
    "topic": "Industry / Environment",
    "estimatedMinutes": 5,
    "wordCount": 351,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "For most of history, clothes were expensive and made to last. Until the twentieth century, many families sewed their own garments or paid a tailor. Later, factories made clothing cheaper, but shops still changed their stock only a few times a year. Since the late twentieth century, however, some retailers have cut the time between design and sale to just a few weeks. Nowadays, certain online brands add thousands of new items to their websites every week. This way of doing business is known as fast fashion.",
        "structure": "Time Words",
        "clues": [
          "For most of history",
          "Until the twentieth century",
          "Later",
          "Since the late twentieth century"
        ],
        "howItWorks": "Time phrases like 'until the twentieth century', 'later' and 'nowadays' show how clothes shopping changed over time.",
        "paraSummaryA1": "Clothes were once expensive. Now shops sell new cheap clothes very often."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Because new styles appear so often and prices are so low, people buy more clothes than before and wear each item fewer times. As a result, huge amounts of clothing are thrown away, and much of it ends up in landfill or is burned. Many cheap garments are made from polyester, a plastic made from oil, so they break down very slowly. Washing them also releases tiny plastic fibres into rivers and seas. In addition, dyeing fabric uses large amounts of water and chemicals, which leads to serious pollution near factories.",
        "structure": "Cause/ Effect",
        "clues": [
          "Because",
          "As a result",
          "so",
          "leads to"
        ],
        "howItWorks": "The words 'because', 'as a result', 'so' and 'leads to' show how cheap fashion causes waste and pollution.",
        "paraSummaryA1": "People buy and throw away many clothes. This makes a lot of waste and pollution."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "The human cost is often hidden from shoppers. In many producing countries, including Bangladesh, garment workers are not well paid, and long hours of overtime are common. Some factories have never been properly inspected. In 2013, the Rana Plaza building near Dhaka collapsed, killing more than 1,100 people, most of them garment workers. Cracks had appeared in the walls the day before, but workers were not allowed to stay away. Since then, safety agreements have improved many factories, yet campaigners say the problems have not disappeared.",
        "structure": "Negative Words",
        "clues": [
          "not well paid",
          "never been properly inspected",
          "not allowed",
          "have not disappeared"
        ],
        "howItWorks": "Negative words like 'not' and 'never' show the poor and unsafe conditions of garment workers.",
        "paraSummaryA1": "Many garment workers get low pay. In 2013, a factory building fell down and killed many people."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "For years, the main question for most shoppers was simply the price. Recently, however, attitudes have begun to change, especially among young people. Second-hand clothing apps, rental services and repair workshops are becoming more popular, and some brands now offer to take back old clothes for recycling. On the other hand, sales of cheap fashion are still growing around the world. Whether these new habits can really slow the industry down is not yet clear, and the answer may depend on what shoppers choose to do next.",
        "structure": "Shift",
        "clues": [
          "For years",
          "Recently, however",
          "On the other hand"
        ],
        "howItWorks": "The paragraph starts with the old habit of thinking only about price, then 'recently, however' shifts to new attitudes.",
        "paraSummaryA1": "Some people now buy used clothes or repair them. But cheap fashion still sells a lot."
      }
    ],
    "overallSummaryA1": "Clothes were once expensive. Now shops sell new cheap clothes very often. People buy and throw away many clothes. This makes a lot of waste and pollution. Many garment workers get low pay. In 2013, a factory building fell down and killed many people. Some people now buy used clothes or repair them. But cheap fashion still sells a lot.",
    "keyVocab": [
      {
        "word": "garment",
        "type": "n.",
        "meaning": "a piece of clothing",
        "bangla": "পোশাক",
        "synonyms": "clothing, outfit, item of clothing"
      },
      {
        "word": "retailer",
        "type": "n.",
        "meaning": "a business that sells goods to the public",
        "bangla": "খুচরা বিক্রেতা",
        "synonyms": "shop, store, seller"
      },
      {
        "word": "landfill",
        "type": "n.",
        "meaning": "a place where waste is buried in the ground",
        "bangla": "ময়লার ভাগাড়",
        "synonyms": "dump, tip, rubbish site"
      },
      {
        "word": "release",
        "type": "v.",
        "meaning": "to let something go out",
        "bangla": "নির্গত করা",
        "synonyms": "emit, discharge, give off"
      },
      {
        "word": "inspect",
        "type": "v.",
        "meaning": "to look at something carefully to check it",
        "bangla": "পরিদর্শন করা",
        "synonyms": "examine, check, survey"
      },
      {
        "word": "collapse",
        "type": "v.",
        "meaning": "to fall down suddenly",
        "bangla": "ধসে পড়া",
        "synonyms": "fall down, cave in, crumble"
      },
      {
        "word": "campaigner",
        "type": "n.",
        "meaning": "a person who works for social change",
        "bangla": "আন্দোলনকর্মী",
        "synonyms": "activist, advocate, reformer"
      },
      {
        "word": "attitude",
        "type": "n.",
        "meaning": "the way someone thinks or feels about something",
        "bangla": "দৃষ্টিভঙ্গি",
        "synonyms": "view, opinion, outlook"
      }
    ]
  },
  {
    "id": "medium-21",
    "number": 21,
    "band": "BAND 7",
    "level": "medium",
    "levelLabel": "Level 3 · Band 7",
    "levelColor": "amber",
    "title": "The Shrinking Power of Antibiotics",
    "topic": "Medicine / Biology",
    "estimatedMinutes": 4,
    "wordCount": 382,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "In 1928, Alexander Fleming noticed that a mould contaminating one of his culture plates had killed the bacteria around it. It was not until the early 1940s, however, that penicillin could be produced in quantities large enough to treat patients, and by the end of the Second World War it was being manufactured on an industrial scale. During the following two decades, many new classes of antibiotics were discovered, a period often described as a golden age. Since the 1980s, by contrast, very few genuinely new classes have reached the market, even as resistance has continued to spread.",
        "structure": "Time Words",
        "clues": [
          "In 1928",
          "until the early 1940s",
          "by the end of the Second World War",
          "During the following two decades"
        ],
        "howItWorks": "Dates and time phrases like 'In 1928' and 'Since the 1980s' show the history of antibiotics in order.",
        "paraSummaryA1": "Fleming found penicillin in 1928. Many new antibiotics came later, but few new ones came after the 1980s."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "The way in which resistance emerges can be described as a series of stages. First, a population of bacteria is exposed to an antibiotic, which kills most of the susceptible cells. A small number, however, may carry a random genetic mutation that allows them to survive. Next, these survivors multiply without competition, so that the resistant trait becomes far more common. Finally, the genes responsible may be passed to other bacteria, sometimes even to different species, through horizontal gene transfer, whereby small loops of DNA called plasmids move from one cell to another.",
        "structure": "Process",
        "clues": [
          "First",
          "Next",
          "Finally",
          "a series of stages"
        ],
        "howItWorks": "The words 'First', 'Next' and 'Finally' show the steps by which bacteria become resistant.",
        "paraSummaryA1": "Some bacteria survive a drug. They grow and give their resistance to other bacteria."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Human behaviour has greatly accelerated this natural process. Because antibiotics are frequently prescribed for viral infections such as colds, against which they have no effect, bacteria are exposed to the drugs unnecessarily. Large quantities are also given to farm animals, in some countries to promote growth rather than to treat disease, and as a result resistant strains can develop in livestock and reach humans through food or the environment. Poor sanitation in hospitals leads to further spread. The consequence is that infections which were once easily cured are becoming harder, and more expensive, to treat.",
        "structure": "Cause/ Effect",
        "clues": [
          "Because",
          "as a result",
          "leads to",
          "The consequence is that"
        ],
        "howItWorks": "The words 'Because', 'as a result' and 'leads to' show how human actions cause more resistance.",
        "paraSummaryA1": "People use too many antibiotics, for people and for animals. So infections are now harder to treat."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "For many years, antibiotic resistance was regarded by the public as a distant threat, something that might trouble future generations rather than their own. Recently, however, this view has begun to change. The World Health Organization now ranks antimicrobial resistance among the top global threats to public health, and a major international study estimated that resistant infections were directly responsible for more than a million deaths in 2019. Yet many experts suggest that the situation is not hopeless: more careful prescribing, better hygiene and new incentives for drug companies could slow, if not reverse, the trend.",
        "structure": "Shift",
        "clues": [
          "For many years",
          "Recently, however",
          "this view has begun to change",
          "Yet"
        ],
        "howItWorks": "The paragraph starts with an old view, then 'Recently, however' and 'Yet' turn it to new ideas.",
        "paraSummaryA1": "In the past, people did not worry much. Now experts see a big danger, but they still have hope."
      }
    ],
    "overallSummaryA1": "Fleming found penicillin in 1928. Many new antibiotics came later, but few new ones came after the 1980s. Some bacteria survive a drug. They grow and give their resistance to other bacteria. People use too many antibiotics, for people and for animals. So infections are now harder to treat. In the past, people did not worry much. Now experts see a big danger, but they still have hope.",
    "keyVocab": [
      {
        "word": "contaminate",
        "type": "v.",
        "meaning": "make something dirty or impure",
        "bangla": "দূষিত করা",
        "synonyms": "pollute, infect, taint"
      },
      {
        "word": "susceptible",
        "type": "adj.",
        "meaning": "easily affected or harmed by something",
        "bangla": "সংবেদনশীল; সহজে আক্রান্ত",
        "synonyms": "vulnerable, prone, sensitive"
      },
      {
        "word": "mutation",
        "type": "n.",
        "meaning": "a change in the genes of a living thing",
        "bangla": "জিনগত পরিবর্তন",
        "synonyms": "alteration, variation, change"
      },
      {
        "word": "trait",
        "type": "n.",
        "meaning": "a particular quality or feature",
        "bangla": "বৈশিষ্ট্য",
        "synonyms": "characteristic, feature, attribute"
      },
      {
        "word": "accelerate",
        "type": "v.",
        "meaning": "make something happen faster",
        "bangla": "ত্বরান্বিত করা",
        "synonyms": "speed up, hasten, quicken"
      },
      {
        "word": "livestock",
        "type": "n.",
        "meaning": "farm animals such as cows and sheep",
        "bangla": "গবাদি পশু",
        "synonyms": "farm animals, cattle, stock"
      },
      {
        "word": "incentive",
        "type": "n.",
        "meaning": "something that encourages a person to act",
        "bangla": "প্রণোদনা",
        "synonyms": "motivation, encouragement, reward"
      },
      {
        "word": "sanitation",
        "type": "n.",
        "meaning": "systems that keep places clean and healthy",
        "bangla": "পরিচ্ছন্নতা ব্যবস্থা",
        "synonyms": "hygiene, cleanliness, sewage system"
      }
    ]
  },
  {
    "id": "medium-22",
    "number": 22,
    "band": "BAND 7",
    "level": "medium",
    "levelLabel": "Level 3 · Band 7",
    "levelColor": "amber",
    "title": "When a Language Falls Silent",
    "topic": "Linguistics / Culture",
    "estimatedMinutes": 4,
    "wordCount": 378,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "Around 7,000 languages are spoken in the world today, and some linguists estimate that as many as half of them could disappear by the end of this century. Not every language is at equal risk. The two dozen or so most widely spoken languages are used by more than half of the world's population, while the vast majority of the rest have only a few thousand speakers each. Almost all endangered languages belong to this second group, and when the last fluent speaker dies, a language is considered entirely extinct, even if a few words survive in recordings.",
        "structure": "Extreme Words",
        "clues": [
          "every",
          "most widely spoken",
          "the vast majority",
          "Almost all"
        ],
        "howItWorks": "Words like 'every', 'the vast majority', 'Almost all' and 'entirely' show the extreme size of the problem.",
        "paraSummaryA1": "The world has about 7,000 languages. Many small languages may die soon."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Languages rarely vanish because their speakers die out; more often, a community gradually shifts to a more dominant language. A case in point is Manx, the Celtic language of the Isle of Man, whose last native speaker, Ned Maddrell, died in 1974. Many Indigenous languages of Australia and North America, for instance, declined sharply after children were sent to schools where only English was permitted. Closer to home, several minority languages of the Chittagong Hill Tracts, such as those of smaller ethnic communities, are considered vulnerable as younger speakers turn increasingly to Bengali.",
        "structure": "Example or Examples",
        "clues": [
          "A case in point",
          "for instance",
          "such as",
          "Closer to home"
        ],
        "howItWorks": "The phrases 'A case in point', 'for instance' and 'such as' introduce real examples of dying languages.",
        "paraSummaryA1": "Manx lost its last native speaker in 1974. Many other small languages are also in danger."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Once parents decide that their own language offers their children few advantages, transmission often stops within a single generation. In many such communities, grandparents can still tell traditional stories in the old language, but their grandchildren reply in the national language and understand only fragments of what is said to them. Children may be praised at school for their fluency in the official language while the language of their home is seldom heard outside the kitchen. Recordings and word lists made by visiting linguists are sometimes the only written records that exist.",
        "structure": "Inference",
        "clues": [
          "grandparents can still tell traditional stories",
          "their grandchildren reply in the national language",
          "understand only fragments",
          "seldom heard outside the kitchen"
        ],
        "howItWorks": "The reader can infer that the language will probably die when the grandparents' generation is gone.",
        "paraSummaryA1": "Old people speak the language, but children do not. The language may soon disappear."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "When a language disappears, a whole body of knowledge can disappear with it. Many Indigenous languages contain detailed knowledge of local plants, animals, weather and medicine, knowledge that has often never been written down. Such knowledge is built into the vocabulary itself, in words for which other languages have no exact equivalent. Revival is possible, however. Hebrew, used for centuries mainly in religious and scholarly contexts, became an everyday spoken language again in the late nineteenth and twentieth centuries, and Welsh has gained speakers through schooling, suggesting that this knowledge need not always be lost.",
        "structure": "Repetition",
        "clues": [
          "knowledge",
          "body of knowledge",
          "detailed knowledge",
          "Such knowledge"
        ],
        "howItWorks": "The word 'knowledge' is repeated many times to show what we lose when a language dies.",
        "paraSummaryA1": "Languages hold knowledge about nature and life. Some languages, like Hebrew, came back."
      }
    ],
    "overallSummaryA1": "The world has about 7,000 languages. Many small languages may die soon. Manx lost its last native speaker in 1974. Many other small languages are also in danger. Old people speak the language, but children do not. The language may soon disappear. Languages hold knowledge about nature and life. Some languages, like Hebrew, came back.",
    "keyVocab": [
      {
        "word": "endangered",
        "type": "adj.",
        "meaning": "in danger of disappearing completely",
        "bangla": "বিপন্ন",
        "synonyms": "threatened, at risk, vulnerable"
      },
      {
        "word": "fluent",
        "type": "adj.",
        "meaning": "able to speak a language easily and well",
        "bangla": "সাবলীল",
        "synonyms": "articulate, proficient, smooth"
      },
      {
        "word": "vanish",
        "type": "v.",
        "meaning": "disappear suddenly or completely",
        "bangla": "অদৃশ্য হওয়া",
        "synonyms": "disappear, fade, die out"
      },
      {
        "word": "dominant",
        "type": "adj.",
        "meaning": "more powerful or common than others",
        "bangla": "প্রভাবশালী",
        "synonyms": "leading, prevailing, main"
      },
      {
        "word": "transmission",
        "type": "n.",
        "meaning": "passing something from one person to another",
        "bangla": "সঞ্চারণ; হস্তান্তর",
        "synonyms": "transfer, passing on, communication"
      },
      {
        "word": "fragment",
        "type": "n.",
        "meaning": "a small broken or incomplete part",
        "bangla": "খণ্ডাংশ",
        "synonyms": "piece, bit, scrap"
      },
      {
        "word": "equivalent",
        "type": "n.",
        "meaning": "something with the same meaning or value",
        "bangla": "সমতুল্য",
        "synonyms": "counterpart, match, parallel"
      },
      {
        "word": "revival",
        "type": "n.",
        "meaning": "bringing something back into use",
        "bangla": "পুনরুজ্জীবন",
        "synonyms": "renewal, restoration, comeback"
      }
    ]
  },
  {
    "id": "medium-23",
    "number": 23,
    "band": "BAND 7",
    "level": "medium",
    "levelLabel": "Level 3 · Band 7",
    "levelColor": "amber",
    "title": "Drinking the Sea",
    "topic": "Technology / Environment",
    "estimatedMinutes": 4,
    "wordCount": 371,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "Although about 97 per cent of the water on Earth is found in the oceans, it cannot be drunk or used to irrigate most crops because of its salt content. Moreover, freshwater supplies in many regions are under growing strain from population growth, pollution and climate change. Desalination, the removal of salt from seawater, therefore appears an obvious solution for dry coastal areas. However, it has become widespread only in recent decades, and its use remains concentrated in a limited number of countries, particularly those of the Middle East and North Africa.",
        "structure": "Linkers",
        "clues": [
          "Although",
          "Moreover",
          "therefore",
          "However"
        ],
        "howItWorks": "The linkers 'Although', 'Moreover', 'therefore' and 'However' connect the ideas about water supply.",
        "paraSummaryA1": "Most water on Earth is salty. Desalination can help, but only some countries use it a lot."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Most modern plants rely on a method called reverse osmosis. First, seawater is drawn in through an intake pipe and filtered to remove sand, algae and other particles. It is then pumped at very high pressure against a semi-permeable membrane, a thin sheet whose pores are small enough to block salt while allowing water molecules to pass through. After this, the fresh water that emerges on the other side has minerals added to make it safe and pleasant to drink. Finally, the concentrated salty water left behind, known as brine, is discharged back into the sea.",
        "structure": "Process",
        "clues": [
          "First",
          "then",
          "After this",
          "Finally"
        ],
        "howItWorks": "The words 'First', 'then', 'After this' and 'Finally' show the stages of reverse osmosis.",
        "paraSummaryA1": "Seawater is cleaned and pushed through a thin sheet. Fresh water comes out, and salty water goes back."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "The older technique, thermal distillation, works on a principle similar to the natural water cycle: seawater is heated until it evaporates, and the vapour is then condensed as fresh water. Whereas distillation demands enormous amounts of heat, reverse osmosis consumes considerably less energy per litre, which largely explains why it has become the preferred choice for new plants. Distillation, by contrast, is still widely used in some Gulf states, where cheap oil and gas have made heating water less costly than it would be elsewhere. Even so, membrane technology is now spreading there as well.",
        "structure": "Comparison",
        "clues": [
          "similar to",
          "Whereas",
          "considerably less energy",
          "by contrast"
        ],
        "howItWorks": "The words 'Whereas', 'by contrast' and 'less ... than' compare two ways of removing salt.",
        "paraSummaryA1": "One old method boils seawater. The newer method uses less energy, so most new plants use it."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Desalination is not, however, without drawbacks. Even the most efficient plants are hardly cheap to run, and where electricity comes from fossil fuels, the process is far from carbon-neutral. Nor is the brine harmless: because it is denser than seawater, it can sink and settle on the seabed, where it may damage marine life unless it is carefully diluted. For these reasons, few experts regard desalination as a complete answer to water scarcity; most see it as one option among several, alongside conservation and the reuse of wastewater.",
        "structure": "Negative Words",
        "clues": [
          "not",
          "hardly",
          "far from",
          "Nor"
        ],
        "howItWorks": "Negative words like 'not', 'hardly', 'Nor' and 'few' show the problems of desalination.",
        "paraSummaryA1": "Desalination costs a lot and can harm the sea. It is not the only answer."
      }
    ],
    "overallSummaryA1": "Most water on Earth is salty. Desalination can help, but only some countries use it a lot. Seawater is cleaned and pushed through a thin sheet. Fresh water comes out, and salty water goes back. One old method boils seawater. The newer method uses less energy, so most new plants use it. Desalination costs a lot and can harm the sea. It is not the only answer.",
    "keyVocab": [
      {
        "word": "irrigate",
        "type": "v.",
        "meaning": "supply water to land or crops",
        "bangla": "সেচ দেওয়া",
        "synonyms": "water, flood, moisten"
      },
      {
        "word": "strain",
        "type": "n.",
        "meaning": "pressure that makes something hard to cope",
        "bangla": "চাপ",
        "synonyms": "pressure, stress, burden"
      },
      {
        "word": "membrane",
        "type": "n.",
        "meaning": "a very thin sheet that lets some things through",
        "bangla": "ঝিল্লি; পাতলা পর্দা",
        "synonyms": "film, layer, sheet"
      },
      {
        "word": "discharge",
        "type": "v.",
        "meaning": "release liquid or gas into a place",
        "bangla": "নির্গত করা",
        "synonyms": "release, emit, empty"
      },
      {
        "word": "condense",
        "type": "v.",
        "meaning": "change from gas into liquid",
        "bangla": "ঘনীভূত করা",
        "synonyms": "liquefy, compress, concentrate"
      },
      {
        "word": "drawback",
        "type": "n.",
        "meaning": "a disadvantage or problem",
        "bangla": "অসুবিধা",
        "synonyms": "disadvantage, downside, flaw"
      },
      {
        "word": "dilute",
        "type": "v.",
        "meaning": "make a liquid weaker by adding water",
        "bangla": "পাতলা করা",
        "synonyms": "thin, weaken, water down"
      },
      {
        "word": "scarcity",
        "type": "n.",
        "meaning": "a situation where something is in short supply",
        "bangla": "অভাব; স্বল্পতা",
        "synonyms": "shortage, lack, deficiency"
      }
    ]
  },
  {
    "id": "medium-24",
    "number": 24,
    "band": "BAND 7",
    "level": "medium",
    "levelLabel": "Level 3 · Band 7",
    "levelColor": "amber",
    "title": "The Power of Belief",
    "topic": "Medicine / Psychology",
    "estimatedMinutes": 4,
    "wordCount": 361,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "A placebo is a treatment that contains no active ingredient, such as a sugar pill or an injection of salt water. Despite being pharmacologically inert, such a substance can sometimes produce genuine improvements in a patient's condition. This phenomenon, known as the placebo effect, has long puzzled doctors: something with no medical power of its own appears, in certain circumstances, to make people feel better. Put differently, the benefit seems to come not from the pill itself but from the patient's response to receiving it.",
        "structure": "Paraphrase",
        "clues": [
          "contains no active ingredient",
          "pharmacologically inert",
          "no medical power of its own",
          "Put differently"
        ],
        "howItWorks": "The idea 'contains no active ingredient' is restated as 'pharmacologically inert' and 'no medical power of its own'.",
        "paraSummaryA1": "A placebo is a pill with no medicine in it. But sometimes it still helps people."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "For much of the twentieth century, the placebo effect was regarded mainly as a nuisance, something that had to be controlled for in clinical trials so that the true effect of a new drug could be measured. This is why many trials compare a drug with a placebo, often without patients or doctors knowing who receives which. More recently, however, researchers have begun to treat the effect as worthy of study in its own right. Brain-imaging studies suggest that, in the case of pain, believing in a treatment may trigger the release of the body's own natural painkillers, such as endorphins.",
        "structure": "Shift",
        "clues": [
          "For much of the twentieth century",
          "regarded mainly as a nuisance",
          "More recently, however",
          "worthy of study in its own right"
        ],
        "howItWorks": "The paragraph moves from the old view of placebos as a nuisance to the new view after 'More recently, however'.",
        "paraSummaryA1": "In the past, doctors saw the placebo effect as a problem. Now they study it seriously."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Curiously, the appearance of a treatment seems to matter. Research has suggested that capsules may be perceived as more powerful than tablets, and injections as more powerful still. In one well-known line of experiments, volunteers given a pill they were told was expensive reported greater pain relief than those told that an identical pill was cheap. Patients who receive warm, attentive care from a doctor also tend to report larger benefits than those who are treated briefly and impersonally, even when the treatment itself is exactly the same.",
        "structure": "Inference",
        "clues": [
          "the appearance of a treatment seems to matter",
          "told was expensive",
          "an identical pill was cheap",
          "even when the treatment itself is exactly the same"
        ],
        "howItWorks": "The reader can infer that patients' expectations, not the chemicals, cause much of the placebo effect.",
        "paraSummaryA1": "The look and price of a pill change how well it works. Kind doctors also help."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "It would be wrong, however, to conclude that belief can cure anything. Placebos do not shrink tumours or kill bacteria, and their effects are strongest for conditions that depend largely on subjective experience, such as pain, nausea and fatigue. Not every patient responds, and none of the improvements can be guaranteed. Perhaps most surprisingly, some studies have found that placebos can help even when patients are told openly that the pill contains nothing at all, a finding that challenges the long-held assumption that deception is always necessary.",
        "structure": "Extreme Words",
        "clues": [
          "anything",
          "strongest",
          "every",
          "none"
        ],
        "howItWorks": "Extreme words like 'anything', 'every', 'none' and 'always' show the limits of the placebo effect.",
        "paraSummaryA1": "Placebos cannot cure every illness. They help most with pain and tiredness."
      }
    ],
    "overallSummaryA1": "A placebo is a pill with no medicine in it. But sometimes it still helps people. In the past, doctors saw the placebo effect as a problem. Now they study it seriously. The look and price of a pill change how well it works. Kind doctors also help. Placebos cannot cure every illness. They help most with pain and tiredness.",
    "keyVocab": [
      {
        "word": "inert",
        "type": "adj.",
        "meaning": "having no active chemical effect",
        "bangla": "নিষ্ক্রিয়",
        "synonyms": "inactive, passive, neutral"
      },
      {
        "word": "phenomenon",
        "type": "n.",
        "meaning": "a fact or event that can be observed",
        "bangla": "ঘটনা; প্রপঞ্চ",
        "synonyms": "occurrence, event, happening"
      },
      {
        "word": "nuisance",
        "type": "n.",
        "meaning": "something annoying that causes problems",
        "bangla": "উপদ্রব; ঝামেলা",
        "synonyms": "annoyance, bother, problem"
      },
      {
        "word": "trigger",
        "type": "v.",
        "meaning": "cause something to start happening",
        "bangla": "সূচনা করা; উদ্দীপিত করা",
        "synonyms": "cause, prompt, set off"
      },
      {
        "word": "perceive",
        "type": "v.",
        "meaning": "notice or understand something in a certain way",
        "bangla": "উপলব্ধি করা",
        "synonyms": "see, regard, view"
      },
      {
        "word": "impersonally",
        "type": "adv.",
        "meaning": "in a cold way, without personal feeling",
        "bangla": "নৈর্ব্যক্তিকভাবে",
        "synonyms": "coldly, formally, distantly"
      },
      {
        "word": "subjective",
        "type": "adj.",
        "meaning": "based on personal feelings, not facts",
        "bangla": "ব্যক্তিনিষ্ঠ",
        "synonyms": "personal, individual, emotional"
      },
      {
        "word": "deception",
        "type": "n.",
        "meaning": "making someone believe something false",
        "bangla": "প্রতারণা",
        "synonyms": "trickery, deceit, dishonesty"
      }
    ]
  },
  {
    "id": "medium-25",
    "number": 25,
    "band": "BAND 7",
    "level": "medium",
    "levelLabel": "Level 3 · Band 7",
    "levelColor": "amber",
    "title": "Wayfinding Across the Pacific",
    "topic": "History / Geography",
    "estimatedMinutes": 4,
    "wordCount": 350,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "Around 3,000 years ago, seafarers associated with the Lapita culture began to settle the islands of western Polynesia, including Tonga and Samoa. After a long pause, voyagers pushed further east, and by roughly 1000 to 1200 CE they had reached the remote islands of Hawaii and Rapa Nui (Easter Island). New Zealand, the last major landmass to be occupied, was probably settled in the thirteenth century. All of these journeys took place many centuries before European navigators first entered the Pacific in the early sixteenth century.",
        "structure": "Time Words",
        "clues": [
          "Around 3,000 years ago",
          "After a long pause",
          "by roughly 1000 to 1200 CE",
          "in the thirteenth century"
        ],
        "howItWorks": "Time phrases like 'Around 3,000 years ago' and 'in the thirteenth century' show when each island group was settled.",
        "paraSummaryA1": "Polynesians settled Pacific islands over many centuries. They reached New Zealand last."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Remarkably, Polynesian navigators had no compasses, no charts and no instruments for measuring latitude. Nor did they use writing to record their routes. Their knowledge was not stored in books; it was passed down orally, often within particular families, over many generations. It is hardly surprising, then, that some early European visitors found it difficult to believe these voyages had been deliberate. Several later writers even argued that the islands had never been intentionally settled at all, but had been reached by canoes drifting accidentally on the currents.",
        "structure": "Negative Words",
        "clues": [
          "no compasses",
          "Nor",
          "not stored in books",
          "hardly surprising"
        ],
        "howItWorks": "Negative words like 'no', 'Nor', 'not', 'hardly' and 'never' show what the navigators did not have.",
        "paraSummaryA1": "The navigators had no maps or tools. Some Europeans did not believe they travelled on purpose."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Instead, navigators read the natural world around them. For example, they memorised the points on the horizon where particular stars rose and set, creating what is sometimes called a star compass. Ocean swells provided another guide, since a skilled navigator could sense changes in their pattern through the movement of the canoe beneath him. Other clues included birds such as terns and noddies, which fly out to sea to feed in the morning and return to land at dusk, and clouds that gather above islands, occasionally tinted green by the shallow lagoons below.",
        "structure": "Example or Examples",
        "clues": [
          "For example",
          "another guide",
          "Other clues included",
          "such as"
        ],
        "howItWorks": "The phrases 'For example', 'Other clues included' and 'such as' give examples of natural signs used for navigation.",
        "paraSummaryA1": "Navigators used stars, waves, birds and clouds to find their way."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Doubts about these skills were finally answered by a modern voyage. In 1976 the Hōkūleʻa, a reconstruction of a traditional double-hulled canoe, sailed from Hawaii to Tahiti without instruments, guided by the Micronesian master navigator Mau Piailug. The voyage covered roughly 4,000 kilometres and showed that planned long-distance voyages were entirely possible with traditional methods. Since then, the canoe has made many further voyages, including a journey around the world, and each voyage has helped to train a new generation of Pacific navigators.",
        "structure": "Repetition",
        "clues": [
          "a modern voyage",
          "The voyage",
          "long-distance voyages",
          "further voyages"
        ],
        "howItWorks": "The word 'voyage' is repeated through the paragraph to keep the focus on the modern canoe journeys.",
        "paraSummaryA1": "In 1976 a traditional canoe sailed to Tahiti without tools. This proved the old skills worked."
      }
    ],
    "overallSummaryA1": "Polynesians settled Pacific islands over many centuries. They reached New Zealand last. The navigators had no maps or tools. Some Europeans did not believe they travelled on purpose. Navigators used stars, waves, birds and clouds to find their way. In 1976 a traditional canoe sailed to Tahiti without tools. This proved the old skills worked.",
    "keyVocab": [
      {
        "word": "seafarer",
        "type": "n.",
        "meaning": "a person who travels by sea",
        "bangla": "সমুদ্রযাত্রী",
        "synonyms": "sailor, mariner, voyager"
      },
      {
        "word": "remote",
        "type": "adj.",
        "meaning": "far away from other places",
        "bangla": "প্রত্যন্ত; দূরবর্তী",
        "synonyms": "distant, isolated, faraway"
      },
      {
        "word": "orally",
        "type": "adv.",
        "meaning": "by speaking, not by writing",
        "bangla": "মৌখিকভাবে",
        "synonyms": "verbally, by word of mouth, spoken"
      },
      {
        "word": "deliberate",
        "type": "adj.",
        "meaning": "done on purpose, planned",
        "bangla": "ইচ্ছাকৃত",
        "synonyms": "intentional, planned, conscious"
      },
      {
        "word": "drift",
        "type": "v.",
        "meaning": "be carried slowly by water or air",
        "bangla": "ভেসে যাওয়া",
        "synonyms": "float, wander, coast"
      },
      {
        "word": "swell",
        "type": "n.",
        "meaning": "slow, large movement of waves in the sea",
        "bangla": "সমুদ্রের ঢেউয়ের উত্থান",
        "synonyms": "wave, surge, roll"
      },
      {
        "word": "tinted",
        "type": "adj.",
        "meaning": "lightly coloured",
        "bangla": "হালকা রঙে রাঙানো",
        "synonyms": "coloured, shaded, tinged"
      },
      {
        "word": "reconstruction",
        "type": "n.",
        "meaning": "a copy built to look like the original",
        "bangla": "পুনর্নির্মাণ",
        "synonyms": "replica, rebuilding, model"
      }
    ]
  },
  {
    "id": "medium-26",
    "number": 26,
    "band": "BAND 7",
    "level": "medium",
    "levelLabel": "Level 3 · Band 7",
    "levelColor": "amber",
    "title": "Invisible Pollution",
    "topic": "Environment / Science",
    "estimatedMinutes": 4,
    "wordCount": 345,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "Microplastics are pieces of plastic less than five millimetres in length. Some are manufactured at this tiny size, such as the microbeads once common in face scrubs and toothpaste, but most result from the gradual breakdown of larger items. Bottles, bags and fishing nets exposed to sunlight and waves slowly fragment into ever smaller particles, so that a single discarded object can eventually become thousands of minute fragments. In other words, the plastic does not disappear; it simply becomes harder to see.",
        "structure": "Paraphrase",
        "clues": [
          "tiny size",
          "minute fragments",
          "gradual breakdown",
          "slowly fragment"
        ],
        "howItWorks": "The idea of small size appears as 'tiny size' and 'minute fragments', and 'gradual breakdown' is restated as 'slowly fragment'.",
        "paraSummaryA1": "Microplastics are very small pieces of plastic. Most come from big plastic things that break up."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Because plastic is so durable and so widely used, these particles are now found almost everywhere, from Arctic sea ice to the deepest ocean trenches. Synthetic clothing is one significant source: each wash releases fibres that are too small to be caught by many treatment plants and consequently flow into rivers and the sea. Tyres wearing down on roads produce another stream of particles, which rainwater then carries into drains. As a result, marine animals ranging from plankton to whales swallow microplastics, often mistaking them for food.",
        "structure": "Cause/ Effect",
        "clues": [
          "Because",
          "consequently",
          "produce",
          "As a result"
        ],
        "howItWorks": "The words 'Because', 'consequently' and 'As a result' show the causes and effects of microplastic pollution.",
        "paraSummaryA1": "Clothes and tyres release tiny plastic bits. Sea animals eat them by mistake."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "The risks to human health are less well understood than those to wildlife. Microplastics have been detected in drinking water, seafood, salt and even human blood, yet scientists are far less certain about their effects inside the body than about their presence. Compared with larger debris, which can entangle animals or block their stomachs, microplastics may cause subtler harm, for instance by carrying chemical additives or provoking inflammation. Bottled water, perhaps surprisingly, has been found in some studies to contain more particles than tap water.",
        "structure": "Comparison",
        "clues": [
          "less well understood than",
          "far less certain",
          "Compared with",
          "subtler"
        ],
        "howItWorks": "Comparison words like 'less ... than', 'Compared with' and 'more ... than' compare risks and sources.",
        "paraSummaryA1": "Microplastics are in our food and water. Scientists do not yet know how much they harm us."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Several governments have already taken action against the problem. The United States and the United Kingdom, for example, banned microbeads in rinse-off cosmetics in the second half of the 2010s. Nevertheless, such measures address only a small fraction of the problem, since most microplastics come from the breakdown of larger waste. In addition, removing particles already in the environment is practically impossible. Therefore, many researchers argue that the most effective approach is to reduce plastic production and improve waste management, although international agreement on how to achieve this has proved difficult.",
        "structure": "Linkers",
        "clues": [
          "Nevertheless",
          "In addition",
          "Therefore",
          "although"
        ],
        "howItWorks": "The linkers 'Nevertheless', 'In addition', 'Therefore' and 'although' connect ideas about solutions.",
        "paraSummaryA1": "Some countries banned microbeads. But we need to make and waste less plastic."
      }
    ],
    "overallSummaryA1": "Microplastics are very small pieces of plastic. Most come from big plastic things that break up. Clothes and tyres release tiny plastic bits. Sea animals eat them by mistake. Microplastics are in our food and water. Scientists do not yet know how much they harm us. Some countries banned microbeads. But we need to make and waste less plastic.",
    "keyVocab": [
      {
        "word": "discarded",
        "type": "adj.",
        "meaning": "thrown away because no longer wanted",
        "bangla": "ফেলে দেওয়া",
        "synonyms": "thrown away, dumped, abandoned"
      },
      {
        "word": "minute",
        "type": "adj.",
        "meaning": "extremely small",
        "bangla": "অতি ক্ষুদ্র",
        "synonyms": "tiny, microscopic, minuscule"
      },
      {
        "word": "durable",
        "type": "adj.",
        "meaning": "lasting a long time without breaking",
        "bangla": "টেকসই",
        "synonyms": "long-lasting, tough, hard-wearing"
      },
      {
        "word": "synthetic",
        "type": "adj.",
        "meaning": "made by humans, not natural",
        "bangla": "কৃত্রিম",
        "synonyms": "artificial, man-made, manufactured"
      },
      {
        "word": "debris",
        "type": "n.",
        "meaning": "broken pieces of waste or rubbish",
        "bangla": "ধ্বংসাবশেষ; আবর্জনা",
        "synonyms": "waste, rubbish, remains"
      },
      {
        "word": "entangle",
        "type": "v.",
        "meaning": "catch something so it cannot escape",
        "bangla": "জড়িয়ে ফেলা",
        "synonyms": "trap, tangle, ensnare"
      },
      {
        "word": "inflammation",
        "type": "n.",
        "meaning": "red, painful swelling in part of the body",
        "bangla": "প্রদাহ",
        "synonyms": "swelling, irritation, redness"
      },
      {
        "word": "fraction",
        "type": "n.",
        "meaning": "a small part of something",
        "bangla": "ভগ্নাংশ; ক্ষুদ্র অংশ",
        "synonyms": "portion, part, segment"
      }
    ]
  },
  {
    "id": "medium-27",
    "number": 27,
    "band": "BAND 7",
    "level": "medium",
    "levelLabel": "Level 3 · Band 7",
    "levelColor": "amber",
    "title": "Nudging Better Choices",
    "topic": "Economics / Psychology",
    "estimatedMinutes": 4,
    "wordCount": 355,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "For much of its history, economics assumed that people are rational decision-makers who weigh costs and benefits carefully and act in their own best interests. Beginning in the 1970s, however, the psychologists Daniel Kahneman and Amos Tversky challenged this view, showing that human judgement is shaped by predictable mental shortcuts and biases. Their work helped to establish the field of behavioural economics, which was later popularised by Richard Thaler. Both Kahneman and Thaler were eventually awarded the Nobel Prize in economics, in 2002 and 2017 respectively.",
        "structure": "Shift",
        "clues": [
          "For much of its history",
          "however",
          "challenged this view"
        ],
        "howItWorks": "The paragraph starts with the old idea that people are rational, then 'however' turns to the new view.",
        "paraSummaryA1": "Economists once thought people always choose wisely. Psychologists showed this is not true."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Building on these ideas, Thaler and the legal scholar Cass Sunstein argued in their 2008 book Nudge that small changes in how choices are presented can steer behaviour without restricting freedom. A well-known example is automatic enrolment in workplace pension schemes: when employees are signed up by default and must actively opt out, participation rises sharply. Other examples include placing fruit at eye level in school canteens and sending tax letters that mention that most local people have already paid. In 2010 the British government even created a Behavioural Insights Team, informally called the 'Nudge Unit'.",
        "structure": "Example or Examples",
        "clues": [
          "A well-known example",
          "Other examples include",
          "even"
        ],
        "howItWorks": "The phrases 'A well-known example' and 'Other examples include' introduce real nudges.",
        "paraSummaryA1": "A nudge is a small change that helps people choose better. Pensions and school food are examples."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Defaults appear to be especially powerful. In some European countries, citizens are automatically registered as organ donors unless they object, while in neighbouring countries with similar cultures people must actively sign up. The proportion of registered donors in the first group has often been dramatically higher than in the second. Yet when people in both groups are surveyed, their stated attitudes towards donation tend to be broadly similar, and very few in either country say they feel strongly enough to change whatever option the form has already selected for them.",
        "structure": "Inference",
        "clues": [
          "automatically registered",
          "must actively sign up",
          "dramatically higher",
          "broadly similar"
        ],
        "howItWorks": "The reader can infer that most people simply accept the default option rather than making an active choice.",
        "paraSummaryA1": "Some countries make everyone an organ donor unless they say no. Those countries have many more donors."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Critics, however, argue that nudges are not always as effective or as harmless as their supporters claim. Some large reviews suggest that results seen in small experiments shrink considerably when the same nudges are applied to entire populations. Others raise ethical concerns: if governments can quietly steer every choice we make, who decides which outcomes are best? Few, if any, supporters believe that nudges can completely replace taxes or regulation, and most regard them as a cheap supplement rather than the only solution.",
        "structure": "Extreme Words",
        "clues": [
          "always",
          "entire populations",
          "every choice",
          "completely"
        ],
        "howItWorks": "Extreme words like 'always', 'every', 'completely' and 'the only' show the limits and dangers of nudges.",
        "paraSummaryA1": "Nudges do not always work well. They cannot replace laws and taxes."
      }
    ],
    "overallSummaryA1": "Economists once thought people always choose wisely. Psychologists showed this is not true. A nudge is a small change that helps people choose better. Pensions and school food are examples. Some countries make everyone an organ donor unless they say no. Those countries have many more donors. Nudges do not always work well. They cannot replace laws and taxes.",
    "keyVocab": [
      {
        "word": "rational",
        "type": "adj.",
        "meaning": "based on clear thinking and reason",
        "bangla": "যৌক্তিক",
        "synonyms": "logical, reasonable, sensible"
      },
      {
        "word": "bias",
        "type": "n.",
        "meaning": "an unfair tendency to favour one thing",
        "bangla": "পক্ষপাত",
        "synonyms": "prejudice, partiality, tendency"
      },
      {
        "word": "popularise",
        "type": "v.",
        "meaning": "make something known and liked by many people",
        "bangla": "জনপ্রিয় করা",
        "synonyms": "spread, promote, publicise"
      },
      {
        "word": "steer",
        "type": "v.",
        "meaning": "guide in a particular direction",
        "bangla": "পরিচালিত করা",
        "synonyms": "guide, direct, lead"
      },
      {
        "word": "enrolment",
        "type": "n.",
        "meaning": "officially joining a scheme or course",
        "bangla": "তালিকাভুক্তি",
        "synonyms": "registration, admission, sign-up"
      },
      {
        "word": "default",
        "type": "n.",
        "meaning": "an option chosen automatically unless changed",
        "bangla": "পূর্বনির্ধারিত বিকল্প",
        "synonyms": "standard setting, preset, norm"
      },
      {
        "word": "ethical",
        "type": "adj.",
        "meaning": "connected with what is morally right",
        "bangla": "নৈতিক",
        "synonyms": "moral, principled, fair"
      },
      {
        "word": "supplement",
        "type": "n.",
        "meaning": "something added to improve or complete",
        "bangla": "সম্পূরক",
        "synonyms": "addition, extra, complement"
      }
    ]
  },
  {
    "id": "medium-28",
    "number": 28,
    "band": "BAND 7",
    "level": "medium",
    "levelLabel": "Level 3 · Band 7",
    "levelColor": "amber",
    "title": "Cities That Trap Heat",
    "topic": "Environment / Urban Studies",
    "estimatedMinutes": 4,
    "wordCount": 354,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "On a calm summer evening, the centre of a large city can be several degrees warmer than the surrounding countryside. This phenomenon, known as the urban heat island, is generally more pronounced at night than during the day, and large cities tend to experience stronger effects than small towns. Within a single city, too, temperatures vary considerably. The contrast is greatest in districts dominated by concrete and asphalt, whereas neighbourhoods with parks, trees and open water remain noticeably cooler.",
        "structure": "Comparison",
        "clues": [
          "warmer than",
          "more pronounced at night than",
          "stronger effects than",
          "whereas"
        ],
        "howItWorks": "Comparison words like 'warmer than', 'stronger ... than' and 'whereas' compare cities with the countryside.",
        "paraSummaryA1": "Cities are hotter than the countryside, especially at night. Areas with trees are cooler."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "The way heat accumulates follows a daily cycle. First, during daylight hours, dark surfaces such as roads and roofs absorb large amounts of solar radiation instead of reflecting it. Next, this energy is stored in the dense materials of buildings and pavements, which behave rather like giant storage heaters. Then, after sunset, the stored heat is slowly released into the air, keeping night-time temperatures high. Finally, because tall buildings block the wind and trap warm air in the narrow streets between them, the city has little opportunity to cool before the sun rises again.",
        "structure": "Process",
        "clues": [
          "First",
          "Next",
          "Then",
          "Finally"
        ],
        "howItWorks": "The words 'First', 'Next', 'Then' and 'Finally' show the steps of how a city stores heat.",
        "paraSummaryA1": "Roads and buildings take in heat in the day. They let it out at night, so the city stays hot."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Several features of urban life add to the problem. Because cities have relatively little vegetation, there is less evaporation from plants and soil, a process that would otherwise cool the air. Waste heat from vehicles, factories and air conditioners also raises temperatures, creating a vicious circle: hotter streets lead to greater use of air conditioning, which in turn releases more heat outdoors. The consequences can be serious. During heatwaves, high night-time temperatures prevent the body from recovering, which is why heat-related deaths are often higher in cities, particularly among elderly people.",
        "structure": "Cause/ Effect",
        "clues": [
          "Because",
          "lead to",
          "in turn",
          "The consequences"
        ],
        "howItWorks": "The words 'Because', 'lead to' and 'which is why' show what causes urban heat and what it causes.",
        "paraSummaryA1": "Cities have few plants and many machines. This makes them hotter and can be dangerous for old people."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Many cities are now experimenting with ways to cool themselves. Planting street trees provides shade as well as cooling through evaporation from leaves. Cool roofs, painted white or covered in reflective materials, send sunlight back into the sky rather than absorbing it, and cool pavements work on the same principle at ground level. Green roofs, planted with grasses and small shrubs, offer a further cooling benefit while also absorbing rainwater. No single measure is likely to be enough, but in combination these cooling strategies could make urban summers more bearable.",
        "structure": "Repetition",
        "clues": [
          "cool themselves",
          "Cool roofs",
          "cool pavements",
          "further cooling benefit"
        ],
        "howItWorks": "The words 'cool' and 'cooling' are repeated to link all the different solutions.",
        "paraSummaryA1": "Cities use trees, white roofs and green roofs to stay cool."
      }
    ],
    "overallSummaryA1": "Cities are hotter than the countryside, especially at night. Areas with trees are cooler. Roads and buildings take in heat in the day. They let it out at night, so the city stays hot. Cities have few plants and many machines. This makes them hotter and can be dangerous for old people. Cities use trees, white roofs and green roofs to stay cool.",
    "keyVocab": [
      {
        "word": "pronounced",
        "type": "adj.",
        "meaning": "very noticeable or strong",
        "bangla": "স্পষ্ট; প্রকট",
        "synonyms": "marked, noticeable, distinct"
      },
      {
        "word": "asphalt",
        "type": "n.",
        "meaning": "black material used to make road surfaces",
        "bangla": "পিচ",
        "synonyms": "tarmac, bitumen, road surface"
      },
      {
        "word": "accumulate",
        "type": "v.",
        "meaning": "gradually increase in amount",
        "bangla": "জমা হওয়া",
        "synonyms": "build up, gather, collect"
      },
      {
        "word": "absorb",
        "type": "v.",
        "meaning": "take in heat, liquid or light",
        "bangla": "শোষণ করা",
        "synonyms": "soak up, take in, retain"
      },
      {
        "word": "vegetation",
        "type": "n.",
        "meaning": "plants in general in an area",
        "bangla": "উদ্ভিদ; গাছপালা",
        "synonyms": "plants, greenery, flora"
      },
      {
        "word": "vicious circle",
        "type": "phr.",
        "meaning": "a problem that keeps making itself worse",
        "bangla": "দুষ্টচক্র",
        "synonyms": "downward spiral, cycle, chain reaction"
      },
      {
        "word": "reflective",
        "type": "adj.",
        "meaning": "sending back light or heat",
        "bangla": "প্রতিফলক",
        "synonyms": "shiny, mirror-like, bright"
      },
      {
        "word": "bearable",
        "type": "adj.",
        "meaning": "able to be accepted or endured",
        "bangla": "সহনীয়",
        "synonyms": "tolerable, endurable, acceptable"
      }
    ]
  },
  {
    "id": "medium-29",
    "number": 29,
    "band": "BAND 7",
    "level": "medium",
    "levelLabel": "Level 3 · Band 7",
    "levelColor": "amber",
    "title": "From Wolf to Companion",
    "topic": "Biology / History",
    "estimatedMinutes": 4,
    "wordCount": 343,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "Dogs were the first animals to be domesticated, and the only large animal to be tamed before the development of agriculture. In other words, people were living alongside dogs while they were still hunter-gatherers, long before they began to keep sheep, goats or cattle. All modern dogs descend from wolves, or, to put it more precisely, from an ancient wolf population that has since died out, rather than from the grey wolves alive today, which are their closest living relatives rather than their direct ancestors.",
        "structure": "Paraphrase",
        "clues": [
          "domesticated",
          "tamed",
          "before the development of agriculture",
          "In other words"
        ],
        "howItWorks": "The idea 'before the development of agriculture' is restated as 'while they were still hunter-gatherers', and 'domesticated' as 'tamed'.",
        "paraSummaryA1": "Dogs were the first tame animals. They came from an old type of wolf."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Exactly when this relationship began remains uncertain. Genetic studies have proposed dates ranging from roughly 15,000 to as many as 40,000 years ago, while the oldest widely accepted archaeological evidence is more recent. One of the best-known finds is a dog buried alongside two humans at Bonn-Oberkassel in Germany, roughly 14,000 years ago. By around 10,000 years ago, dogs had accompanied people to most inhabited parts of the world, and in later millennia humans began to breed them selectively for tasks such as herding and guarding.",
        "structure": "Time Words",
        "clues": [
          "15,000 to as many as 40,000 years ago",
          "roughly 14,000 years ago",
          "By around 10,000 years ago",
          "in later millennia"
        ],
        "howItWorks": "Time phrases like 'roughly 14,000 years ago' and 'By around 10,000 years ago' show the history of dogs over time.",
        "paraSummaryA1": "Dogs lived with people thousands of years ago. Later, people bred dogs for different jobs."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "How domestication happened is equally unclear. It seems unlikely that early humans deliberately captured wolf cubs with the aim of creating a new kind of animal, since no one could have predicted such a distant outcome. One widely discussed theory proposes instead that some wolves were unusually tolerant of people and were not driven away when they scavenged near camps. Neither side, on this view, planned the partnership. Over many generations, the least fearful animals simply did better, and their unaggressive behaviour was passed on.",
        "structure": "Negative Words",
        "clues": [
          "unclear",
          "unlikely",
          "no one",
          "not driven away"
        ],
        "howItWorks": "Negative words like 'unclear', 'unlikely', 'no one', 'not' and 'Neither' show what probably did not happen.",
        "paraSummaryA1": "People did not plan to make dogs. Calm wolves came near camps and slowly became dogs."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Whatever its precise origins, the partnership clearly benefited both species. Wolves near camps gained access to food scraps; moreover, humans gained animals that could warn them of danger and help in hunting. However, domestication also changed dogs mentally. Although dogs tend to give up sooner than wolves on some problem-solving tasks, often looking to a human for help, they are remarkably good at following human gestures such as pointing. Therefore, some researchers believe that dogs and humans may have shaped each other's behaviour over thousands of years.",
        "structure": "Linkers",
        "clues": [
          "moreover",
          "However",
          "Although",
          "Therefore"
        ],
        "howItWorks": "The linkers 'moreover', 'However', 'Although' and 'Therefore' join the ideas about how dogs and people changed.",
        "paraSummaryA1": "Dogs and people helped each other. Dogs learned to understand human signals."
      }
    ],
    "overallSummaryA1": "Dogs were the first tame animals. They came from an old type of wolf. Dogs lived with people thousands of years ago. Later, people bred dogs for different jobs. People did not plan to make dogs. Calm wolves came near camps and slowly became dogs. Dogs and people helped each other. Dogs learned to understand human signals.",
    "keyVocab": [
      {
        "word": "domesticate",
        "type": "v.",
        "meaning": "tame an animal to live with people",
        "bangla": "গৃহপালিত করা",
        "synonyms": "tame, train, break in"
      },
      {
        "word": "descend from",
        "type": "phr.",
        "meaning": "come from an older family or group",
        "bangla": "বংশধর হওয়া",
        "synonyms": "derive from, originate from, stem from"
      },
      {
        "word": "ancestor",
        "type": "n.",
        "meaning": "a relative who lived long ago",
        "bangla": "পূর্বপুরুষ",
        "synonyms": "forebear, predecessor, forefather"
      },
      {
        "word": "archaeological",
        "type": "adj.",
        "meaning": "related to the study of ancient remains",
        "bangla": "প্রত্নতাত্ত্বিক",
        "synonyms": "ancient, historical, excavated"
      },
      {
        "word": "selectively",
        "type": "adv.",
        "meaning": "choosing carefully which ones to use",
        "bangla": "বাছাই করে",
        "synonyms": "carefully, choosily, deliberately"
      },
      {
        "word": "tolerant",
        "type": "adj.",
        "meaning": "willing to accept something without reacting badly",
        "bangla": "সহনশীল",
        "synonyms": "accepting, patient, easy-going"
      },
      {
        "word": "scavenge",
        "type": "v.",
        "meaning": "search for food among waste",
        "bangla": "উচ্ছিষ্ট খুঁজে খাওয়া",
        "synonyms": "forage, rummage, search"
      },
      {
        "word": "gesture",
        "type": "n.",
        "meaning": "a movement of the hand or body to communicate",
        "bangla": "অঙ্গভঙ্গি",
        "synonyms": "signal, sign, motion"
      }
    ]
  },
  {
    "id": "medium-30",
    "number": 30,
    "band": "BAND 7",
    "level": "medium",
    "levelLabel": "Level 3 · Band 7",
    "levelColor": "amber",
    "title": "Farming Upwards",
    "topic": "Agriculture / Technology",
    "estimatedMinutes": 4,
    "wordCount": 345,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "Agriculture has traditionally depended on large areas of open land, fertile soil and reasonably predictable weather. In recent years, however, a different model has attracted considerable attention and investment: vertical farming, in which crops are grown in stacked layers inside buildings, often in or near cities. Supporters argue that this approach could help feed expanding urban populations while using far less land, and that it might even allow fresh vegetables to be grown in deserts or cold northern climates where outdoor farming is difficult.",
        "structure": "Shift",
        "clues": [
          "traditionally",
          "In recent years, however",
          "a different model"
        ],
        "howItWorks": "The paragraph starts with traditional farming, then 'In recent years, however' turns to a new idea.",
        "paraSummaryA1": "Farming usually needs a lot of land. Now some people grow food inside tall buildings."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "In a typical vertical farm, every stage of growth is tightly controlled. First, seeds are planted not in soil but in a growing medium such as mineral wool or coconut fibre. Next, the young plants are placed on shelves stacked from floor to ceiling. Then a nutrient solution is circulated around their roots, a method known as hydroponics, while LED lights provide the particular wavelengths needed for photosynthesis. Finally, computers monitor temperature, humidity and carbon dioxide levels, adjusting them continuously until the crop is ready to harvest.",
        "structure": "Process",
        "clues": [
          "First",
          "Next",
          "Then",
          "Finally"
        ],
        "howItWorks": "The words 'First', 'Next', 'Then' and 'Finally' show the steps of growing food in a vertical farm.",
        "paraSummaryA1": "Seeds grow without soil on high shelves. Lights, water and computers help them grow."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Compared with conventional fields, vertical farms can produce far higher yields per square metre and use considerably less water, since much of it is recycled. Unlike outdoor crops, they are not exposed to droughts, floods or most pests, so pesticides are rarely needed. Their main weakness, by contrast, is their heavy demand for energy. Whereas sunlight on an open field is free, artificial lighting and climate control are expensive to run, which makes vertical farming more costly than traditional agriculture for the great majority of crops.",
        "structure": "Comparison",
        "clues": [
          "Compared with",
          "far higher",
          "Unlike",
          "by contrast"
        ],
        "howItWorks": "Comparison words like 'Compared with', 'Unlike', 'Whereas' and 'more costly than' compare vertical and normal farms.",
        "paraSummaryA1": "Vertical farms use less land and water. But they use a lot of expensive energy."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Cost, therefore, remains the central question. Because of high energy costs, most vertical farms grow leafy greens and herbs, which grow quickly and sell at high prices, rather than staple crops such as wheat or rice, whose low market value could never cover the cost of artificial light. Several well-funded companies have closed or cut back in recent years, partly because of rising electricity costs. Whether vertical farming becomes a significant source of food may depend on whether cheaper renewable energy can bring these costs down far enough.",
        "structure": "Repetition",
        "clues": [
          "Cost",
          "energy costs",
          "the cost of artificial light",
          "electricity costs"
        ],
        "howItWorks": "The word 'cost' is repeated many times to show that money is the main problem.",
        "paraSummaryA1": "Vertical farms are expensive to run. So they grow only quick, high-price plants like lettuce."
      }
    ],
    "overallSummaryA1": "Farming usually needs a lot of land. Now some people grow food inside tall buildings. Seeds grow without soil on high shelves. Lights, water and computers help them grow. Vertical farms use less land and water. But they use a lot of expensive energy. Vertical farms are expensive to run. So they grow only quick, high-price plants like lettuce.",
    "keyVocab": [
      {
        "word": "fertile",
        "type": "adj.",
        "meaning": "able to produce many good crops",
        "bangla": "উর্বর",
        "synonyms": "productive, rich, fruitful"
      },
      {
        "word": "stacked",
        "type": "adj.",
        "meaning": "arranged one on top of another",
        "bangla": "স্তূপীকৃত; থাকে থাকে সাজানো",
        "synonyms": "piled, layered, heaped"
      },
      {
        "word": "circulate",
        "type": "v.",
        "meaning": "move continuously around a system",
        "bangla": "সঞ্চালিত হওয়া",
        "synonyms": "flow, move around, cycle"
      },
      {
        "word": "humidity",
        "type": "n.",
        "meaning": "the amount of water in the air",
        "bangla": "আর্দ্রতা",
        "synonyms": "moisture, dampness, wetness"
      },
      {
        "word": "conventional",
        "type": "adj.",
        "meaning": "traditional and usual",
        "bangla": "প্রচলিত",
        "synonyms": "traditional, standard, ordinary"
      },
      {
        "word": "yield",
        "type": "n.",
        "meaning": "the amount of crop produced",
        "bangla": "ফলন",
        "synonyms": "harvest, output, crop"
      },
      {
        "word": "staple",
        "type": "adj.",
        "meaning": "main or most important, especially of food",
        "bangla": "প্রধান (খাদ্য)",
        "synonyms": "basic, main, essential"
      },
      {
        "word": "renewable",
        "type": "adj.",
        "meaning": "able to be replaced naturally, never running out",
        "bangla": "নবায়নযোগ্য",
        "synonyms": "sustainable, inexhaustible, green"
      }
    ]
  },
  {
    "id": "hard-31",
    "number": 31,
    "band": "BAND 8",
    "level": "hard",
    "levelLabel": "Level 4 · Band 8",
    "levelColor": "red",
    "title": "The Body's Hidden Clocks",
    "topic": "Biology / Medicine",
    "estimatedMinutes": 4,
    "wordCount": 387,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "In 1729 the French astronomer Jean-Jacques d'Ortous de Mairan placed a mimosa plant in a darkened cupboard and observed that its leaves continued to open each morning and fold each evening, as though some internal register of the hours persisted in the absence of sunlight. For almost two centuries afterwards, the observation remained a curiosity rather than the foundation of a discipline. Only in the 1950s did the term 'circadian', from the Latin for 'about a day', enter scientific usage, and it was not until the 1980s that researchers working on fruit flies isolated the first gene implicated in the cycle, work eventually recognised by a Nobel Prize in 2017.",
        "structure": "Time Words",
        "clues": [
          "In 1729",
          "For almost two centuries afterwards",
          "in the 1950s",
          "until the 1980s"
        ],
        "howItWorks": "Dates and time phrases such as 'In 1729', 'in the 1950s' and 'in 2017' trace the history of the science step by step.",
        "paraSummaryA1": "A scientist saw a plant move its leaves in the dark in 1729. Much later, scientists found the genes for the body clock."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "The mechanism those researchers uncovered is, in essence, a self-correcting loop. Certain genes produce proteins that accumulate inside the cell over the course of the day; as their concentration rises, they suppress the very genes responsible for making them, and consequently production slows. Because the proteins then gradually degrade, the inhibition lifts and the cycle begins again, a sequence that takes roughly twenty-four hours. Light entering the eye resets this cellular timekeeping through a small cluster of neurons in the hypothalamus, which is why bright screens late at night can delay the release of the sleep hormone melatonin.",
        "structure": "Cause/ Effect",
        "clues": [
          "consequently",
          "Because",
          "which is why"
        ],
        "howItWorks": "The words 'consequently', 'Because' and 'which is why' link each cause in the body clock to its result.",
        "paraSummaryA1": "Proteins build up and then stop their own genes. This makes a cycle of about 24 hours."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Yet the clock does not run identically in everyone. So-called morning types, or 'larks', reach their peak alertness considerably earlier than 'owls', whose physiological evening may begin long after midnight. Adolescents tend to drift later than either young children or older adults, whereas the elderly frequently wake earlier than they did in middle age. Such differences are partly heritable, and they appear more pronounced than the mild preferences people commonly describe when asked whether they enjoy early mornings.",
        "structure": "Comparison",
        "clues": [
          "earlier than",
          "later than",
          "whereas",
          "more pronounced than"
        ],
        "howItWorks": "Phrases like 'earlier than', 'later than' and 'whereas' compare the body clocks of different groups of people.",
        "paraSummaryA1": "Some people are morning people and some are night people. Teenagers sleep later than children and old people."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Researchers have coined the phrase 'social jetlag' to describe the gap between a person's biological timing and the hours demanded by work and school. For many owls the gap is equivalent to flying across several time zones every Monday morning and back again every Friday evening. It is telling that, in places where secondary schools have pushed back their opening times, attention in class has generally been reported to improve, and that teenagers who sleep through the first lesson are rarely, on closer inspection, simply lazy. The working week, it seems, was arranged by and for those who find dawn congenial.",
        "structure": "Inference",
        "clues": [
          "It is telling that",
          "rarely, on closer inspection, simply lazy",
          "arranged by and for those who find dawn congenial"
        ],
        "howItWorks": "The writer never says it directly, but we can infer that work and school hours suit morning people and are unfair to night people.",
        "paraSummaryA1": "Many night people must wake too early for work and school. This is like jetlag every week."
      }
    ],
    "overallSummaryA1": "A scientist saw a plant move its leaves in the dark in 1729. Much later, scientists found the genes for the body clock. Proteins build up and then stop their own genes. This makes a cycle of about 24 hours. Some people are morning people and some are night people. Teenagers sleep later than children and old people. Many night people must wake too early for work and school. This is like jetlag every week.",
    "keyVocab": [
      {
        "word": "persist",
        "type": "v.",
        "meaning": "continue to exist",
        "bangla": "টিকে থাকা",
        "synonyms": "endure, remain, last"
      },
      {
        "word": "curiosity",
        "type": "n.",
        "meaning": "something unusual and interesting",
        "bangla": "কৌতূহলের বস্তু",
        "synonyms": "oddity, novelty, rarity"
      },
      {
        "word": "implicated",
        "type": "adj.",
        "meaning": "involved in causing something",
        "bangla": "জড়িত",
        "synonyms": "involved, connected, associated"
      },
      {
        "word": "accumulate",
        "type": "v.",
        "meaning": "gradually increase in amount",
        "bangla": "জমা হওয়া",
        "synonyms": "build up, gather, amass"
      },
      {
        "word": "suppress",
        "type": "v.",
        "meaning": "stop or reduce an activity",
        "bangla": "দমন করা",
        "synonyms": "inhibit, restrain, curb"
      },
      {
        "word": "degrade",
        "type": "v.",
        "meaning": "break down slowly",
        "bangla": "ক্ষয় হওয়া",
        "synonyms": "decompose, break down, deteriorate"
      },
      {
        "word": "heritable",
        "type": "adj.",
        "meaning": "able to pass from parents to children",
        "bangla": "বংশগত",
        "synonyms": "inheritable, hereditary, genetic"
      },
      {
        "word": "congenial",
        "type": "adj.",
        "meaning": "pleasant and suited to someone",
        "bangla": "মনোরম, অনুকূল",
        "synonyms": "agreeable, pleasant, suitable"
      }
    ]
  },
  {
    "id": "hard-32",
    "number": 32,
    "band": "BAND 8",
    "level": "hard",
    "levelLabel": "Level 4 · Band 8",
    "levelColor": "red",
    "title": "Kuhn and the Structure of Revolutions",
    "topic": "Philosophy of Science",
    "estimatedMinutes": 4,
    "wordCount": 381,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "For much of the twentieth century, philosophers tended to picture science as a steadily rising edifice, each generation of investigators adding verified facts to a structure whose foundations were never seriously in doubt. Progress, on this account, was cumulative and essentially rational. In 1962, however, the American physicist-turned-historian Thomas Kuhn published The Structure of Scientific Revolutions, and the image began to crumble. Kuhn contended that the historical record told a different story: long periods of stability punctuated by abrupt, disorienting upheavals in which an entire way of practising science was discarded rather than improved.",
        "structure": "Shift",
        "clues": [
          "For much of the twentieth century",
          "however",
          "a different story"
        ],
        "howItWorks": "The paragraph starts with the old view of steady progress, then 'however' turns to Kuhn's very different view.",
        "paraSummaryA1": "People once thought science grew slowly and steadily. Kuhn said science changes in sudden jumps."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Central to his argument was the notion of a paradigm. By this Kuhn meant a shared framework of assumptions, methods and model problems that tells a scientific community which questions are worth asking and what counts as an acceptable answer. Working within this accepted model of practice, which Kuhn termed 'normal science', researchers do not seek fundamental novelty; they engage in puzzle-solving, refining the fit between the prevailing theory and nature. Such work is, in effect, a kind of tidying up, an extended effort to make the world conform to expectations the framework already supplies.",
        "structure": "Paraphrase",
        "clues": [
          "a paradigm",
          "a shared framework of assumptions",
          "this accepted model of practice",
          "puzzle-solving"
        ],
        "howItWorks": "The idea of 'a paradigm' is restated as 'a shared framework' and 'accepted model of practice', and 'puzzle-solving' becomes 'tidying up'.",
        "paraSummaryA1": "A paradigm is a set of shared ideas in science. Normal science solves small puzzles inside it."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Trouble arises when anomalies accumulate that no amount of adjustment can absorb. In the ensuing crisis a rival paradigm may emerge, and Kuhn's most provocative claim concerned what happens next. He argued that competing paradigms are incommensurable: there is no entirely neutral standpoint from which to compare them, because every observation is already shaped by the theory it is meant to test. Converting from one framework to another, he suggested, resembles a sudden change of perception more than a logical deduction, and some older scientists never make the switch at all.",
        "structure": "Extreme Words",
        "clues": [
          "no amount",
          "no entirely neutral standpoint",
          "every observation",
          "never make the switch at all"
        ],
        "howItWorks": "Absolute words like 'no amount', 'entirely', 'every' and 'never' show how strong Kuhn's claim was.",
        "paraSummaryA1": "Sometimes problems grow and a new paradigm appears. Kuhn said we cannot fairly compare the old and new ones."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Critics were quick to object that this account made science sound irrational, even a matter of mob psychology. Kuhn, however, denied that he had abandoned reason; he maintained instead that values such as accuracy, simplicity and fruitfulness guide theory choice, although they cannot dictate it in the manner of an algorithm. Moreover, the very success of his vocabulary complicates any assessment of his ideas. 'Paradigm shift' has migrated into management manuals and advertising, where it frequently denotes nothing more than a change of strategy. Nevertheless, his central insight, that science has a history which shapes its content, remains difficult to dismiss.",
        "structure": "Linkers",
        "clues": [
          "however",
          "although",
          "Moreover",
          "Nevertheless"
        ],
        "howItWorks": "Linkers such as 'however', 'although', 'Moreover' and 'Nevertheless' connect the criticisms and Kuhn's replies.",
        "paraSummaryA1": "Some critics said Kuhn made science look irrational. Still, his main idea is still important today."
      }
    ],
    "overallSummaryA1": "People once thought science grew slowly and steadily. Kuhn said science changes in sudden jumps. A paradigm is a set of shared ideas in science. Normal science solves small puzzles inside it. Sometimes problems grow and a new paradigm appears. Kuhn said we cannot fairly compare the old and new ones. Some critics said Kuhn made science look irrational. Still, his main idea is still important today.",
    "keyVocab": [
      {
        "word": "edifice",
        "type": "n.",
        "meaning": "a large, complex structure or system",
        "bangla": "অট্টালিকা, কাঠামো",
        "synonyms": "structure, construction, framework"
      },
      {
        "word": "cumulative",
        "type": "adj.",
        "meaning": "growing by adding one part after another",
        "bangla": "ক্রমবর্ধমান",
        "synonyms": "accumulative, growing, mounting"
      },
      {
        "word": "punctuated",
        "type": "adj.",
        "meaning": "interrupted from time to time",
        "bangla": "মাঝে মাঝে বাধাপ্রাপ্ত",
        "synonyms": "interrupted, broken, interspersed"
      },
      {
        "word": "anomaly",
        "type": "n.",
        "meaning": "something that does not fit the expected pattern",
        "bangla": "অসংগতি",
        "synonyms": "irregularity, deviation, oddity"
      },
      {
        "word": "incommensurable",
        "type": "adj.",
        "meaning": "having no common standard for comparison",
        "bangla": "অতুলনীয়, তুলনার অযোগ্য",
        "synonyms": "incomparable, incompatible, unrelated"
      },
      {
        "word": "provocative",
        "type": "adj.",
        "meaning": "causing strong reaction or debate",
        "bangla": "উসকানিমূলক",
        "synonyms": "controversial, challenging, stimulating"
      },
      {
        "word": "prevailing",
        "type": "adj.",
        "meaning": "most common or accepted at a time",
        "bangla": "প্রচলিত",
        "synonyms": "dominant, current, prevalent"
      },
      {
        "word": "dismiss",
        "type": "v.",
        "meaning": "reject as not important",
        "bangla": "উড়িয়ে দেওয়া",
        "synonyms": "reject, discount, disregard"
      }
    ]
  },
  {
    "id": "hard-33",
    "number": 33,
    "band": "BAND 8",
    "level": "hard",
    "levelLabel": "Level 4 · Band 8",
    "levelColor": "red",
    "title": "The Underground Trade of Fungi",
    "topic": "Ecology / Botany",
    "estimatedMinutes": 4,
    "wordCount": 363,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "Beneath almost every forest floor and farm field lies a partnership far older than agriculture. Mycorrhizal fungi colonise the roots of the great majority of land plants, and the range of species involved is remarkable. Orchids, for example, produce seeds so minute that they cannot germinate at all without a fungal partner to supply them with nutrients. Conifers such as pines and spruces depend on fungi that wrap their root tips in a dense sheath, while many staple crops, for instance wheat and maize, host fungi that grow inside the root cells themselves.",
        "structure": "Example or Examples",
        "clues": [
          "for example",
          "such as",
          "for instance"
        ],
        "howItWorks": "'For example', 'such as' and 'for instance' introduce orchids, pines and crops as examples of plants that use fungi.",
        "paraSummaryA1": "Most land plants live with fungi in their roots. Orchids, pine trees and wheat are examples."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "The association is established through a carefully staged exchange of signals. First, a plant short of phosphorus releases chemical compounds from its roots into the surrounding soil. These signals then stimulate dormant fungal spores to germinate and to branch vigorously towards their source. Next, the fungus attaches to the root surface and, in the commonest type of partnership, penetrates the outer cells to form tiny, tree-shaped structures. Finally, a trade begins across these structures: the fungus delivers phosphorus and nitrogen gathered by its far-reaching threads, and the plant pays in sugars produced by photosynthesis.",
        "structure": "Process",
        "clues": [
          "First",
          "then",
          "Next",
          "Finally"
        ],
        "howItWorks": "'First', 'then', 'Next' and 'Finally' show the stages by which a plant and a fungus become partners.",
        "paraSummaryA1": "The plant sends a chemical signal and the fungus grows to the root. Then they trade food."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Because a single fungus can colonise several plants at once, and a single plant can host several fungi, the result is a network, sometimes called the 'wood wide web'. Within this network, carbon, water and chemical warnings are said to pass from one tree to another. Some researchers have described the network as a means by which large 'mother trees' nourish their shaded seedlings, and the network has accordingly become a favourite image in popular books and documentaries, which present the forest as a cooperative community rather than an arena of competition.",
        "structure": "Repetition",
        "clues": [
          "a network",
          "this network",
          "the network"
        ],
        "howItWorks": "The word 'network' is repeated again and again to keep the main idea in focus.",
        "paraSummaryA1": "Fungi connect many trees together like a web. Many books say trees share food through it."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Not all scientists accept this picture. A 2023 review of the field concluded that several widely repeated claims rest on surprisingly little evidence: field studies have rarely demonstrated that fungal links, rather than ordinary soil pathways, carry the resources measured, and there is no convincing proof that mother trees preferentially feed their own offspring. None of this means the networks are unimportant. It does suggest, though, that an appealing metaphor has outrun the data, and that unverified stories can hardly substitute for careful measurement.",
        "structure": "Negative Words",
        "clues": [
          "Not all",
          "rarely",
          "no convincing proof",
          "None of this"
        ],
        "howItWorks": "Negative words like 'Not all', 'rarely', 'no' and 'hardly' show doubts about the popular story.",
        "paraSummaryA1": "Some scientists say there is not enough proof. The idea of mother trees may be too simple."
      }
    ],
    "overallSummaryA1": "Most land plants live with fungi in their roots. Orchids, pine trees and wheat are examples. The plant sends a chemical signal and the fungus grows to the root. Then they trade food. Fungi connect many trees together like a web. Many books say trees share food through it. Some scientists say there is not enough proof. The idea of mother trees may be too simple.",
    "keyVocab": [
      {
        "word": "colonise",
        "type": "v.",
        "meaning": "settle and grow in a place",
        "bangla": "বসতি গড়া, দখল করা",
        "synonyms": "occupy, settle, inhabit"
      },
      {
        "word": "germinate",
        "type": "v.",
        "meaning": "begin to grow from a seed or spore",
        "bangla": "অঙ্কুরিত হওয়া",
        "synonyms": "sprout, bud, develop"
      },
      {
        "word": "dormant",
        "type": "adj.",
        "meaning": "alive but not active now",
        "bangla": "সুপ্ত",
        "synonyms": "inactive, inert, latent"
      },
      {
        "word": "penetrate",
        "type": "v.",
        "meaning": "go into or through something",
        "bangla": "ভেদ করা",
        "synonyms": "pierce, enter, permeate"
      },
      {
        "word": "arena",
        "type": "n.",
        "meaning": "a place of competition or activity",
        "bangla": "ক্ষেত্র, রঙ্গমঞ্চ",
        "synonyms": "field, sphere, battleground"
      },
      {
        "word": "preferentially",
        "type": "adv.",
        "meaning": "in a way that favours one over others",
        "bangla": "অগ্রাধিকার দিয়ে",
        "synonyms": "selectively, favourably, partially"
      },
      {
        "word": "metaphor",
        "type": "n.",
        "meaning": "an image used to describe something else",
        "bangla": "রূপক",
        "synonyms": "image, symbol, figure of speech"
      },
      {
        "word": "outrun",
        "type": "v.",
        "meaning": "go further or faster than something",
        "bangla": "ছাড়িয়ে যাওয়া",
        "synonyms": "exceed, surpass, outstrip"
      }
    ]
  },
  {
    "id": "hard-34",
    "number": 34,
    "band": "BAND 8",
    "level": "hard",
    "levelLabel": "Level 4 · Band 8",
    "levelColor": "red",
    "title": "Does Language Shape Thought?",
    "topic": "Linguistics / Psychology",
    "estimatedMinutes": 4,
    "wordCount": 355,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "In the 1930s the amateur linguist Benjamin Lee Whorf, building on the ideas of his teacher Edward Sapir, argued that the grammar of a language moulds the way its speakers perceive reality. His most famous claim, that the Hopi language contained no words or grammatical forms referring to time as English speakers understand it, was widely admired. Later scholarship, however, proved far less kind. Detailed fieldwork in the 1980s documented an abundance of temporal expressions in Hopi, and the rise of theories stressing universal features of human language left Whorf's hypothesis looking more like romantic speculation than a scientific proposal.",
        "structure": "Shift",
        "clues": [
          "was widely admired",
          "Later scholarship, however",
          "far less kind"
        ],
        "howItWorks": "The paragraph begins with Whorf's admired idea, then 'Later scholarship, however' turns to the evidence against it.",
        "paraSummaryA1": "Whorf said language changes how we see the world. Later, scholars showed his ideas about Hopi were wrong."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "The strong form of the hypothesis, sometimes labelled linguistic determinism, holds that people cannot think what their language does not allow them to say. Few researchers now defend it. Speakers are not imprisoned by their vocabulary: a language lacking a word for a concept does not leave its users unable to grasp that concept, and the existence of an 'untranslatable' term in another tongue never means that its meaning is inexpressible, only that expressing it takes more words. Nor do infants wait for grammar before forming categories of their own.",
        "structure": "Negative Words",
        "clues": [
          "cannot",
          "Few",
          "not imprisoned",
          "unable"
        ],
        "howItWorks": "Negative words like 'cannot', 'Few', 'not', 'unable', 'never' and 'Nor' reject the strong form of the theory.",
        "paraSummaryA1": "Most experts do not think language limits our thoughts. We can understand ideas with no word for them."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "A weaker version, by contrast, has enjoyed a revival. Speakers of Guugu Yimithirr, an Aboriginal language of northern Queensland, describe spatial relations using compass directions rather than 'left' and 'right', and they keep track of their orientation far more reliably than English speakers do, even indoors. Similarly, Russian obliges speakers to distinguish lighter blues from darker ones with separate basic words, whereas English does not; in laboratory tests, Russian speakers have discriminated between such shades slightly faster than their English-speaking counterparts.",
        "structure": "Comparison",
        "clues": [
          "by contrast",
          "rather than",
          "far more reliably than",
          "Similarly"
        ],
        "howItWorks": "Comparison words like 'by contrast', 'whereas' and 'faster than' compare speakers of different languages.",
        "paraSummaryA1": "Some languages use north and south instead of left and right. Russian speakers see two blues faster."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "What is striking about these findings is their scale. The differences are typically recorded in fractions of a second, or in the accuracy with which someone points towards a distant landmark, not in incompatible visions of the cosmos. The Russian advantage, moreover, disappears when participants are asked to perform a simultaneous verbal task, such as silently rehearsing a string of digits. The debate that once concerned whether language builds walls around thought has quietly become a question of how far it tilts the floor.",
        "structure": "Inference",
        "clues": [
          "recorded in fractions of a second",
          "disappears when participants are asked to perform a simultaneous verbal task",
          "how far it tilts the floor"
        ],
        "howItWorks": "We can infer that language really affects thinking, but only a little, and only while we are actively using words.",
        "paraSummaryA1": "The differences between speakers are very small. Language changes thinking only a little."
      }
    ],
    "overallSummaryA1": "Whorf said language changes how we see the world. Later, scholars showed his ideas about Hopi were wrong. Most experts do not think language limits our thoughts. We can understand ideas with no word for them. Some languages use north and south instead of left and right. Russian speakers see two blues faster. The differences between speakers are very small. Language changes thinking only a little.",
    "keyVocab": [
      {
        "word": "mould",
        "type": "v.",
        "meaning": "shape or strongly influence",
        "bangla": "গঠন করা",
        "synonyms": "shape, form, influence"
      },
      {
        "word": "abundance",
        "type": "n.",
        "meaning": "a very large quantity",
        "bangla": "প্রাচুর্য",
        "synonyms": "plenty, wealth, profusion"
      },
      {
        "word": "speculation",
        "type": "n.",
        "meaning": "ideas formed without firm evidence",
        "bangla": "অনুমান",
        "synonyms": "conjecture, guesswork, theorising"
      },
      {
        "word": "determinism",
        "type": "n.",
        "meaning": "belief that events are fixed by causes",
        "bangla": "নির্ধারণবাদ, নিয়তিবাদ",
        "synonyms": "fatalism, predestination, inevitability"
      },
      {
        "word": "revival",
        "type": "n.",
        "meaning": "a return to popularity or use",
        "bangla": "পুনরুজ্জীবন",
        "synonyms": "resurgence, comeback, renewal"
      },
      {
        "word": "orientation",
        "type": "n.",
        "meaning": "sense of one's position or direction",
        "bangla": "দিকনির্ণয়",
        "synonyms": "direction, bearing, position"
      },
      {
        "word": "discriminate",
        "type": "v.",
        "meaning": "notice a difference between things",
        "bangla": "পার্থক্য করা",
        "synonyms": "distinguish, differentiate, tell apart"
      },
      {
        "word": "simultaneous",
        "type": "adj.",
        "meaning": "happening at the same time",
        "bangla": "যুগপৎ, একই সময়ে",
        "synonyms": "concurrent, coinciding, parallel"
      }
    ]
  },
  {
    "id": "hard-35",
    "number": 35,
    "band": "BAND 8",
    "level": "hard",
    "levelLabel": "Level 4 · Band 8",
    "levelColor": "red",
    "title": "Life from the Deep",
    "topic": "Earth Science / Biology",
    "estimatedMinutes": 4,
    "wordCount": 375,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "In 1977 scientists aboard the submersible Alvin, exploring the Galápagos Rift more than two kilometres below the surface, encountered something no one had predicted: warm springs on the seafloor surrounded by dense colonies of clams and giant tube worms. Two years later, on the East Pacific Rise, researchers found far hotter vents, the so-called black smokers, belching mineral-laden fluid at temperatures above 350°C. In 2000 a third type came to light in the mid-Atlantic, where pale towers of carbonate rock, collectively named the Lost City, rise from cooler, alkaline springs. Since then, hundreds of vent fields have been mapped.",
        "structure": "Time Words",
        "clues": [
          "In 1977",
          "Two years later",
          "In 2000",
          "Since then"
        ],
        "howItWorks": "'In 1977', 'Two years later', 'In 2000' and 'Since then' show the order of discoveries over time.",
        "paraSummaryA1": "Scientists found hot springs on the deep seafloor in 1977. They found other kinds later."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Vents form wherever seawater meets the restless geology of the crust. First, cold water seeps downwards through cracks in the ocean floor. As it descends, the water is then heated by underlying magma or, at sites like the Lost City, altered by reactions with mantle rock, dissolving metals and sulphur compounds along the way. Next, the hot, buoyant fluid rises back to the seabed. Finally, on meeting near-freezing ocean water, the dissolved minerals precipitate, building chimneys and supplying microbes with the chemical energy they use, in place of sunlight, to make food.",
        "structure": "Process",
        "clues": [
          "First",
          "then",
          "Next",
          "Finally"
        ],
        "howItWorks": "'First', 'then', 'Next' and 'Finally' show the stages of how a vent forms.",
        "paraSummaryA1": "Cold water goes down into the rock and gets hot. It comes back up and makes chimneys."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "These discoveries revived speculation about the origin of life. Some researchers propose that the first living cells emerged not in a sunlit pool but in the porous interiors of alkaline vents. There, a difference in acidity between vent fluid and seawater, separated by thin mineral walls, could have acted as a natural battery, a gradient strikingly similar to the one modern cells exploit to generate energy. On this view, life's beginnings owed less to a lucky chemical accident than to a ready-made power source supplied by the rocks themselves.",
        "structure": "Paraphrase",
        "clues": [
          "the origin of life",
          "the first living cells emerged",
          "life's beginnings",
          "a natural battery"
        ],
        "howItWorks": "'The origin of life' is restated as 'life's beginnings', and 'a natural battery' is restated as 'a ready-made power source'.",
        "paraSummaryA1": "Some scientists think life began at deep-sea vents. The vents gave energy like a battery."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "The hypothesis is elegant; nevertheless, it faces serious objections. Many of the molecules on which life depends, including RNA, tend to break apart in water, and the open ocean would also dilute any promising compounds before they could combine. Some chemists therefore favour land-based settings, such as volcanic pools that repeatedly dry out and refill, echoing Charles Darwin's passing reference to a 'warm little pond'. Moreover, laboratory attempts to reproduce vent chemistry have so far yielded only modest organic products. Although the question remains open, it has at least become one that experiments can address.",
        "structure": "Linkers",
        "clues": [
          "nevertheless",
          "therefore",
          "Moreover",
          "Although"
        ],
        "howItWorks": "Linkers such as 'nevertheless', 'therefore', 'Moreover' and 'Although' connect the problems with the vent theory.",
        "paraSummaryA1": "There are problems with the vent idea. Some scientists think life began in pools on land."
      }
    ],
    "overallSummaryA1": "Scientists found hot springs on the deep seafloor in 1977. They found other kinds later. Cold water goes down into the rock and gets hot. It comes back up and makes chimneys. Some scientists think life began at deep-sea vents. The vents gave energy like a battery. There are problems with the vent idea. Some scientists think life began in pools on land.",
    "keyVocab": [
      {
        "word": "submersible",
        "type": "n.",
        "meaning": "a small craft for deep underwater work",
        "bangla": "ডুবোযান",
        "synonyms": "submarine, underwater vessel, bathyscaphe"
      },
      {
        "word": "belch",
        "type": "v.",
        "meaning": "send out smoke or fluid with force",
        "bangla": "উদ্গিরণ করা",
        "synonyms": "emit, discharge, spew"
      },
      {
        "word": "seep",
        "type": "v.",
        "meaning": "flow slowly through small openings",
        "bangla": "চুঁইয়ে পড়া",
        "synonyms": "ooze, leak, trickle"
      },
      {
        "word": "buoyant",
        "type": "adj.",
        "meaning": "able to float or rise",
        "bangla": "ভাসমান",
        "synonyms": "floating, light, rising"
      },
      {
        "word": "precipitate",
        "type": "v.",
        "meaning": "separate out as a solid from liquid",
        "bangla": "অধঃক্ষিপ্ত হওয়া",
        "synonyms": "deposit, settle, crystallise"
      },
      {
        "word": "porous",
        "type": "adj.",
        "meaning": "full of very small holes",
        "bangla": "ছিদ্রযুক্ত",
        "synonyms": "permeable, spongy, absorbent"
      },
      {
        "word": "gradient",
        "type": "n.",
        "meaning": "a gradual difference between two areas",
        "bangla": "নতিমাত্রা, পার্থক্যের ঢাল",
        "synonyms": "slope, difference, variation"
      },
      {
        "word": "dilute",
        "type": "v.",
        "meaning": "make weaker by adding liquid",
        "bangla": "পাতলা করা",
        "synonyms": "weaken, thin, water down"
      }
    ]
  },
  {
    "id": "hard-36",
    "number": 36,
    "band": "BAND 8",
    "level": "hard",
    "levelLabel": "Level 4 · Band 8",
    "levelColor": "red",
    "title": "Shared Resources and Their Fate",
    "topic": "Economics / Environment",
    "estimatedMinutes": 4,
    "wordCount": 379,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "In 1968 the ecologist Garrett Hardin published an essay in the journal Science asking readers to imagine a pasture open to all. Each herder, he reasoned, gains the full benefit of adding one more animal to the pasture, while the cost of overgrazing is spread among everyone who uses it. Each herder therefore adds another animal, and then another, and so does every other herder. Hardin called the outcome the tragedy of the commons, and the word 'tragedy' was chosen with care: in the classical sense, a tragedy is a disaster that unfolds inexorably from the characters' own choices.",
        "structure": "Repetition",
        "clues": [
          "Each herder",
          "every other herder",
          "the pasture",
          "tragedy"
        ],
        "howItWorks": "The words 'herder', 'pasture' and 'tragedy' are repeated to build up Hardin's picture.",
        "paraSummaryA1": "Hardin imagined a field shared by many farmers. Each farmer adds more animals, and the field is ruined."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "The logic proved enormously influential because it seemed to explain so much, from collapsing fisheries to polluted air. Since no individual user bears the full consequences of depletion, the argument ran, rational self-interest inevitably leads to ruin. As a result, policymakers concluded that shared resources had to be either divided into private property or placed under government control. Hardin's essay consequently shaped decades of environmental and development policy, often encouraging the nationalisation of forests and fisheries that local communities had previously managed themselves.",
        "structure": "Cause/ Effect",
        "clues": [
          "because",
          "Since",
          "leads to",
          "As a result"
        ],
        "howItWorks": "'Because', 'Since', 'leads to', 'As a result' and 'consequently' show causes and their effects.",
        "paraSummaryA1": "Many people believed Hardin's idea. So governments took control of forests and fisheries."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "For two decades this diagnosis went largely unchallenged. The political scientist Elinor Ostrom, however, noticed that it often failed to describe what actually happened on the ground. Rather than assuming that users were trapped, she and her colleagues examined real communities and found many that had sustained common resources for generations without either privatisation or state management. Her 1990 book Governing the Commons identified recurring features of successful arrangements, such as clearly defined boundaries, rules suited to local conditions and graduated sanctions for those who break them. In 2009 she became the first woman awarded the Nobel Prize in economics.",
        "structure": "Shift",
        "clues": [
          "went largely unchallenged",
          "however",
          "Rather than"
        ],
        "howItWorks": "The paragraph starts with Hardin's accepted idea, then 'however' turns to Ostrom's opposite findings.",
        "paraSummaryA1": "Elinor Ostrom studied real villages. She found many people share resources well for a long time."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Her cases ranged widely across continents. In the Swiss village of Törbel, for instance, farmers have regulated the use of high alpine meadows through written rules dating back to the fifteenth century, including a rule that no household may send more cows to the summer pasture than it can feed through the winter. Irrigators around Valencia in Spain provide another example: their Water Tribunal still meets weekly outside the city's cathedral to settle disputes over channels. Similar arrangements, such as communally owned forests in Japanese mountain villages, suggest that tragedy is a possibility rather than a destiny.",
        "structure": "Example or Examples",
        "clues": [
          "for instance",
          "another example",
          "such as"
        ],
        "howItWorks": "'For instance', 'another example' and 'such as' introduce real places where people share resources well.",
        "paraSummaryA1": "A Swiss village and Spanish farmers share land and water fairly. Japanese villages share forests too."
      }
    ],
    "overallSummaryA1": "Hardin imagined a field shared by many farmers. Each farmer adds more animals, and the field is ruined. Many people believed Hardin's idea. So governments took control of forests and fisheries. Elinor Ostrom studied real villages. She found many people share resources well for a long time. A Swiss village and Spanish farmers share land and water fairly. Japanese villages share forests too.",
    "keyVocab": [
      {
        "word": "inexorably",
        "type": "adv.",
        "meaning": "in a way that cannot be stopped",
        "bangla": "অনিবার্যভাবে",
        "synonyms": "relentlessly, inevitably, unstoppably"
      },
      {
        "word": "depletion",
        "type": "n.",
        "meaning": "reduction in the amount of a resource",
        "bangla": "নিঃশেষ হওয়া, ক্ষয়",
        "synonyms": "exhaustion, reduction, draining"
      },
      {
        "word": "nationalisation",
        "type": "n.",
        "meaning": "moving something into state ownership",
        "bangla": "জাতীয়করণ",
        "synonyms": "state ownership, public ownership, socialisation"
      },
      {
        "word": "diagnosis",
        "type": "n.",
        "meaning": "an explanation of what a problem is",
        "bangla": "রোগনির্ণয়, সমস্যার ব্যাখ্যা",
        "synonyms": "analysis, assessment, verdict"
      },
      {
        "word": "sustain",
        "type": "v.",
        "meaning": "keep something going over time",
        "bangla": "টিকিয়ে রাখা",
        "synonyms": "maintain, preserve, support"
      },
      {
        "word": "sanction",
        "type": "n.",
        "meaning": "a penalty for breaking a rule",
        "bangla": "শাস্তি",
        "synonyms": "penalty, punishment, deterrent"
      },
      {
        "word": "tribunal",
        "type": "n.",
        "meaning": "a body that settles disputes",
        "bangla": "বিচারসভা, ট্রাইব্যুনাল",
        "synonyms": "court, council, panel"
      },
      {
        "word": "destiny",
        "type": "n.",
        "meaning": "something that is certain to happen",
        "bangla": "নিয়তি",
        "synonyms": "fate, fortune, inevitability"
      }
    ]
  },
  {
    "id": "hard-37",
    "number": 37,
    "band": "BAND 8",
    "level": "hard",
    "levelLabel": "Level 4 · Band 8",
    "levelColor": "red",
    "title": "The Changing Brain",
    "topic": "Neuroscience",
    "estimatedMinutes": 4,
    "wordCount": 352,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "For most of the twentieth century, textbooks taught that the adult human brain was essentially fixed. Neurons, it was assumed, were all produced before or shortly after birth, no new ones could ever be added, and every cell lost to injury or age was lost forever. The only changes thought possible after childhood were those of decline. This consensus was never entirely without dissenters, but it was so complete that evidence to the contrary was routinely dismissed as experimental error.",
        "structure": "Extreme Words",
        "clues": [
          "all produced",
          "no new ones could ever",
          "every cell",
          "The only changes"
        ],
        "howItWorks": "Extreme words like 'all', 'no', 'ever', 'every' and 'only' show how absolute the old belief was.",
        "paraSummaryA1": "People once thought the adult brain could not change. They believed it could only get worse."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "It is now clear that experience physically reshapes the brain throughout life, and the sequence by which learning leaves its trace is reasonably well understood. First, when two connected neurons are repeatedly activated together, the junction between them, the synapse, becomes more efficient at transmitting signals. Then, over days, the receiving neuron may grow new branches and spines that create additional contacts. Meanwhile, connections that fall into disuse are gradually pruned away. Finally, pathways used intensively over long periods can acquire thicker insulating sheaths, allowing signals to travel faster.",
        "structure": "Process",
        "clues": [
          "First",
          "Then",
          "Meanwhile",
          "Finally"
        ],
        "howItWorks": "'First', 'Then', 'Meanwhile' and 'Finally' show the stages of how learning changes the brain.",
        "paraSummaryA1": "When we learn, brain connections get stronger. Unused connections slowly disappear."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Some of the most cited evidence comes from London's taxi drivers, who must memorise thousands of streets to pass a notoriously demanding examination. Brain scans revealed that a rear portion of their hippocampus, a structure involved in spatial memory, was larger than in comparable people who did not drive taxis. Bus drivers, whose routes are fixed, did not show the same enlargement, which suggests that navigation rather than driving made the difference. Children, by contrast, display greater plasticity than adults, often recovering language after brain injuries that would leave an older patient permanently impaired.",
        "structure": "Comparison",
        "clues": [
          "larger than",
          "did not show the same",
          "rather than",
          "by contrast"
        ],
        "howItWorks": "Phrases like 'larger than', 'by contrast' and 'greater plasticity than' compare taxi drivers, bus drivers, children and adults.",
        "paraSummaryA1": "London taxi drivers have a bigger memory area in the brain. Children's brains change more easily than adults'."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Such findings proved irresistible to a growing commercial industry selling games that promised to make users sharper, younger and more resilient. In 2016 one prominent company agreed to pay two million dollars to settle charges from American regulators that its advertising had been deceptive. Independent reviews of the research have repeatedly found that players improve substantially at the tasks they practise, while gains in everyday memory or reasoning are far harder to detect. The brain, it appears, learns precisely what it is asked to do, and not much else.",
        "structure": "Inference",
        "clues": [
          "agreed to pay two million dollars to settle charges",
          "far harder to detect",
          "learns precisely what it is asked to do, and not much else"
        ],
        "howItWorks": "We can infer that brain-training games do not make people generally smarter; they only make them better at the games.",
        "paraSummaryA1": "Companies sell brain games. People get better at the games, but not at other things."
      }
    ],
    "overallSummaryA1": "People once thought the adult brain could not change. They believed it could only get worse. When we learn, brain connections get stronger. Unused connections slowly disappear. London taxi drivers have a bigger memory area in the brain. Children's brains change more easily than adults'. Companies sell brain games. People get better at the games, but not at other things.",
    "keyVocab": [
      {
        "word": "consensus",
        "type": "n.",
        "meaning": "general agreement among a group",
        "bangla": "ঐকমত্য",
        "synonyms": "agreement, accord, unanimity"
      },
      {
        "word": "dissenter",
        "type": "n.",
        "meaning": "a person who disagrees with accepted views",
        "bangla": "ভিন্নমতাবলম্বী",
        "synonyms": "objector, critic, nonconformist"
      },
      {
        "word": "prune",
        "type": "v.",
        "meaning": "cut away unwanted parts",
        "bangla": "ছাঁটাই করা",
        "synonyms": "trim, cut back, remove"
      },
      {
        "word": "insulating",
        "type": "adj.",
        "meaning": "covering to protect or block signals",
        "bangla": "অন্তরক",
        "synonyms": "protective, shielding, covering"
      },
      {
        "word": "notoriously",
        "type": "adv.",
        "meaning": "in a way famous for something bad",
        "bangla": "কুখ্যাতভাবে",
        "synonyms": "infamously, famously, scandalously"
      },
      {
        "word": "impaired",
        "type": "adj.",
        "meaning": "weakened or damaged",
        "bangla": "ক্ষতিগ্রস্ত",
        "synonyms": "damaged, weakened, disabled"
      },
      {
        "word": "resilient",
        "type": "adj.",
        "meaning": "able to recover quickly from difficulty",
        "bangla": "সহনশীল",
        "synonyms": "tough, hardy, adaptable"
      },
      {
        "word": "deceptive",
        "type": "adj.",
        "meaning": "giving a false impression",
        "bangla": "প্রতারণামূলক",
        "synonyms": "misleading, false, dishonest"
      }
    ]
  },
  {
    "id": "hard-38",
    "number": 38,
    "band": "BAND 8",
    "level": "hard",
    "levelLabel": "Level 4 · Band 8",
    "levelColor": "red",
    "title": "Archaeology at the Ice Edge",
    "topic": "Archaeology / Climate",
    "estimatedMinutes": 4,
    "wordCount": 358,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "In September 1991, two hikers in the Ötztal Alps on the border between Austria and Italy came upon a body emerging from a melting glacier. At first assumed to be a recently lost mountaineer, the man, later nicknamed Ötzi, turned out to have died some 5,300 years ago. Since then, glacial archaeology has grown from a series of lucky accidents into a recognised field. Over the past two decades in particular, as summers have warmed, retreating ice patches in Norway, the Alps and North America have released objects at an accelerating rate.",
        "structure": "Time Words",
        "clues": [
          "In September 1991",
          "At first",
          "5,300 years ago",
          "Since then"
        ],
        "howItWorks": "Time phrases like 'In September 1991', 'Since then' and 'Over the past two decades' show how the field developed.",
        "paraSummaryA1": "Hikers found a very old frozen man in 1991. Since then, melting ice has shown many old objects."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "The finds are extraordinary chiefly because so many are made of materials that almost never survive elsewhere. In the mountains of Innlandet county in Norway, for instance, archaeologists have recovered arrows with their shafts intact, wooden skis and leather shoes. A case in point is a woollen tunic found in 2011 at the Lendbreen ice patch, radiocarbon dated to around AD 300 and among the oldest complete garments known from Scandinavia. Other discoveries at the same site, such as horse dung and even a snowshoe made for a horse, reveal a once-busy mountain pass.",
        "structure": "Example or Examples",
        "clues": [
          "for instance",
          "A case in point",
          "such as"
        ],
        "howItWorks": "'For instance', 'A case in point' and 'such as' introduce examples of objects found in the ice.",
        "paraSummaryA1": "People found old arrows, skis and shoes in Norway's ice. They also found a very old wool shirt."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Yet the same warming that reveals these objects also threatens them. Organic artefacts survive in ice because cold and darkness halt the bacterial and fungal activity that normally causes decay. Once exposed to sunlight, oxygen and repeated freezing and thawing, however, textiles and leather can disintegrate within a few seasons. As a result, archaeologists now survey vulnerable ice patches every late summer, when melting is greatest, and consequently find themselves engaged less in planned excavation than in a form of emergency rescue.",
        "structure": "Cause/ Effect",
        "clues": [
          "because",
          "causes",
          "As a result",
          "consequently"
        ],
        "howItWorks": "'Because', 'causes', 'As a result' and 'consequently' explain why objects decay and what archaeologists do about it.",
        "paraSummaryA1": "Old objects break down fast after the ice melts. So archaeologists must hurry to save them."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "For thousands of years, the ice acted as an archive, and an unusually faithful one. The ice recorded what people carried across the mountains and also when they travelled, since its layers can be dated with considerable precision. Each object the ice now surrenders is a page from that archive being read for the first time and, in many cases, the last. When the ice patches have gone, the archive they held will have gone with them, and much of what it contained will never have been seen at all.",
        "structure": "Repetition",
        "clues": [
          "the ice",
          "The ice",
          "an archive",
          "that archive"
        ],
        "howItWorks": "The words 'ice' and 'archive' are repeated to stress that ice is a record of the past that is disappearing.",
        "paraSummaryA1": "The ice kept a record of the past. When the ice melts, this record is lost."
      }
    ],
    "overallSummaryA1": "Hikers found a very old frozen man in 1991. Since then, melting ice has shown many old objects. People found old arrows, skis and shoes in Norway's ice. They also found a very old wool shirt. Old objects break down fast after the ice melts. So archaeologists must hurry to save them. The ice kept a record of the past. When the ice melts, this record is lost.",
    "keyVocab": [
      {
        "word": "emerge",
        "type": "v.",
        "meaning": "come out into view",
        "bangla": "বেরিয়ে আসা",
        "synonyms": "appear, surface, arise"
      },
      {
        "word": "accelerating",
        "type": "adj.",
        "meaning": "becoming faster",
        "bangla": "ত্বরান্বিত",
        "synonyms": "quickening, increasing, speeding up"
      },
      {
        "word": "intact",
        "type": "adj.",
        "meaning": "complete and not damaged",
        "bangla": "অক্ষত",
        "synonyms": "whole, undamaged, unbroken"
      },
      {
        "word": "radiocarbon",
        "type": "n.",
        "meaning": "a form of carbon used to date old objects",
        "bangla": "তেজস্ক্রিয় কার্বন",
        "synonyms": "carbon-14, C-14"
      },
      {
        "word": "disintegrate",
        "type": "v.",
        "meaning": "break into many small pieces",
        "bangla": "ভেঙে চুরমার হওয়া",
        "synonyms": "crumble, decay, fall apart"
      },
      {
        "word": "vulnerable",
        "type": "adj.",
        "meaning": "easily harmed or damaged",
        "bangla": "ঝুঁকিপূর্ণ",
        "synonyms": "exposed, fragile, at risk"
      },
      {
        "word": "excavation",
        "type": "n.",
        "meaning": "digging to find ancient remains",
        "bangla": "খনন",
        "synonyms": "dig, unearthing, exhumation"
      },
      {
        "word": "surrender",
        "type": "v.",
        "meaning": "give up or hand over",
        "bangla": "সমর্পণ করা",
        "synonyms": "yield, relinquish, give up"
      }
    ]
  },
  {
    "id": "hard-39",
    "number": 39,
    "band": "BAND 8",
    "level": "hard",
    "levelLabel": "Level 4 · Band 8",
    "levelColor": "red",
    "title": "When Experts Err",
    "topic": "Psychology",
    "estimatedMinutes": 4,
    "wordCount": 378,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "It is tempting to assume that long training renders specialists immune to the mental shortcuts that mislead ordinary people. The research does not support that comfort. Since the 1970s, when the psychologists Daniel Kahneman and Amos Tversky began cataloguing systematic errors of judgement, study after study has found that doctors, judges and financial analysts are hardly exempt. Nor are the errors random: they are predictable distortions, and the people committing them are usually unaware that anything has gone wrong, which is precisely why experience alone seldom corrects them.",
        "structure": "Negative Words",
        "clues": [
          "immune",
          "does not support",
          "hardly exempt",
          "Nor"
        ],
        "howItWorks": "Negative words such as 'does not', 'hardly', 'Nor', 'unaware' and 'seldom' show that experts are not free from bias.",
        "paraSummaryA1": "Experts also make thinking mistakes. They often do not know they are making them."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Consider anchoring, the tendency to be swayed by an initial figure even when it is plainly irrelevant. Experienced judges, although trained to weigh evidence, have been shown in experiments to recommend longer sentences after encountering a high number, even one generated by rolling dice. Overconfidence is similarly widespread; moreover, it tends to grow with seniority. Hindsight bias, however, may be the most insidious, because once an outcome is known it seems in retrospect to have been obvious, and reviewers therefore judge the original decision more harshly than the information available at the time would justify.",
        "structure": "Linkers",
        "clues": [
          "although",
          "moreover",
          "however",
          "therefore"
        ],
        "howItWorks": "Linkers such as 'although', 'moreover', 'however' and 'therefore' join the different biases and their effects.",
        "paraSummaryA1": "Judges can be influenced by a random number. People also think past events were easy to predict."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Some of the most uncomfortable evidence concerns prediction. In 1954 the psychologist Paul Meehl reviewed studies comparing clinicians' forecasts with those produced by simple statistical formulas and found that the formulas performed at least as well in almost every case. Half a century later, Philip Tetlock's long study of political forecasters found that many did little better than chance. It would be wrong, however, to conclude that all expertise is worthless or that every expert is equally fallible. Tetlock found that the best forecasters were those who never relied entirely on a single grand theory.",
        "structure": "Extreme Words",
        "clues": [
          "almost every case",
          "all expertise",
          "every expert",
          "never relied entirely"
        ],
        "howItWorks": "Extreme words like 'every', 'all', 'never' and 'entirely' show strong claims, and the writer warns against going too far.",
        "paraSummaryA1": "Simple formulas often predict as well as experts. But some experts are better than others."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "If biases cannot be wished away, they can at least be managed. One approach is to take what Kahneman called the outside view: before estimating how long a project will take, planners consult the record of similar projects, comparing their case with a broader reference class instead of relying on the details in front of them. Another technique, the premortem, asks a team to imagine that a plan has already failed and to explain why. Both methods rest on a single principle: deliberately stepping outside one's own perspective, or, put differently, borrowing an external vantage point that intuition cannot supply.",
        "structure": "Paraphrase",
        "clues": [
          "the outside view",
          "a broader reference class",
          "stepping outside one's own perspective",
          "borrowing an external vantage point"
        ],
        "howItWorks": "The idea of 'the outside view' is restated as 'stepping outside one's own perspective' and 'borrowing an external vantage point'.",
        "paraSummaryA1": "Experts can reduce bias by looking at similar cases. They can also imagine that a plan failed."
      }
    ],
    "overallSummaryA1": "Experts also make thinking mistakes. They often do not know they are making them. Judges can be influenced by a random number. People also think past events were easy to predict. Simple formulas often predict as well as experts. But some experts are better than others. Experts can reduce bias by looking at similar cases. They can also imagine that a plan failed.",
    "keyVocab": [
      {
        "word": "immune",
        "type": "adj.",
        "meaning": "protected from or not affected by",
        "bangla": "প্রতিরোধী, মুক্ত",
        "synonyms": "resistant, exempt, protected"
      },
      {
        "word": "systematic",
        "type": "adj.",
        "meaning": "following a fixed, regular pattern",
        "bangla": "পদ্ধতিগত",
        "synonyms": "methodical, regular, consistent"
      },
      {
        "word": "exempt",
        "type": "adj.",
        "meaning": "free from a rule or effect",
        "bangla": "অব্যাহতিপ্রাপ্ত",
        "synonyms": "free, excused, immune"
      },
      {
        "word": "sway",
        "type": "v.",
        "meaning": "influence someone's opinion or decision",
        "bangla": "প্রভাবিত করা",
        "synonyms": "influence, persuade, affect"
      },
      {
        "word": "insidious",
        "type": "adj.",
        "meaning": "harmful in a slow, hidden way",
        "bangla": "গোপনে ক্ষতিকর",
        "synonyms": "stealthy, subtle, treacherous"
      },
      {
        "word": "in retrospect",
        "type": "phr.",
        "meaning": "when looking back at the past",
        "bangla": "পেছনে ফিরে দেখলে",
        "synonyms": "looking back, with hindsight, retrospectively"
      },
      {
        "word": "fallible",
        "type": "adj.",
        "meaning": "able to make mistakes",
        "bangla": "ভুলপ্রবণ",
        "synonyms": "error-prone, imperfect, flawed"
      },
      {
        "word": "vantage point",
        "type": "n.",
        "meaning": "a position that gives a good view",
        "bangla": "সুবিধাজনক অবস্থান",
        "synonyms": "viewpoint, standpoint, perspective"
      }
    ]
  },
  {
    "id": "hard-40",
    "number": 40,
    "band": "BAND 8",
    "level": "hard",
    "levelLabel": "Level 4 · Band 8",
    "levelColor": "red",
    "title": "The Invention of Writing",
    "topic": "History / Archaeology",
    "estimatedMinutes": 4,
    "wordCount": 368,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "According to one influential theory, writing in Mesopotamia developed gradually from an accounting system. First, from as early as the eighth millennium BC, farmers in the Near East used small clay tokens of different shapes to represent quantities of goods such as grain or sheep. Then, by around 3500 BC, these tokens were being sealed inside hollow clay envelopes, with their shapes pressed onto the outer surface so that the contents could be checked without breaking the seal. Eventually, accountants realised the tokens themselves were redundant and began simply impressing signs onto flat tablets. Finally, they started drawing signs with a pointed reed.",
        "structure": "Process",
        "clues": [
          "First",
          "Then",
          "Eventually",
          "Finally"
        ],
        "howItWorks": "'First', 'Then', 'Eventually' and 'Finally' show the stages from clay tokens to written signs.",
        "paraSummaryA1": "People first used small clay objects to count goods. Later they drew signs on clay tablets."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "The earliest tablets, most of them unearthed at the city of Uruk and dated to roughly 3300 to 3000 BC, make for unromantic reading. The overwhelming majority list rations, livestock, land and labour, recorded alongside the names or titles of officials. There are no hymns, no myths and no letters among them, and poetry such as the Epic of Gilgamesh would not be committed to clay for many centuries. Whatever later generations would make of it, the invention seems to have owed more to the storeroom than to the temple choir.",
        "structure": "Inference",
        "clues": [
          "make for unromantic reading",
          "There are no hymns, no myths and no letters",
          "owed more to the storeroom than to the temple choir"
        ],
        "howItWorks": "We can infer that writing was invented for keeping records of goods, not for literature or religion.",
        "paraSummaryA1": "The first texts are lists of food, animals and workers. There are no stories or poems."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "What transformed this bookkeeping device into true writing was the sign's ability to stand for sound. Originally, each sign was a picture of a thing: a sign for barley, a sign for an ox. Scribes discovered, however, that a sign could also represent a syllable regardless of its meaning, much as a drawing of a bee followed by a leaf might spell 'belief' in English. Once signs could record sounds, they could record names, verbs and eventually whole sentences, and the sign system, now known as cuneiform, became capable of expressing anything that could be spoken.",
        "structure": "Repetition",
        "clues": [
          "each sign",
          "a sign",
          "signs",
          "the sign system"
        ],
        "howItWorks": "The word 'sign' is repeated many times to follow how signs changed from pictures to sounds.",
        "paraSummaryA1": "At first each sign was a picture. Later signs showed sounds, so people could write anything."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Cuneiform proved remarkably durable. Over the following three thousand years it was adapted to write Akkadian, Hittite and many other languages across the Near East. From the first millennium BC onwards, however, it was gradually displaced by alphabetic Aramaic, and the last known tablets, astronomical records, date from the first century AD. The script was then forgotten until the nineteenth century, when scholars, aided by trilingual inscriptions such as the one at Behistun in Iran, finally deciphered it.",
        "structure": "Time Words",
        "clues": [
          "Over the following three thousand years",
          "From the first millennium BC onwards",
          "the first century AD",
          "until the nineteenth century"
        ],
        "howItWorks": "Time phrases like 'Over the following three thousand years' and 'until the nineteenth century' show the long life of cuneiform.",
        "paraSummaryA1": "Cuneiform was used for about 3,000 years. People read it again in the 1800s."
      }
    ],
    "overallSummaryA1": "People first used small clay objects to count goods. Later they drew signs on clay tablets. The first texts are lists of food, animals and workers. There are no stories or poems. At first each sign was a picture. Later signs showed sounds, so people could write anything. Cuneiform was used for about 3,000 years. People read it again in the 1800s.",
    "keyVocab": [
      {
        "word": "token",
        "type": "n.",
        "meaning": "a small object that represents something else",
        "bangla": "প্রতীকী বস্তু, টোকেন",
        "synonyms": "counter, symbol, marker"
      },
      {
        "word": "redundant",
        "type": "adj.",
        "meaning": "no longer needed",
        "bangla": "অপ্রয়োজনীয়",
        "synonyms": "unnecessary, superfluous, surplus"
      },
      {
        "word": "unearth",
        "type": "v.",
        "meaning": "dig something up from the ground",
        "bangla": "মাটি খুঁড়ে বের করা",
        "synonyms": "excavate, dig up, uncover"
      },
      {
        "word": "ration",
        "type": "n.",
        "meaning": "a fixed amount of food given out",
        "bangla": "রেশন, বরাদ্দ",
        "synonyms": "allowance, share, quota"
      },
      {
        "word": "commit",
        "type": "v.",
        "meaning": "record something in writing",
        "bangla": "লিখে রাখা",
        "synonyms": "record, write down, inscribe"
      },
      {
        "word": "syllable",
        "type": "n.",
        "meaning": "a single unit of sound in a word",
        "bangla": "সিলেবল, অক্ষরধ্বনি",
        "synonyms": "sound unit, phonetic unit"
      },
      {
        "word": "durable",
        "type": "adj.",
        "meaning": "able to last a long time",
        "bangla": "টেকসই",
        "synonyms": "lasting, enduring, long-lived"
      },
      {
        "word": "decipher",
        "type": "v.",
        "meaning": "work out the meaning of a script",
        "bangla": "পাঠোদ্ধার করা",
        "synonyms": "decode, interpret, crack"
      }
    ]
  },
  {
    "id": "rs-41",
    "number": 41,
    "band": "BAND 8",
    "level": "hard",
    "levelLabel": "Level 4 · Batch 1",
    "levelColor": "red",
    "title": "The Heat That Cities Make",
    "topic": "Environment / Cities",
    "estimatedMinutes": 20,
    "wordCount": 1020,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "In the early nineteenth century an amateur meteorologist named Luke Howard spent years comparing thermometer readings taken in London with readings from the countryside around it. He noticed something that most residents had probably felt but never measured: the city was warmer, and the difference was greatest at night. Howard suspected that the enormous quantity of coal burned in homes and workshops was responsible. He was partly right, although fuel is only one of several causes. The effect he described is now known as the urban heat island, and it has been recorded in settlements of almost every size, from tropical megacities to modest towns near the Arctic.",
        "structure": "Comparison",
        "clues": [
          "warmer",
          "the difference was greatest",
          "comparing"
        ],
        "howItWorks": "City and countryside are compared.",
        "paraSummaryA1": "Cities are warmer, mostly at night."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "The strength of the effect varies considerably. On a windy, overcast day a city may be barely distinguishable from the fields that surround it. On a still, clear evening, however, the centre of a large city can be several degrees warmer than its rural edge. This contrast matters because the extra warmth arrives at precisely the time when people hope to cool down and sleep. A hot afternoon is unpleasant, but a hot night that follows it gives the body no opportunity to recover. Doctors have therefore come to regard night-time temperature as a particularly important measure of risk during a heatwave, especially for elderly people and for those living on the upper floors of poorly ventilated buildings, where trapped heat lingers long after the streets outside have begun to cool.",
        "structure": "Comparison",
        "clues": [
          "varies considerably",
          "however",
          "warmer than",
          "particularly important"
        ],
        "howItWorks": "A windy day is set against a still evening.",
        "paraSummaryA1": "The effect changes with the weather."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "The most significant cause lies in the materials from which cities are built. Asphalt, dark roofing and concrete absorb a large share of the sunlight that strikes them and store it as heat. A field of grass behaves very differently. Much of the energy it receives is used to evaporate water from the soil and from the leaves of plants, a process that cools the surface in the same way that sweating cools the skin. When rain falls on a paved street, by contrast, it runs into drains within minutes, leaving little moisture behind to evaporate.",
        "structure": "Cause/ Effect",
        "clues": [
          "The most significant cause",
          "a process that cools"
        ],
        "howItWorks": "'Cause' explains why surfaces hold heat.",
        "paraSummaryA1": "Dark roads keep heat; grass stays cool."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "The shape of the city adds to the problem. A flat landscape loses heat freely to the open sky after sunset, but a narrow street lined with tall buildings does not. Warmth radiated by one wall is intercepted by the wall opposite, which absorbs it and later releases it again. Buildings also act as barriers to the wind, so that warm air is not easily carried away. Finally, human activity contributes heat of its own. Vehicle engines, factories and, increasingly, air-conditioning units discharge warmth into the streets. Air conditioners are a striking case, since they cool the inside of a building by moving heat outdoors, and the electricity that drives them produces additional heat. In a dense district, the comfort of those indoors is thus purchased partly at the expense of those outside.",
        "structure": "Cause/ Effect",
        "clues": [
          "adds to the problem",
          "since they cool",
          "thus"
        ],
        "howItWorks": "Each factor leads to more heat.",
        "paraSummaryA1": "Tall buildings and machines add heat."
      },
      {
        "id": "p5",
        "letter": "E",
        "label": "Paragraph E",
        "text": "The consequences reach well beyond discomfort. Higher temperatures raise the demand for electricity, chiefly for cooling, and this demand tends to peak on the very days when power networks are already under strain. A failure of supply at such a moment can be dangerous. Heat also speeds up the chemical reactions that produce ground-level ozone, a gas that irritates the lungs, so that a warm city is often a more polluted one. Water is affected as well. Rain that lands on a scorching roof or road picks up heat before it flows into rivers, and a sudden rise in water temperature can harm fish and other creatures adapted to cooler conditions.",
        "structure": "Cause/ Effect",
        "clues": [
          "The consequences",
          "so that"
        ],
        "howItWorks": "The paragraph follows what heat leads to.",
        "paraSummaryA1": "Heat harms power, air and water."
      },
      {
        "id": "p6",
        "letter": "F",
        "label": "Paragraph F",
        "text": "The health effects are the most serious of all. During severe heatwaves, deaths commonly rise among people with heart and breathing conditions. These burdens are not shared equally. In many cities, wealthier neighbourhoods have large gardens and mature trees, while poorer ones consist of closely packed housing with little vegetation. Residents of the second group are exposed to higher temperatures and are also less able to afford cooling equipment or to pay the bills for running it. Researchers mapping surface temperatures from satellites have repeatedly found sharp differences between districts only a short distance apart, which suggests that a single official temperature for a city can conceal a great deal about what its inhabitants actually experience.",
        "structure": "Comparison",
        "clues": [
          "the most serious",
          "not shared equally",
          "wealthier",
          "poorer"
        ],
        "howItWorks": "Rich and poor districts are compared.",
        "paraSummaryA1": "Poor areas suffer more."
      },
      {
        "id": "p7",
        "letter": "G",
        "label": "Paragraph G",
        "text": "Because the causes are largely of human design, many of them can be altered. One inexpensive measure is to paint roofs white or to use materials that reflect more sunlight, reducing the heat that a building absorbs. Planting trees is another. A mature tree shades the pavement beneath it and releases water vapour through its leaves, providing two forms of cooling at once. Some authorities have encouraged green roofs, which carry a layer of soil and plants, while others have restored streams that had been buried in underground pipes.",
        "structure": "Example or Examples",
        "clues": [
          "One inexpensive measure",
          "another",
          "Some authorities"
        ],
        "howItWorks": "Several remedies are given as examples.",
        "paraSummaryA1": "White roofs and trees can help."
      },
      {
        "id": "p8",
        "letter": "H",
        "label": "Paragraph H",
        "text": "None of these remedies is free of difficulty. Trees require water and years of growth, and species that thrive in one climate may die in another. Reflective surfaces can direct glare towards pedestrians or neighbouring windows. Green roofs are heavy and may be unsuitable for older structures. Planners therefore argue that no single technique is sufficient and that the choice should depend on local conditions, including humidity, rainfall and the direction of prevailing winds. A further point is often overlooked: the benefit of a new park or line of trees is strongest close by and fades with distance. A large park on the edge of town does little for a crowded inner district. If cooling is intended to protect the most vulnerable, it must be placed where they live, which is frequently where space is scarcest and land most expensive. Timing matters as well. A tree planted today may not give useful shade for many years, whereas a reflective roof begins to work as soon as it is finished. Sensible programmes often combine quick measures with slower ones, and then check the results with thermometers placed at street level, because a design that looks promising on paper may perform differently among real buildings. Maintenance also has to be paid for. A roof that was bright when first painted gathers dust and dirt, and it reflects less as the years pass unless somebody cleans or recoats it.",
        "structure": "Negative Words",
        "clues": [
          "None of these remedies",
          "no single technique",
          "does little"
        ],
        "howItWorks": "Negative words show the limits.",
        "paraSummaryA1": "No single solution is enough."
      }
    ],
    "overallSummaryA1": "Cities are warmer, mostly at night. The effect changes with the weather. Dark roads keep heat; grass stays cool. Tall buildings and machines add heat. Heat harms power, air and water. Poor areas suffer more. White roofs and trees can help. No single solution is enough.",
    "keyVocab": [
      {
        "word": "distinguishable",
        "type": "adj.",
        "meaning": "able to be told apart",
        "bangla": "পার্থক্য করা যায় এমন",
        "synonyms": "recognisable"
      },
      {
        "word": "intercept",
        "type": "v.",
        "meaning": "to stop something on its way",
        "bangla": "পথে আটকে দেওয়া",
        "synonyms": "catch"
      },
      {
        "word": "discharge",
        "type": "v.",
        "meaning": "to send out",
        "bangla": "নির্গত করা, ছেড়ে দেওয়া",
        "synonyms": "release"
      },
      {
        "word": "strain",
        "type": "n.",
        "meaning": "great pressure on a system",
        "bangla": "প্রচণ্ড চাপ",
        "synonyms": "pressure"
      },
      {
        "word": "conceal",
        "type": "v.",
        "meaning": "to hide",
        "bangla": "লুকানো, আড়াল করা",
        "synonyms": "hide"
      },
      {
        "word": "remedy",
        "type": "n.",
        "meaning": "a way of fixing a problem",
        "bangla": "প্রতিকার, সমাধান",
        "synonyms": "solution"
      },
      {
        "word": "prevailing",
        "type": "adj.",
        "meaning": "most common in a place",
        "bangla": "প্রচলিত, প্রধান",
        "synonyms": "dominant"
      },
      {
        "word": "vulnerable",
        "type": "adj.",
        "meaning": "easily harmed",
        "bangla": "ঝুঁকিপূর্ণ, দুর্বল",
        "synonyms": "at risk"
      }
    ]
  },
  {
    "id": "rs-42",
    "number": 42,
    "band": "BAND 8",
    "level": "hard",
    "levelLabel": "Level 4 · Batch 1",
    "levelColor": "red",
    "title": "The Problem of Longitude",
    "topic": "History / Navigation",
    "estimatedMinutes": 20,
    "wordCount": 991,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "For sailors of the early eighteenth century, finding latitude was a manageable task. By measuring the height of the sun at noon, or of the Pole Star at night, a competent navigator could work out how far north or south of the equator his ship lay. Longitude, the position east or west, was another matter entirely. No object in the sky offered a simple answer, and navigators relied on a method called dead reckoning, in which they estimated their progress from speed, direction and the time elapsed. Currents and winds could push a vessel far from its supposed course without anyone aboard being aware of it, and small errors accumulated day after day.",
        "structure": "Comparison",
        "clues": [
          "a manageable task",
          "another matter entirely"
        ],
        "howItWorks": "An easy task is set against a hard one.",
        "paraSummaryA1": "Finding east-west position was hard."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "The results could be catastrophic. In 1707 a British naval fleet returning home struck rocks off the Isles of Scilly, and well over a thousand men lost their lives. The disaster was not caused by uncertainty about longitude alone, but it sharpened public concern about the state of navigation. Merchants had their own reasons for worry. Voyages took longer than necessary because captains often sailed to a known latitude and then followed it east or west, a predictable route that exposed them to pirates and left crews at sea while fresh food ran out. In 1714 the British Parliament responded by offering a large financial reward, up to twenty thousand pounds, to anyone who could provide a practical way of determining longitude at sea.",
        "structure": "Time Words",
        "clues": [
          "In 1707",
          "Voyages took longer",
          "In 1714"
        ],
        "howItWorks": "Dates follow the disaster and the response.",
        "paraSummaryA1": "Ships were lost, so a prize was offered."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "The principle behind a solution had long been understood. The Earth turns through fifteen degrees every hour, so a difference in local time between two places corresponds to a difference in longitude. A navigator can find local time from the sun. If he also knows, at that same instant, the time at a fixed reference point such as his home port, the gap between the two reveals how far east or west he has travelled.",
        "structure": "Paraphrase",
        "clues": [
          "a difference in longitude",
          "the gap between the two reveals"
        ],
        "howItWorks": "The same time-difference idea is restated.",
        "paraSummaryA1": "Two times show your position."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "The difficulty was knowing the time somewhere else. Many leading scholars believed that the answer lay in the heavens. The Moon moves against the background of stars quickly enough to serve as a kind of clock, provided that its motion can be predicted accurately and its position measured from a rolling deck. Known as the method of lunar distances, this approach required excellent tables and lengthy calculations. The alternative seemed obvious: carry a clock set to the time at home. Yet the clocks of the period were hopelessly unsuited to the sea. Pendulums could not swing regularly on a moving ship, while changes in temperature caused metal parts to expand or contract and oil to thicken or thin. A loss or gain of only a few minutes during a long voyage would place a ship dangerously far from its true position, and many experts doubted that any timekeeper could ever be good enough.",
        "structure": "Cause/ Effect",
        "clues": [
          "hopelessly unsuited",
          "changes in temperature caused",
          "would place"
        ],
        "howItWorks": "Causes show why clocks failed.",
        "paraSummaryA1": "Clocks did not work well at sea."
      },
      {
        "id": "p5",
        "letter": "E",
        "label": "Paragraph E",
        "text": "The man who proved them wrong was John Harrison, a carpenter by training who had taught himself to make clocks. Over several decades he built a series of marine timekeepers, each designed to resist the motion and temperature changes that defeated ordinary mechanisms. His first three machines were large, intricate and ingenious. His fourth, completed in 1759, was something quite different: it resembled an oversized pocket watch, about thirteen centimetres across. In a trial on a voyage to Jamaica that began in 1761, it lost only a few seconds over many weeks, a performance far better than the prize required.",
        "structure": "Time Words",
        "clues": [
          "Over several decades",
          "completed in 1759",
          "began in 1761"
        ],
        "howItWorks": "Dates follow Harrison's work.",
        "paraSummaryA1": "Harrison made a very good sea watch."
      },
      {
        "id": "p6",
        "letter": "F",
        "label": "Paragraph F",
        "text": "Harrison nevertheless did not receive the money promptly. The Board of Longitude, the body responsible for judging proposals, questioned whether a single success might be due to luck and whether such an instrument could be copied by other makers. Further trials and demands followed, and the dispute became bitter. Some members favoured the astronomical method, and historians still debate how far this influenced their judgement, though the Board's insistence that a solution must be reproducible was not unreasonable. In 1773, when Harrison was about eighty, Parliament granted him a substantial payment after the king had taken an interest in his case. He had by then received considerable sums in total, but the official prize as originally described was never formally awarded to him or to anyone else.",
        "structure": "Shift",
        "clues": [
          "nevertheless did not",
          "In 1773"
        ],
        "howItWorks": "Success turns into a long dispute.",
        "paraSummaryA1": "He waited many years for money."
      },
      {
        "id": "p7",
        "letter": "G",
        "label": "Paragraph G",
        "text": "Harrison's success did not transform navigation overnight. His watch had taken years to construct, and early copies were so expensive that many captains could not buy one. For several decades, therefore, the two methods existed side by side. The Nautical Almanac, first published for the year 1767, supplied the tables that made lunar distances practical, and navigators often used observations of the Moon to check their timekeepers or to replace them altogether. Gradually, craftsmen found simpler designs that could be manufactured in greater numbers, and prices fell. By the middle of the nineteenth century the chronometer, as the marine timekeeper came to be called, had become standard equipment on many ships, and the laborious lunar calculations slowly disappeared from everyday use.",
        "structure": "Time Words",
        "clues": [
          "For several decades",
          "Gradually",
          "By the middle of the nineteenth century"
        ],
        "howItWorks": "Time phrases show slow adoption.",
        "paraSummaryA1": "Sea clocks spread slowly."
      },
      {
        "id": "p8",
        "letter": "H",
        "label": "Paragraph H",
        "text": "The episode is often told as the triumph of a lone craftsman over a hostile establishment. That version contains some truth but leaves out a good deal. Astronomers solved genuine problems, other watchmakers improved and cheapened Harrison's ideas, and the public reward drew attention to a question that might otherwise have been neglected. A working solution, it turned out, needed to be more than accurate. It had to be affordable, repeatable and simple enough to be trusted by ordinary officers far from any expert who could repair it. It also had to survive contact with everyday life at sea, where instruments were knocked, soaked and handled by tired people. Captains who carried more than one chronometer could compare them and notice when one began to drift, a precaution that well-equipped survey expeditions took very seriously. Even then, a careful officer did not abandon older skills. Dead reckoning and observations of the sky remained part of training, since any machine could stop, and a ship far from land had to have some other means of finding its way home.",
        "structure": "Shift",
        "clues": [
          "often told",
          "but leaves out",
          "Even then"
        ],
        "howItWorks": "A popular story is stated, then questioned.",
        "paraSummaryA1": "Many people helped, not only Harrison."
      }
    ],
    "overallSummaryA1": "Finding east-west position was hard. Ships were lost, so a prize was offered. Two times show your position. Clocks did not work well at sea. Harrison made a very good sea watch. He waited many years for money. Sea clocks spread slowly. Many people helped, not only Harrison.",
    "keyVocab": [
      {
        "word": "accumulate",
        "type": "v.",
        "meaning": "to build up over time",
        "bangla": "ধীরে ধীরে জমা হওয়া",
        "synonyms": "build up"
      },
      {
        "word": "catastrophic",
        "type": "adj.",
        "meaning": "causing great damage",
        "bangla": "ভয়াবহ, বিপর্যয়কর",
        "synonyms": "disastrous"
      },
      {
        "word": "correspond",
        "type": "v.",
        "meaning": "to match",
        "bangla": "মিলে যাওয়া, অনুরূপ হওয়া",
        "synonyms": "match"
      },
      {
        "word": "intricate",
        "type": "adj.",
        "meaning": "having many small detailed parts",
        "bangla": "সূক্ষ্ম ও জটিল",
        "synonyms": "complex"
      },
      {
        "word": "ingenious",
        "type": "adj.",
        "meaning": "clever and original",
        "bangla": "উদ্ভাবনী, চতুর",
        "synonyms": "clever"
      },
      {
        "word": "reproducible",
        "type": "adj.",
        "meaning": "able to be made again",
        "bangla": "পুনরায় তৈরিযোগ্য",
        "synonyms": "repeatable"
      },
      {
        "word": "laborious",
        "type": "adj.",
        "meaning": "needing much hard work",
        "bangla": "শ্রমসাধ্য, কষ্টকর",
        "synonyms": "demanding"
      },
      {
        "word": "establishment",
        "type": "n.",
        "meaning": "the people in power",
        "bangla": "প্রতিষ্ঠিত কর্তৃপক্ষ",
        "synonyms": "authorities"
      }
    ]
  },
  {
    "id": "rs-43",
    "number": 43,
    "band": "BAND 8",
    "level": "hard",
    "levelLabel": "Level 4 · Batch 1",
    "levelColor": "red",
    "title": "Two Kinds of Clever",
    "topic": "Science / Animals",
    "estimatedMinutes": 20,
    "wordCount": 987,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "Few pairs of animals seem less alike than the crow and the octopus. One is a bird that lives in noisy social groups and may survive for well over a decade; the other is a soft-bodied mollusc that usually lives alone and, in many species, dies within a year or two. Their last shared ancestor lived more than half a billion years ago and was probably a small, simple creature with very limited powers of thought. Whatever intelligence crows and octopuses possess must therefore have developed largely independently. This is what makes the comparison so valuable to scientists. If two very different lineages arrive at similar abilities, the similarities may tell us something about what intelligence is for and the conditions that encourage it.",
        "structure": "Comparison",
        "clues": [
          "less alike than",
          "the other"
        ],
        "howItWorks": "Two animals are set side by side.",
        "paraSummaryA1": "Crows and octopuses are very different."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Both animals are flexible problem solvers. Both can deal with situations that their ancestors are unlikely to have met, such as a container with a lid or an unfamiliar obstacle placed between them and food. Both appear curious, investigating objects that offer no immediate reward. Yet the resemblance should not be pushed too far. The word \"intelligence\" covers a collection of skills, and an animal may excel at some while performing poorly at others. A test designed around the habits of one species can easily underestimate another, simply because it asks the animal to do something that its body or senses make awkward. Researchers comparing crows with octopuses must therefore ask what each is clever about, and why, before asking which is cleverer.",
        "structure": "Repetition",
        "clues": [
          "Both animals",
          "Both can",
          "Both appear"
        ],
        "howItWorks": "'Both' is repeated to stress shared traits.",
        "paraSummaryA1": "Both solve problems."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "The most obvious difference lies in the arrangement of the nervous system. A crow's neurons are concentrated in its head, as ours are. Although its brain is small in absolute terms, the forebrain is packed with nerve cells at a remarkably high density, which helps to explain how a bird can rival some primates on certain tasks. The octopus is organised quite differently. It has several hundred million neurons, and roughly two thirds of them are found in its arms. Each arm can touch, taste and respond to what it finds with a considerable degree of independence, while the central brain appears to set broader goals. An arm that has been separated from the body will still react to stimulation for a while. For a creature with no skeleton, whose limbs can bend at almost any point, such delegation makes sense, since directing every small movement from one place would be extremely demanding.",
        "structure": "Comparison",
        "clues": [
          "The most obvious difference",
          "quite differently"
        ],
        "howItWorks": "Two nervous systems are contrasted.",
        "paraSummaryA1": "Their brains are arranged differently."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "The senses differ too. Crows rely heavily on sharp vision and hearing. Octopuses see well, although most appear to have only one type of light receptor and are therefore thought to be colour blind, and they gather a great deal of information through the chemical receptors on their suckers. When a crow examines an object, it looks closely and then probes with its beak. An octopus is more likely to wrap itself around the thing and explore it by feel.",
        "structure": "Comparison",
        "clues": [
          "differ too",
          "more likely"
        ],
        "howItWorks": "Senses and behaviour are contrasted.",
        "paraSummaryA1": "Crows look; octopuses touch."
      },
      {
        "id": "p5",
        "letter": "E",
        "label": "Paragraph E",
        "text": "Their ways of learning reveal a further contrast. Crows belong to a family known for social knowledge. Young birds remain with their parents for an extended period, watching how food is found and which dangers to avoid. In one well-known study, researchers wearing distinctive masks trapped wild crows and later found that birds scolded anyone wearing the same mask, including birds that had never been trapped, evidently having learned from others. New Caledonian crows go further, shaping twigs and leaves into tools for extracting insects, and the designs differ between regions.",
        "structure": "Example or Examples",
        "clues": [
          "In one well-known study",
          "New Caledonian crows"
        ],
        "howItWorks": "A study and a species serve as examples.",
        "paraSummaryA1": "Crows learn from other crows."
      },
      {
        "id": "p6",
        "letter": "F",
        "label": "Paragraph F",
        "text": "An octopus has no such schooling. Its mother typically dies around the time the eggs hatch, and the young must discover how to survive by themselves. Nearly everything an individual learns, it learns through its own trial and error. It does this impressively well. Captive octopuses have opened screw-top jars, navigated simple mazes and, according to numerous aquarium keepers, treated particular people differently from others. Some species in the wild collect discarded coconut shells and carry them away to assemble later as shelters, a behaviour often cited as tool use. The knowledge gained, however, appears to vanish when the animal dies. A crow population can accumulate useful habits across generations, whereas each octopus largely begins again from the start.",
        "structure": "Negative Words",
        "clues": [
          "no such schooling",
          "Nearly",
          "to vanish"
        ],
        "howItWorks": "Negative words show what octopuses lack.",
        "paraSummaryA1": "Octopuses learn alone."
      },
      {
        "id": "p7",
        "letter": "G",
        "label": "Paragraph G",
        "text": "These differences challenge a once popular explanation of animal intelligence, which held that large brains evolved chiefly to manage complicated social lives. Crows fit that account reasonably well. They must remember allies and rivals, and they sometimes move hidden food if another bird has watched them bury it. The octopus does not fit. Its mental abilities seem more closely connected to the pressures of finding varied prey and avoiding predators. Having lost the protective shell that many of its relatives retain, it must rely on camouflage, escape and quick decisions in a complex environment of rocks and reefs. It may be, then, that there is no single road to a flexible mind. Social living can reward it, but so can a risky and varied way of obtaining food.",
        "structure": "Shift",
        "clues": [
          "challenge a once popular",
          "does not fit"
        ],
        "howItWorks": "An old theory is stated, then challenged.",
        "paraSummaryA1": "Social life does not explain everything."
      },
      {
        "id": "p8",
        "letter": "H",
        "label": "Paragraph H",
        "text": "Caution is still needed. Studies of octopus behaviour often involve small numbers of animals, which can be difficult to keep and which differ markedly in temperament from one another. Impressive stories travel quickly, while failed trials receive far less attention. Even so, the comparison has changed how many researchers think. Intelligence once appeared to be a ladder with humans at the top and other mammals on the rungs below. It now looks more like a branching tree, on which quite distant limbs have produced their own forms of ingenuity. Future work may help by giving different species tasks built around their own strengths, such as touch for one and sight for the other. Larger samples and the publication of unsuccessful trials would also make comparisons fairer. Until then, claims that one animal is smarter than the other are best treated with suspicion. The more useful question is what problems each one faces in its daily life, and how its particular body and brain have equipped it to solve them.",
        "structure": "Linkers",
        "clues": [
          "Caution is still needed",
          "Even so",
          "also",
          "Until then"
        ],
        "howItWorks": "Linkers add care and then a conclusion.",
        "paraSummaryA1": "We should compare animals carefully."
      }
    ],
    "overallSummaryA1": "Crows and octopuses are very different. Both solve problems. Their brains are arranged differently. Crows look; octopuses touch. Crows learn from other crows. Octopuses learn alone. Social life does not explain everything. We should compare animals carefully.",
    "keyVocab": [
      {
        "word": "lineage",
        "type": "n.",
        "meaning": "a line of ancestors",
        "bangla": "বংশধারা, পূর্বপুরুষের ধারা",
        "synonyms": "ancestry"
      },
      {
        "word": "density",
        "type": "n.",
        "meaning": "how closely packed something is",
        "bangla": "ঘনত্ব",
        "synonyms": "concentration"
      },
      {
        "word": "delegation",
        "type": "n.",
        "meaning": "giving tasks to others",
        "bangla": "দায়িত্ব অর্পণ",
        "synonyms": "handing over"
      },
      {
        "word": "stimulation",
        "type": "n.",
        "meaning": "something that causes a reaction",
        "bangla": "উদ্দীপনা",
        "synonyms": "prompting"
      },
      {
        "word": "distinctive",
        "type": "adj.",
        "meaning": "different and easy to recognise",
        "bangla": "স্বতন্ত্র, সহজে চেনা যায় এমন",
        "synonyms": "unique"
      },
      {
        "word": "discard",
        "type": "v.",
        "meaning": "to throw away",
        "bangla": "ফেলে দেওয়া",
        "synonyms": "throw away"
      },
      {
        "word": "temperament",
        "type": "n.",
        "meaning": "natural character",
        "bangla": "স্বভাব, মেজাজ",
        "synonyms": "disposition"
      },
      {
        "word": "ingenuity",
        "type": "n.",
        "meaning": "skill in inventing",
        "bangla": "উদ্ভাবনী দক্ষতা",
        "synonyms": "inventiveness"
      }
    ]
  },
  {
    "id": "rs-44",
    "number": 44,
    "band": "BAND 8",
    "level": "hard",
    "levelLabel": "Level 4 · Batch 1",
    "levelColor": "red",
    "title": "How Paper Travelled",
    "topic": "History / Technology",
    "estimatedMinutes": 20,
    "wordCount": 966,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "Before paper, people wrote on whatever their surroundings offered. Scribes in Mesopotamia pressed marks into wet clay, Egyptians used sheets made from the stems of the papyrus plant, and Europeans later relied on parchment prepared from animal skins. In China, texts were often brushed onto strips of bamboo or wood, which were heavy, or onto silk, which was costly. Paper offered a third possibility. It is made by breaking plant material into separate fibres, suspending them in water and lifting out a thin layer on a screen, where the fibres bond as they dry.",
        "structure": "Example or Examples",
        "clues": [
          "Scribes in Mesopotamia",
          "Egyptians",
          "In China"
        ],
        "howItWorks": "Examples of writing materials are listed.",
        "paraSummaryA1": "People wrote on many things before paper."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Chinese historical records credit a court official named Cai Lun with presenting the invention to the emperor in the year 105. Archaeologists, however, have found fragments of paper that are older than this date, so it is more accurate to say that Cai Lun improved and promoted an existing craft. His recipe made use of tree bark, old rags, hemp waste and worn fishing nets, materials that were cheap and plentiful. The new product did not replace older surfaces at once. Bamboo and silk continued in use for centuries, partly from habit and partly because early paper was not always suited to fine writing. By about the fourth century, though, paper had become the usual material for books and documents in much of China, and its low cost encouraged the copying and circulation of texts on a scale that had previously been difficult.",
        "structure": "Time Words",
        "clues": [
          "in the year 105",
          "for centuries",
          "By about the fourth century"
        ],
        "howItWorks": "Dates show paper's early history.",
        "paraSummaryA1": "Paper became common in China."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "The craft moved outward slowly, carried by traders, monks and officials. It reached Korea and Japan, where Buddhist communities created a strong demand for copies of sacred works, and Japanese makers developed exceptionally tough sheets from the bark of the mulberry and related shrubs.",
        "structure": "Time Words",
        "clues": [
          "outward slowly",
          "It reached Korea"
        ],
        "howItWorks": "The movement is told step by step over time.",
        "paraSummaryA1": "Paper reached Korea and Japan."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Westward, paper passed into Central Asia. A frequently repeated story holds that Chinese prisoners taken at the Battle of Talas in 751 taught the secret to their captors in Samarkand. Many historians now doubt this account, since there is evidence that paper was already known in the region before the battle. Whatever its origin there, Samarkand became famous for its paper, and by the end of the eighth century mills were operating in Baghdad. The timing was fortunate. The city was a centre of government and scholarship, where works in Greek, Persian and Indian languages were being translated into Arabic. A plentiful writing surface suited both the bureaucracy and the booksellers. Makers in the Islamic world adapted the process to local resources, relying heavily on linen rags and ropes, and they coated the finished sheets with starch to give a smooth surface for the reed pen. From Baghdad the knowledge travelled to Damascus, Cairo and North Africa, and from there into Spain, where the town of Xàtiva became known for paper production by the eleventh or twelfth century.",
        "structure": "Shift",
        "clues": [
          "A frequently repeated story",
          "now doubt"
        ],
        "howItWorks": "A common story is told, then doubted.",
        "paraSummaryA1": "Paper reached Baghdad by the 700s."
      },
      {
        "id": "p5",
        "letter": "E",
        "label": "Paragraph E",
        "text": "Christian Europe was at first unenthusiastic. Parchment was durable and familiar, and some rulers distrusted a material that seemed fragile and came from the Muslim world. In 1231 the Emperor Frederick II forbade its use for certain official documents. Economics eventually overcame such hesitation. Italian makers, notably in the town of Fabriano, introduced important improvements in the thirteenth century. They used water-powered hammers to beat rags into pulp, sized their sheets with gelatine made from animal matter and began to identify their products with watermarks, designs formed by fine wire attached to the screen. Paper became stronger and cheaper, and mills spread to France, Germany and beyond.",
        "structure": "Shift",
        "clues": [
          "at first unenthusiastic",
          "eventually overcame"
        ],
        "howItWorks": "Rejection turns into acceptance.",
        "paraSummaryA1": "Europe slowly accepted paper."
      },
      {
        "id": "p6",
        "letter": "F",
        "label": "Paragraph F",
        "text": "The decisive change in demand came in the middle of the fifteenth century, when Johannes Gutenberg developed printing with movable metal type. Although some copies of his Bible were printed on parchment, producing books in large numbers on animal skin would have required enormous herds. Printing and paper reinforced each other: the press created an appetite for sheets, and the availability of sheets made the press commercially worthwhile. The resulting shortage of rags became a persistent difficulty. Governments restricted their export, and collectors went from door to door buying old clothing, which was for a long period the essential raw material of European learning.",
        "structure": "Cause/ Effect",
        "clues": [
          "change in demand",
          "created an appetite",
          "The resulting shortage"
        ],
        "howItWorks": "'Demand' and 'resulting' link printing to rags.",
        "paraSummaryA1": "Printing needed much paper."
      },
      {
        "id": "p7",
        "letter": "G",
        "label": "Paragraph G",
        "text": "The search for a substitute for rags occupied inventors for generations. In the eighteenth century the French naturalist Réaumur observed that wasps build nests from a paper-like substance made of chewed wood, and suggested that manufacturers might learn from them. Turning the idea into practice took more than a century. Meanwhile, a machine devised in France by Louis-Nicolas Robert around 1799, and developed further in England, produced paper in a continuous roll instead of single sheets. By the 1840s methods of grinding wood into pulp had appeared, and chemical processes followed in the decades after. Paper became so cheap that mass newspapers, inexpensive novels and packaging of every kind became possible.",
        "structure": "Time Words",
        "clues": [
          "In the eighteenth century",
          "more than a century",
          "By the 1840s"
        ],
        "howItWorks": "Time phrases trace the change to wood.",
        "paraSummaryA1": "Machines and wood made paper cheap."
      },
      {
        "id": "p8",
        "letter": "H",
        "label": "Paragraph H",
        "text": "There was a hidden cost. Much wood-based paper retained substances, or had been treated with compounds, that left it acidic, and over time such paper turns yellow and brittle. Libraries today face the task of preserving books from this period, while many manuscripts written on rag paper centuries earlier remain in good condition. Modern manufacturers can produce acid-free paper, and recycling has become an important source of fibre. The arrival of digital screens has reduced demand for some kinds of paper, particularly newsprint, but not for all: cardboard for delivering goods ordered online is used in vast quantities. Paper records also remain valued for a practical reason. A well-made sheet stored in suitable conditions can be read centuries later with nothing more than the human eye, while digital files depend on equipment and software that change quickly. Archives therefore continue to think carefully about which materials they use. The long history of paper suggests that a new medium rarely removes an old one overnight. More often the two share the work for a long time, each serving the purposes to which it is best suited.",
        "structure": "Cause/ Effect",
        "clues": [
          "hidden cost",
          "that left it acidic"
        ],
        "howItWorks": "Acid is the cause; damage is the effect.",
        "paraSummaryA1": "Some old paper turns yellow and breaks."
      }
    ],
    "overallSummaryA1": "People wrote on many things before paper. Paper became common in China. Paper reached Korea and Japan. Paper reached Baghdad by the 700s. Europe slowly accepted paper. Printing needed much paper. Machines and wood made paper cheap. Some old paper turns yellow and breaks.",
    "keyVocab": [
      {
        "word": "suspend",
        "type": "v.",
        "meaning": "to hang in liquid",
        "bangla": "তরলে ভাসিয়ে রাখা",
        "synonyms": "float"
      },
      {
        "word": "circulation",
        "type": "n.",
        "meaning": "passing from person to person",
        "bangla": "প্রচার, বিতরণ",
        "synonyms": "distribution"
      },
      {
        "word": "exceptionally",
        "type": "adv.",
        "meaning": "to an unusual degree",
        "bangla": "অসাধারণভাবে",
        "synonyms": "unusually"
      },
      {
        "word": "bureaucracy",
        "type": "n.",
        "meaning": "a system of officials",
        "bangla": "আমলাতন্ত্র, প্রশাসন",
        "synonyms": "administration"
      },
      {
        "word": "forbid",
        "type": "v.",
        "meaning": "to not allow",
        "bangla": "নিষেধ করা",
        "synonyms": "ban"
      },
      {
        "word": "persistent",
        "type": "adj.",
        "meaning": "continuing for a long time",
        "bangla": "দীর্ঘস্থায়ী, চলমান",
        "synonyms": "continuing"
      },
      {
        "word": "devise",
        "type": "v.",
        "meaning": "to invent",
        "bangla": "উদ্ভাবন করা",
        "synonyms": "invent"
      },
      {
        "word": "brittle",
        "type": "adj.",
        "meaning": "hard but easily broken",
        "bangla": "ভঙ্গুর",
        "synonyms": "fragile"
      }
    ]
  },
  {
    "id": "rs-45",
    "number": 45,
    "band": "BAND 8",
    "level": "hard",
    "levelLabel": "Level 4 · Batch 1",
    "levelColor": "red",
    "title": "The Second Life of a Bottle",
    "topic": "Environment / Industry",
    "estimatedMinutes": 20,
    "wordCount": 986,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "A glass bottle dropped into a recycling bin begins a journey that, in principle, can be repeated indefinitely. Unlike paper, whose fibres shorten each time they are processed, glass can be melted and reshaped without any significant loss of quality. The material is made mainly from silica sand, combined with soda ash, which lowers the temperature needed to melt it, and limestone, which makes the finished product more durable. Recycled glass, known in the industry as cullet, can take the place of a large share of these raw ingredients.",
        "structure": "Comparison",
        "clues": [
          "Unlike paper",
          "significant loss"
        ],
        "howItWorks": "Glass is compared with paper.",
        "paraSummaryA1": "Glass can be recycled again and again."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "The first stage is collection. Arrangements vary widely: some households place all recyclable items in one container, others separate glass from the rest, and some countries charge a deposit on bottles that is returned when the empty container is brought back to a shop or machine. The method chosen has a strong influence on what happens later. Glass gathered on its own, or through deposit schemes, tends to arrive relatively clean. Glass mixed with other waste is often broken into small pieces and contaminated with food, paper and plastic, which makes it harder and more expensive to use. A portion of such material may be unsuitable for new containers and is instead used in road construction or insulation, or in the worst cases sent to landfill. Sorting therefore starts, in a sense, in the kitchen, with a decision about what goes into which bin and whether a jar is emptied before it is thrown away.",
        "structure": "Process",
        "clues": [
          "The first stage",
          "what happens later",
          "Sorting therefore starts"
        ],
        "howItWorks": "The first step of a sequence is described.",
        "paraSummaryA1": "Bottles are collected first."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "On arrival at a treatment plant, the glass passes through a series of operations designed to remove anything that does not belong. Large items are picked out first, sometimes by hand. Magnets then lift away steel caps and lids, while a device known as an eddy current separator pushes aside aluminium and other metals that magnets cannot attract. Light material such as paper labels and plastic film can be drawn off by streams of air. The glass is crushed and screened so that the pieces fall within a manageable range of sizes.",
        "structure": "Process",
        "clues": [
          "On arrival",
          "picked out first",
          "then"
        ],
        "howItWorks": "Words of order show the cleaning steps.",
        "paraSummaryA1": "Machines remove other materials."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "The most sophisticated step is optical sorting. As fragments tumble past sensors, a computer judges the colour and transparency of each one and triggers a short blast of air to knock unwanted pieces into a separate channel. This allows clear, green and brown glass to be divided, and it also removes ceramics, stones and porcelain. These last materials are a particular nuisance because they do not melt at the temperatures used in a glass furnace. A small piece of a broken coffee mug can survive the whole process and remain embedded in a new bottle as a weak point. Certain kinds of glass cause similar difficulties. Ovenware, window panes and drinking glasses have different chemical compositions from bottles and jars, so they melt differently, and recycling schemes commonly ask the public to leave them out.",
        "structure": "Negative Words",
        "clues": [
          "do not melt",
          "difficulties",
          "leave them out"
        ],
        "howItWorks": "Negative words show what causes trouble.",
        "paraSummaryA1": "Some things cannot go in."
      },
      {
        "id": "p5",
        "letter": "E",
        "label": "Paragraph E",
        "text": "The cleaned cullet is then transported to a glass factory, where it is mixed with sand, soda ash and limestone in carefully measured proportions. The share of cullet varies according to the colour being made and the supply available. Green glass can often absorb a very high proportion, whereas clear glass demands greater purity, since a little coloured material is enough to produce a noticeable tint. The mixture is fed into a furnace and heated to around 1,500 degrees Celsius.",
        "structure": "Process",
        "clues": [
          "then transported",
          "is fed into"
        ],
        "howItWorks": "The steps from truck to furnace are in order.",
        "paraSummaryA1": "Clean glass is heated."
      },
      {
        "id": "p6",
        "letter": "F",
        "label": "Paragraph F",
        "text": "Cullet melts more readily than the raw ingredients, so every increase in its share allows the furnace to use less energy. It also reduces emissions in a second way: when limestone and soda ash are heated, they release carbon dioxide as a result of chemical change, and glass that has already been made does not do so again. Furnaces usually run without interruption for years, because allowing them to cool would damage their linings. Molten glass flows out of one end and is cut into portions called gobs, each containing exactly enough material for one container. A gob drops into a mould, where it is first given a rough shape and then blown or pressed into its final form. The whole sequence takes only seconds, and a single production line can turn out several hundred bottles every minute.",
        "structure": "Cause/ Effect",
        "clues": [
          "so every increase",
          "because allowing"
        ],
        "howItWorks": "Causes and results explain energy savings.",
        "paraSummaryA1": "Old glass saves energy."
      },
      {
        "id": "p7",
        "letter": "G",
        "label": "Paragraph G",
        "text": "A newly formed bottle cannot simply be left to cool on a bench. The outer surface loses heat faster than the interior, and the unequal shrinkage creates stresses that could cause the glass to crack, sometimes long afterwards. To prevent this, containers travel slowly through a long oven called a lehr, in which they are reheated and then cooled gradually, a process known as annealing. Thin coatings may be applied to protect the surface against scratches. Before leaving the factory, every bottle is inspected. Automated equipment uses light and cameras to look for bubbles, cracks, inclusions of unmelted material and walls that are too thin. Rejected items are not wasted; they are crushed and returned to the furnace. Those that pass are packed and sent to breweries, food producers and other customers to be filled, sold and, with luck, collected once more.",
        "structure": "Process",
        "clues": [
          "To prevent this",
          "Before leaving",
          "Those that pass"
        ],
        "howItWorks": "The final stages follow in order.",
        "paraSummaryA1": "Bottles cool slowly and are checked."
      },
      {
        "id": "p8",
        "letter": "H",
        "label": "Paragraph H",
        "text": "Recycling is not the only way to extend a bottle's life. Where bottles are collected intact, they can be washed and refilled many times, which avoids the energy required for melting. Refilling works best when the distances involved are short, because heavy glass is costly to move. Which option has the smaller environmental impact depends on transport, the number of times a bottle is actually returned and the source of the factory's power. Consumers influence the outcome at several points. Rinsing a jar, keeping broken crockery out of the glass bin and returning deposit bottles all raise the quality of what reaches the plant. Manufacturers can help too, by choosing labels and closures that are easy to remove. A system that works well depends on each of these links. Where one of them is weak, glass that could have circulated for many years may end up buried under a road or in a landfill site.",
        "structure": "Linkers",
        "clues": [
          "not the only way",
          "because",
          "too"
        ],
        "howItWorks": "Linkers add other options and points.",
        "paraSummaryA1": "Reusing bottles is also possible."
      }
    ],
    "overallSummaryA1": "Glass can be recycled again and again. Bottles are collected first. Machines remove other materials. Some things cannot go in. Clean glass is heated. Old glass saves energy. Bottles cool slowly and are checked. Reusing bottles is also possible.",
    "keyVocab": [
      {
        "word": "indefinitely",
        "type": "adv.",
        "meaning": "without any end",
        "bangla": "অনির্দিষ্টকাল ধরে",
        "synonyms": "endlessly"
      },
      {
        "word": "contaminate",
        "type": "v.",
        "meaning": "to make dirty or impure",
        "bangla": "দূষিত করা",
        "synonyms": "pollute"
      },
      {
        "word": "sophisticated",
        "type": "adj.",
        "meaning": "advanced and complex",
        "bangla": "উন্নত ও জটিল",
        "synonyms": "advanced"
      },
      {
        "word": "nuisance",
        "type": "n.",
        "meaning": "an annoying problem",
        "bangla": "বিরক্তিকর সমস্যা, ঝামেলা",
        "synonyms": "problem"
      },
      {
        "word": "composition",
        "type": "n.",
        "meaning": "what something is made of",
        "bangla": "গঠন, উপাদান",
        "synonyms": "make-up"
      },
      {
        "word": "interruption",
        "type": "n.",
        "meaning": "a pause or stop",
        "bangla": "বিরতি, বাধা",
        "synonyms": "break"
      },
      {
        "word": "shrinkage",
        "type": "n.",
        "meaning": "becoming smaller",
        "bangla": "সংকোচন",
        "synonyms": "contraction"
      },
      {
        "word": "intact",
        "type": "adj.",
        "meaning": "not damaged",
        "bangla": "অক্ষত",
        "synonyms": "undamaged"
      }
    ]
  },
  {
    "id": "rs-46",
    "number": 46,
    "band": "BAND 8",
    "level": "hard",
    "levelLabel": "Level 4 · C1",
    "levelColor": "red",
    "title": "The Dance of the Honeybee",
    "topic": "Science / Animals",
    "estimatedMinutes": 20,
    "wordCount": 1054,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "A honeybee that discovers a rich patch of flowers does not keep the news to herself. Within minutes of returning to the hive, she may begin an extraordinary performance on the vertical surface of the comb. Other workers crowd around her in the darkness, following her movements with their antennae. Soon some of them fly out and arrive at the same flowers, which may be several kilometres away. People who kept bees had noticed this lively behaviour for centuries, but its meaning remained a puzzle. It was the Austrian scientist Karl von Frisch who, through patient experiments carried out over several decades of the twentieth century, showed that the movements contain information about where to go. His conclusions were so surprising that some colleagues found them difficult to accept, since few had imagined that an insect could describe a distant place to others.",
        "structure": "Shift",
        "clues": [
          "had noticed",
          "remained a puzzle",
          "so surprising"
        ],
        "howItWorks": "An old puzzle turns into a surprising answer.",
        "paraSummaryA1": "A scientist showed that bee dances give directions."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Von Frisch's method was simple in principle. He set out dishes of sugar water at chosen locations and marked the bees that visited them with small dots of paint, so that individuals could be recognised. Back at a specially built hive with glass walls, he and his assistants watched what the marked insects did. When a dish was close by, the returning bee usually ran in small circles, changing direction from time to time. This became known as the round dance. When the food was further away, the pattern altered. The bee moved in a straight line while shaking her body from side to side, then looped back to the starting point and repeated the run, alternating left and right. Because the whole path resembles a figure of eight, the central section attracted particular attention. It is called the waggle run.",
        "structure": "Process",
        "clues": [
          "was simple in principle",
          "Back",
          "then looped back"
        ],
        "howItWorks": "The steps of the experiment follow in order.",
        "paraSummaryA1": "He marked bees and watched their dances."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "The waggle run carries two main pieces of information. The first is direction. Inside the dark hive the bee cannot point at the flowers, so she uses gravity as a substitute for the sun. A run straight up the comb means that the food lies in the direction of the sun. A run straight down means that it lies directly away from the sun. A run at sixty degrees to the right of vertical indicates a course sixty degrees to the right of the sun. The second piece of information is distance. In general, the longer the waggle run lasts, the further the bees must travel. The relationship is not identical everywhere. Different populations of bees appear to use slightly different scales, rather like people who measure the same road in miles or in kilometres.",
        "structure": "Comparison",
        "clues": [
          "The first",
          "The second",
          "longer",
          "further",
          "rather like"
        ],
        "howItWorks": "Two kinds of information are set side by side.",
        "paraSummaryA1": "The dance shows direction and distance."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "The system would fail if bees could not allow for the movement of the sun, which travels across the sky during the day. A direction that was correct in the morning would mislead a forager by the afternoon. Bees solve this problem with an internal clock that lets them adjust the angle as time passes. Nor do they need to see the sun itself. When it is hidden by cloud or a hill, they can use patterns of polarised light in patches of blue sky, patterns that are invisible to human eyes without special equipment. Their judgement of distance is equally unusual. Experiments in which bees flew through narrow tunnels with patterned walls suggest that they estimate how far they have gone from the amount of visual detail streaming past them, rather than from the energy they have used.",
        "structure": "Negative Words",
        "clues": [
          "Nor do",
          "invisible",
          "rather than"
        ],
        "howItWorks": "Negative words show what bees do not need.",
        "paraSummaryA1": "Bees can work without seeing the sun."
      },
      {
        "id": "p5",
        "letter": "E",
        "label": "Paragraph E",
        "text": "Not every scientist was persuaded. In the 1960s a group of researchers argued that recruited bees might be finding food simply by following odours carried on the body of the dancer, or by smelling the flowers from the air. Their objection was a serious one, because scent undoubtedly plays a part in foraging. The disagreement continued for years. Evidence in favour of the dance accumulated through increasingly careful tests, including one in which a small robotic bee was able to send some recruits in a chosen direction. Later, scientists attached tiny radar transponders to bees and tracked their flights. Insects that had followed a dance flew towards the indicated area even when no food or odour was placed there to guide them, although they often searched for some time before succeeding.",
        "structure": "Shift",
        "clues": [
          "Not every scientist was persuaded",
          "Later"
        ],
        "howItWorks": "Doubt is raised, then answered by new evidence.",
        "paraSummaryA1": "Some doubted, but tests supported the dance."
      },
      {
        "id": "p6",
        "letter": "F",
        "label": "Paragraph F",
        "text": "Dancing is also a form of judgement. A bee does not advertise every source she finds. The more valuable the food, the more vigorously and the more often she is likely to repeat her circuits, so that rich patches attract more followers than poor ones. No individual compares all the options or issues orders. Instead, the colony's attention shifts gradually towards the best sites as strong signals multiply and weak ones fade. A similar process takes place when a swarm searches for a new home. Scouts inspect cavities and dance to report them, and support builds for one candidate until enough bees have gathered there to trigger the move. The biologist Thomas Seeley has described this as a kind of democratic decision, reached without any leader.",
        "structure": "Comparison",
        "clues": [
          "The more valuable",
          "the more vigorously",
          "more followers than"
        ],
        "howItWorks": "'The more ... the more' compares food sources.",
        "paraSummaryA1": "Better food gets more dancing."
      },
      {
        "id": "p7",
        "letter": "G",
        "label": "Paragraph G",
        "text": "The dance has limits. Many followers leave after watching only a few runs, and the information they receive is not perfectly precise. Some experienced foragers ignore dances altogether and return to places they already know. In seasons when flowers are plentiful and close at hand, colonies may gain little from the signals, whereas in conditions where good patches are scattered and short-lived the advantage can be considerable. Researchers have also found that young bees which have had no chance to follow older dancers perform less accurately at first. This indicates that a behaviour once regarded as purely inherited is partly refined through social learning. What appears to be a fixed code therefore has some room for practice and correction.",
        "structure": "Negative Words",
        "clues": [
          "has limits",
          "ignore",
          "little",
          "no chance"
        ],
        "howItWorks": "Limiting and negative words lower the claim.",
        "paraSummaryA1": "The dance is not perfect."
      },
      {
        "id": "p8",
        "letter": "H",
        "label": "Paragraph H",
        "text": "For people, the dance has become a useful window onto the landscape. By decoding thousands of runs, scientists can map where a colony is feeding in different months and identify which kinds of land provide most food. Such studies have suggested that the answer is not always the obvious one. Gardens, hedges and unmanaged ground can be surprisingly important, especially at times when farm crops are not in flower. This information can guide decisions about where to sow wild flowers or when to delay mowing. The bees, in effect, conduct a survey that no team of human observers could easily carry out. Each dancer reports only one small journey, yet together their messages describe the resources of an entire neighbourhood.",
        "structure": "Example or Examples",
        "clues": [
          "Such studies",
          "Gardens, hedges"
        ],
        "howItWorks": "Examples show what the dance can reveal.",
        "paraSummaryA1": "Dances help people protect flowers."
      }
    ],
    "overallSummaryA1": "A scientist showed that bee dances give directions. He marked bees and watched their dances. The dance shows direction and distance. Bees can work without seeing the sun. Some doubted, but tests supported the dance. Better food gets more dancing. The dance is not perfect. Dances help people protect flowers.",
    "keyVocab": [
      {
        "word": "vigorously",
        "type": "adv.",
        "meaning": "in a strong, energetic way",
        "bangla": "জোরালোভাবে, উদ্যমের সাথে",
        "synonyms": "energetically"
      },
      {
        "word": "substitute",
        "type": "n.",
        "meaning": "something used instead",
        "bangla": "বিকল্প",
        "synonyms": "replacement"
      },
      {
        "word": "indicate",
        "type": "v.",
        "meaning": "to show",
        "bangla": "নির্দেশ করা, দেখানো",
        "synonyms": "signal"
      },
      {
        "word": "persuade",
        "type": "v.",
        "meaning": "to make someone believe",
        "bangla": "বোঝানো, রাজি করানো",
        "synonyms": "convince"
      },
      {
        "word": "odour",
        "type": "n.",
        "meaning": "a smell",
        "bangla": "গন্ধ",
        "synonyms": "scent"
      },
      {
        "word": "scattered",
        "type": "adj.",
        "meaning": "spread widely",
        "bangla": "ছড়িয়ে-ছিটিয়ে থাকা",
        "synonyms": "dispersed"
      },
      {
        "word": "inherited",
        "type": "adj.",
        "meaning": "passed on by birth",
        "bangla": "জন্মগত, উত্তরাধিকারসূত্রে প্রাপ্ত",
        "synonyms": "innate"
      },
      {
        "word": "resources",
        "type": "n.",
        "meaning": "useful supplies",
        "bangla": "সম্পদ, উপকরণ",
        "synonyms": "supplies"
      }
    ]
  },
  {
    "id": "rs-47",
    "number": 47,
    "band": "BAND 8",
    "level": "hard",
    "levelLabel": "Level 4 · C1",
    "levelColor": "red",
    "title": "The Machine from the Sea",
    "topic": "History / Archaeology",
    "estimatedMinutes": 20,
    "wordCount": 966,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "In 1900 a group of Greek sponge divers sheltering from bad weather near the small island of Antikythera came upon the remains of an ancient ship. The wreck held marble and bronze statues, glassware and other luxuries, and the recovery of these treasures occupied the following months. Among the finds was an unremarkable lump of corroded bronze and wood. Nobody paid it much attention at first. Some time later the lump broke apart, revealing the teeth of gear wheels. Their presence was astonishing, because the ship had sunk in the first century BC, and nothing so mechanically elaborate was thought to have existed at that date. The object is now known as the Antikythera mechanism, and its fragments are held in the National Archaeological Museum in Athens.",
        "structure": "Time Words",
        "clues": [
          "In 1900",
          "the following months",
          "Some time later",
          "first century BC"
        ],
        "howItWorks": "Time phrases tell the story of the find.",
        "paraSummaryA1": "Divers found an old machine in a wreck."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Early investigators disagreed about what it was. Some proposed a navigational instrument similar to an astrolabe, while others thought that it was some form of calendar. A few doubted that it could be as old as the wreck and suggested that it had fallen onto the site much later. Progress was slow, since the fragments were fragile and the internal parts were hidden beneath layers of corrosion. In the middle of the twentieth century the historian of science Derek de Solla Price took up the problem. Working with images made using X-rays and gamma rays, he counted gear teeth and attempted to reconstruct how the wheels connected. His account, published in 1974, argued that the device was a calculating machine for astronomy. Several of his details were later revised, but his central claim has been upheld.",
        "structure": "Shift",
        "clues": [
          "disagreed",
          "Progress was slow",
          "later revised"
        ],
        "howItWorks": "Early confusion moves towards an answer.",
        "paraSummaryA1": "Experts slowly learned it was for astronomy."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "A major advance came in the early twenty-first century. A research team brought powerful X-ray scanning equipment to the museum and produced three-dimensional images of the interior. At the same time, a photographic technique that varies the direction of lighting made faint surface markings easier to see. The scans exposed not only gears but also thousands of tiny characters of Greek text that had been unreadable for two millennia. Some of these inscriptions appear to function as a kind of user's guide, describing what the various displays showed. Thirty bronze gears survive, and researchers believe that the complete instrument contained more. The whole assembly was originally housed in a wooden case about the size of a large book.",
        "structure": "Time Words",
        "clues": [
          "early twenty-first century",
          "At the same time",
          "for two millennia"
        ],
        "howItWorks": "Time words place a new advance.",
        "paraSummaryA1": "New scans showed gears and writing."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "The mechanism was operated by turning a knob or crank. As the input wheel rotated, trains of gears drove pointers across dials on the front and back. One front dial represented the zodiac and the days of the year, so that a user could select a date and read the positions of the Sun and Moon. A small ball, half dark and half light, rotated to display the phase of the Moon. On the back, spiral scales tracked long calendar cycles and indicated months in which eclipses might occur. Another small dial followed the four-year sequence of athletic festivals, including the games held at Olympia. Thus a single movement of the hand set a whole series of astronomical and civic calendars in motion together.",
        "structure": "Process",
        "clues": [
          "was operated by",
          "As the input wheel rotated",
          "Thus"
        ],
        "howItWorks": "The paragraph follows how turning the handle works.",
        "paraSummaryA1": "Turning it moved pointers for the sun and moon."
      },
      {
        "id": "p5",
        "letter": "E",
        "label": "Paragraph E",
        "text": "Perhaps the most ingenious feature concerns the Moon. Seen from the Earth, the Moon does not appear to travel at a constant speed; it moves faster in some parts of its monthly path and slower in others. The maker reproduced this irregularity by using a pair of gear wheels mounted on slightly different centres, one driving the other through a pin that slides in a slot. The result is a pointer that alternately speeds up and slows down. Modern explanations of the Moon's behaviour rely on elliptical orbits and gravity, ideas unknown to the builder. What the maker had instead was a geometrical model and the skill to turn it into metal, cutting small teeth by hand.",
        "structure": "Cause/ Effect",
        "clues": [
          "The result is"
        ],
        "howItWorks": "A gear design produces a changing speed.",
        "paraSummaryA1": "Special gears copied the moon's movement."
      },
      {
        "id": "p6",
        "letter": "F",
        "label": "Paragraph F",
        "text": "Who built it remains uncertain. The astronomical ideas reflect Greek theory and also draw on much older Babylonian records of repeating cycles. Month names on one dial point to a community connected with Corinth, which has led some scholars to think of its colonies, while others have linked the design with the island of Rhodes, a known centre of astronomy. The Roman writer Cicero mentions devices that imitated the motions of the heavens, one of which he associates with Archimedes. These passages show that such instruments were not unheard of. They do not, however, prove that Archimedes had anything to do with this particular example, which was probably made after his death.",
        "structure": "Inference",
        "clues": [
          "remains uncertain",
          "point to",
          "probably"
        ],
        "howItWorks": "Clues suggest an answer without proving it.",
        "paraSummaryA1": "Nobody knows who made it."
      },
      {
        "id": "p7",
        "letter": "G",
        "label": "Paragraph G",
        "text": "The mystery of why nothing comparable survives has a fairly plain explanation. Bronze was valuable, and broken or outdated objects were commonly melted down to make something else. A shipwreck, which removed the mechanism from human reach, may be precisely what saved it. It is therefore unlikely that this was the only machine of its type. So refined a design suggests a tradition of earlier attempts, although almost no physical trace of that tradition has been found. Gearing of similar complexity does not reappear in the surviving record until the great astronomical clocks of medieval Europe, more than a thousand years later. Whether knowledge passed continuously between them is still debated.",
        "structure": "Cause/ Effect",
        "clues": [
          "a fairly plain explanation",
          "saved it",
          "therefore"
        ],
        "howItWorks": "Causes explain why nothing similar survives.",
        "paraSummaryA1": "Old bronze was melted, but the sea saved this."
      },
      {
        "id": "p8",
        "letter": "H",
        "label": "Paragraph H",
        "text": "The mechanism has changed how historians view ancient technology. It was once common to assume that Greek thinkers preferred pure theory and took little interest in practical machinery. The fragments are hard to reconcile with that view. They show that mathematical astronomy and fine metalwork could be combined with remarkable precision. Caution is still required, because one object cannot tell us how widespread such skill was. Parts of the front display remain lost, and reconstructions of the planetary system differ from one research group to another. New proposals continue to appear. Each must satisfy the same demanding test: it has to explain the surviving metal and inscriptions, and it has to be something that an ancient craftsman could actually have made.",
        "structure": "Shift",
        "clues": [
          "once common to assume",
          "hard to reconcile",
          "Caution is still required"
        ],
        "howItWorks": "An old view is turned around.",
        "paraSummaryA1": "The Greeks could build fine machines."
      }
    ],
    "overallSummaryA1": "Divers found an old machine in a wreck. Experts slowly learned it was for astronomy. New scans showed gears and writing. Turning it moved pointers for the sun and moon. Special gears copied the moon's movement. Nobody knows who made it. Old bronze was melted, but the sea saved this. The Greeks could build fine machines.",
    "keyVocab": [
      {
        "word": "corroded",
        "type": "adj.",
        "meaning": "damaged by chemical action",
        "bangla": "মরিচা পড়া, ক্ষয়প্রাপ্ত",
        "synonyms": "rusted"
      },
      {
        "word": "elaborate",
        "type": "adj.",
        "meaning": "very detailed",
        "bangla": "বিস্তারিত ও জটিল",
        "synonyms": "complex"
      },
      {
        "word": "fragile",
        "type": "adj.",
        "meaning": "easily broken",
        "bangla": "ভঙ্গুর, নাজুক",
        "synonyms": "delicate"
      },
      {
        "word": "inscription",
        "type": "n.",
        "meaning": "words cut into a surface",
        "bangla": "খোদাই করা লেখা",
        "synonyms": "engraving"
      },
      {
        "word": "rotate",
        "type": "v.",
        "meaning": "to turn around",
        "bangla": "ঘোরা",
        "synonyms": "spin"
      },
      {
        "word": "irregularity",
        "type": "n.",
        "meaning": "lack of evenness",
        "bangla": "অসমতা, অনিয়ম",
        "synonyms": "unevenness"
      },
      {
        "word": "reconcile",
        "type": "v.",
        "meaning": "to make two ideas agree",
        "bangla": "সামঞ্জস্য আনা",
        "synonyms": "square"
      },
      {
        "word": "precision",
        "type": "n.",
        "meaning": "exactness",
        "bangla": "নিখুঁততা, সূক্ষ্মতা",
        "synonyms": "accuracy"
      }
    ]
  },
  {
    "id": "rs-48",
    "number": 48,
    "band": "BAND 8",
    "level": "hard",
    "levelLabel": "Level 4 · C1",
    "levelColor": "red",
    "title": "What Happens While We Sleep",
    "topic": "Science / Health",
    "estimatedMinutes": 20,
    "wordCount": 897,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "To an observer, a sleeping person appears to be doing nothing at all. For a long time many scientists shared this impression and regarded sleep as a passive state in which the brain simply switched off to rest. Recordings of electrical activity changed that picture. They showed that the sleeping brain passes through a regular series of stages, and that in some of them it is extremely busy. This raises an obvious question. An animal that is asleep cannot gather food, care for its young or watch for danger, so the habit carries a considerable cost. If sleep has survived in such a wide range of creatures, it presumably offers something of great value. Several functions have been proposed, and one of the most closely studied concerns memory.",
        "structure": "Shift",
        "clues": [
          "For a long time",
          "changed that picture"
        ],
        "howItWorks": "An old belief is replaced.",
        "paraSummaryA1": "The sleeping brain is busy."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "A typical night is divided into cycles of roughly ninety minutes. Each includes non-rapid eye movement sleep, which ranges from a light doze to a deep stage marked by large, slow brain waves, and rapid eye movement sleep, usually shortened to REM, during which the eyes dart about and vivid dreams are common. The balance between them is not constant. Deep sleep is concentrated in the early part of the night, whereas REM periods grow longer towards morning. Someone who goes to bed very late but must rise at the usual hour therefore does not lose all stages equally. The final hours that are cut off are especially rich in REM sleep.",
        "structure": "Comparison",
        "clues": [
          "ranges from",
          "whereas",
          "longer"
        ],
        "howItWorks": "Sleep stages are compared.",
        "paraSummaryA1": "There are different kinds of sleep."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "The link between sleep and memory was noticed in the 1920s, when two psychologists reported that students forgot less of a list of meaningless syllables after sleeping than after spending the same time awake. At first this could be explained in a simple way: a sleeping person meets no new information that might interfere with the old. Later work indicated that sleep does more than provide protection. In many experiments, participants learn some material and are tested after an interval that either contains sleep or does not. Those who sleep often remember more. They may also improve at physical skills, such as tapping a sequence of keys, without any further practice.",
        "structure": "Time Words",
        "clues": [
          "in the 1920s",
          "At first",
          "Later work"
        ],
        "howItWorks": "The research is told in time order.",
        "paraSummaryA1": "People remember more after sleep."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "One explanation involves replay. When rats explore a maze, particular nerve cells in a region called the hippocampus fire as the animal passes particular places. Researchers discovered that during later sleep the same cells tend to fire again in a similar order, only much faster. It is as though the brain were running through the journey once more. The hippocampus is thought to hold new experiences temporarily, while the outer layers of the brain, known as the cortex, store knowledge over longer periods. According to an influential theory, replay during deep sleep helps to transfer or connect information between the two, so that it becomes less easily disturbed.",
        "structure": "Paraphrase",
        "clues": [
          "replay",
          "as though the brain were running through the journey once more"
        ],
        "howItWorks": "The idea of replay is restated in plain words.",
        "paraSummaryA1": "The sleeping brain repeats the day."
      },
      {
        "id": "p5",
        "letter": "E",
        "label": "Paragraph E",
        "text": "Sleep may also prepare the brain for the following day. Learning strengthens many of the connections between nerve cells, and strong connections consume energy and space. If this continued without limit, the system would eventually struggle to take in anything further. Some researchers have therefore proposed that during sleep connections are generally scaled down, with the most important ones surviving in relatively better condition. The idea is not necessarily in conflict with replay, since both processes might occur, perhaps affecting different memories or operating at different moments. Supporting this view, people deprived of sleep before a learning task frequently perform worse, as though there were less room available.",
        "structure": "Cause/ Effect",
        "clues": [
          "Sleep may also prepare",
          "therefore",
          "since both"
        ],
        "howItWorks": "Causes show why the brain may need resetting.",
        "paraSummaryA1": "Sleep makes room for new learning."
      },
      {
        "id": "p6",
        "letter": "F",
        "label": "Paragraph F",
        "text": "Sleep does not treat every memory alike. Information that people expect to need later, or that carries a strong emotional charge, appears in some studies to benefit more than material that seems unimportant. There are also suggestions that sleep helps people to notice hidden patterns. In one experiment, volunteers solved number problems that secretly contained a shortcut. Those who had slept between practice sessions were considerably more likely to discover it. Results of this kind are intriguing, but they should be read with care. Some well-known effects have proved smaller or less reliable when other laboratories have tried to repeat them, and laboratory tasks differ greatly from everyday learning.",
        "structure": "Example or Examples",
        "clues": [
          "In one experiment",
          "Results of this kind"
        ],
        "howItWorks": "A study is given as an example.",
        "paraSummaryA1": "Sleep can help people see patterns."
      },
      {
        "id": "p7",
        "letter": "G",
        "label": "Paragraph G",
        "text": "The practical implications are nevertheless fairly clear. A student who stays up all night before an examination may gain a few hours of reading at the expense of the processes that would help to keep that material available. Spreading study over several days, with ordinary nights of sleep between sessions, is generally more effective. Short daytime naps have also been found to help on certain tasks. This does not mean that sleep can teach people things that they have never studied. Claims that one can master a language by playing recordings overnight are not supported by good evidence, although some experiments suggest that sounds presented during sleep can strengthen something already learned.",
        "structure": "Extreme Words",
        "clues": [
          "all night",
          "does not mean",
          "never"
        ],
        "howItWorks": "Strong words limit what sleep can do.",
        "paraSummaryA1": "Sleep well; you cannot learn from nothing."
      },
      {
        "id": "p8",
        "letter": "H",
        "label": "Paragraph H",
        "text": "Many questions remain open. Researchers do not agree about how much each sleep stage contributes, or whether the findings from rats apply in the same way to humans. It is also difficult to separate the effects of losing sleep from the effects of stress and tiredness, which can reduce attention during testing. What can be said is that the old image of an idle brain has been abandoned. Sleep is a period in which the day's experiences are sorted, some strengthened and others allowed to weaken. Memory, in other words, is not finished at the moment of learning. It continues to be shaped during the quiet hours that follow.",
        "structure": "Repetition",
        "clues": [
          "remain open",
          "sleep stage",
          "Sleep is a period",
          "Memory"
        ],
        "howItWorks": "Key words from earlier are echoed to close.",
        "paraSummaryA1": "Sleep shapes memory, but questions remain."
      }
    ],
    "overallSummaryA1": "The sleeping brain is busy. There are different kinds of sleep. People remember more after sleep. The sleeping brain repeats the day. Sleep makes room for new learning. Sleep can help people see patterns. Sleep well; you cannot learn from nothing. Sleep shapes memory, but questions remain.",
    "keyVocab": [
      {
        "word": "passive",
        "type": "adj.",
        "meaning": "not active",
        "bangla": "নিষ্ক্রিয়",
        "synonyms": "inactive"
      },
      {
        "word": "vivid",
        "type": "adj.",
        "meaning": "clear and strong",
        "bangla": "স্পষ্ট ও জীবন্ত",
        "synonyms": "lively"
      },
      {
        "word": "interfere",
        "type": "v.",
        "meaning": "to get in the way",
        "bangla": "হস্তক্ষেপ করা, বাধা দেওয়া",
        "synonyms": "disrupt"
      },
      {
        "word": "temporarily",
        "type": "adv.",
        "meaning": "for a short time",
        "bangla": "সাময়িকভাবে",
        "synonyms": "briefly"
      },
      {
        "word": "deprived",
        "type": "adj.",
        "meaning": "not allowed to have",
        "bangla": "বঞ্চিত",
        "synonyms": "denied"
      },
      {
        "word": "intriguing",
        "type": "adj.",
        "meaning": "very interesting",
        "bangla": "কৌতূহলোদ্দীপক",
        "synonyms": "fascinating"
      },
      {
        "word": "implication",
        "type": "n.",
        "meaning": "likely effect",
        "bangla": "প্রভাব, তাৎপর্য",
        "synonyms": "consequence"
      },
      {
        "word": "abandon",
        "type": "v.",
        "meaning": "to give up",
        "bangla": "পরিত্যাগ করা",
        "synonyms": "drop"
      }
    ]
  },
  {
    "id": "rs-49",
    "number": 49,
    "band": "BAND 8",
    "level": "hard",
    "levelLabel": "Level 4 · C1",
    "levelColor": "red",
    "title": "Forests Between Land and Sea",
    "topic": "Environment / Coasts",
    "estimatedMinutes": 20,
    "wordCount": 926,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "Along many tropical coasts there is a strip of forest that belongs fully neither to the land nor to the ocean. Twice a day the tide floods it and then drains away, leaving a maze of roots rising from soft grey mud. These are mangroves. The word refers to a variety of trees and shrubs, not all of them closely related, which have independently acquired the ability to live in salty, waterlogged ground. Few plants can manage it. Salt draws water out of living tissue, and saturated mud contains very little oxygen, which roots need in order to function. For most garden or woodland species, a single week in such conditions would be fatal.",
        "structure": "Negative Words",
        "clues": [
          "neither",
          "not all",
          "Few plants",
          "very little oxygen"
        ],
        "howItWorks": "Negative words show how hard the habitat is.",
        "paraSummaryA1": "Few plants can live in salty mud."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Mangroves have several ways of coping with salt. Some species filter out much of it at the roots, so that the water travelling up the trunk is far fresher than the sea around them. Others allow more salt to enter and then expel it through glands on their leaves, where white crystals can sometimes be seen or tasted. Some also gather surplus salt in older leaves, which are later shed. To obtain oxygen, many species develop specialised structures. The red mangroves send down arching prop roots that hold the trunk above the water, while certain other kinds push up hundreds of thin, pencil-like projections from roots buried in the mud. Small openings on these surfaces admit air when the tide is low.",
        "structure": "Example or Examples",
        "clues": [
          "Some species",
          "Others",
          "The red mangroves"
        ],
        "howItWorks": "Species are examples of different solutions.",
        "paraSummaryA1": "Mangroves deal with salt in different ways."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Reproduction presents a further difficulty, since a seed dropped into moving water and shifting mud has little chance of taking hold. Several mangroves respond in an unusual manner. Their seeds begin to germinate while still attached to the parent tree, growing into long, spear-shaped seedlings. When a seedling finally drops, it may plant itself in the mud below, but more often it floats. Some can survive for weeks or even months at sea before reaching a suitable shore. As it takes up water, the seedling's balance changes so that it tends to float more upright, which helps the lower end to catch in sediment. Roots then develop quickly, anchoring the young plant before the next strong tide can carry it off.",
        "structure": "Process",
        "clues": [
          "begin to germinate",
          "finally drops",
          "Roots then"
        ],
        "howItWorks": "Stages of reproduction come in order.",
        "paraSummaryA1": "Seedlings grow, fall, float and take root."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "These forests support a remarkable amount of life. Fallen leaves are broken down by crabs, fungi and bacteria, providing the base of a food chain that extends well beyond the trees. The tangle of submerged roots offers young fish and shrimps a refuge from larger predators, and many species that are later caught offshore spend their early life there. Birds nest in the branches, and oysters and sponges cling to the roots. Human communities benefit directly. People gather shellfish, catch fish, collect fuel and, in some regions, harvest honey. A decline in the forest can therefore be felt in fishing villages that lie some distance away from it.",
        "structure": "Example or Examples",
        "clues": [
          "crabs, fungi and bacteria",
          "Birds nest",
          "People gather"
        ],
        "howItWorks": "A list of examples shows the range of life.",
        "paraSummaryA1": "Many animals and people depend on them."
      },
      {
        "id": "p5",
        "letter": "E",
        "label": "Paragraph E",
        "text": "Mangroves also protect the coast. Their dense roots and trunks slow moving water, which reduces the energy of waves and encourages fine sediment to settle. In places this allows the shoreline to build up, something that may help it to keep pace with a rising sea. After major storms and tsunamis, some researchers reported that villages behind healthy forests suffered less damage than exposed ones. The protection should not be exaggerated. A narrow line of young trees cannot stop a very large wave, and other factors, such as the height of the ground and the shape of the seabed, strongly influence the outcome. A wide, mature forest is nonetheless a valuable barrier that repairs itself at no charge.",
        "structure": "Linkers",
        "clues": [
          "also",
          "should not be exaggerated",
          "such as",
          "nonetheless"
        ],
        "howItWorks": "Linkers add, limit and balance the claim.",
        "paraSummaryA1": "Mangroves reduce waves but not all of them."
      },
      {
        "id": "p6",
        "letter": "F",
        "label": "Paragraph F",
        "text": "A less visible service concerns carbon. Like other plants, mangroves absorb carbon dioxide as they grow. What makes them exceptional is what happens underground. Because waterlogged mud is so poor in oxygen, dead roots and leaves decompose very slowly, and layer upon layer of organic material can remain locked away for centuries. Measured by area, mangrove soils often hold considerably more carbon than the soils of many forests on dry land. The reverse is also true. When a mangrove is cleared and the mud is drained or dug, air reaches the buried material, microbes begin to consume it and carbon that took ages to accumulate returns to the atmosphere within a comparatively short period.",
        "structure": "Cause/ Effect",
        "clues": [
          "Because waterlogged mud",
          "When a mangrove is cleared"
        ],
        "howItWorks": "Causes show why carbon is stored or released.",
        "paraSummaryA1": "The mud keeps carbon inside."
      },
      {
        "id": "p7",
        "letter": "G",
        "label": "Paragraph G",
        "text": "Large areas of mangrove were lost during the second half of the twentieth century. Coasts were converted into ponds for farming shrimp, cleared for rice and other crops, or built over as ports and cities expanded. Dams upstream reduced the supply of fresh water and sediment. The rate of loss has slowed considerably in recent years, as governments and local people have become more aware of what was at stake, and protected areas have been established in a number of countries. In Bangladesh and India, the Sundarbans, the largest continuous mangrove forest in the world, is recognised internationally for its importance, although it still faces pressure from rising salinity, pollution and development.",
        "structure": "Time Words",
        "clues": [
          "second half of the twentieth century",
          "in recent years"
        ],
        "howItWorks": "Past loss is compared across time.",
        "paraSummaryA1": "Many forests were lost; now loss is slower."
      },
      {
        "id": "p8",
        "letter": "H",
        "label": "Paragraph H",
        "text": "Restoration has had mixed results. Many projects have planted large numbers of seedlings on open mudflats, only to see most of them die. Such sites are often too deep under water, which explains why no forest grew there in the first place. More successful efforts begin by asking what destroyed the original trees and repairing that, frequently by restoring the natural flow of tides into abandoned ponds. Seeds carried by the water may then arrive without any planting. Lasting success also depends on the people who live nearby having a reason to look after the forest. Counting seedlings on the day they are planted says very little; what matters is how many trees are standing years later.",
        "structure": "Shift",
        "clues": [
          "only to see",
          "More successful efforts"
        ],
        "howItWorks": "It turns from failure to what works.",
        "paraSummaryA1": "Fix the water first, then trees return."
      }
    ],
    "overallSummaryA1": "Few plants can live in salty mud. Mangroves deal with salt in different ways. Seedlings grow, fall, float and take root. Many animals and people depend on them. Mangroves reduce waves but not all of them. The mud keeps carbon inside. Many forests were lost; now loss is slower. Fix the water first, then trees return.",
    "keyVocab": [
      {
        "word": "saturated",
        "type": "adj.",
        "meaning": "completely full of water",
        "bangla": "পানিতে সম্পূর্ণ ভেজা",
        "synonyms": "soaked"
      },
      {
        "word": "expel",
        "type": "v.",
        "meaning": "to push out",
        "bangla": "বের করে দেওয়া",
        "synonyms": "eject"
      },
      {
        "word": "germinate",
        "type": "v.",
        "meaning": "to start growing from a seed",
        "bangla": "অঙ্কুরিত হওয়া",
        "synonyms": "sprout"
      },
      {
        "word": "refuge",
        "type": "n.",
        "meaning": "a safe place",
        "bangla": "আশ্রয়স্থল",
        "synonyms": "shelter"
      },
      {
        "word": "exaggerate",
        "type": "v.",
        "meaning": "to make seem bigger",
        "bangla": "অতিরঞ্জিত করা",
        "synonyms": "overstate"
      },
      {
        "word": "decompose",
        "type": "v.",
        "meaning": "to break down",
        "bangla": "পচে যাওয়া",
        "synonyms": "decay"
      },
      {
        "word": "salinity",
        "type": "n.",
        "meaning": "amount of salt",
        "bangla": "লবণাক্ততা",
        "synonyms": "saltiness"
      },
      {
        "word": "restoration",
        "type": "n.",
        "meaning": "bringing something back",
        "bangla": "পুনরুদ্ধার",
        "synonyms": "recovery"
      }
    ]
  },
  {
    "id": "rs-50",
    "number": 50,
    "band": "BAND 8",
    "level": "hard",
    "levelLabel": "Level 4 · C1",
    "levelColor": "red",
    "title": "A Measure for Everyone",
    "topic": "History / Measurement",
    "estimatedMinutes": 20,
    "wordCount": 908,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "Anyone who travelled through France in the eighteenth century would have found measurement a bewildering business. Units with the same name often had different values from one town to the next. A pound of bread in one market did not weigh the same as a pound in another, and the measures used for grain could vary between the buyer's district and the seller's. Such confusion was not merely inconvenient. It created opportunities for cheating, especially by those powerful enough to control the official containers in which rents were collected. When people were invited to record their complaints in 1789, on the eve of the Revolution, many asked for a single set of weights and measures.",
        "structure": "Extreme Words",
        "clues": [
          "Anyone",
          "same",
          "single set"
        ],
        "howItWorks": "Strong words stress the need for one standard.",
        "paraSummaryA1": "Old French measures were very confusing."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "The reformers who took up this demand wanted more than a national standard. They hoped to create one that any country might adopt, because it would be based on nature instead of on the body of a king or the habits of a particular city. The unit of length, named the metre, was defined as one ten-millionth of the distance from the North Pole to the equator. Larger and smaller units were formed by multiplying or dividing by ten. The unit of mass was then linked to length through water, so that a kilogram corresponded to the mass of a cube of water with sides of ten centimetres. The parts of the system were thus connected to one another.",
        "structure": "Paraphrase",
        "clues": [
          "any country might adopt",
          "based on nature",
          "connected to one another"
        ],
        "howItWorks": "The aim of a universal system is restated.",
        "paraSummaryA1": "The new units used nature and tens."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Defining the metre was easier than measuring it. Two astronomers, Jean-Baptiste Delambre and Pierre Méchain, were given the task of surveying the line between Dunkirk and Barcelona, from which the full distance could be calculated. They expected to finish quickly, but the work occupied them from 1792 until 1798. France was in turmoil and at war. Their instruments and signals aroused suspicion, and both men faced arrest or delay at various times. Méchain was also troubled by a small inconsistency in his observations that he could not explain and did not at first reveal. In the end the metre derived from the survey was slightly short, partly because the Earth is not as regular in shape as the method required.",
        "structure": "Time Words",
        "clues": [
          "from 1792 until 1798",
          "In the end"
        ],
        "howItWorks": "Time phrases follow the survey.",
        "paraSummaryA1": "Measuring the metre took six years."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "A platinum bar representing the metre was deposited in the national archives in 1799. Official approval did not mean popular acceptance. Citizens who had grown up with traditional units found the new names strange and the decimal divisions awkward for daily trade, where halving and quartering came naturally. In 1812 Napoleon permitted a compromise that brought back familiar names with adjusted values. This added another layer of complication. Only from 1840 did a law require the metric system to be used throughout the country. The episode shows that a logical design is not sufficient to change behaviour, and that habits formed in markets and workshops may persist for generations.",
        "structure": "Shift",
        "clues": [
          "did not mean popular acceptance",
          "Only from 1840"
        ],
        "howItWorks": "Approval is followed by resistance.",
        "paraSummaryA1": "People did not accept it quickly."
      },
      {
        "id": "p5",
        "letter": "E",
        "label": "Paragraph E",
        "text": "The system's advantages became clearer as trade, railways and science expanded across borders. Engineers ordering parts from abroad and researchers comparing results needed a common language of quantity. In 1875 seventeen states signed the Metre Convention in Paris, establishing an international bureau to maintain standards. New reference objects were made from an alloy of platinum and iridium, chosen for its hardness and resistance to corrosion, and copies were distributed to member countries. National laboratories could periodically compare their copies with the international originals. Measurement had become a matter of cooperation between governments, with procedures for checking that a metre in one capital matched a metre in another.",
        "structure": "Time Words",
        "clues": [
          "In 1875",
          "periodically"
        ],
        "howItWorks": "A date introduces international agreement.",
        "paraSummaryA1": "Countries agreed to share standards."
      },
      {
        "id": "p6",
        "letter": "F",
        "label": "Paragraph F",
        "text": "A physical object, however, is an imperfect foundation. It can be scratched, contaminated or destroyed, and comparisons showed that the masses of the official copies of the kilogram drifted slightly relative to one another over the decades. Since the international prototype was the definition, it was impossible to say that it had changed; strictly speaking, everything else had. Scientists therefore sought definitions that any sufficiently equipped laboratory could reproduce. The metre was redefined in 1960 using the wavelength of light emitted by krypton atoms, and again in 1983 in terms of the distance that light travels in a vacuum in a tiny fraction of a second.",
        "structure": "Cause/ Effect",
        "clues": [
          "however",
          "Since the international prototype",
          "therefore"
        ],
        "howItWorks": "A weakness leads to a change.",
        "paraSummaryA1": "Objects change, so light was used."
      },
      {
        "id": "p7",
        "letter": "G",
        "label": "Paragraph G",
        "text": "The kilogram was the last of the basic units to depend on a manufactured object. In 2019 it was redefined by fixing the numerical value of a quantity from quantum physics known as the Planck constant. A laboratory can now realise the kilogram using an extremely sensitive balance that weighs a mass against an electromagnetic force, among other methods. People buying vegetables noticed no difference at all, which was precisely the intention. The new definition was chosen to agree with the old value while removing its dependence on a single cylinder kept under glass jars near Paris. The eighteenth-century ambition of a standard founded on nature had finally been achieved, though by a route its authors could not have foreseen.",
        "structure": "Time Words",
        "clues": [
          "the last",
          "In 2019",
          "finally"
        ],
        "howItWorks": "Time words mark the final change.",
        "paraSummaryA1": "The kilogram now comes from physics."
      },
      {
        "id": "p8",
        "letter": "H",
        "label": "Paragraph H",
        "text": "Today nearly every country uses the metric system officially. The United States is the most prominent exception in everyday life, although its scientists work largely in metric units and its customary measures are themselves defined in relation to them. Elsewhere, older units survive alongside the official ones: British road signs still show miles, and many traditional measures remain common in Asian markets. Mixing systems can be costly. In 1999 a spacecraft sent to Mars was lost after one piece of software supplied figures in English units to another that expected metric ones. A shared standard is valuable only when everyone involved actually applies it, a lesson that the French reformers learned early.",
        "structure": "Example or Examples",
        "clues": [
          "most prominent exception",
          "British road signs",
          "In 1999"
        ],
        "howItWorks": "Examples show where systems still mix.",
        "paraSummaryA1": "Mixing units can cause big mistakes."
      }
    ],
    "overallSummaryA1": "Old French measures were very confusing. The new units used nature and tens. Measuring the metre took six years. People did not accept it quickly. Countries agreed to share standards. Objects change, so light was used. The kilogram now comes from physics. Mixing units can cause big mistakes.",
    "keyVocab": [
      {
        "word": "bewildering",
        "type": "adj.",
        "meaning": "very confusing",
        "bangla": "বিভ্রান্তিকর",
        "synonyms": "puzzling"
      },
      {
        "word": "adopt",
        "type": "v.",
        "meaning": "to start using",
        "bangla": "গ্রহণ করা",
        "synonyms": "accept"
      },
      {
        "word": "turmoil",
        "type": "n.",
        "meaning": "great disorder",
        "bangla": "অস্থিরতা, বিশৃঙ্খলা",
        "synonyms": "chaos"
      },
      {
        "word": "compromise",
        "type": "n.",
        "meaning": "a middle agreement",
        "bangla": "আপস, সমঝোতা",
        "synonyms": "settlement"
      },
      {
        "word": "alloy",
        "type": "n.",
        "meaning": "a mixture of metals",
        "bangla": "সংকর ধাতু",
        "synonyms": "blend"
      },
      {
        "word": "foundation",
        "type": "n.",
        "meaning": "a base",
        "bangla": "ভিত্তি",
        "synonyms": "basis"
      },
      {
        "word": "ambition",
        "type": "n.",
        "meaning": "a strong aim",
        "bangla": "উচ্চাকাঙ্ক্ষা",
        "synonyms": "goal"
      },
      {
        "word": "prominent",
        "type": "adj.",
        "meaning": "easily noticed",
        "bangla": "উল্লেখযোগ্য, বিশিষ্ট",
        "synonyms": "notable"
      }
    ]
  },
  {
    "id": "rs-51",
    "number": 51,
    "band": "BAND 8",
    "level": "hard",
    "levelLabel": "Level 4 · C1",
    "levelColor": "red",
    "title": "The Day Noon Stopped Being Local",
    "topic": "History / Time",
    "estimatedMinutes": 20,
    "wordCount": 973,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "For most of history, noon was simply the moment when the sun stood highest in the local sky. Each town set its clocks accordingly, and because the Earth rotates steadily from west to east, a place slightly to the east reached noon a few minutes before its western neighbour. Nobody had much reason to care. A journey between the two might occupy a whole day on foot or horseback, so the small difference vanished into the general uncertainty of travel. Church bells, sundials and public clocks governed the rhythm of a community, and that rhythm was complete in itself. The idea that a distant city should dictate when lunch began would have struck most people as peculiar. Local time was not regarded as one version of the time among many. It was, quite simply, the time.",
        "structure": "Time Words",
        "clues": [
          "For most of history",
          "before"
        ],
        "howItWorks": "Time words describe the old system.",
        "paraSummaryA1": "Each town once had its own time."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "The railway disturbed this arrangement. A train could cross several degrees of longitude within hours, carrying its passengers through a succession of slightly different local times. Companies needed timetables that staff and travellers could actually follow, and many adopted the clock of a principal city for their entire network. This solved one problem while creating another. A large station might display more than one time, and lines run by rival companies could keep different standards even where they met. A traveller who misread which clock applied might miss a connection altogether. More seriously, confusion about time on a single track raised the risk of collisions, since safety often depended on one train waiting until a set moment before entering a section used by another.",
        "structure": "Cause/ Effect",
        "clues": [
          "solved one problem while creating another",
          "raised the risk",
          "since"
        ],
        "howItWorks": "Railways cause confusion and danger.",
        "paraSummaryA1": "Trains made many local times a problem."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "British railways largely moved to the time of the Royal Observatory at Greenwich during the late 1840s. The electric telegraph made this practical, because a signal could be sent along the wires to set distant clocks with considerable accuracy. Many towns followed, although not all did so willingly, and some public clocks were fitted with two minute hands, one for local time and one for railway time. The law lagged behind practice. It was not until 1880 that Greenwich time became the legal standard throughout Great Britain. The delay reveals something that recurs in the history of measurement: a convention often becomes ordinary through use long before any parliament declares it official. Legislation in such cases confirms a change more than it causes one.",
        "structure": "Time Words",
        "clues": [
          "during the late 1840s",
          "not until 1880",
          "long before"
        ],
        "howItWorks": "Dates show practice moving ahead of law.",
        "paraSummaryA1": "Britain slowly adopted Greenwich time."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "North America faced a far larger difficulty, for the continent spans many hours of solar time and its railways had accumulated dozens of separate standards. In November 1883 the companies of the United States and Canada introduced a system of zones, within each of which clocks showed the same time and differed from the neighbouring zone by exactly one hour. They acted without waiting for the American government, which did not give the zones legal force until 1918. On the day of the change, many places experienced noon twice, as clocks were put back a few minutes. Some newspapers treated the event with amusement, and a number of citizens objected that an arrangement devised by private corporations had no business overruling the sun.",
        "structure": "Shift",
        "clues": [
          "acted without waiting",
          "did not give",
          "objected"
        ],
        "howItWorks": "The companies' action is followed by resistance.",
        "paraSummaryA1": "US and Canadian railways made time zones."
      },
      {
        "id": "p5",
        "letter": "E",
        "label": "Paragraph E",
        "text": "The following year, delegates from twenty-five countries met in Washington to choose a common starting line for longitude. They recommended the meridian passing through Greenwich, largely because a majority of the world's shipping already used charts based on it. France abstained and continued to reckon from Paris for years afterwards. It is sometimes said that this conference created the world's time zones, but that overstates what it did. The delegates endorsed a universal day for certain scientific and practical purposes and left nations free to regulate civil time as they wished. Zones spread gradually, country by country, over the following decades, shaped as much by politics and commerce as by geography. No single authority ever drew the map.",
        "structure": "Negative Words",
        "clues": [
          "abstained",
          "overstates",
          "No single authority"
        ],
        "howItWorks": "Negative words correct a common belief.",
        "paraSummaryA1": "The conference did not make all time zones."
      },
      {
        "id": "p6",
        "letter": "F",
        "label": "Paragraph F",
        "text": "A glance at a modern map shows how far the zones have departed from neat strips of fifteen degrees. Their boundaries bend around national borders and economic ties. China, which stretches across a width that would suggest several zones, officially uses only one. India keeps a time five and a half hours ahead of Greenwich, and Nepal is a further quarter of an hour ahead of India. In 2011 Samoa moved to the other side of the international date line, omitting a whole day, partly to bring its working week into step with important trading partners. Such decisions make clear that civil time is a human agreement laid over an astronomical fact, and agreements can be renegotiated.",
        "structure": "Example or Examples",
        "clues": [
          "China",
          "India",
          "Samoa"
        ],
        "howItWorks": "Countries are examples of political time.",
        "paraSummaryA1": "Countries choose their own time."
      },
      {
        "id": "p7",
        "letter": "G",
        "label": "Paragraph G",
        "text": "The arrangement carries costs that are easy to overlook. Where official time runs well ahead of solar time, people may rise in darkness and find that the clock and their bodies disagree. Researchers who study daily biological rhythms have argued that sunlight, especially in the morning, is the principal signal that keeps those rhythms aligned. Daylight saving practices, which shift clocks forward in summer, have attracted similar criticism. Supporters point to longer usable evenings, while opponents emphasise disrupted sleep and doubt that the promised savings in energy are significant. The evidence does not settle every point, but it suggests that a number printed on a clock face can have effects that reach well beyond administration.",
        "structure": "Comparison",
        "clues": [
          "well ahead of",
          "Supporters",
          "while opponents"
        ],
        "howItWorks": "Two sides are compared.",
        "paraSummaryA1": "Clock time can upset sleep."
      },
      {
        "id": "p8",
        "letter": "H",
        "label": "Paragraph H",
        "text": "Modern timekeeping has, in a sense, separated itself from the sun altogether. The international standard is maintained by comparing hundreds of atomic clocks, which are far more regular than the rotation of the Earth. Because the planet's spin varies slightly, leap seconds have occasionally been added to keep the two in step, although they cause trouble for computer systems and the international bodies responsible have decided to move away from the practice. We therefore live with a curious inheritance. Noon was once observed by looking upwards. It is now distributed by networks, adjusted by committees and displayed on devices that correct themselves without being asked, so smoothly that few users ever notice the machinery behind it.",
        "structure": "Shift",
        "clues": [
          "separated itself",
          "once observed",
          "It is now"
        ],
        "howItWorks": "Old and new are contrasted through a turn.",
        "paraSummaryA1": "Atomic clocks now give us the time."
      }
    ],
    "overallSummaryA1": "Each town once had its own time. Trains made many local times a problem. Britain slowly adopted Greenwich time. US and Canadian railways made time zones. The conference did not make all time zones. Countries choose their own time. Clock time can upset sleep. Atomic clocks now give us the time.",
    "keyVocab": [
      {
        "word": "dictate",
        "type": "v.",
        "meaning": "to decide or control",
        "bangla": "নির্ধারণ বা নিয়ন্ত্রণ করা",
        "synonyms": "govern"
      },
      {
        "word": "succession",
        "type": "n.",
        "meaning": "things following one another",
        "bangla": "ধারাবাহিকতা, পরম্পরা",
        "synonyms": "series"
      },
      {
        "word": "convention",
        "type": "n.",
        "meaning": "an agreed custom",
        "bangla": "প্রচলিত রীতি",
        "synonyms": "custom"
      },
      {
        "word": "abstain",
        "type": "v.",
        "meaning": "to choose not to vote",
        "bangla": "বিরত থাকা",
        "synonyms": "refrain"
      },
      {
        "word": "endorse",
        "type": "v.",
        "meaning": "to support officially",
        "bangla": "অনুমোদন বা সমর্থন করা",
        "synonyms": "approve"
      },
      {
        "word": "renegotiate",
        "type": "v.",
        "meaning": "to agree again on new terms",
        "bangla": "নতুন করে আলোচনা করা",
        "synonyms": "revise"
      },
      {
        "word": "disrupt",
        "type": "v.",
        "meaning": "to disturb",
        "bangla": "বিঘ্নিত করা",
        "synonyms": "upset"
      },
      {
        "word": "inheritance",
        "type": "n.",
        "meaning": "something passed down",
        "bangla": "উত্তরাধিকার",
        "synonyms": "legacy"
      }
    ]
  },
  {
    "id": "rs-52",
    "number": 52,
    "band": "BAND 8",
    "level": "hard",
    "levelLabel": "Level 4 · C1",
    "levelColor": "red",
    "title": "The World Beneath Our Feet",
    "topic": "Environment / Soil",
    "estimatedMinutes": 20,
    "wordCount": 988,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "Soil is so familiar that it is easily mistaken for dirt, an inert material that merely holds plants upright. In reality it is among the most complex environments on the planet. A single handful of healthy earth may contain billions of microorganisms, together with fungal threads, mites, tiny worms and countless other creatures, most of which have never been named. Between the mineral grains lies a network of pores filled with air and water, providing habitats that differ sharply over distances of a few millimetres. One pocket may be rich in oxygen while its neighbour has almost none. This variety helps to explain how so many organisms with incompatible needs can live side by side. The ground is less a uniform substance than a crowded city with innumerable neighbourhoods.",
        "structure": "Comparison",
        "clues": [
          "differ sharply",
          "while",
          "less a uniform substance than"
        ],
        "howItWorks": "Comparison shows how varied soil is.",
        "paraSummaryA1": "Soil is full of life and very varied."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "The formation of soil is extraordinarily slow. It begins when rock is broken into fragments by frost, heat, running water and the chemical action of rain. Pioneering organisms such as lichens then gain a foothold, releasing acids that further dissolve the surface. When they die, their remains add organic matter, which allows larger plants to establish themselves. Roots penetrate cracks and widen them, and animals mix the material as they burrow. Over a very long period, distinct layers develop, with darker, organically rich material usually found near the top. The rate depends on climate and the parent rock, but building a few centimetres can require many centuries. A field that can be ruined within a decade may therefore be impossible to restore within a human lifetime.",
        "structure": "Process",
        "clues": [
          "It begins",
          "then",
          "Over a very long period"
        ],
        "howItWorks": "The stages of formation follow in order.",
        "paraSummaryA1": "Soil forms very slowly."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Among the most important residents are fungi that form partnerships with plant roots. Their fine filaments extend far into the surrounding soil, reaching water and nutrients, particularly phosphorus, that the roots alone could not obtain. In return the plant supplies sugars produced by photosynthesis. Most land plants take part in associations of this kind. Certain bacteria provide another service: living in swellings on the roots of peas, beans and clover, they convert nitrogen from the air into forms that plants can use. Farmers exploited this long before anyone understood it, rotating such crops with cereals to keep fields productive. What looks like a single plant standing in a field is thus supported by an elaborate system of exchange that remains almost entirely out of sight.",
        "structure": "Example or Examples",
        "clues": [
          "Among the most important",
          "another service",
          "such crops"
        ],
        "howItWorks": "Fungi and bacteria are examples of helpers.",
        "paraSummaryA1": "Fungi and bacteria feed plants."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Earthworms have long enjoyed a reputation as cultivators. Charles Darwin studied them for many years and published a book on the subject shortly before his death, calculating that worms bring a remarkable quantity of soil to the surface. Their tunnels allow rain to drain and roots to descend, while the material passing through their bodies emerges in a form that holds together well. Yet their influence is not beneficial everywhere. In some northern forests of North America, where native earthworms were absent after the last ice age, introduced species have consumed the deep layer of fallen leaves on which certain plants depend. An organism celebrated in a garden can therefore be disruptive in an ecosystem that developed without it. Context determines the verdict.",
        "structure": "Shift",
        "clues": [
          "Yet their influence is not beneficial everywhere",
          "Context determines"
        ],
        "howItWorks": "Praise of worms turns into a warning.",
        "paraSummaryA1": "Worms help in gardens but can harm forests."
      },
      {
        "id": "p5",
        "letter": "E",
        "label": "Paragraph E",
        "text": "Healthy soil also regulates the movement of water. Organic matter and the sticky substances released by microbes bind particles into crumbs, leaving spaces through which rainfall can enter. Water is then held like moisture in a sponge and released gradually to plants and streams. When the structure collapses, through repeated ploughing, heavy machinery or the loss of vegetation, the surface may form a hard crust. Rain runs off instead of soaking in, carrying fertile particles with it. Downstream, the consequences include flooding, silted rivers and water polluted with fertiliser. The same field may then suffer from drought a few weeks later, because so little of the earlier rain was retained. Flood and drought, apparently opposite problems, can share one cause beneath the surface.",
        "structure": "Cause/ Effect",
        "clues": [
          "consequences",
          "because",
          "can share one cause"
        ],
        "howItWorks": "Damaged structure leads to flood and drought.",
        "paraSummaryA1": "Bad soil causes floods and dry fields."
      },
      {
        "id": "p6",
        "letter": "F",
        "label": "Paragraph F",
        "text": "The ground is also a major store of carbon, holding considerably more than the atmosphere does. Plants draw carbon dioxide from the air, and part of it passes into the soil through roots and decaying material. Some is soon returned by microbial respiration, but some can persist for centuries, especially when it is bound to mineral surfaces or sealed inside tiny aggregates. This has encouraged hopes that better management could help to limit climate change. The hopes are reasonable but require qualification. Gains tend to slow as a soil approaches a new balance, they can be reversed if practices change, and measuring small increases across a variable field is difficult. Storing carbon underground is a useful contribution, not a substitute for reducing emissions.",
        "structure": "Linkers",
        "clues": [
          "also",
          "but",
          "especially"
        ],
        "howItWorks": "Linkers add limits to the hope.",
        "paraSummaryA1": "Soil stores carbon, but not enough alone."
      },
      {
        "id": "p7",
        "letter": "G",
        "label": "Paragraph G",
        "text": "Erosion is the most visible threat. During the 1930s, years of drought struck the southern plains of the United States, where large areas of natural grassland had been ploughed. Without the dense roots that once anchored it, dry earth was lifted by the wind in enormous storms, and many families abandoned their farms. The episode led to new conservation programmes, including the planting of shelter belts and ploughing along the contours of slopes. Such lessons are not always remembered. Where bare soil is left exposed to intense rain or strong wind, losses can still greatly exceed the rate of natural replacement. The damage accumulates quietly, a thin layer at a time, and often attracts attention only once harvests begin to fall.",
        "structure": "Time Words",
        "clues": [
          "During the 1930s",
          "once",
          "still"
        ],
        "howItWorks": "Past and present erosion are linked in time.",
        "paraSummaryA1": "Wind blew away soil in the 1930s."
      },
      {
        "id": "p8",
        "letter": "H",
        "label": "Paragraph H",
        "text": "Farmers now have a range of methods for protecting what they have. Leaving crop residues on the surface, sowing cover plants between harvests, reducing ploughing and adding compost or manure can each improve structure and feed underground life. None works identically in every region. Reduced tillage, for instance, may encourage weeds or keep cold ground wet in spring, and cover crops consume water that is scarce in dry areas. Adoption also depends on money, since benefits may take years to appear while costs are immediate. This is why some governments offer support during the transition. Caring for soil is ultimately a question of time horizons: the person who pays today may not be the one who profits most.",
        "structure": "Example or Examples",
        "clues": [
          "cover plants",
          "adding compost",
          "for instance"
        ],
        "howItWorks": "Methods and an example of their limits.",
        "paraSummaryA1": "Farmers can protect soil in several ways."
      }
    ],
    "overallSummaryA1": "Soil is full of life and very varied. Soil forms very slowly. Fungi and bacteria feed plants. Worms help in gardens but can harm forests. Bad soil causes floods and dry fields. Soil stores carbon, but not enough alone. Wind blew away soil in the 1930s. Farmers can protect soil in several ways.",
    "keyVocab": [
      {
        "word": "inert",
        "type": "adj.",
        "meaning": "not active",
        "bangla": "নিষ্ক্রিয়, জড়",
        "synonyms": "lifeless"
      },
      {
        "word": "incompatible",
        "type": "adj.",
        "meaning": "unable to exist together",
        "bangla": "অসঙ্গতিপূর্ণ",
        "synonyms": "conflicting"
      },
      {
        "word": "foothold",
        "type": "n.",
        "meaning": "a secure starting position",
        "bangla": "দৃঢ় অবস্থান",
        "synonyms": "base"
      },
      {
        "word": "filament",
        "type": "n.",
        "meaning": "a very thin thread",
        "bangla": "সরু সুতার মতো তন্তু",
        "synonyms": "strand"
      },
      {
        "word": "verdict",
        "type": "n.",
        "meaning": "a judgement",
        "bangla": "রায়, সিদ্ধান্ত",
        "synonyms": "judgement"
      },
      {
        "word": "aggregate",
        "type": "n.",
        "meaning": "a cluster of particles",
        "bangla": "কণার সমষ্টি",
        "synonyms": "clump"
      },
      {
        "word": "qualification",
        "type": "n.",
        "meaning": "a limit on a statement",
        "bangla": "শর্ত বা সীমাবদ্ধতা",
        "synonyms": "reservation"
      },
      {
        "word": "residue",
        "type": "n.",
        "meaning": "what is left over",
        "bangla": "অবশিষ্টাংশ",
        "synonyms": "remains"
      }
    ]
  },
  {
    "id": "rs-53",
    "number": 53,
    "band": "BAND 8",
    "level": "hard",
    "levelLabel": "Level 4 · C1",
    "levelColor": "red",
    "title": "Drinking from the Sea",
    "topic": "Technology / Water",
    "estimatedMinutes": 20,
    "wordCount": 974,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "The oceans hold almost all the water on Earth, yet a person stranded on a raft cannot drink it. Seawater contains so much dissolved salt that the body must use more water to remove the excess than it gains by swallowing it. Turning this abundant but useless resource into fresh water has therefore attracted inventors for centuries. Sailors sometimes boiled seawater and collected the steam, a method that works but consumes a great deal of fuel. For a ship in an emergency that might be acceptable. For a city it was not. The history of desalination is largely the history of attempts to obtain the same result with less energy and at a lower price, so that a last resort could become a routine source of supply.",
        "structure": "Shift",
        "clues": [
          "yet",
          "For a city it was not"
        ],
        "howItWorks": "The paragraph turns from plenty to the problem.",
        "paraSummaryA1": "We cannot drink sea water."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Early large plants followed the sailor's principle. Seawater was heated until part of it evaporated, and the vapour was condensed on cooler surfaces, leaving the salt behind. Engineers reduced waste by arranging a series of chambers, each at a lower pressure than the one before. Because water boils at a lower temperature when pressure falls, heat released in one stage could be used again in the next. Such thermal systems became especially important in the oil-producing states of the Gulf, where fuel was plentiful and rivers were almost absent. They were often built beside power stations so that surplus heat could be put to work. The arrangement was sensible in its setting, but it could not easily be copied in places where energy was expensive.",
        "structure": "Process",
        "clues": [
          "was heated",
          "condensed",
          "in the next"
        ],
        "howItWorks": "The steps of thermal desalination are in order.",
        "paraSummaryA1": "Old plants boiled water in stages."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "A rival approach avoids boiling altogether. In osmosis, water passes naturally through a thin barrier from a dilute solution towards a more concentrated one. If sufficient pressure is applied to the salty side, the flow can be forced in the opposite direction, so that water moves through the membrane while most of the salt stays behind. This is known as reverse osmosis. The principle was understood well before it was practical, since early membranes allowed water through far too slowly. A decisive improvement came around 1960, when researchers in California produced a membrane with an extremely thin active surface. Later materials performed better still, and reverse osmosis gradually became the dominant choice for new plants in many parts of the world.",
        "structure": "Comparison",
        "clues": [
          "A rival approach",
          "opposite direction",
          "better still"
        ],
        "howItWorks": "A new method is compared with boiling.",
        "paraSummaryA1": "Membranes can remove salt."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "A modern plant involves much more than a membrane. Water drawn from the sea carries sand, algae, shells and organic matter that would quickly clog the delicate surfaces, so it must first pass through screens and filters. High-pressure pumps then drive it into long cylinders in which sheets of membrane are wound tightly to provide a large area in a small space. Only part of the water passes through. The remainder leaves as a concentrated brine, still under considerable pressure, and devices that transfer this pressure to the incoming flow have sharply reduced the electricity required. Finally, minerals are added to the product, because very pure water can corrode pipes and lacks substances that are normally expected in drinking water.",
        "structure": "Process",
        "clues": [
          "must first",
          "then",
          "Finally"
        ],
        "howItWorks": "Treatment stages are described in order.",
        "paraSummaryA1": "Water is filtered, pushed and then treated."
      },
      {
        "id": "p5",
        "letter": "E",
        "label": "Paragraph E",
        "text": "Energy nevertheless remains the central constraint. Physics sets a minimum amount of work needed to separate salt from water, and no improvement in machinery can remove it. The best plants have moved much closer to that limit than their predecessors, which means that future gains are likely to be smaller. Where the electricity comes from fossil fuels, each cubic metre carries a cost in emissions. Coupling plants to solar or wind power is increasingly attractive, although membranes generally prefer steady operation and sunlight is not steady. Storing water is one answer, since a tank is often cheaper than a battery. A plant can then work hardest when power is plentiful and allow its reservoirs to cover the remaining hours.",
        "structure": "Cause/ Effect",
        "clues": [
          "which means",
          "carries a cost",
          "since"
        ],
        "howItWorks": "Energy causes cost and design choices.",
        "paraSummaryA1": "Desalination needs much energy."
      },
      {
        "id": "p6",
        "letter": "F",
        "label": "Paragraph F",
        "text": "The leftover brine presents a second difficulty. It is considerably saltier than the sea and may contain traces of chemicals used in treatment. Being denser than ordinary seawater, it can sink and spread along the bottom, where it may harm organisms that cannot move away. Intake pipes can also trap small creatures. The seriousness of these effects depends heavily on location: an exposed coast with strong currents disperses the discharge far more effectively than a shallow, enclosed bay. Careful design, including outlets that mix brine rapidly with surrounding water, can reduce the damage. Inland plants face a harder problem, since they have no ocean to receive the waste and may need ponds or costly processes to deal with it.",
        "structure": "Cause/ Effect",
        "clues": [
          "may harm",
          "depends heavily on",
          "since"
        ],
        "howItWorks": "Causes of harm from brine are explained.",
        "paraSummaryA1": "Salty waste can hurt sea life."
      },
      {
        "id": "p7",
        "letter": "G",
        "label": "Paragraph G",
        "text": "Desalination has changed what is possible in some dry countries. Israel, for example, now obtains a large share of its domestic water from plants on its Mediterranean coast, while also reusing much of its wastewater in agriculture. Singapore treats desalinated water as one of several sources, alongside rainfall, imports and recycled supplies. These cases show the value of a mixed portfolio. A plant does not depend on rain, which makes it a kind of insurance against drought. Insurance, however, must be paid for even in wet years. Some facilities built during severe shortages have stood largely idle once the rains returned, provoking public argument about whether they were needed, although their owners might reply that protection is not wasted merely because it was not used.",
        "structure": "Example or Examples",
        "clues": [
          "for example",
          "Singapore",
          "These cases"
        ],
        "howItWorks": "Countries are given as examples.",
        "paraSummaryA1": "Some countries use it with other sources."
      },
      {
        "id": "p8",
        "letter": "H",
        "label": "Paragraph H",
        "text": "It would be a mistake to treat the technology as a complete answer to water scarcity. Much of the world's need arises far inland or in places that cannot afford large capital investments. Agriculture, which uses most of the fresh water taken by humans, can seldom pay the price of desalinated supplies except for high-value crops. Repairing leaking pipes, pricing water sensibly and growing crops suited to the climate are frequently cheaper ways to close a gap. The sensible question is not whether seawater can be made drinkable, which was settled long ago, but whether doing so is the best use of money in a particular place. That judgement depends on local circumstances more than on engineering alone.",
        "structure": "Negative Words",
        "clues": [
          "would be a mistake",
          "cannot",
          "seldom",
          "not whether"
        ],
        "howItWorks": "Negative words limit the claim.",
        "paraSummaryA1": "It cannot solve every water problem."
      }
    ],
    "overallSummaryA1": "We cannot drink sea water. Old plants boiled water in stages. Membranes can remove salt. Water is filtered, pushed and then treated. Desalination needs much energy. Salty waste can hurt sea life. Some countries use it with other sources. It cannot solve every water problem.",
    "keyVocab": [
      {
        "word": "abundant",
        "type": "adj.",
        "meaning": "existing in large amounts",
        "bangla": "প্রচুর",
        "synonyms": "plentiful"
      },
      {
        "word": "condense",
        "type": "v.",
        "meaning": "to turn from gas to liquid",
        "bangla": "ঘনীভূত হওয়া",
        "synonyms": "liquefy"
      },
      {
        "word": "dilute",
        "type": "adj.",
        "meaning": "weak in concentration",
        "bangla": "পাতলা, লঘু",
        "synonyms": "watery"
      },
      {
        "word": "clog",
        "type": "v.",
        "meaning": "to block",
        "bangla": "আটকে যাওয়া, বন্ধ হওয়া",
        "synonyms": "choke"
      },
      {
        "word": "constraint",
        "type": "n.",
        "meaning": "a limit",
        "bangla": "সীমাবদ্ধতা, বাধা",
        "synonyms": "restriction"
      },
      {
        "word": "disperse",
        "type": "v.",
        "meaning": "to spread out",
        "bangla": "ছড়িয়ে পড়া",
        "synonyms": "scatter"
      },
      {
        "word": "portfolio",
        "type": "n.",
        "meaning": "a range of options",
        "bangla": "বিকল্পের সমষ্টি",
        "synonyms": "mix"
      },
      {
        "word": "scarcity",
        "type": "n.",
        "meaning": "shortage",
        "bangla": "ঘাটতি, সংকট",
        "synonyms": "lack"
      }
    ]
  },
  {
    "id": "rs-54",
    "number": 54,
    "band": "BAND 9",
    "level": "hard",
    "levelLabel": "Level 4 · C2",
    "levelColor": "red",
    "title": "Does Grammar Govern Thought?",
    "topic": "Language / Cognition",
    "estimatedMinutes": 20,
    "wordCount": 992,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "Few questions about language are as seductive as whether the one we speak determines what we are able to think. The strong version of this proposal, often associated with the American linguists Edward Sapir and Benjamin Lee Whorf, though neither framed it as a tidy hypothesis, holds that grammar erects the walls within which reasoning must take place. A people whose verbs carried no tense, on this account, could scarcely conceive of the past as distinct from the present. The idea flatters our sense that other cultures are profoundly exotic, and it offers a simple explanation for misunderstandings that are in truth anything but simple. It is also, in its unqualified form, almost certainly false. What survives its collapse, however, is considerably more interesting than the original claim.",
        "structure": "Shift",
        "clues": [
          "it is tempting",
          "It is also",
          "What survives its collapse, however"
        ],
        "howItWorks": "An attractive idea is stated, then overturned.",
        "paraSummaryA1": "The strong theory is probably wrong."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "The difficulties are not hard to identify. If thought were confined to the resources of one's mother tongue, translation would be impossible, scientific concepts that lack existing names could never be invented, and a speaker could not struggle to find words for an idea already firmly in mind. All of these things happen routinely. Infants, moreover, distinguish quantities and track objects before they can talk, and some adults who lose much of their language after a stroke continue to solve arithmetical or spatial problems. Vocabulary can be borrowed or coined whenever a community finds it needs a new distinction. The absence of a single word for something therefore tells us very little. It certainly does not show that speakers are blind to the thing itself.",
        "structure": "Negative Words",
        "clues": [
          "not hard",
          "impossible",
          "never",
          "does not show"
        ],
        "howItWorks": "Negative words reject the strong claim.",
        "paraSummaryA1": "People can think without the right word."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Modern researchers have consequently pursued a humbler question: might habitual ways of speaking tilt attention, memory or speed of judgement, even where they prevent nothing? Colour has provided a testing ground. Russian obliges its speakers to distinguish lighter blue from darker blue with separate basic terms, where English is content with one. In a study published in 2007, Russian speakers were somewhat quicker to tell apart two shades that straddled this boundary than two that fell on the same side of it, and the advantage was disrupted when they simultaneously performed a verbal task. English speakers showed no comparable pattern. The effect amounted to fractions of a second. It did not suggest that English speakers cannot see the difference, merely that language can intrude, briefly, upon perception.",
        "structure": "Example or Examples",
        "clues": [
          "Colour has provided",
          "In a study",
          "Russian speakers"
        ],
        "howItWorks": "A colour study is the example.",
        "paraSummaryA1": "Language can slightly change speed."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Space offers a more striking illustration. Speakers of certain languages, among them Guugu Yimithirr in northern Australia, habitually describe location by compass directions instead of by left and right, so that one might be warned of an ant on one's southern leg. To talk in this manner, a person must remain oriented at all times, and fluent speakers commonly display an impressive sense of direction. When asked to reproduce an arrangement of objects after turning round, they tend to preserve its compass alignment, whereas speakers of English or Dutch tend to preserve its relation to their own bodies. Sceptics reply that landscape and way of life, rather than grammar, may be responsible. Disentangling these influences is difficult precisely because they so often travel together.",
        "structure": "Comparison",
        "clues": [
          "more striking",
          "whereas",
          "rather than"
        ],
        "howItWorks": "Two kinds of speakers are compared.",
        "paraSummaryA1": "Some languages use compass directions."
      },
      {
        "id": "p5",
        "letter": "E",
        "label": "Paragraph E",
        "text": "That objection points to a methodological predicament which pervades the field. People who speak different languages also differ in schooling, occupation, environment and custom, and an experiment cannot randomly assign a mother tongue. Ingenious designs have attempted to compensate. Researchers teach volunteers new verbal categories in the laboratory, or examine bilinguals as they switch between languages, or block internal speech to see whether an effect disappears. Each strategy illuminates something, yet none is decisive. Briefly learned labels may not behave like categories absorbed in childhood, and bilinguals are not two monolinguals sharing a skull. A cautious reader should therefore be wary of any single finding, particularly one that has been widely celebrated but seldom repeated by independent teams using larger samples.",
        "structure": "Cause/ Effect",
        "clues": [
          "predicament",
          "therefore"
        ],
        "howItWorks": "The problem leads to caution.",
        "paraSummaryA1": "Testing this is very hard."
      },
      {
        "id": "p6",
        "letter": "F",
        "label": "Paragraph F",
        "text": "Claims about time illustrate the need for caution. English typically speaks of the future as lying ahead, while Aymara, a language of the Andes, has been described as placing the past in front, presumably because what has happened is known and can be seen, and gestures of older speakers appear to agree. Mandarin can use vertical as well as horizontal metaphors. Such contrasts are genuine facts about expression. It is a further step, and a much longer one, to conclude that speakers experience time itself in fundamentally different ways. Metaphors may be conventional without being actively pictured, much as an English speaker who mentions a deadline does not ordinarily imagine anyone dying. The inference from idiom to inner life requires independent evidence.",
        "structure": "Inference",
        "clues": [
          "further step",
          "may be",
          "requires independent evidence"
        ],
        "howItWorks": "The writer suggests doubt without saying 'false'.",
        "paraSummaryA1": "Different words may not mean different experience."
      },
      {
        "id": "p7",
        "letter": "G",
        "label": "Paragraph G",
        "text": "Where does this leave the original question? A reasonable position is that language is one instrument among several by which minds organise experience. Its influence is greatest where a task is ambiguous, where memory is strained or where words are recruited in the course of solving a problem, and it is slight where the world supplies all the information directly. Number is instructive. Communities whose languages lack exact number words can match small sets accurately and judge larger quantities approximately, but have difficulty recalling a precise large number once the items are out of sight. Here a linguistic tool appears to extend a capacity rather than create perception from nothing. It works somewhat as writing does, preserving what would otherwise slip away.",
        "structure": "Paraphrase",
        "clues": [
          "one instrument among several",
          "a linguistic tool",
          "as writing does"
        ],
        "howItWorks": "The idea that language is a tool is restated.",
        "paraSummaryA1": "Language is a helpful tool for thought."
      },
      {
        "id": "p8",
        "letter": "H",
        "label": "Paragraph H",
        "text": "The enduring lesson may concern the manner in which the debate has been conducted. For decades the subject oscillated between enthusiasm and dismissal, each side attacking the most extreme version of the other. Progress came when researchers replaced a grand question with many small, testable ones and accepted answers that differed from case to case. This is less thrilling than the announcement that a remote people inhabit a different reality. It is nonetheless a more respectful account, for it treats speakers of every language as capable of grasping unfamiliar ideas while acknowledging that their habits of attention are not identical. Difference and shared humanity are not rivals here. A theory that can accommodate only one of them has not yet understood the evidence.",
        "structure": "Repetition",
        "clues": [
          "question",
          "Difference",
          "shared humanity"
        ],
        "howItWorks": "Key ideas return to close the argument.",
        "paraSummaryA1": "People differ but share the same abilities."
      }
    ],
    "overallSummaryA1": "The strong theory is probably wrong. People can think without the right word. Language can slightly change speed. Some languages use compass directions. Testing this is very hard. Different words may not mean different experience. Language is a helpful tool for thought. People differ but share the same abilities.",
    "keyVocab": [
      {
        "word": "seductive",
        "type": "adj.",
        "meaning": "very tempting",
        "bangla": "প্রলোভনসঙ্কুল, আকর্ষণীয়",
        "synonyms": "alluring"
      },
      {
        "word": "routinely",
        "type": "adv.",
        "meaning": "as a normal thing",
        "bangla": "নিয়মিতভাবে",
        "synonyms": "regularly"
      },
      {
        "word": "straddle",
        "type": "v.",
        "meaning": "to lie on both sides of",
        "bangla": "দুই পাশে বিস্তৃত থাকা",
        "synonyms": "span"
      },
      {
        "word": "disentangle",
        "type": "v.",
        "meaning": "to separate mixed things",
        "bangla": "আলাদা করা, জট খোলা",
        "synonyms": "unravel"
      },
      {
        "word": "predicament",
        "type": "n.",
        "meaning": "a difficult situation",
        "bangla": "কঠিন পরিস্থিতি",
        "synonyms": "quandary"
      },
      {
        "word": "idiom",
        "type": "n.",
        "meaning": "a fixed expression",
        "bangla": "বাগধারা",
        "synonyms": "expression"
      },
      {
        "word": "ambiguous",
        "type": "adj.",
        "meaning": "open to more than one meaning",
        "bangla": "অস্পষ্ট, দ্ব্যর্থবোধক",
        "synonyms": "unclear"
      },
      {
        "word": "oscillate",
        "type": "v.",
        "meaning": "to swing between",
        "bangla": "দোলায়মান থাকা",
        "synonyms": "fluctuate"
      }
    ]
  },
  {
    "id": "rs-55",
    "number": 55,
    "band": "BAND 9",
    "level": "hard",
    "levelLabel": "Level 4 · C2",
    "levelColor": "red",
    "title": "When Results Refuse to Return",
    "topic": "Science / Research",
    "estimatedMinutes": 20,
    "wordCount": 981,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "Science is often described as self-correcting, a phrase that conveys reassurance but conceals a good deal of labour. A published finding does not correct itself. Someone has to repeat the work, obtain a different answer and persuade a journal that the discrepancy is worth printing, and for much of the past century few had any professional incentive to do so. Novel results attracted grants, appointments and public attention, whereas confirming or contradicting an earlier study was regarded as derivative. The consequences became difficult to ignore in the early 2010s, when a series of prominent claims, particularly in psychology and biomedicine, failed to reappear under scrutiny. In one large collaboration reported in 2015, researchers repeated one hundred psychological studies and recovered a clear positive result in well under half.",
        "structure": "Shift",
        "clues": [
          "does not correct itself",
          "whereas",
          "became difficult to ignore"
        ],
        "howItWorks": "A comforting idea turns into a crisis.",
        "paraSummaryA1": "Many studies could not be repeated."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "It would be tempting to attribute such failures to fraud, and fraud certainly exists. It is, however, far too rare to account for a problem on this scale. The more pervasive causes are ordinary practices that feel innocent to those who engage in them. A researcher may measure several outcomes and report the one that moved, collect further data only when the first batch narrowly misses significance, or exclude awkward observations for reasons devised after seeing them. None of these choices need involve a conscious intention to deceive. Each, however, increases the probability that random variation will be mistaken for a genuine effect, and their combined influence can be startling. A procedure designed to produce false alarms one time in twenty may then produce them far more often.",
        "structure": "Negative Words",
        "clues": [
          "far too rare",
          "None of these",
          "mistaken"
        ],
        "howItWorks": "Negative words reject fraud as the main cause.",
        "paraSummaryA1": "Ordinary habits cause most errors."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Small samples aggravate matters. A study with few participants is unlikely to detect a modest effect, which seems merely unfortunate. Less obvious is what happens on the occasions when it does report one. Because only an unusually large difference will cross the threshold in a small study, the published estimate tends to exaggerate the truth. Journals that favour positive findings then assemble a literature composed disproportionately of lucky overestimates, while the disappointing attempts remain in filing cabinets. A scholar who surveys that literature in good faith may conclude that the evidence is overwhelming. What has actually been observed is the output of a filter. The studies are real, yet the collection is misleading, much as a gallery of lottery winners would mislead anyone estimating the odds.",
        "structure": "Cause/ Effect",
        "clues": [
          "aggravate",
          "Because",
          "tends to exaggerate"
        ],
        "howItWorks": "Small samples lead to inflated results.",
        "paraSummaryA1": "Small studies can exaggerate."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Reformers have responded with measures that are unglamorous and, in my view, largely sensible. In preregistration, investigators record their hypotheses and planned analyses before collecting data, which makes it harder to pass off an afterthought as a prediction. Some journals go further with registered reports, reviewing a proposal and agreeing to publish it before anyone knows the outcome. Sharing data and computer code allows others to check calculations, and collaborations spanning many laboratories can gather samples that no single team could afford. None of these devices guarantees truth. A carefully registered study may still ask a foolish question or use a poor measure. What they do is restrict the freedom to tell a flattering story after the fact, which is a considerable achievement in itself.",
        "structure": "Example or Examples",
        "clues": [
          "preregistration",
          "registered reports",
          "Sharing data"
        ],
        "howItWorks": "Several reforms are listed as examples.",
        "paraSummaryA1": "New rules make research more honest."
      },
      {
        "id": "p5",
        "letter": "E",
        "label": "Paragraph E",
        "text": "A failed replication, moreover, does not automatically convict the original. The second study may have differed in some consequential way: its participants came from another culture, its materials had dated or its staff lacked a delicate skill. Such explanations are sometimes correct, and dismissing them out of hand would be as dogmatic as ignoring the failure. They carry an obligation, however. A defender who invokes a hidden condition ought to specify it clearly enough to be tested. If an effect appears only in circumstances that can be identified once it has failed to appear, the claim has become immune to evidence. It may still be true, but it is no longer doing the work we ask of a scientific finding.",
        "structure": "Linkers",
        "clues": [
          "moreover",
          "however",
          "but"
        ],
        "howItWorks": "Linkers balance both sides.",
        "paraSummaryA1": "A failed repeat does not prove the first was wrong."
      },
      {
        "id": "p6",
        "letter": "F",
        "label": "Paragraph F",
        "text": "The phrase 'replication crisis' has drawn objections of its own. Some argue that it invites the public to distrust research wholesale, lending comfort to those who reject well-established conclusions about vaccines or climate. The worry is not frivolous. Yet the findings most secure in science are secure because they have been tested repeatedly, by rivals, using varied methods, which is precisely what many fragile claims had never undergone. Confidence should be graded accordingly. A single surprising experiment deserves interest and little more; a result that has withstood years of hostile examination deserves far greater trust. Teaching people this distinction seems wiser than encouraging them to believe that whatever appears in a learned journal has already been verified.",
        "structure": "Shift",
        "clues": [
          "The worry is not frivolous",
          "Yet"
        ],
        "howItWorks": "An objection is accepted, then answered.",
        "paraSummaryA1": "We should trust well-tested results more."
      },
      {
        "id": "p7",
        "letter": "G",
        "label": "Paragraph G",
        "text": "Incentives remain the stubborn part. It is straightforward to praise rigour and much harder to reward it when hiring committees continue to count publications. A young researcher who spends two years on one large, careful study may find herself competing against someone who has produced a dozen small and exciting ones. Exhortation will not alter that arithmetic. Funders and universities must be prepared to value work that is slow, to support replication as a respectable activity and to judge a study by the soundness of its design instead of the appeal of its conclusion. There are encouraging signs in some institutions, although I suspect that change will be uneven, proceeding faster in fields where errors are costly and quickly exposed.",
        "structure": "Cause/ Effect",
        "clues": [
          "Incentives",
          "when hiring committees",
          "Exhortation will not alter"
        ],
        "howItWorks": "Rewards cause the behaviour.",
        "paraSummaryA1": "Careful work needs better rewards."
      },
      {
        "id": "p8",
        "letter": "H",
        "label": "Paragraph H",
        "text": "There is something faintly paradoxical in the whole episode. Methods of science were turned upon science itself, and what they revealed was unflattering. One could read this as a humiliation. I am inclined to read it as evidence of health, provided that the discovery is acted upon. Institutions that cannot examine their own weaknesses do not thereby lack them; they merely remain ignorant of where the weaknesses lie. Self-correction, then, is real, but it is neither automatic nor free. It consists of people who check, journals that print what they find and colleagues who are willing to change their minds. Remove any of these and the reassuring phrase becomes a description of something that no longer happens.",
        "structure": "Repetition",
        "clues": [
          "science",
          "weaknesses",
          "Self-correction"
        ],
        "howItWorks": "The opening idea returns at the end.",
        "paraSummaryA1": "Science corrects itself only if people check."
      }
    ],
    "overallSummaryA1": "Many studies could not be repeated. Ordinary habits cause most errors. Small studies can exaggerate. New rules make research more honest. A failed repeat does not prove the first was wrong. We should trust well-tested results more. Careful work needs better rewards. Science corrects itself only if people check.",
    "keyVocab": [
      {
        "word": "discrepancy",
        "type": "n.",
        "meaning": "a difference that should not exist",
        "bangla": "অসঙ্গতি, গরমিল",
        "synonyms": "inconsistency"
      },
      {
        "word": "scrutiny",
        "type": "n.",
        "meaning": "close examination",
        "bangla": "সূক্ষ্ম পরীক্ষা",
        "synonyms": "inspection"
      },
      {
        "word": "pervasive",
        "type": "adj.",
        "meaning": "present everywhere",
        "bangla": "ব্যাপক, সর্বত্র বিরাজমান",
        "synonyms": "widespread"
      },
      {
        "word": "aggravate",
        "type": "v.",
        "meaning": "to make worse",
        "bangla": "আরও খারাপ করা",
        "synonyms": "worsen"
      },
      {
        "word": "dogmatic",
        "type": "adj.",
        "meaning": "refusing to consider other views",
        "bangla": "একগুঁয়ে",
        "synonyms": "rigid"
      },
      {
        "word": "frivolous",
        "type": "adj.",
        "meaning": "not serious",
        "bangla": "তুচ্ছ, হালকা",
        "synonyms": "trivial"
      },
      {
        "word": "rigour",
        "type": "n.",
        "meaning": "great care and accuracy",
        "bangla": "কঠোর নিষ্ঠা ও সূক্ষ্মতা",
        "synonyms": "thoroughness"
      },
      {
        "word": "exhortation",
        "type": "n.",
        "meaning": "strong urging",
        "bangla": "জোরালো আহ্বান",
        "synonyms": "urging"
      }
    ]
  },
  {
    "id": "rs-56",
    "number": 56,
    "band": "BAND 9",
    "level": "hard",
    "levelLabel": "Level 4 · C2",
    "levelColor": "red",
    "title": "The Efficiency Paradox",
    "topic": "Economics / Energy",
    "estimatedMinutes": 20,
    "wordCount": 982,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "Common sense suggests that if a machine can be made to do the same job with half the fuel, society will consume half as much. The British economist William Stanley Jevons argued in 1865 that, for coal, the opposite was occurring. Improvements to the steam engine had made each engine far more economical, and yet national consumption had risen steeply. Jevons saw no contradiction. Cheaper power made it profitable to use engines for purposes that had previously been uneconomic, to build more of them and to expand the industries they served. Efficiency, in short, had lowered the effective price of the service that coal provided, and people responded as they usually respond to lower prices. His observation, long regarded as a historical curiosity, has since returned to the centre of environmental argument.",
        "structure": "Shift",
        "clues": [
          "Common sense suggests",
          "the opposite",
          "and yet"
        ],
        "howItWorks": "The expected result is reversed.",
        "paraSummaryA1": "Better engines led to more coal use."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "The modern name for this family of effects is rebound. A household that insulates its walls may choose to keep its rooms warmer, taking part of the benefit as comfort instead of as reduced fuel use. The owner of an economical car may drive further. There are also indirect routes: money saved on heating might be spent on a flight, whose emissions offset part of the original gain. At the scale of a whole economy, cheaper energy services can stimulate growth and new technologies in ways that are difficult to trace. Economists usually reserve the term backfire for the extreme case that Jevons described, in which total consumption ends higher than it would have been without the improvement. Most rebound falls short of that.",
        "structure": "Example or Examples",
        "clues": [
          "A household",
          "The owner",
          "indirect routes"
        ],
        "howItWorks": "Examples of rebound are given.",
        "paraSummaryA1": "Savings are often used in new ways."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "It is this distinction that popular accounts frequently lose. Because the paradox is memorable, it is sometimes presented as a law, from which it would follow that efficiency is futile or even harmful. No such law exists. Where demand for a service is nearly satisfied, there is limited scope for it to swell: few people will run a refrigerator for more hours because it has become cheaper to run, since it already runs continuously. Direct rebound for many household uses appears, on the evidence available, to be real but partial. The picture is less clear for industrial processes and developing economies, where unmet demand is large. Sweeping statements in either direction outrun what has been demonstrated, and the disagreement among specialists is genuine rather than contrived.",
        "structure": "Negative Words",
        "clues": [
          "No such law",
          "few people",
          "less clear"
        ],
        "howItWorks": "Negative words limit the paradox.",
        "paraSummaryA1": "Efficiency is not useless."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Lighting provides an instructive history. Over two centuries, the movement from candles to oil and gas lamps, and then to successive kinds of electric bulb, reduced the energy needed to produce a given quantity of light by an astonishing margin. People did not respond by enjoying the same dim evenings at a fraction of the cost. They illuminated streets, shopfronts, stadiums and empty offices, until consumption of light had multiplied enormously. Whether present light-emitting diodes will follow the same path is uncertain. In wealthy households the appetite for brightness may be approaching saturation, although decorative and outdoor uses continue to find new territory. The past warns against complacency without dictating the future, a subtlety that enthusiasts on both sides are inclined to overlook.",
        "structure": "Time Words",
        "clues": [
          "Over two centuries",
          "then",
          "until"
        ],
        "howItWorks": "The story of lighting over time.",
        "paraSummaryA1": "Cheaper light meant much more light."
      },
      {
        "id": "p5",
        "letter": "E",
        "label": "Paragraph E",
        "text": "Measurement is the source of much of the quarrel. To establish how large a rebound is, one must compare what happened with what would have happened had the improvement never occurred, and that second world cannot be observed. Incomes, prices and tastes change at the same time as technology. A rise in consumption following an efficiency gain may therefore reflect rebound, ordinary growth or both. Different assumptions yield different estimates, and it is unsurprising that studies disagree. None of this licenses the conclusion that the effect can safely be ignored. Official forecasts that assume every technical saving will be realised in full are likely to disappoint, and policy built upon them may miss its targets for reasons that were foreseeable.",
        "structure": "Cause/ Effect",
        "clues": [
          "source",
          "therefore",
          "for reasons"
        ],
        "howItWorks": "Why estimates differ is explained.",
        "paraSummaryA1": "Rebound is hard to measure."
      },
      {
        "id": "p6",
        "letter": "F",
        "label": "Paragraph F",
        "text": "In my judgement the sensible response is to stop asking efficiency to do a job for which it was never equipped. It is a means of obtaining more useful service from each unit of fuel, which is a plain benefit, especially for households too poor to heat their homes adequately. When such a family uses its savings to become warm, calling the result a failure seems perverse. If the aim is to reduce emissions, however, efficiency needs companions: a price on carbon, limits on total pollution or the replacement of fossil sources with clean ones. These prevent the cheaper service from translating into greater damage. The two kinds of policy are complements, and setting them against each other serves neither.",
        "structure": "Linkers",
        "clues": [
          "especially",
          "however",
          "complements"
        ],
        "howItWorks": "Linkers join efficiency with other policies.",
        "paraSummaryA1": "Efficiency needs other policies too."
      },
      {
        "id": "p7",
        "letter": "G",
        "label": "Paragraph G",
        "text": "The argument applies well beyond fuel, though analogies should be handled with care. Widening a congested road often attracts additional traffic until delays return, because drivers who had avoided the route now find it worthwhile. Faster processors have encouraged heavier software, and cheaper storage has persuaded us to keep thousands of photographs that we shall never examine. Water-saving irrigation has in some places allowed farmers to cultivate a larger area, so that less water returns to rivers than before. The mechanisms differ in detail, and each case requires its own evidence. What they share is a warning that a saving per unit is not the same thing as a saving in total, a confusion that is remarkably easy to fall into.",
        "structure": "Example or Examples",
        "clues": [
          "Widening a congested road",
          "Faster processors",
          "Water-saving irrigation"
        ],
        "howItWorks": "Cases outside energy are examples.",
        "paraSummaryA1": "The same pattern happens elsewhere."
      },
      {
        "id": "p8",
        "letter": "H",
        "label": "Paragraph H",
        "text": "Jevons himself drew a gloomy lesson, fearing that Britain's prosperity would falter as its accessible coal ran out, and in the particulars he was wrong: oil and other sources arrived, and the national story took a different course. His error about the forecast does not cancel his insight about behaviour. Technologies do not operate in isolation from the people who use them, and people notice when something becomes cheaper. A plan that imagines them continuing exactly as before is not really a plan about technology at all. It is an assumption about human wishes, usually unstated, and it deserves to be examined as closely as any piece of engineering before large hopes are rested upon it.",
        "structure": "Shift",
        "clues": [
          "in the particulars he was wrong",
          "does not cancel"
        ],
        "howItWorks": "His mistake is admitted, then his insight kept.",
        "paraSummaryA1": "Jevons was partly right."
      }
    ],
    "overallSummaryA1": "Better engines led to more coal use. Savings are often used in new ways. Efficiency is not useless. Cheaper light meant much more light. Rebound is hard to measure. Efficiency needs other policies too. The same pattern happens elsewhere. Jevons was partly right.",
    "keyVocab": [
      {
        "word": "economical",
        "type": "adj.",
        "meaning": "using little fuel or money",
        "bangla": "সাশ্রয়ী, মিতব্যয়ী",
        "synonyms": "thrifty"
      },
      {
        "word": "offset",
        "type": "v.",
        "meaning": "to cancel out",
        "bangla": "পুষিয়ে দেওয়া, কাটাকাটি করা",
        "synonyms": "counteract"
      },
      {
        "word": "futile",
        "type": "adj.",
        "meaning": "having no useful result",
        "bangla": "বৃথা, নিষ্ফল",
        "synonyms": "pointless"
      },
      {
        "word": "saturation",
        "type": "n.",
        "meaning": "the point where no more is wanted",
        "bangla": "পরিতৃপ্তি, পূর্ণতা",
        "synonyms": "fullness"
      },
      {
        "word": "complacency",
        "type": "n.",
        "meaning": "too much satisfaction",
        "bangla": "আত্মতুষ্টি",
        "synonyms": "smugness"
      },
      {
        "word": "perverse",
        "type": "adj.",
        "meaning": "unreasonable",
        "bangla": "অযৌক্তিক, বিপরীতমুখী",
        "synonyms": "illogical"
      },
      {
        "word": "congested",
        "type": "adj.",
        "meaning": "overcrowded",
        "bangla": "যানজটপূর্ণ, গাদাগাদি",
        "synonyms": "jammed"
      },
      {
        "word": "falter",
        "type": "v.",
        "meaning": "to lose strength",
        "bangla": "দুর্বল হয়ে পড়া",
        "synonyms": "weaken"
      }
    ]
  },
  {
    "id": "rs-57",
    "number": 57,
    "band": "BAND 9",
    "level": "hard",
    "levelLabel": "Level 4 · C2",
    "levelColor": "red",
    "title": "The Limits of a Trained Instinct",
    "topic": "Psychology / Judgement",
    "estimatedMinutes": 20,
    "wordCount": 989,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "A firefighter orders her crew out of a building moments before the floor gives way, and cannot immediately say why. Stories of this kind exert a powerful hold, since they suggest that experience confers a faculty beyond deliberate reasoning. The psychologist Gary Klein, who studied commanders in such settings, proposed that experts seldom compare a list of options. They recognise a situation as belonging to a familiar type, which brings with it a plausible course of action that can be mentally rehearsed and, if it fails the rehearsal, amended. Another research tradition, associated with Daniel Kahneman, had meanwhile catalogued the systematic errors into which confident intuition leads people, including professionals. The two men might have been expected to remain adversaries. Instead they spent several years trying to establish where they agreed.",
        "structure": "Shift",
        "clues": [
          "had meanwhile",
          "might have been expected",
          "Instead"
        ],
        "howItWorks": "Two opposing views turn towards agreement.",
        "paraSummaryA1": "Experts' instincts can be right or wrong."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Their joint paper, published in 2009, offered an answer that is deceptively modest. An intuition deserves trust only when two conditions are met. The environment must be sufficiently regular that there are valid cues to be learned, and the person must have had ample opportunity to learn them, ideally with prompt and unambiguous feedback. Chess satisfies both. So, to a considerable degree, do many tasks in nursing or firefighting. Long-range forecasting of political events satisfies neither very well, for the causes are tangled and the verdict arrives years later, if at all. What matters, on this account, is not how brilliant the individual is or how long he has worked, but whether the world in which he worked was capable of teaching him.",
        "structure": "Paraphrase",
        "clues": [
          "two conditions",
          "not how brilliant",
          "capable of teaching"
        ],
        "howItWorks": "The same rule is restated in other words.",
        "paraSummaryA1": "Trust instinct only if the world can teach it."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "The importance of feedback is easily underestimated. An anaesthetist usually discovers within minutes whether an adjustment has had the intended effect, and can accumulate thousands of such lessons. A professional who decides which applicants to hire is in a very different position. Rejected candidates disappear from view, so their possible success is never recorded, while those appointed may thrive or struggle for reasons unconnected with the interview. The interviewer nonetheless receives a vivid impression of insight from each conversation. Years pass, confidence grows and accuracy need not grow with it. This is perhaps the most uncomfortable implication of the research: the sensation of knowing is generated by the mind with little regard to whether anything has in fact been learned.",
        "structure": "Comparison",
        "clues": [
          "very different position",
          "most uncomfortable"
        ],
        "howItWorks": "Two professions are compared.",
        "paraSummaryA1": "Some jobs give feedback; others do not."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Where conditions are poor, simple rules frequently rival or outperform expert judgement. As long ago as the 1950s Paul Meehl reviewed comparisons between clinical predictions and statistical formulas and found the formulas holding their own or doing better, a pattern that much subsequent work has supported. The reason is not that a formula understands more. It understands almost nothing. Its advantage is consistency: given identical information, it returns an identical answer, whether it is morning or late afternoon and whether the previous case was harrowing or dull. Human judges are swayed by such irrelevancies and weigh the same facts differently on different occasions. A crude rule applied steadily can therefore beat a subtle mind applied erratically, though it remains only as good as the information and aims built into it.",
        "structure": "Cause/ Effect",
        "clues": [
          "The reason",
          "advantage is consistency",
          "therefore"
        ],
        "howItWorks": "Why formulas do better is explained.",
        "paraSummaryA1": "Simple rules are steady, so they often win."
      },
      {
        "id": "p5",
        "letter": "E",
        "label": "Paragraph E",
        "text": "I do not draw from this the conclusion that expertise is an illusion or that professionals should be replaced wholesale by checklists. That reading ignores half the evidence. Skilled practitioners notice things that no one thought to include in a formula, such as a patient who looks wrong although every measurement is acceptable, and they are indispensable when circumstances depart from anything previously encountered. The defensible claim is narrower. Confidence, whether our own or another person's, is a poor guide to reliability. Before deferring to it we should ask what kind of environment produced it. An expert who can say where her judgement tends to fail is usually more deserving of trust than one who acknowledges no such territory at all.",
        "structure": "Negative Words",
        "clues": [
          "I do not",
          "no one",
          "poor guide",
          "no such territory"
        ],
        "howItWorks": "Negative words refuse an extreme conclusion.",
        "paraSummaryA1": "Experts still matter."
      },
      {
        "id": "p6",
        "letter": "F",
        "label": "Paragraph F",
        "text": "Institutions can act on this without waiting for every theoretical dispute to be settled. Where feedback is absent, it can sometimes be manufactured, for example by following up decisions months later and recording predictions so that they cannot be quietly revised. Interviews can be structured, with the same questions asked of each candidate and each quality scored before an overall view is formed. A team about to commit itself may be asked to imagine that the project has already failed and to explain why, an exercise Klein called a premortem. None of these eliminates error. They do make it somewhat more visible, and an error that can be seen is one from which something may eventually be learned.",
        "structure": "Example or Examples",
        "clues": [
          "for example",
          "Interviews can be structured",
          "premortem"
        ],
        "howItWorks": "Practical methods are given as examples.",
        "paraSummaryA1": "Organisations can improve feedback."
      },
      {
        "id": "p7",
        "letter": "G",
        "label": "Paragraph G",
        "text": "Automated systems complicate the picture in an interesting way. A program trained on past decisions is, in effect, an apprentice whose environment consists of whatever we recorded. If the records reflect poor feedback or prejudice, it may reproduce both with impeccable consistency. Moreover, people who rely on a capable system may lose the practice through which their own judgement was formed, leaving them ill prepared for the rare occasion on which the system is wrong and they are expected to notice. Pilots and others who supervise automation have long faced this difficulty. It cannot be resolved merely by stating that a human remains in charge. Responsibility without opportunity to maintain the relevant skill is something closer to a fiction than a safeguard.",
        "structure": "Linkers",
        "clues": [
          "If",
          "Moreover",
          "merely"
        ],
        "howItWorks": "Linkers add a new risk.",
        "paraSummaryA1": "Computers can copy our mistakes."
      },
      {
        "id": "p8",
        "letter": "H",
        "label": "Paragraph H",
        "text": "The older image of the gifted expert, whose instinct penetrates where analysis cannot, contains a truth that should be preserved. It is simply incomplete. Instinct of this sort is not a mysterious gift but a residue of many encounters with a world that answered back. Where the world did answer, we have good grounds for listening. Where it was silent, or replied so late and so ambiguously that no lesson could be extracted, a fluent and confident judgement may be nothing more than habit. The difficulty is that the two feel identical from the inside. No amount of introspection will separate them, which is why the question has to be asked from outside, about the circumstances and not about the strength of the feeling.",
        "structure": "Paraphrase",
        "clues": [
          "not a mysterious gift but",
          "world that answered back",
          "from outside"
        ],
        "howItWorks": "The central rule is said again in new words.",
        "paraSummaryA1": "Good instinct comes from experience with feedback."
      }
    ],
    "overallSummaryA1": "Experts' instincts can be right or wrong. Trust instinct only if the world can teach it. Some jobs give feedback; others do not. Simple rules are steady, so they often win. Experts still matter. Organisations can improve feedback. Computers can copy our mistakes. Good instinct comes from experience with feedback.",
    "keyVocab": [
      {
        "word": "confer",
        "type": "v.",
        "meaning": "to give",
        "bangla": "প্রদান করা",
        "synonyms": "bestow"
      },
      {
        "word": "adversary",
        "type": "n.",
        "meaning": "an opponent",
        "bangla": "প্রতিপক্ষ",
        "synonyms": "rival"
      },
      {
        "word": "ample",
        "type": "adj.",
        "meaning": "more than enough",
        "bangla": "প্রচুর, পর্যাপ্ত",
        "synonyms": "plentiful"
      },
      {
        "word": "harrowing",
        "type": "adj.",
        "meaning": "very upsetting",
        "bangla": "মর্মান্তিক, কষ্টদায়ক",
        "synonyms": "distressing"
      },
      {
        "word": "erratically",
        "type": "adv.",
        "meaning": "without regularity",
        "bangla": "অনিয়মিতভাবে",
        "synonyms": "unpredictably"
      },
      {
        "word": "indispensable",
        "type": "adj.",
        "meaning": "absolutely necessary",
        "bangla": "অপরিহার্য",
        "synonyms": "essential"
      },
      {
        "word": "impeccable",
        "type": "adj.",
        "meaning": "without fault",
        "bangla": "নিখুঁত, ত্রুটিহীন",
        "synonyms": "flawless"
      },
      {
        "word": "introspection",
        "type": "n.",
        "meaning": "looking into one's own mind",
        "bangla": "আত্মসমীক্ষা",
        "synonyms": "self-examination"
      }
    ]
  },
  {
    "id": "rs-58",
    "number": 58,
    "band": "BAND 9",
    "level": "hard",
    "levelLabel": "Level 4 · C2",
    "levelColor": "red",
    "title": "Found or Made?",
    "topic": "Philosophy / Mathematics",
    "estimatedMinutes": 20,
    "wordCount": 990,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "When a mathematician proves that there is no largest prime number, it is tempting to say that she has found something which was true all along. The primes did not wait for Euclid to begin being inexhaustible. Yet the same mathematician works with definitions that people chose, symbols that people designed and questions that a particular community happened to find interesting. Whether mathematics is discovered or invented is therefore a dispute that refuses to die, and its persistence is not a sign that philosophers have been idle. Each answer accounts gracefully for certain features of mathematical practice and stumbles over others. My suspicion is that the familiar choice between the two is too coarse, although showing why requires first taking both positions seriously, at their strongest rather than their most convenient.",
        "structure": "Shift",
        "clues": [
          "it is tempting",
          "Yet",
          "My suspicion"
        ],
        "howItWorks": "A simple view turns into a doubt.",
        "paraSummaryA1": "Is maths found or made?"
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "The case for discovery, often called Platonism after the Greek philosopher, begins with resistance. A mathematician cannot make a theorem true by wishing it. She may spend years expecting one result and be compelled by a proof to accept its opposite. Independent workers in different countries have arrived at the same conclusions, sometimes with startling closeness in time. Moreover, structures developed for no practical purpose have later turned out to describe the physical world, as when the geometry of curved spaces, explored in the nineteenth century, became essential to Einstein's account of gravity. It is difficult to believe, the Platonist argues, that a mere human fabrication should push back so firmly or prove so prophetic. Something, apparently, is there to be met.",
        "structure": "Cause/ Effect",
        "clues": [
          "compelled",
          "as when"
        ],
        "howItWorks": "Reasons support discovery.",
        "paraSummaryA1": "Maths seems to resist our wishes."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "The difficulty lies in saying where this something is. Numbers, on the traditional Platonist view, occupy no place, persist through no time and exert no causal influence. But our ordinary ways of knowing about objects depend on some contact with them, however indirect. How, then, does a brain made of matter become acquainted with entities that can never affect it? The philosopher Paul Benacerraf posed a version of this challenge in 1973, and it has not been comfortably answered. Appeals to a special mathematical intuition merely name the faculty that needs explaining. A theory that secures the objectivity of mathematics by placing it beyond all possible contact purchases one virtue at a remarkably high price, and many philosophers have declined to pay it.",
        "structure": "Negative Words",
        "clues": [
          "occupy no place",
          "never",
          "has not been",
          "declined"
        ],
        "howItWorks": "Negative words attack Platonism.",
        "paraSummaryA1": "We cannot explain how we know such objects."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "Those who favour invention have no such mystery to solve. On their account mathematics is a human activity, governed by rules of our own making, rather as chess is. The history of number lends this some support. Zero, negative quantities and the square roots of negative numbers were each greeted with hesitation or scorn before being admitted as useful. Different foundations can be chosen, and in geometry one may consistently deny Euclid's assumption about parallel lines and obtain a different, perfectly respectable system. Where there are alternatives, it is natural to speak of choice. The inventionist can also explain why mathematics fits the world: we built much of it by abstracting from counting and measuring, and we retain the tools that work.",
        "structure": "Example or Examples",
        "clues": [
          "as chess is",
          "Zero, negative quantities",
          "in geometry"
        ],
        "howItWorks": "Examples support invention.",
        "paraSummaryA1": "History shows people made new number ideas."
      },
      {
        "id": "p5",
        "letter": "E",
        "label": "Paragraph E",
        "text": "Yet chess is a revealing comparison for what it leaves out. The rules of chess could be altered tomorrow without anyone having been mistaken. Once rules are fixed in mathematics, however, their consequences are not ours to decide, and some may remain unknown for centuries or for ever. Kurt Gödel showed in 1931 that any consistent system of a certain strength, whose axioms can be listed mechanically, leaves some statements about numbers that it can neither prove nor refute. This does not establish Platonism, as is sometimes claimed, but it does embarrass the picture of mathematics as nothing beyond the moves we have explicitly licensed. A game that contains more than its inventors can ever extract from its rules is an unusual sort of game.",
        "structure": "Shift",
        "clues": [
          "Yet",
          "however",
          "does not establish"
        ],
        "howItWorks": "The chess idea is challenged.",
        "paraSummaryA1": "Rules have results we cannot choose."
      },
      {
        "id": "p6",
        "letter": "F",
        "label": "Paragraph F",
        "text": "A third possibility is that the question runs together two things that should be kept apart. Concepts are devised; relations among them, once devised, are found. We may decide to speak of prime numbers, and nothing compelled us to do so, but having decided we do not get to choose how they are distributed. An architect's staircase is an imperfect parallel: she designs it, yet may later be surprised by the number of different routes through the building that it creates. This middle position is attractive and, I think, largely right as a description of practice. It does not remove the philosophical puzzle, however, for one may still ask what makes the discovered relations hold. It relocates the mystery more than it dissolves it.",
        "structure": "Paraphrase",
        "clues": [
          "Concepts are devised",
          "are found",
          "relocates the mystery"
        ],
        "howItWorks": "The two ideas are restated together.",
        "paraSummaryA1": "We invent concepts and discover results."
      },
      {
        "id": "p7",
        "letter": "G",
        "label": "Paragraph G",
        "text": "The usefulness of mathematics, which the physicist Eugene Wigner in 1960 famously found almost unreasonable, should also be weighed with care. Successes are memorable, while the much larger body of mathematics that has found no application attracts no surprise. Scientists, moreover, choose problems that their existing tools can handle. These considerations reduce the wonder without abolishing it. That equations devised for one phenomenon should predict another, not yet observed, remains remarkable on any account. Neither camp owns this fact. The Platonist must explain why abstract objects should be mirrored in matter, and the inventionist why creations shaped by limited experience should reach so far beyond it. Each has sketched replies, and in my view neither reply is yet complete.",
        "structure": "Comparison",
        "clues": [
          "while",
          "much larger",
          "Neither camp"
        ],
        "howItWorks": "The two camps are compared.",
        "paraSummaryA1": "Both sides must explain why maths works."
      },
      {
        "id": "p8",
        "letter": "H",
        "label": "Paragraph H",
        "text": "One may reasonably ask whether anything hangs on the outcome, given that mathematicians proceed with their work untroubled. In a narrow sense very little does: a proof accepted by a Platonist is accepted by her sceptical colleague. The interest lies elsewhere. Mathematics is our clearest example of knowledge that seems both certain and independent of observation, so whatever we say about it constrains what we can say about reason generally. To call it pure invention invites the question of why its conclusions bind us. To call it pure discovery invites the question of how we reach what we are said to find. Living with both questions open is uncomfortable, but it is preferable to closing either one by simply declining to look at it.",
        "structure": "Repetition",
        "clues": [
          "To call it pure",
          "invites the question",
          "questions"
        ],
        "howItWorks": "Parallel wording repeats the two challenges.",
        "paraSummaryA1": "Both answers leave a question."
      }
    ],
    "overallSummaryA1": "Is maths found or made? Maths seems to resist our wishes. We cannot explain how we know such objects. History shows people made new number ideas. Rules have results we cannot choose. We invent concepts and discover results. Both sides must explain why maths works. Both answers leave a question.",
    "keyVocab": [
      {
        "word": "inexhaustible",
        "type": "adj.",
        "meaning": "never ending",
        "bangla": "অশেষ, অফুরন্ত",
        "synonyms": "endless"
      },
      {
        "word": "coarse",
        "type": "adj.",
        "meaning": "too rough or simple",
        "bangla": "মোটা, স্থূল",
        "synonyms": "crude"
      },
      {
        "word": "fabrication",
        "type": "n.",
        "meaning": "something made up",
        "bangla": "মনগড়া সৃষ্টি",
        "synonyms": "invention"
      },
      {
        "word": "acquainted",
        "type": "adj.",
        "meaning": "familiar with",
        "bangla": "পরিচিত",
        "synonyms": "familiar"
      },
      {
        "word": "scorn",
        "type": "n.",
        "meaning": "strong disrespect",
        "bangla": "অবজ্ঞা, তাচ্ছিল্য",
        "synonyms": "contempt"
      },
      {
        "word": "refute",
        "type": "v.",
        "meaning": "to prove wrong",
        "bangla": "খণ্ডন করা",
        "synonyms": "disprove"
      },
      {
        "word": "dissolve",
        "type": "v.",
        "meaning": "to make a problem disappear",
        "bangla": "দূর করা, মিটিয়ে দেওয়া",
        "synonyms": "remove"
      },
      {
        "word": "constrain",
        "type": "v.",
        "meaning": "to limit",
        "bangla": "সীমাবদ্ধ করা",
        "synonyms": "restrict"
      }
    ]
  },
  {
    "id": "rs-59",
    "number": 59,
    "band": "BAND 9",
    "level": "hard",
    "levelLabel": "Level 4 · C2",
    "levelColor": "red",
    "title": "Can a Rule Be Fair to Everyone?",
    "topic": "Technology / Ethics",
    "estimatedMinutes": 20,
    "wordCount": 967,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "When a computer program recommends who should receive a loan or an interview, its defenders often promise impartiality. A machine, they observe, has no friends to favour and no bad mornings. The promise is not empty, since human decisions are notoriously inconsistent, but it mistakes consistency for fairness. A rule applied identically to every applicant may still burden some groups far more than others, particularly if it has been derived from records of an unequal past. To complain that an algorithm is biased is therefore easy; to state precisely what an unbiased one would do is surprisingly hard. The attempt to do so has revealed that several ideals which sound equally reasonable cannot, in general, be satisfied at once, and that someone must decide between them.",
        "structure": "Shift",
        "clues": [
          "The promise is not empty",
          "but it mistakes",
          "surprisingly hard"
        ],
        "howItWorks": "A promise is accepted, then questioned.",
        "paraSummaryA1": "Computers are consistent but not always fair."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "Consider how bias can enter without anyone intending it. A firm that trains a system on its previous hiring decisions teaches it to imitate whatever preferences shaped them. Removing sensitive characteristics from the data does less than one might hope, because other details can act as substitutes: a postcode may correlate with ethnicity, and a gap in employment with the care of children. The target itself may also mislead. A program meant to predict good employees can only learn from a measurable stand-in, such as promotion, and if promotion was awarded unevenly, accuracy in predicting it is hardly a virtue. The machine has answered the question it was given with considerable skill. The fault lies partly in supposing that this was the question we wished to ask.",
        "structure": "Cause/ Effect",
        "clues": [
          "teaches it",
          "because",
          "The fault lies"
        ],
        "howItWorks": "Causes of hidden bias are explained.",
        "paraSummaryA1": "Old data can teach unfair habits."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Fairness can be defined in several ways. One proposal is that each group should be selected at the same rate. Another is that people who would in fact succeed should have an equal chance of being chosen, whichever group they belong to. A third requires that a given score should mean the same thing for everyone, so that applicants rated at seventy per cent succeed about seventy per cent of the time in every group. Each captures a recognisable moral intuition. The first attends to outcomes, the second to the treatment of the deserving and the third to the honesty of the prediction. It is natural to want all of them, and many public statements about responsible technology appear to assume that they can be had together.",
        "structure": "Example or Examples",
        "clues": [
          "One proposal",
          "Another",
          "A third"
        ],
        "howItWorks": "Three definitions are given as examples.",
        "paraSummaryA1": "There are different ideas of fairness."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "They generally cannot. Researchers showed in the middle of the 2010s that when two groups differ in the underlying rate of the outcome being predicted, and prediction is imperfect, a score that means the same thing for both will usually produce unequal rates of certain errors. The result emerged prominently from a dispute over a tool used in American courts to estimate the risk of reoffending, in which critics and the developer appealed to different standards, and each could point to figures in its favour. This is not a defect that cleverer programming will remove. It is a matter of arithmetic. One may choose which disparity to reduce, but no choice reduces all of them to nothing under these conditions.",
        "structure": "Negative Words",
        "clues": [
          "cannot",
          "not a defect",
          "no choice"
        ],
        "howItWorks": "Negative words show the impossibility.",
        "paraSummaryA1": "We cannot have every kind of fairness."
      },
      {
        "id": "p5",
        "letter": "E",
        "label": "Paragraph E",
        "text": "Some conclude that the concept of fairness is hopelessly confused. I think this is mistaken. The conflict shows that the word gathers several distinct concerns, which is true of many important words, among them health and liberty. Which concern should prevail depends on what a decision does to people. Where a positive result grants an opportunity, unequal access among the qualified may be the gravest wrong. Where it triggers a penalty, the chance of an innocent person being wrongly flagged deserves particular weight. These are judgements about harm and responsibility, and a technical team has no special authority to make them. The people affected, and the institutions answerable to them, ought to have a voice.",
        "structure": "Linkers",
        "clues": [
          "among them",
          "Where it triggers",
          "These are"
        ],
        "howItWorks": "Linkers develop the writer's answer.",
        "paraSummaryA1": "The right choice depends on the harm."
      },
      {
        "id": "p6",
        "letter": "F",
        "label": "Paragraph F",
        "text": "Transparency is frequently offered as the remedy, though the word promises more than it usually delivers. Publishing thousands of lines of code would tell an unsuccessful applicant almost nothing. What a person typically needs is an explanation of which factors counted, a means of correcting false information and a route to appeal before someone with power to change the result. Some complex models are difficult to interpret even for their designers, and in serious matters this is a reason to prefer a simpler one, unless the gain in accuracy is substantial and demonstrated. Independent audits can help as well, provided that auditors may examine actual outcomes and are not confined to reading the developer's own description of its good intentions.",
        "structure": "Comparison",
        "clues": [
          "more than it usually delivers",
          "a simpler one"
        ],
        "howItWorks": "Promise and reality are compared.",
        "paraSummaryA1": "People need clear reasons and a way to appeal."
      },
      {
        "id": "p7",
        "letter": "G",
        "label": "Paragraph G",
        "text": "It would be a serious error to compare an imperfect system with an imaginary perfect judge. The relevant alternative is ordinary human discretion, which can be prejudiced, erratic and exceptionally difficult to examine. A written rule at least exposes its choices to criticism: one can test it on thousands of cases and measure whom it disadvantages, something that cannot be done with the private hunch of a manager. This advantage is real but conditional. It is realised only if somebody actually performs the tests, publishes what they reveal and possesses the authority to halt the system. Without these, automation may give old habits a new appearance of objectivity, which is arguably worse than leaving them visible as habits.",
        "structure": "Linkers",
        "clues": [
          "but conditional",
          "only if",
          "Without these"
        ],
        "howItWorks": "Linkers add the conditions.",
        "paraSummaryA1": "Computers can help if someone checks them."
      },
      {
        "id": "p8",
        "letter": "H",
        "label": "Paragraph H",
        "text": "The question in the title may thus be badly posed. No rule will satisfy every reasonable description of fairness in an unequal world, and pretending otherwise invites cynicism when the pretence collapses. A more modest ambition is available: to say openly which errors we are most anxious to avoid, to measure whether we avoid them and to revise the rule when we do not. Fairness on this view is less a property that a program possesses than a practice that its users maintain. That is a demanding standard, and it cannot be bought once along with the software. It has to be exercised repeatedly by people prepared to be told that they were wrong.",
        "structure": "Repetition",
        "clues": [
          "The question",
          "No rule",
          "fairness"
        ],
        "howItWorks": "The title question returns at the end.",
        "paraSummaryA1": "Fairness needs continuous checking."
      }
    ],
    "overallSummaryA1": "Computers are consistent but not always fair. Old data can teach unfair habits. There are different ideas of fairness. We cannot have every kind of fairness. The right choice depends on the harm. People need clear reasons and a way to appeal. Computers can help if someone checks them. Fairness needs continuous checking.",
    "keyVocab": [
      {
        "word": "impartiality",
        "type": "n.",
        "meaning": "treating all equally",
        "bangla": "নিরপেক্ষতা",
        "synonyms": "neutrality"
      },
      {
        "word": "correlate",
        "type": "v.",
        "meaning": "to be connected with",
        "bangla": "সম্পর্কযুক্ত হওয়া",
        "synonyms": "relate"
      },
      {
        "word": "intuition",
        "type": "n.",
        "meaning": "a feeling of what is right",
        "bangla": "অন্তর্দৃষ্টি, সহজাত অনুভূতি",
        "synonyms": "instinct"
      },
      {
        "word": "disparity",
        "type": "n.",
        "meaning": "a difference",
        "bangla": "বৈষম্য, পার্থক্য",
        "synonyms": "gap"
      },
      {
        "word": "prevail",
        "type": "v.",
        "meaning": "to be stronger",
        "bangla": "প্রধান হওয়া, টিকে থাকা",
        "synonyms": "dominate"
      },
      {
        "word": "substantial",
        "type": "adj.",
        "meaning": "large",
        "bangla": "যথেষ্ট, উল্লেখযোগ্য",
        "synonyms": "considerable"
      },
      {
        "word": "discretion",
        "type": "n.",
        "meaning": "freedom to decide",
        "bangla": "বিবেচনার স্বাধীনতা",
        "synonyms": "judgement"
      },
      {
        "word": "cynicism",
        "type": "n.",
        "meaning": "distrust of motives",
        "bangla": "অবিশ্বাস, সন্দেহপ্রবণতা",
        "synonyms": "distrust"
      }
    ]
  },
  {
    "id": "rs-60",
    "number": 60,
    "band": "BAND 9",
    "level": "hard",
    "levelLabel": "Level 4 · C2",
    "levelColor": "red",
    "title": "In Praise of Forgetting",
    "topic": "Psychology / Memory",
    "estimatedMinutes": 20,
    "wordCount": 955,
    "paragraphs": [
      {
        "id": "p1",
        "letter": "A",
        "label": "Paragraph A",
        "text": "We tend to treat forgetting as the failure of memory, a leak in a vessel that ought to be watertight. Students curse it, the elderly fear it and advertisements offer to prevent it. The complaint is understandable, for some losses are devastating. Yet a memory that retained everything with equal force would be of doubtful use. To find where you left your bicycle today, it is no help to recall with perfect clarity every other place in which you have ever left it. What serves us is not the sheer quantity of the past preserved but the ease with which the relevant part can be reached. Some forgetting, on this view, is not a flaw in the system but one of the things that allows it to work.",
        "structure": "Shift",
        "clues": [
          "We tend to treat",
          "Yet",
          "not a flaw"
        ],
        "howItWorks": "A common view is reversed.",
        "paraSummaryA1": "Forgetting can be useful."
      },
      {
        "id": "p2",
        "letter": "B",
        "label": "Paragraph B",
        "text": "The systematic study of forgetting began with Hermann Ebbinghaus, who in the 1880s memorised lists of meaningless syllables and measured how much effort it took to relearn them after various delays. His results showed a steep early decline followed by a much slower one. They also showed something that the popular picture omits: material which appeared to be lost could be acquired again more quickly than material never learned. The absence of recall is therefore not proof that nothing remains. A name that escapes you this morning may return in the afternoon, or be recognised instantly when another person says it. Much of what we call forgetting is a difficulty of access, which is quite different from erasure.",
        "structure": "Time Words",
        "clues": [
          "began with",
          "in the 1880s",
          "delays"
        ],
        "howItWorks": "Time words trace the early research.",
        "paraSummaryA1": "Ebbinghaus studied how fast we forget."
      },
      {
        "id": "p3",
        "letter": "C",
        "label": "Paragraph C",
        "text": "Why should access weaken at all? One answer is interference. Similar memories compete, so that a new telephone number makes the old one harder to summon, and the old one may for a while intrude upon the new. Another is that the act of retrieval itself is selective. In experiments, repeatedly practising some items from a category can make the unpractised members of that category harder to recall afterwards than items from categories left alone. Remembering, in other words, can be a cause of forgetting. This seems perverse until one considers its function. By suppressing close rivals, the mind makes the wanted item easier to find next time, rather as a path becomes clearer when the branches beside it are cut back.",
        "structure": "Cause/ Effect",
        "clues": [
          "so that",
          "a cause of forgetting",
          "By suppressing"
        ],
        "howItWorks": "Causes of forgetting are explained.",
        "paraSummaryA1": "Similar memories compete."
      },
      {
        "id": "p4",
        "letter": "D",
        "label": "Paragraph D",
        "text": "There may be a further benefit in losing detail. A child who has seen many dogs does not need to retain the exact position of every spot on each of them in order to know what a dog is. Indeed, too faithful a record of individual cases can hinder the formation of general categories, a problem familiar to engineers, whose learning programs sometimes fit their examples so closely that they fail on new ones. Allowing minor particulars to fade may help the durable pattern to stand out. The parallel should not be pressed too hard, since brains are not computer programs, but it suggests why an organism facing a changing world might be better served by a sketch than by a photograph.",
        "structure": "Comparison",
        "clues": [
          "too faithful",
          "parallel",
          "sketch than by a photograph"
        ],
        "howItWorks": "Brains and programs are compared.",
        "paraSummaryA1": "Losing small details helps us see patterns."
      },
      {
        "id": "p5",
        "letter": "E",
        "label": "Paragraph E",
        "text": "Rare individuals offer a glimpse of the alternative. The Russian neuropsychologist Alexander Luria described a man who could reproduce long strings of items years after hearing them, yet was troubled by the persistence of images and struggled to grasp figurative language. In more recent decades, researchers have studied people who can recall in unusual detail what they did on particular dates of their own lives. Some describe the ability as burdensome, though others live with it contentedly, and their performance on unrelated memory tests is often unremarkable. These cases are too few, and too varied, to prove that forgetting is essential. They do caution us against assuming that more retention must mean more wisdom or a happier mind.",
        "structure": "Example or Examples",
        "clues": [
          "Rare individuals",
          "described",
          "These cases"
        ],
        "howItWorks": "People are given as examples.",
        "paraSummaryA1": "Remembering too much can be hard."
      },
      {
        "id": "p6",
        "letter": "F",
        "label": "Paragraph F",
        "text": "None of this justifies complacency about disease. The memory loss of dementia is not the useful pruning described above, and it would be cruel to suggest otherwise to anyone caring for a relative who no longer recognises them. Nor is all ordinary forgetting beneficial. We forget appointments, promises and lessons that we had every reason to keep, and the mechanism that usually serves us has no knowledge of our intentions. A tendency can be valuable on average and costly in the instance, as pain is. The claim worth defending is limited: a capacity to lose or suppress information is a normal part of a healthy memory, and its complete removal would not obviously be an improvement.",
        "structure": "Negative Words",
        "clues": [
          "None of this",
          "not the useful pruning",
          "Nor is all",
          "would not"
        ],
        "howItWorks": "Negative words limit the praise.",
        "paraSummaryA1": "Not all forgetting is good."
      },
      {
        "id": "p7",
        "letter": "G",
        "label": "Paragraph G",
        "text": "The question has acquired a new edge now that our devices forget so little. Messages composed in anger, photographs of abandoned friendships and records of youthful errors can be retrieved in seconds, long after the people concerned have changed. Human forgetting once assisted forgiveness without anyone having to decide upon it. Where the archive is permanent, restraint must instead be deliberate. Some legal systems, notably in the European Union, give individuals a qualified right to have personal data erased, though it must be balanced against free expression and the public interest. I find the balance difficult, and I distrust anyone who finds it easy, since what one person wishes to bury another may have good reason to remember.",
        "structure": "Cause/ Effect",
        "clues": [
          "now that",
          "Where the archive is permanent",
          "since"
        ],
        "howItWorks": "Technology causes a new problem.",
        "paraSummaryA1": "Computers do not forget, so we need rules."
      },
      {
        "id": "p8",
        "letter": "H",
        "label": "Paragraph H",
        "text": "To praise forgetting is not to prefer ignorance. A good memory has never been a mere warehouse, and the quality we admire in a wise person is seldom the number of facts she has stored. It is rather her sense of which of them matter now. That sense depends on things being allowed to recede so that others can come forward. We should certainly study, rehearse and keep records of what deserves to be kept. We might also feel a little less alarmed when the trivial slips away. The vessel was perhaps never meant to be watertight, and a mind that holds everything may find it harder to pour out what is needed.",
        "structure": "Repetition",
        "clues": [
          "forgetting",
          "memory",
          "vessel was perhaps never meant"
        ],
        "howItWorks": "The opening image of a vessel returns.",
        "paraSummaryA1": "A good memory chooses what matters."
      }
    ],
    "overallSummaryA1": "Forgetting can be useful. Ebbinghaus studied how fast we forget. Similar memories compete. Losing small details helps us see patterns. Remembering too much can be hard. Not all forgetting is good. Computers do not forget, so we need rules. A good memory chooses what matters.",
    "keyVocab": [
      {
        "word": "devastating",
        "type": "adj.",
        "meaning": "extremely harmful",
        "bangla": "বিধ্বংসী, অত্যন্ত ক্ষতিকর",
        "synonyms": "crushing"
      },
      {
        "word": "erasure",
        "type": "n.",
        "meaning": "complete removal",
        "bangla": "সম্পূর্ণ মুছে ফেলা",
        "synonyms": "deletion"
      },
      {
        "word": "intrude",
        "type": "v.",
        "meaning": "to enter when not wanted",
        "bangla": "অনধিকার প্রবেশ করা",
        "synonyms": "interrupt"
      },
      {
        "word": "hinder",
        "type": "v.",
        "meaning": "to make difficult",
        "bangla": "বাধা সৃষ্টি করা",
        "synonyms": "obstruct"
      },
      {
        "word": "burdensome",
        "type": "adj.",
        "meaning": "hard to carry",
        "bangla": "বোঝাস্বরূপ, কষ্টসাধ্য",
        "synonyms": "oppressive"
      },
      {
        "word": "pruning",
        "type": "n.",
        "meaning": "cutting away extra parts",
        "bangla": "ছাঁটাই করা",
        "synonyms": "trimming"
      },
      {
        "word": "restraint",
        "type": "n.",
        "meaning": "self-control",
        "bangla": "সংযম, আত্মনিয়ন্ত্রণ",
        "synonyms": "self-control"
      },
      {
        "word": "recede",
        "type": "v.",
        "meaning": "to move into the background",
        "bangla": "পিছিয়ে যাওয়া, মিলিয়ে যাওয়া",
        "synonyms": "fade"
      }
    ]
  }
];
