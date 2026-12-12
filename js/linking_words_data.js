window.LINKING_WORDS_DATA = {
  "chapters": [
    {
      "num": 1,
      "title": "Adding a point",
      "job": "One more idea that points the same way.",
      "rules": [
        "Furthermore, Moreover, In addition and Additionally start a new sentence and take a comma.",
        "Never use them in the first sentence of a paragraph. There is nothing to add to yet.",
        "Not only does/do ... but also: flip the verb when Not only opens the sentence."
      ],
      "examples": [
        {
          "linker": "Furthermore",
          "easy": "Exercise improves health. Furthermore, it reduces stress.",
          "long": "Regular exercise strengthens the heart and lungs. Furthermore, it lowers stress levels, which helps office workers stay focused during long days."
        },
        {
          "linker": "In addition",
          "easy": "Cycling is healthy. In addition, it costs very little.",
          "long": "Cycling keeps people fit. In addition, a bicycle is cheap to maintain, so families on low incomes can use it every day."
        },
        {
          "linker": "Not only ... but also",
          "easy": "Recycling not only saves energy but also reduces waste.",
          "long": "Not only does recycling save energy, but it also cuts the rubbish sent to landfill around growing cities."
        }
      ],
      "mistake": {
        "bad": "Not only the internet saves time, but also it saves money.",
        "good": "Not only does the internet save time, but it also saves money."
      },
      "quiz": [
        {
          "prompt": "Solar power is clean. ___, it is getting cheaper every year.",
          "options": [
            "Furthermore",
            "However",
            "Therefore"
          ],
          "answerIdx": 0
        },
        {
          "prompt": "Not only ___ the internet save time, but it also saves money.",
          "options": [
            "does",
            "is",
            "do"
          ],
          "answerIdx": 0
        }
      ],
      "bank": {
        "expand": [
          {
            "short": "Walking is free.",
            "expanded": "Walking costs nothing. In addition, it clears the mind, so many people take a short walk before they study."
          },
          {
            "short": "The app is simple.",
            "expanded": "The app is simple to install. Furthermore, it works without internet, which helps students on slow connections."
          },
          {
            "short": "Bikes are cheap.",
            "expanded": "A used bike costs less than a month of bus fares. Moreover, it never needs fuel."
          },
          {
            "short": "Libraries are quiet.",
            "expanded": "Libraries are quiet places to study. Additionally, they offer free Wi-Fi, which helps students with no internet at home."
          },
          {
            "short": "Sleep matters.",
            "expanded": "Not only does sleep help students remember lessons, but it also improves their mood the next day."
          },
          {
            "short": "Online shops stay open all night.",
            "expanded": "Online shops stay open all night. They also deliver to the door, so busy parents save a trip."
          }
        ],
        "problems": [
          {
            "prompt": "Cheap rent attracts students. ___, the area has good bus links. (Furthermore / However)",
            "answer": "Furthermore"
          },
          {
            "prompt": "Fix: Not only the course is cheap, but also it is short.",
            "answer": "Not only is the course cheap, but it is also short."
          },
          {
            "prompt": "Join with in addition: Fruit is healthy. It is easy to carry.",
            "answer": "Fruit is healthy. In addition, it is easy to carry."
          },
          {
            "prompt": "The gym opens early. It ___ has a pool. (also / however)",
            "answer": "also"
          },
          {
            "prompt": "Fix (first sentence of a paragraph): Moreover, reading has many benefits.",
            "answer": "Reading has many benefits. (Nothing before it to add to.)"
          },
          {
            "prompt": "Write two sentences about phones and study, using Moreover.",
            "answer": "Phones let students check a word in seconds. Moreover, they can record a lecture and replay it at home. (Model)"
          }
        ]
      }
    },
    {
      "num": 2,
      "title": "Comparing things",
      "job": "Two things that are alike, or set side by side.",
      "rules": [
        "Similarly, Likewise and In the same way start a new sentence with a comma.",
        "Similarly never takes to. Write Similarly, ... or Like + noun.",
        "Compared with + noun, then normal word order."
      ],
      "examples": [
        {
          "linker": "Similarly",
          "easy": "Cars cause pollution. Similarly, planes damage the air.",
          "long": "Petrol cars release carbon dioxide into city air. Similarly, short flights release large amounts of it, so both face new taxes."
        },
        {
          "linker": "Likewise",
          "easy": "Teachers need training. Likewise, doctors need courses.",
          "long": "Teachers need regular training to keep up with new methods. Likewise, doctors attend courses throughout their careers."
        },
        {
          "linker": "Compared with",
          "easy": "Compared with trains, buses are cheap.",
          "long": "Compared with classrooms, online lessons are more flexible, since students can replay recordings."
        }
      ],
      "mistake": {
        "bad": "Similarly to cars, buses cause pollution.",
        "good": "Similarly, buses cause pollution. / Like cars, buses cause pollution."
      },
      "quiz": [
        {
          "prompt": "Walking improves fitness. ___, cycling strengthens the legs.",
          "options": [
            "Similarly",
            "However",
            "Because"
          ],
          "answerIdx": 0
        },
        {
          "prompt": "___ bicycles, cars are expensive to run.",
          "options": [
            "Compared with",
            "Similarly",
            "By comparison"
          ],
          "answerIdx": 0
        }
      ],
      "bank": {
        "expand": [
          {
            "short": "Rice needs water.",
            "expanded": "Rice needs a lot of water. Likewise, jute grows best in wet soil, so both crops depend on the monsoon."
          },
          {
            "short": "Buses are crowded.",
            "expanded": "Buses are crowded at six in the evening. Similarly, trains are packed at the same hour."
          },
          {
            "short": "Children copy adults.",
            "expanded": "Children copy what they see at home. In the same way, new employees copy how their managers behave."
          },
          {
            "short": "Phones are small.",
            "expanded": "Compared with laptops, phones are small and light, so students carry them everywhere."
          },
          {
            "short": "Fans are cheap.",
            "expanded": "Compared with air conditioners, fans are cheap to buy and to run."
          },
          {
            "short": "Cricketers practise.",
            "expanded": "Cricketers practise every day. Likewise, footballers train for hours each week."
          }
        ],
        "problems": [
          {
            "prompt": "Reading builds vocabulary. ___, listening builds it too. (Similarly / By comparison)",
            "answer": "Similarly"
          },
          {
            "prompt": "___ cars, bicycles need little maintenance. (Compared with / Similarly)",
            "answer": "Compared with"
          },
          {
            "prompt": "Fix: Similarly to trains, buses are cheap.",
            "answer": "Like trains, buses are cheap. (or: Similarly, buses are cheap.)"
          },
          {
            "prompt": "Fix: Tea is hot. Similarly, ice cream is cold.",
            "answer": "Tea is hot. By comparison, ice cream is cold. (different, not the same)"
          },
          {
            "prompt": "Join with likewise: Doctors need regular training. Pilots need regular training.",
            "answer": "Doctors need regular training. Likewise, pilots need regular training."
          },
          {
            "prompt": "Children learn by playing. ___, adults learn by doing. (In the same way / On the contrary)",
            "answer": "In the same way"
          }
        ]
      }
    },
    {
      "num": 3,
      "title": "Showing contrast",
      "job": "The second idea goes against the first.",
      "rules": [
        "However, Nevertheless, On the other hand and In contrast start a new sentence. A semicolon before them also works.",
        "Whereas and While join two different ideas inside one sentence.",
        "On the contrary only rejects a statement. It is not the same as On the other hand."
      ],
      "examples": [
        {
          "linker": "However",
          "easy": "Fast food is cheap. However, it is unhealthy.",
          "long": "Fast food is cheap and quick. However, eating it often raises the risk of obesity."
        },
        {
          "linker": "Whereas",
          "easy": "Cities are crowded, whereas villages are quiet.",
          "long": "Big-city transport runs every few minutes, whereas many villages have one bus a day."
        },
        {
          "linker": "On the contrary",
          "easy": "Some critics said the film was boring. On the contrary, it was exciting.",
          "long": "Many believe older workers cannot learn technology. On the contrary, many adapt quickly with proper training."
        }
      ],
      "mistake": {
        "bad": "Petrol is expensive, however people still buy it.",
        "good": "Petrol is expensive. However, people still buy it."
      },
      "quiz": [
        {
          "prompt": "Online shopping is convenient. ___, it can lead to overspending.",
          "options": [
            "However",
            "Therefore",
            "Similarly"
          ],
          "answerIdx": 0
        },
        {
          "prompt": "Rich countries have clean water, ___ some poorer regions do not.",
          "options": [
            "whereas",
            "because",
            "so"
          ],
          "answerIdx": 0
        }
      ],
      "bank": {
        "expand": [
          {
            "short": "Taxis are fast.",
            "expanded": "Taxis are fast and comfortable. However, they cost much more than buses."
          },
          {
            "short": "The room was small.",
            "expanded": "The room was small. Nevertheless, the guests said it felt cosy."
          },
          {
            "short": "City life is exciting.",
            "expanded": "City life is exciting. On the other hand, it is expensive and tiring."
          },
          {
            "short": "Some people study at night.",
            "expanded": "Some people study best at night, whereas others focus only in the early morning."
          },
          {
            "short": "Online lessons are flexible.",
            "expanded": "While online lessons are flexible, classroom lessons give students face-to-face help."
          },
          {
            "short": "Teenagers prefer texts.",
            "expanded": "Teenagers prefer text messages. In contrast, older relatives usually phone."
          }
        ],
        "problems": [
          {
            "prompt": "The test was long. ___, most students finished on time. (Nevertheless / Therefore)",
            "answer": "Nevertheless"
          },
          {
            "prompt": "Cars are quick, ___ bicycles are cheap. (whereas / because)",
            "answer": "whereas"
          },
          {
            "prompt": "Fix: Rent is high, however many students stay.",
            "answer": "Rent is high. However, many students stay."
          },
          {
            "prompt": "Fix: Although it was late, however we kept working.",
            "answer": "Although it was late, we kept working."
          },
          {
            "prompt": "Join with while: Trains are fast. Buses are cheap.",
            "answer": "While trains are fast, buses are cheap."
          },
          {
            "prompt": "Some say English is easy. ___, it takes years of practice. (On the contrary / In addition)",
            "answer": "On the contrary"
          }
        ]
      }
    },
    {
      "num": 4,
      "title": "Accepting a point, then arguing",
      "job": "Admit something is true, then say why your idea still stands.",
      "rules": [
        "Although and Even though take a subject and a verb.",
        "Despite and In spite of take a noun or an -ing form. Never write despite of.",
        "Never use although with but or however in the same sentence."
      ],
      "examples": [
        {
          "linker": "Although",
          "easy": "Although it was raining, we went out.",
          "long": "Although it rained heavily, hundreds of fans queued outside the stadium for hours."
        },
        {
          "linker": "Despite",
          "easy": "Despite the rain, we went out.",
          "long": "Despite the high cost of tuition, thousands apply every year because a degree improves job prospects."
        },
        {
          "linker": "Admittedly",
          "easy": "Admittedly, buses are slow. Nevertheless, they are cheap.",
          "long": "Admittedly, nuclear plants are expensive to build. Nevertheless, they make power without releasing carbon dioxide."
        }
      ],
      "mistake": {
        "bad": "Despite it was cold, we swam.",
        "good": "Despite the cold, we swam. / Although it was cold, we swam."
      },
      "quiz": [
        {
          "prompt": "___ the high price, many people bought the phone.",
          "options": [
            "Although",
            "Despite",
            "Because"
          ],
          "answerIdx": 1
        },
        {
          "prompt": "___ the phone was expensive, many people bought it.",
          "options": [
            "Despite",
            "Although",
            "In spite of"
          ],
          "answerIdx": 1
        }
      ],
      "bank": {
        "expand": [
          {
            "short": "He was ill. He came to work.",
            "expanded": "Although he was ill, he came to work because the deadline was close."
          },
          {
            "short": "It was cold. We swam.",
            "expanded": "Despite the cold, we swam for half an hour."
          },
          {
            "short": "The fee is high. Students apply.",
            "expanded": "Even though the fee is high, thousands of students apply every year."
          },
          {
            "short": "She was tired. She studied.",
            "expanded": "Despite being tired, she studied until midnight."
          },
          {
            "short": "The road was noisy. The baby slept.",
            "expanded": "In spite of the noise from the road, the baby slept soundly."
          },
          {
            "short": "Flights are expensive.",
            "expanded": "Admittedly, flights are expensive. Nevertheless, they save days of travel."
          }
        ],
        "problems": [
          {
            "prompt": "___ the heavy rain, the match went ahead. (Despite / Although)",
            "answer": "Despite"
          },
          {
            "prompt": "___ it rained heavily, the match went ahead. (Despite / Although)",
            "answer": "Although"
          },
          {
            "prompt": "Fix: Despite he was tired, he went.",
            "answer": "Despite being tired, he went. (or: Although he was tired, he went.)"
          },
          {
            "prompt": "Fix: Although the bus was late, but I arrived early.",
            "answer": "Although the bus was late, I arrived early."
          },
          {
            "prompt": "Join with in spite of: The road was closed. We arrived on time.",
            "answer": "In spite of the closed road, we arrived on time."
          },
          {
            "prompt": "Fix: Despite of the cost, they bought it.",
            "answer": "Despite the cost, they bought it."
          }
        ]
      }
    },
    {
      "num": 5,
      "title": "Clarifying your idea",
      "job": "Say a general idea again, more clearly.",
      "rules": [
        "In other words restates more simply, in a new sentence with a comma.",
        "That is explains exactly. Put a semicolon before it and a comma after.",
        "The second sentence explains the first. It must not bring a new idea."
      ],
      "examples": [
        {
          "linker": "In other words",
          "easy": "The test is optional. In other words, you do not have to take it.",
          "long": "The company offers flexible hours. In other words, employees choose when to start and finish."
        },
        {
          "linker": "That is",
          "easy": "He is a vegetarian; that is, he does not eat meat.",
          "long": "Many families live in overcrowded housing; that is, four or more people share one bedroom."
        },
        {
          "linker": "More specifically",
          "easy": "We need to cut waste. More specifically, we should use less plastic.",
          "long": "Governments should invest in public health. More specifically, they should build clinics in rural areas."
        }
      ],
      "mistake": {
        "bad": "The shop is closed. In other words, I am hungry.",
        "good": "The shop is closed. As a result, I cannot buy lunch."
      },
      "quiz": [
        {
          "prompt": "The law bans smoking indoors. ___, you cannot smoke in restaurants.",
          "options": [
            "In other words",
            "On the contrary",
            "Because"
          ],
          "answerIdx": 0
        },
        {
          "prompt": "Schools should teach life skills. ___, they should teach budgeting and cooking.",
          "options": [
            "More specifically",
            "Nevertheless",
            "Similarly"
          ],
          "answerIdx": 0
        }
      ],
      "bank": {
        "expand": [
          {
            "short": "The offer is limited.",
            "expanded": "The offer is limited. In other words, it ends on Friday and will not be repeated."
          },
          {
            "short": "She is a freelancer.",
            "expanded": "She is a freelancer; that is, she works for several clients rather than one company."
          },
          {
            "short": "We should eat better.",
            "expanded": "We should eat better. More specifically, we should cut sugary drinks and eat more vegetables."
          },
          {
            "short": "The rule is strict.",
            "expanded": "The rule is strict. In other words, anyone who arrives late cannot enter."
          },
          {
            "short": "Cities need transport.",
            "expanded": "Cities need better transport. More specifically, they need frequent buses at night."
          },
          {
            "short": "He is bilingual.",
            "expanded": "He is bilingual; that is, he speaks Bangla and English fluently."
          }
        ],
        "problems": [
          {
            "prompt": "The shop takes cash only. ___, you cannot pay by card. (In other words / However)",
            "answer": "In other words"
          },
          {
            "prompt": "Fix: Prices are high. In other words, people buy less.",
            "answer": "Prices are high. As a result, people buy less. (a result, not a restatement)"
          },
          {
            "prompt": "Fix: She is a vegan that is she eats no animal products.",
            "answer": "She is a vegan; that is, she eats no animal products."
          },
          {
            "prompt": "Join with more specifically: Schools should teach money skills. They should teach saving and budgeting.",
            "answer": "Schools should teach money skills. More specifically, they should teach saving and budgeting."
          },
          {
            "prompt": "Teachers should give feedback. ___, they should mark essays within a week. (More specifically / Whereas)",
            "answer": "More specifically"
          },
          {
            "prompt": "Write: clarify 'The course is flexible' with In other words.",
            "answer": "The course is flexible. In other words, students choose their own class times. (Model)"
          }
        ]
      }
    },
    {
      "num": 6,
      "title": "Giving a reason",
      "job": "Why something happens. The reason comes first in time.",
      "rules": [
        "because, since and as take a clause.",
        "because of, due to and owing to take a noun phrase, never a clause.",
        "Never use because and so together."
      ],
      "examples": [
        {
          "linker": "because",
          "easy": "He stayed home because he was ill.",
          "long": "Many young people move to cities because there are more jobs and better universities."
        },
        {
          "linker": "because of",
          "easy": "We stayed home because of the rain.",
          "long": "Many flights were delayed because of heavy snow that covered the runways."
        },
        {
          "linker": "Owing to",
          "easy": "Owing to illness, she missed the exam.",
          "long": "Owing to a lack of funding, the library cut its opening hours and stopped buying new books."
        }
      ],
      "mistake": {
        "bad": "Because of the weather was bad, we stayed.",
        "good": "Because the weather was bad, we stayed. / Because of the bad weather, we stayed."
      },
      "quiz": [
        {
          "prompt": "Roads are blocked ___ heavy snow.",
          "options": [
            "because",
            "because of",
            "although"
          ],
          "answerIdx": 1
        },
        {
          "prompt": "___ the shop was closed, we went home.",
          "options": [
            "Because of",
            "Because",
            "Despite"
          ],
          "answerIdx": 1
        }
      ],
      "bank": {
        "expand": [
          {
            "short": "The match stopped.",
            "expanded": "The match stopped because the rain was too heavy for the players to see the ball."
          },
          {
            "short": "Many people work from home.",
            "expanded": "Since offices are expensive, many small firms let staff work from home."
          },
          {
            "short": "Trains were late.",
            "expanded": "Trains were late owing to a signal failure outside the city."
          },
          {
            "short": "Shops closed early.",
            "expanded": "Shops closed early due to the storm warning."
          },
          {
            "short": "Prices rose.",
            "expanded": "Prices rose because of a fuel shortage that lasted three weeks."
          },
          {
            "short": "She stayed in.",
            "expanded": "As the exam was only two days away, she stayed in and revised every evening."
          }
        ],
        "problems": [
          {
            "prompt": "She missed class ___ she was ill. (because / because of)",
            "answer": "because"
          },
          {
            "prompt": "She missed class ___ illness. (because / because of)",
            "answer": "because of"
          },
          {
            "prompt": "Fix: Due to the roads were flooded, we stayed.",
            "answer": "Due to the flooded roads, we stayed. (or: Because the roads were flooded, we stayed.)"
          },
          {
            "prompt": "Fix: Since he was tired, so he slept.",
            "answer": "Since he was tired, he slept."
          },
          {
            "prompt": "Join with owing to: The flight was cancelled. There was thick fog.",
            "answer": "Owing to thick fog, the flight was cancelled."
          },
          {
            "prompt": "___ the cafe was full, we sat outside. (Due to / As)",
            "answer": "As"
          }
        ]
      }
    },
    {
      "num": 7,
      "title": "Showing a result",
      "job": "The second idea really follows from the first.",
      "rules": [
        "Therefore, As a result and Consequently start a new sentence with a comma.",
        "thus goes mid-sentence, followed by -ing.",
        "Therefore does not mean another point. It needs real cause and effect."
      ],
      "examples": [
        {
          "linker": "As a result",
          "easy": "Prices rose. As a result, sales fell.",
          "long": "The government taxed sugary drinks. As a result, many companies cut the sugar in their products."
        },
        {
          "linker": "thus",
          "easy": "Cars were banned from the centre, thus reducing noise.",
          "long": "The city charged cars entering the centre, thus reducing traffic and encouraging buses and bicycles."
        },
        {
          "linker": "so",
          "easy": "It rained, so we stayed in.",
          "long": "The company lost key clients, so the manager cut costs and offered discounts."
        }
      ],
      "mistake": {
        "bad": "Buses are cheap. Therefore, trains are fast.",
        "good": "Buses are cheap. In contrast, trains are fast."
      },
      "quiz": [
        {
          "prompt": "Fuel prices rose. ___, fewer people drove.",
          "options": [
            "As a result",
            "However",
            "For example"
          ],
          "answerIdx": 0
        },
        {
          "prompt": "The city built cycle lanes, ___ encouraging more people to cycle.",
          "options": [
            "thus",
            "therefore",
            "however"
          ],
          "answerIdx": 0
        }
      ],
      "bank": {
        "expand": [
          {
            "short": "The dam broke.",
            "expanded": "The dam broke during the night. As a result, three villages flooded and hundreds of families moved to shelters."
          },
          {
            "short": "Fees rose.",
            "expanded": "University fees rose by a fifth. Consequently, fewer students enrolled in the autumn."
          },
          {
            "short": "Smoking harms lungs.",
            "expanded": "Smoking harms the lungs. For this reason, many countries ban it in restaurants."
          },
          {
            "short": "A bus route opened.",
            "expanded": "The council opened a new bus route, thus cutting the trip to the station from forty minutes to ten."
          },
          {
            "short": "The bridge was repaired.",
            "expanded": "The bridge was repaired, so trucks could cross again and food prices in the town fell."
          },
          {
            "short": "Sleep helps memory.",
            "expanded": "Sleep helps memory. Therefore, students who sleep well often remember more on exam day."
          }
        ],
        "problems": [
          {
            "prompt": "The river flooded. ___, the school closed. (As a result / Although)",
            "answer": "As a result"
          },
          {
            "prompt": "Fix: Prices fell, therefore people bought more.",
            "answer": "Prices fell. Therefore, people bought more. (or: Prices fell, so people bought more.)"
          },
          {
            "prompt": "Fix: Tea is hot. Therefore, juice is cold.",
            "answer": "Tea is hot. By comparison, juice is cold. (no cause and effect)"
          },
          {
            "prompt": "Join with thus: The city added bike lanes. The number of drivers fell.",
            "answer": "The city added bike lanes, thus reducing the number of drivers."
          },
          {
            "prompt": "Fix: Because he was late, therefore he missed it.",
            "answer": "Because he was late, he missed it."
          },
          {
            "prompt": "The factory ignored safety checks. ___, an accident happened. (Consequently / Despite)",
            "answer": "Consequently"
          }
        ]
      }
    },
    {
      "num": 8,
      "title": "Giving an example",
      "job": "Make a general point concrete.",
      "rules": [
        "For example and For instance start a new sentence with a comma.",
        "such as and including sit inside a sentence, before nouns.",
        "After such as, do not add etc."
      ],
      "examples": [
        {
          "linker": "For example",
          "easy": "Many jobs need English. For example, pilots use it every day.",
          "long": "Many professions need strong English. For example, airline pilots speak it to air traffic controllers in every country they fly to."
        },
        {
          "linker": "such as",
          "easy": "I like fruit such as mangoes.",
          "long": "Governments can build facilities such as parks, cycle lanes and public gyms."
        },
        {
          "linker": "To illustrate",
          "easy": "To illustrate, a student who sleeps six hours may forget lessons.",
          "long": "To illustrate, a worker who commutes two hours a day loses ten hours a week."
        }
      ],
      "mistake": {
        "bad": "Healthy foods such as vegetables, fruit, nuts etc.",
        "good": "Healthy foods such as vegetables, fruit and nuts."
      },
      "quiz": [
        {
          "prompt": "Cities need green spaces ___ parks and gardens.",
          "options": [
            "such as",
            "for instance",
            "thus"
          ],
          "answerIdx": 0
        },
        {
          "prompt": "Many nations, ___ Japan, invest heavily in robotics.",
          "options": [
            "including",
            "for example",
            "to illustrate"
          ],
          "answerIdx": 0
        }
      ],
      "bank": {
        "expand": [
          {
            "short": "Some jobs are dangerous.",
            "expanded": "Some jobs are dangerous. For example, roofers work at height every day and falls are common."
          },
          {
            "short": "Fruit is cheaper in season.",
            "expanded": "Fruit is cheaper in season. For instance, mangoes cost far less in June than in winter."
          },
          {
            "short": "Asian countries run fast trains.",
            "expanded": "Many Asian countries, including Japan and South Korea, run fast trains between big cities."
          },
          {
            "short": "Students need study skills.",
            "expanded": "Students need skills such as note-taking, time management and public speaking."
          },
          {
            "short": "Cooking at home saves money.",
            "expanded": "To illustrate, a family that cooks at home five nights a week may save the price of ten restaurant meals a month."
          },
          {
            "short": "Apps help learners.",
            "expanded": "Apps help learners. For example, a dictionary app lets them check a word in seconds."
          }
        ],
        "problems": [
          {
            "prompt": "Cities need services ___ hospitals and schools. (such as / for example)",
            "answer": "such as"
          },
          {
            "prompt": "Fix: Many sports are popular, for example football is huge.",
            "answer": "Many sports are popular. For example, football is huge."
          },
          {
            "prompt": "Fix: Healthy snacks such as apples, nuts etc.",
            "answer": "Healthy snacks such as apples and nuts."
          },
          {
            "prompt": "Join with for instance: Some animals are endangered. Rhinos are hunted for their horns.",
            "answer": "Some animals are endangered. For instance, rhinos are hunted for their horns."
          },
          {
            "prompt": "Fix: For instance many families save money.",
            "answer": "For instance, many families save money."
          },
          {
            "prompt": "Write: one To illustrate example about long commutes.",
            "answer": "To illustrate, a worker who commutes two hours a day loses ten hours a week. (Model)"
          }
        ]
      }
    },
    {
      "num": 9,
      "title": "Order and sequence",
      "job": "Steps in a process, or events in time.",
      "rules": [
        "Firstly, To begin with and Initially mark the first step.",
        "Next and Subsequently mark middle steps. Finally marks the last.",
        "At last means after a long wait. It is not the same as Finally."
      ],
      "examples": [
        {
          "linker": "Initially",
          "easy": "Initially, the cane is crushed.",
          "long": "Initially, the cane is cut and taken to the mill, where it is crushed to release its juice."
        },
        {
          "linker": "Next",
          "easy": "Next, add the water.",
          "long": "Next, the juice is heated in large tanks so that impurities rise and can be removed."
        },
        {
          "linker": "Finally",
          "easy": "Finally, the sugar is packed.",
          "long": "Finally, the dried crystals are weighed, packed and loaded onto lorries for delivery."
        }
      ],
      "mistake": {
        "bad": "At last, the water is filtered and the process ends.",
        "good": "Finally, the water is filtered and the process ends."
      },
      "quiz": [
        {
          "prompt": "___, the cane is crushed.",
          "options": [
            "Initially",
            "Finally",
            "Consequently"
          ],
          "answerIdx": 0
        },
        {
          "prompt": "___, the sugar is packed and delivered.",
          "options": [
            "Finally",
            "Firstly",
            "Next"
          ],
          "answerIdx": 0
        }
      ],
      "bank": {
        "expand": [
          {
            "short": "Cook rice.",
            "expanded": "Firstly, wash the rice two or three times. Next, boil it in twice as much water. Finally, drain it and let it rest for five minutes."
          },
          {
            "short": "Get a visa.",
            "expanded": "To begin with, check the entry rules. Subsequently, fill in the form online. Finally, book an interview."
          },
          {
            "short": "Write an essay.",
            "expanded": "Initially, read the question twice. Next, plan two body paragraphs. Finally, spend five minutes checking grammar."
          },
          {
            "short": "Recycle paper.",
            "expanded": "Initially, paper is collected and sorted. Next, it is soaked into a pulp. Finally, the pulp is pressed and dried into new sheets."
          },
          {
            "short": "Open a bank account.",
            "expanded": "To begin with, bring your ID. Next, fill in the form. Finally, make a first deposit."
          },
          {
            "short": "Plant a tree.",
            "expanded": "Firstly, dig a hole twice as wide as the roots. Next, place the young tree inside and fill the hole with soil. Finally, water it well."
          }
        ],
        "problems": [
          {
            "prompt": "___, wash the rice. (Firstly / Finally)",
            "answer": "Firstly"
          },
          {
            "prompt": "Order: (a) Finally, water it. (b) Firstly, dig a hole. (c) Next, place the tree.",
            "answer": "b, c, a"
          },
          {
            "prompt": "Fix: At last, the cake is baked and we eat.",
            "answer": "Finally, the cake is baked and we eat. (At last means after a long wait)"
          },
          {
            "prompt": "Fix: Subsequently the milk is tested.",
            "answer": "Subsequently, the milk is tested."
          },
          {
            "prompt": "Fix (Task 2 body paragraph opening): Firstly, exercise improves health.",
            "answer": "One main benefit of exercise is better health. (open with the idea)"
          },
          {
            "prompt": "Join with To begin with, Next, Finally: Heat oil. Add onions. Stir for five minutes.",
            "answer": "To begin with, heat the oil. Next, add the onions. Finally, stir for five minutes. (Model)"
          }
        ]
      }
    },
    {
      "num": 10,
      "title": "Concluding well",
      "job": "Finish an essay, or open a Task 1 overview.",
      "rules": [
        "In conclusion and To conclude belong in the final paragraph only.",
        "In Academic Task 1, Overall opens the overview. There is no conclusion paragraph.",
        "A conclusion repeats your view in new words. No new arguments."
      ],
      "examples": [
        {
          "linker": "In conclusion",
          "easy": "In conclusion, exercise benefits both body and mind.",
          "long": "In conclusion, governments should spend more on public transport because it reduces congestion and helps people without cars reach work."
        },
        {
          "linker": "To conclude",
          "easy": "To conclude, online learning has clear advantages.",
          "long": "To conclude, although working from home can feel isolating, its flexibility makes it sensible for many employees."
        },
        {
          "linker": "Overall (Task 1)",
          "easy": "Overall, car use fell.",
          "long": "Overall, car use fell between 2000 and 2020 while bus and bicycle use rose, and cars stayed the most common way to travel."
        }
      ],
      "mistake": {
        "bad": "In conclusion public transport is useful.",
        "good": "In conclusion, public transport is useful."
      },
      "quiz": [
        {
          "prompt": "___, governments should invest in public transport. (final paragraph)",
          "options": [
            "In conclusion",
            "Firstly",
            "For example"
          ],
          "answerIdx": 0
        },
        {
          "prompt": "___, car use fell while bus use rose. (Task 1 overview)",
          "options": [
            "Overall",
            "Despite",
            "Because"
          ],
          "answerIdx": 0
        }
      ],
      "bank": {
        "expand": [
          {
            "short": "Parks are useful.",
            "expanded": "In conclusion, parks are useful because they give families a free place to rest and children room to play."
          },
          {
            "short": "Homework is stressful.",
            "expanded": "To conclude, although homework can be stressful, short daily tasks help students remember lessons."
          },
          {
            "short": "Rice output rose.",
            "expanded": "Overall, rice output rose between 2010 and 2020, while wheat output stayed almost flat."
          },
          {
            "short": "Remote work suits some jobs.",
            "expanded": "In conclusion, remote work suits jobs that need quiet focus, and firms should offer it at least two days a week."
          },
          {
            "short": "Cycling is good.",
            "expanded": "To sum up, cycling keeps people fit and costs little, and these benefits outweigh the risks on quiet roads."
          },
          {
            "short": "Phone use grew.",
            "expanded": "Overall, phone use grew in every age group, and the largest rise was among people over 50."
          }
        ],
        "problems": [
          {
            "prompt": "___, schools should teach first aid. (final paragraph) (In conclusion / Firstly)",
            "answer": "In conclusion"
          },
          {
            "prompt": "___, tablet sales fell while laptop sales rose. (Task 1 overview) (Overall / Because)",
            "answer": "Overall"
          },
          {
            "prompt": "Fix: In conclusion, I should also mention that cars are noisy.",
            "answer": "Delete the new point. A conclusion adds no new idea."
          },
          {
            "prompt": "Fix: In conclusion public parks matter.",
            "answer": "In conclusion, public parks matter."
          },
          {
            "prompt": "Which fits a body paragraph? (a) For example, ... (b) In conclusion, ...",
            "answer": "(a)"
          },
          {
            "prompt": "Write a two-sentence conclusion: online shopping is convenient and saves time.",
            "answer": "In conclusion, online shopping is convenient because it saves time and effort. Shops should therefore improve their delivery services. (Model)"
          }
        ]
      }
    }
  ],
  "traps": [
    {
      "bad": "He was tired, however he continued.",
      "good": "He was tired. However, he continued."
    },
    {
      "bad": "Although it rained, but we left.",
      "good": "Although it rained, we left."
    },
    {
      "bad": "Because it was cold, so he wore a coat.",
      "good": "Because it was cold, he wore a coat."
    },
    {
      "bad": "In spite of he studied, he failed.",
      "good": "In spite of studying, he failed."
    }
  ],
  "cheatSheet": [
    {
      "job": "Add",
      "newSentence": "Furthermore, Moreover, In addition",
      "insideSentence": "also; not only ... but also",
      "nounOrIng": ""
    },
    {
      "job": "Compare",
      "newSentence": "Similarly, Likewise, By comparison",
      "insideSentence": "",
      "nounOrIng": "Compared with"
    },
    {
      "job": "Contrast",
      "newSentence": "However, Nevertheless, In contrast",
      "insideSentence": "whereas, while",
      "nounOrIng": ""
    },
    {
      "job": "Concede",
      "newSentence": "Admittedly",
      "insideSentence": "although, even though",
      "nounOrIng": "despite, in spite of"
    },
    {
      "job": "Clarify",
      "newSentence": "In other words, More specifically",
      "insideSentence": "that is",
      "nounOrIng": ""
    },
    {
      "job": "Cause",
      "newSentence": "",
      "insideSentence": "because, since, as",
      "nounOrIng": "because of, due to, owing to"
    },
    {
      "job": "Result",
      "newSentence": "Therefore, As a result, Consequently",
      "insideSentence": "so; thus + -ing",
      "nounOrIng": ""
    },
    {
      "job": "Example",
      "newSentence": "For example, For instance, To illustrate",
      "insideSentence": "such as, including",
      "nounOrIng": ""
    },
    {
      "job": "Order",
      "newSentence": "Firstly, Next, Subsequently, Finally",
      "insideSentence": "",
      "nounOrIng": ""
    },
    {
      "job": "Conclude",
      "newSentence": "In conclusion, To conclude, Overall",
      "insideSentence": "",
      "nounOrIng": ""
    }
  ]
};
