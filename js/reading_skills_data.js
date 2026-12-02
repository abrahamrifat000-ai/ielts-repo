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
  }
];
