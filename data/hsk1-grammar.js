/* ==========================================================================
   HSK 1 Cumulative Grammar Patterns (语法 · 填空 · 组句)
   30 patterns (2 per unit across Units 1–15) strictly aligned to hsk1-vocab.js.
   Every example, Cloze item, and Sentence Tile Builder uses ONLY words
   introduced in Units 1..N (zero unlearned vocabulary leaks).
   ========================================================================== */
(function () {
  window.HSKData = window.HSKData || {};
  window.HSKData.grammar = window.HSKData.grammar || {};

  window.HSKData.grammar.hsk1 = {
    // ================= UNIT 1 (Words 1–20): Core Sentence Frame =================
    1: [
      {
        id: "hsk1_g01",
        focusWords: ["在", "今天", "现在"],
        title: "Time & Place Before the Verb",
        formula: "Subject + Time + 在 + Place + Verb + Object",
        note: "In Chinese, time and location (在 + Place) come BEFORE the action, never at the end of the sentence.",
        examples: [
          { hanzi: "我今天在家吃米饭。", pinyin: "Wǒ jīntiān zài jiā chī mǐfàn.", english: "Today I eat rice at home.", highlight: ["今天", "在"] },
          { hanzi: "他现在在学校喝水。", pinyin: "Tā xiànzài zài xuéxiào hē shuǐ.", english: "He is drinking water at school now.", highlight: ["现在", "在"] }
        ],
        cloze: {
          before: "我今天",
          after: "家吃米饭。",
          answer: "在",
          choices: ["在", "是", "有", "的"],
          english: "Today I eat rice at home.",
          hint: "Use 在 directly before a place (在家) to show where an action takes place."
        },
        builder: {
          english: "He eats rice at school today.",
          tokens: ["他", "今天", "在", "学校", "吃", "米饭"],
          punctuation: "。",
          pinyin: "Tā jīntiān zài xuéxiào chī mǐfàn.",
          hint: "Follow Subject + Time + 在 + Place + Verb + Object: 他 今天 在 学校 吃 米饭。"
        }
      },
      {
        id: "hsk1_g02",
        focusWords: ["不", "没", "的", "请"],
        title: "Negation (不 vs 没) & Possession (的)",
        formula: "不 + Verb · 没 + 有 + Noun · Owner + 的 + Noun",
        note: "Negate 有 with 没 (没有), never 不. Place 的 between an owner and a noun (我的水).",
        examples: [
          { hanzi: "我现在没有水。", pinyin: "Wǒ xiànzài méi yǒu shuǐ.", english: "I do not have water right now.", highlight: ["没"] },
          { hanzi: "我的水在家。", pinyin: "Wǒ de shuǐ zài jiā.", english: "My water is at home.", highlight: ["的"] }
        ],
        cloze: {
          before: "我现在",
          after: "有水。",
          answer: "没",
          choices: ["没", "不", "在", "请"],
          english: "I do not have water right now.",
          hint: "Always negate 有 with 没 (没有), never with 不."
        },
        builder: {
          english: "I do not have water right now.",
          tokens: ["我", "现在", "没", "有", "水"],
          punctuation: "。",
          pinyin: "Wǒ xiànzài méi yǒu shuǐ.",
          hint: "Place Time after Subject, then 没 right before 有: 我 现在 没 有 水。"
        }
      }
    ],

    // ================= UNIT 2 (Words 21–40): Introductions & Motion =================
    2: [
      {
        id: "hsk1_g03",
        focusWords: ["吗", "呢", "谁", "什么"],
        title: "Asking Questions (吗, 呢 & Question Words)",
        formula: "Statement + 吗？ · Topic + 呢？ · 谁 / 什么 in Answer Slot",
        note: "Add 吗 to turn any statement into a yes/no question. Never add 吗 when using 谁 or 什么.",
        examples: [
          { hanzi: "你是学生吗？", pinyin: "Nǐ shì xuésheng ma?", english: "Are you a student?", highlight: ["吗"] },
          { hanzi: "我很好，你呢？", pinyin: "Wǒ hěn hǎo, nǐ ne?", english: "I am very well, and you?", highlight: ["呢"] }
        ],
        cloze: {
          before: "你是学校的学生",
          after: "？",
          answer: "吗",
          choices: ["吗", "呢", "的", "很"],
          english: "Are you a student at the school?",
          hint: "Attach 吗 to the end of a full statement to ask a yes/no question."
        },
        builder: {
          english: "What is your name?",
          tokens: ["你", "叫", "什么", "名字"],
          punctuation: "？",
          pinyin: "Nǐ jiào shénme míngzi?",
          hint: "Question words stay right where the answer goes (no inversion, no 吗): 你 叫 什么 名字？"
        }
      },
      {
        id: "hsk1_g04",
        focusWords: ["很", "来", "去", "这", "那"],
        title: "Linking Adjectives (很) & Going Places (来 / 去)",
        formula: "Noun + 很 + Adjective · Subject + 来 / 去 + Place + Verb",
        note: "Use 很 (not 是) to link a noun to an adjective. Chain 去 + Place + Verb to express purpose.",
        examples: [
          { hanzi: "她的茶很好。", pinyin: "Tā de chá hěn hǎo.", english: "Her tea is very good.", highlight: ["很"] },
          { hanzi: "我们今天去学校看书。", pinyin: "Wǒmen jīntiān qù xuéxiào kàn shū.", english: "Today we go to school to read.", highlight: ["去"] }
        ],
        cloze: {
          before: "她的名字",
          after: "好。",
          answer: "很",
          choices: ["很", "是", "在", "吗"],
          english: "Her name is very nice.",
          hint: "Mandarin links nouns to adjectives with 很, never with 是."
        },
        builder: {
          english: "We are going to school to read today.",
          tokens: ["我们", "今天", "去", "学校", "看", "书"],
          punctuation: "。",
          pinyin: "Wǒmen jīntiān qù xuéxiào kàn shū.",
          hint: "Put Time after Subject, then 去 + Place + Purpose Verb: 我们 今天 去 学校 看 书。"
        }
      }
    ],

    // ================= UNIT 3 (Words 41–60): Politeness, Space & 了 =================
    3: [
      {
        id: "hsk1_g05",
        focusWords: ["也", "都", "吧"],
        title: "Adverbs Before Verbs (也 / 都) & Suggestions (吧)",
        formula: "Subject + 也 / 都 + Verb · Statement + 吧！",
        note: "也 (also) and 都 (all) always go BEFORE the verb or adjective. Add 吧 at the end for friendly suggestions.",
        examples: [
          { hanzi: "我们都很高兴。", pinyin: "Wǒmen dōu hěn gāoxìng.", english: "We are all very happy.", highlight: ["都"] },
          { hanzi: "我们去学校吧！", pinyin: "Wǒmen qù xuéxiào ba!", english: "Let's go to school!", highlight: ["吧"] }
        ],
        cloze: {
          before: "我们",
          after: "很喜欢看书。",
          answer: "都",
          choices: ["都", "吗", "了", "吧"],
          english: "We all really like reading books.",
          hint: "Place 都 directly after a plural subject and before the verb or adjective."
        },
        builder: {
          english: "I also really like drinking tea.",
          tokens: ["我", "也", "很", "喜欢", "喝", "茶"],
          punctuation: "。",
          pinyin: "Wǒ yě hěn xǐhuan hē chá.",
          hint: "Adverb 也 goes right before 很 + Verb, never at the end: 我 也 很 喜欢 喝 茶。"
        }
      },
      {
        id: "hsk1_g06",
        focusWords: ["了", "里面", "外面", "哪里"],
        title: "Completed Action (了) & Inside / Outside",
        formula: "Subject + Verb + Object + 了 · Place + 里面 / 外面",
        note: "了 marks a completed action or new situation. Position words like 里面 and 外面 come AFTER the place noun.",
        examples: [
          { hanzi: "他回学校了。", pinyin: "Tā huí xuéxiào le.", english: "He went back to school.", highlight: ["了"] },
          { hanzi: "学校里面有朋友。", pinyin: "Xuéxiào lǐmiàn yǒu péngyou.", english: "There are friends inside the school.", highlight: ["里面"] }
        ],
        cloze: {
          before: "他现在回家",
          after: "。",
          answer: "了",
          choices: ["了", "吗", "呢", "的"],
          english: "He is heading back home now.",
          hint: "Use sentence-final 了 to signal a completed action or new situation."
        },
        builder: {
          english: "The teacher is outside the school now.",
          tokens: ["老师", "现在", "在", "学校", "外面"],
          punctuation: "。",
          pinyin: "Lǎoshī xiànzài zài xuéxiào wàimiàn.",
          hint: "Place 外面 AFTER the reference noun (学校外面): 老师 现在 在 学校 外面。"
        }
      }
    ],

    // ================= UNIT 4 (Words 61–80): Numbers, Classifiers & Study =================
    4: [
      {
        id: "hsk1_g07",
        focusWords: ["个", "本", "两"],
        title: "Measure Words (个 / 本) & Using 两",
        formula: "Number / 这 / 那 + Measure Word (个 / 本) + Noun",
        note: "Always place a measure word between a number (or 这/那) and a noun. Use 两 (not 二) before measure words.",
        examples: [
          { hanzi: "我有三本书。", pinyin: "Wǒ yǒu sān běn shū.", english: "I have three books.", highlight: ["本"] },
          { hanzi: "两个人来学校了。", pinyin: "Liǎng ge rén lái xuéxiào le.", english: "Two people came to school.", highlight: ["两", "个"] }
        ],
        cloze: {
          before: "我今天读了两",
          after: "书。",
          answer: "本",
          choices: ["本", "个", "的", "了"],
          english: "Today I read two books aloud.",
          hint: "Books take the specific measure word 本 (两本书), not 个."
        },
        builder: {
          english: "I have two good friends.",
          tokens: ["我", "有", "两", "个", "好", "朋友"],
          punctuation: "。",
          pinyin: "Wǒ yǒu liǎng ge hǎo péngyou.",
          hint: "Use 两 + 个 before the noun phrase: 我 有 两 个 好 朋友。"
        }
      },
      {
        id: "hsk1_g08",
        focusWords: ["想", "要"],
        title: "Desire & Intent Before Verbs (想 / 要)",
        formula: "Subject + 想 / 要 + Verb + Object",
        note: "Modal verbs 想 (would like to) and 要 (need / want to) go directly before the main verb.",
        examples: [
          { hanzi: "我想去学校看书。", pinyin: "Wǒ xiǎng qù xuéxiào kàn shū.", english: "I would like to go to school to read.", highlight: ["想"] },
          { hanzi: "我要学习这本书。", pinyin: "Wǒ yào xuéxí zhè běn shū.", english: "I need to study this book.", highlight: ["要"] }
        ],
        cloze: {
          before: "我",
          after: "去那里看书。",
          answer: "想",
          choices: ["想", "的", "了", "吗"],
          english: "I would like to go there to read.",
          hint: "Place 想 directly before the action verb to say 'would like to'."
        },
        builder: {
          english: "I would like to go to school to study.",
          tokens: ["我", "想", "去", "学校", "学习"],
          punctuation: "。",
          pinyin: "Wǒ xiǎng qù xuéxiào xuéxí.",
          hint: "Place 想 before 去 + Place + Action: 我 想 去 学校 学习。"
        }
      }
    ],

    // ================= UNIT 5 (Words 81–100): Time, Connectors & Weather =================
    5: [
      {
        id: "hsk1_g09",
        focusWords: ["因为", "所以", "但是", "为什么"],
        title: "Cause & Result (因为…所以…) & Why (为什么)",
        formula: "因为 [Cause]，所以 [Result] · Subject + 为什么 + Verb？",
        note: "Pair 因为 (because) with 所以 (so) to link cause and effect. Place 为什么 before the verb without 吗.",
        examples: [
          { hanzi: "因为有雨，所以我回家了。", pinyin: "Yīnwèi yǒu yǔ, suǒyǐ wǒ huí jiā le.", english: "Because there was rain, I went home.", highlight: ["因为", "所以"] },
          { hanzi: "我想去，但是外面有风。", pinyin: "Wǒ xiǎng qù, dànshì wàimiàn yǒu fēng.", english: "I want to go, but it is windy outside.", highlight: ["但是"] }
        ],
        cloze: {
          before: "因为外面有雨，",
          after: "我没去学校。",
          answer: "所以",
          choices: ["所以", "但是", "因为", "为什么"],
          english: "Because it was raining outside, I did not go to school.",
          hint: "The standard cause-and-effect frame pairs 因为… with 所以…."
        },
        builder: {
          english: "Why don't you like drinking tea?",
          tokens: ["你", "为什么", "不", "喜欢", "喝", "茶"],
          punctuation: "？",
          pinyin: "Nǐ wèishénme bù xǐhuan hē chá?",
          hint: "Place 为什么 right after the Subject, then 不 + Verb: 你 为什么 不 喜欢 喝 茶？"
        }
      },
      {
        id: "hsk1_g10",
        focusWords: ["和", "一起", "怎么", "会"],
        title: "Together (一起) & How / Learned Skill (怎么 / 会)",
        formula: "A + 和 + B + 一起 + Verb · 怎么 / 会 + Verb",
        note: "和 only joins nouns (never full sentences). 一起, 怎么, and 会 all sit directly BEFORE the main verb.",
        examples: [
          { hanzi: "我和他一起学习。", pinyin: "Wǒ hé tā yìqǐ xuéxí.", english: "He and I study together.", highlight: ["和", "一起"] },
          { hanzi: "这个名字怎么读？", pinyin: "Zhè ge míngzi zěnme dú?", english: "How do you read this name?", highlight: ["怎么"] }
        ],
        cloze: {
          before: "我们明天",
          after: "去学校吧。",
          answer: "一起",
          choices: ["一起", "因为", "但是", "什么"],
          english: "Let's go to school together tomorrow.",
          hint: "一起 (together) always goes right before the verb, never at the end."
        },
        builder: {
          english: "How do you read this name?",
          tokens: ["这", "个", "名字", "怎么", "读"],
          punctuation: "？",
          pinyin: "Zhè ge míngzi zěnme dú?",
          hint: "Keep 这 + 个 + Noun first, then 怎么 directly before the verb: 这 个 名字 怎么 读？"
        }
      }
    ],

    // ================= UNIT 6 (Words 101–120): Shopping, Calendar & Adverbs =================
    6: [
      {
        id: "hsk1_g11",
        focusWords: ["多少", "几", "块", "给"],
        title: "Asking Prices (多少钱) & Giving (给)",
        formula: "Item + 多少钱？ · Subject + 给 + Person + Thing",
        note: "Ask prices with 多少钱 (no 是 needed). 给 takes the recipient first, then the item given.",
        examples: [
          { hanzi: "这本书多少钱？", pinyin: "Zhè běn shū duōshao qián?", english: "How much is this book?", highlight: ["多少"] },
          { hanzi: "我给你一本新书。", pinyin: "Wǒ gěi nǐ yī běn xīn shū.", english: "I give you a new book.", highlight: ["给"] }
        ],
        cloze: {
          before: "这本书",
          after: "钱？",
          answer: "多少",
          choices: ["多少", "几", "怎么", "哪里"],
          english: "How much money is this book?",
          hint: "Always use 多少钱 to ask the price of something."
        },
        builder: {
          english: "I give you one new book.",
          tokens: ["我", "给", "你", "一", "本", "新", "书"],
          punctuation: "。",
          pinyin: "Wǒ gěi nǐ yī běn xīn shū.",
          hint: "Follow Subject + 给 + Recipient + Number + 本 + Adj + Noun: 我 给 你 一 本 新 书。"
        }
      },
      {
        id: "hsk1_g12",
        focusWords: ["月", "号", "点", "还", "真"],
        title: "Big-to-Small Dates & Still / Truly (还 / 真)",
        formula: "Year + 年 + Month + 月 + Day + 号 · 还 / 真 before Verb / Adj",
        note: "Chinese dates always move from largest to smallest unit (Month before Day). Place 还 before the verb.",
        examples: [
          { hanzi: "明天是十月十号。", pinyin: "Míngtiān shì shí yuè shí hào.", english: "Tomorrow is October 10th.", highlight: ["月", "号"] },
          { hanzi: "她还在门外面等你。", pinyin: "Tā hái zài mén wàimiàn děng nǐ.", english: "She is still waiting for you outside the door.", highlight: ["还"] }
        ],
        cloze: {
          before: "她",
          after: "在门外面等你。",
          answer: "还",
          choices: ["还", "真", "给", "几"],
          english: "She is still waiting for you outside the gate.",
          hint: "Place 还 (still) before 在 + Place + Verb."
        },
        builder: {
          english: "Today is May 1st.",
          tokens: ["今天", "是", "五", "月", "一", "号"],
          punctuation: "。",
          pinyin: "Jīntiān shì wǔ yuè yī hào.",
          hint: "Dates go big-to-small (Month before Day): 今天 是 五 月 一 号。"
        }
      }
    ],

    // ================= UNIT 7 (Words 121–140): Family, Duration & Daily Verbs =================
    7: [
      {
        id: "hsk1_g13",
        focusWords: ["已经", "分钟", "小时"],
        title: "Already (已经…了) & Time Duration After Verbs",
        formula: "已经 + Verb + 了 · Verb + 了 + Duration (分钟 / 个小时)",
        note: "Time duration goes AFTER the verb (unlike clock time). 小时 needs 个 (一个小时), while 分钟 takes no 个.",
        examples: [
          { hanzi: "他已经回家了。", pinyin: "Tā yǐjīng huí jiā le.", english: "He has already gone home.", highlight: ["已经"] },
          { hanzi: "我学习了一个小时。", pinyin: "Wǒ xuéxí le yī ge xiǎoshí.", english: "I studied for one hour.", highlight: ["小时"] }
        ],
        cloze: {
          before: "他",
          after: "回学校了。",
          answer: "已经",
          choices: ["已经", "自己", "大家", "什么"],
          english: "He has already gone back to school.",
          hint: "Place 已经 (already) before the verb and pair it with 了 at the end."
        },
        builder: {
          english: "I studied for one hour.",
          tokens: ["我", "学习", "了", "一", "个", "小时"],
          punctuation: "。",
          pinyin: "Wǒ xuéxí le yī ge xiǎoshí.",
          hint: "Duration follows Verb + 了, and 小时 requires 个: 我 学习 了 一 个 小时。"
        }
      },
      {
        id: "hsk1_g14",
        focusWords: ["住", "自己"],
        title: "Living Somewhere (住在) & By Oneself (自己)",
        formula: "Subject + 住 + 在 + Place · Pronoun + 自己 + Verb",
        note: "Unlike most action verbs, 住 takes 在 AFTER it (住在 + Place). Place 自己 right after a pronoun for 'by oneself'.",
        examples: [
          { hanzi: "你住在哪里？", pinyin: "Nǐ zhù zài nǎlǐ?", english: "Where do you live?", highlight: ["住"] },
          { hanzi: "我自己去商店。", pinyin: "Wǒ zìjǐ qù shāngdiàn.", english: "I go to the store by myself.", highlight: ["自己"] }
        ],
        cloze: {
          before: "我哥哥",
          after: "在这个地方。",
          answer: "住",
          choices: ["住", "做", "问", "怕"],
          english: "My older brother lives in this place.",
          hint: "住 (to live) uniquely takes 在 after the verb: 住在 + Place."
        },
        builder: {
          english: "I go to the store to buy books by myself.",
          tokens: ["我", "自己", "去", "商店", "买", "书"],
          punctuation: "。",
          pinyin: "Wǒ zìjǐ qù shāngdiàn mǎi shū.",
          hint: "Put 自己 right after 我, then 去 + Place + Action: 我 自己 去 商店 买 书。"
        }
      }
    ],

    // ================= UNIT 8 (Words 141–160): Food, Drink & Dining Out =================
    8: [
      {
        id: "hsk1_g15",
        focusWords: ["觉得", "非常"],
        title: "Stating Opinions (觉得) & Strong Degree (非常)",
        formula: "Subject + 觉得 + [Opinion Clause] · 非常 + Adjective",
        note: "Introduce personal opinions with 觉得 followed by a full statement. 非常 sits right before adjectives or feelings.",
        examples: [
          { hanzi: "我觉得这本书很好。", pinyin: "Wǒ juéde zhè běn shū hěn hǎo.", english: "I think this book is very good.", highlight: ["觉得"] },
          { hanzi: "这个菜非常好吃。", pinyin: "Zhè ge cài fēicháng hǎochī.", english: "This dish is extraordinarily delicious.", highlight: ["非常"] }
        ],
        cloze: {
          before: "我",
          after: "这里的面条很好吃。",
          answer: "觉得",
          choices: ["觉得", "认识", "坐", "住"],
          english: "I think the noodles here are very delicious.",
          hint: "Use 觉得 to introduce a personal opinion or impression."
        },
        builder: {
          english: "This apple is extraordinarily sweet.",
          tokens: ["这", "个", "苹果", "非常", "甜"],
          punctuation: "。",
          pinyin: "Zhè ge píngguǒ fēicháng tián.",
          hint: "Follow 这 + 个 + Noun + 非常 + Adjective (no 是): 这 个 苹果 非常 甜。"
        }
      },
      {
        id: "hsk1_g16",
        focusWords: ["认识", "快"],
        title: "Knowing People (认识) & Describing Nouns with 的",
        formula: "认识 + Person · [Modifier Clause] + 的 + Noun",
        note: "Use 认识 for knowing people (知道 for facts). Any verb phrase describing a noun goes BEFORE 的 + Noun.",
        examples: [
          { hanzi: "很高兴认识你！", pinyin: "Hěn gāoxìng rènshi nǐ!", english: "Very glad to meet you!", highlight: ["认识"] },
          { hanzi: "妈妈做的菜真好吃！", pinyin: "Māma zuò de cài zhēn hǎochī!", english: "The dishes Mom makes are really delicious!", highlight: ["的"] }
        ],
        cloze: {
          before: "很高兴",
          after: "你！",
          answer: "认识",
          choices: ["认识", "知道", "觉得", "回答"],
          english: "Very glad to meet you!",
          hint: "Use 认识 for meeting or knowing people; 知道 is for knowing facts."
        },
        builder: {
          english: "The dishes Mom makes are truly delicious!",
          tokens: ["妈妈", "做", "的", "菜", "真", "好吃"],
          punctuation: "！",
          pinyin: "Māma zuò de cài zhēn hǎochī!",
          hint: "Put the modifier (妈妈做的) right before 菜, then 真 + Adjective: 妈妈 做 的 菜 真 好吃！"
        }
      }
    ],

    // ================= UNIT 9 (Words 161–180): Campus, City & Positions I =================
    9: [
      {
        id: "hsk1_g17",
        focusWords: ["旁边", "上面", "前面"],
        title: "Relative Locations (旁边 / 上面 / 前面)",
        formula: "Place A + 在 + Place B + 旁边 / 上面 / 前面",
        note: "Always put the reference landmark FIRST and the position word (旁边, 上面, 前面) AFTER it.",
        examples: [
          { hanzi: "医院在学校旁边。", pinyin: "Yīyuàn zài xuéxiào pángbiān.", english: "The hospital is beside the school.", highlight: ["旁边"] },
          { hanzi: "商店在公园旁边。", pinyin: "Shāngdiàn zài gōngyuán pángbiān.", english: "The shop is next to the park.", highlight: ["旁边"] }
        ],
        cloze: {
          before: "医院在学校",
          after: "。",
          answer: "旁边",
          choices: ["旁边", "可以", "非常", "已经"],
          english: "The hospital is next to the school.",
          hint: "Position words like 旁边 follow the landmark noun (学校旁边)."
        },
        builder: {
          english: "That shop is next to the park.",
          tokens: ["那", "个", "商店", "在", "公园", "旁边"],
          punctuation: "。",
          pinyin: "Nà ge shāngdiàn zài gōngyuán pángbiān.",
          hint: "Follow Subject + 在 + Landmark + Position: 那 个 商店 在 公园 旁边。"
        }
      },
      {
        id: "hsk1_g18",
        focusWords: ["能", "可以"],
        title: "Ability (能) & Polite Permission (可以…吗？)",
        formula: "Subject + 能 / 可以 + Verb · 我可以 + Verb + 吗？",
        note: "Use 能 for practical ability and 可以 for asking polite permission before the main verb.",
        examples: [
          { hanzi: "我可以进来吗？", pinyin: "Wǒ kěyǐ jìnlái ma?", english: "May I come in?", highlight: ["可以"] },
          { hanzi: "今天你能来吗？", pinyin: "Jīntiān nǐ néng lái ma?", english: "Can you come today?", highlight: ["能"] }
        ],
        cloze: {
          before: "老师，我",
          after: "进教室吗？",
          answer: "可以",
          choices: ["可以", "已经", "觉得", "旁边"],
          english: "Teacher, may I enter the classroom?",
          hint: "Use 可以 before a verb + 吗？ to ask polite permission."
        },
        builder: {
          english: "May I enter the classroom?",
          tokens: ["我", "可以", "进", "教室", "吗"],
          punctuation: "？",
          pinyin: "Wǒ kěyǐ jìn jiàoshì ma?",
          hint: "Place 可以 before the action and 吗 at the end: 我 可以 进 教室 吗？"
        }
      }
    ],

    // ================= UNIT 10 (Words 181–200): Travel, Transit & Directions I =================
    10: [
      {
        id: "hsk1_g19",
        focusWords: ["坐", "左边"],
        title: "Taking Transport (坐 + Vehicle + 去 + Place)",
        formula: "Subject + 坐 + Vehicle + 去 / 回 + Place",
        note: "State the method of transport (坐 + Vehicle) BEFORE the destination verb (去 / 回 + Place).",
        examples: [
          { hanzi: "我坐公共汽车去学校。", pinyin: "Wǒ zuò gōnggòng qìchē qù xuéxiào.", english: "I take the bus to school.", highlight: ["坐"] },
          { hanzi: "我坐火车回家。", pinyin: "Wǒ zuò huǒchē huí jiā.", english: "I take the train home.", highlight: ["坐"] }
        ],
        cloze: {
          before: "我",
          after: "地铁去图书馆。",
          answer: "坐",
          choices: ["坐", "住", "做", "找"],
          english: "I take the subway to the library.",
          hint: "Use 坐 before vehicles (坐地铁, 坐火车, 坐出租车) to mean 'take/ride'."
        },
        builder: {
          english: "I take the train to Beijing to travel.",
          tokens: ["我", "坐", "火车", "去", "北京", "旅游"],
          punctuation: "。",
          pinyin: "Wǒ zuò huǒchē qù Běijīng lǚyóu.",
          hint: "Put transport first, then destination and purpose: 我 坐 火车 去 北京 旅游。"
        }
      },
      {
        id: "hsk1_g20",
        focusWords: ["准备", "开始", "慢"],
        title: "Preparing & Starting Actions (准备 / 开始 + Verb)",
        formula: "Subject + 准备 / 开始 + Verb",
        note: "Place 准备 (plan / get ready to) or 开始 (begin to) directly before the action verb.",
        examples: [
          { hanzi: "我准备去旅游了。", pinyin: "Wǒ zhǔnbèi qù lǚyóu le.", english: "I am getting ready to travel.", highlight: ["准备"] },
          { hanzi: "现在开始学习吧。", pinyin: "Xiànzài kāishǐ xuéxí ba.", english: "Let's start studying now.", highlight: ["开始"] }
        ],
        cloze: {
          before: "我们现在",
          after: "学习吧。",
          answer: "开始",
          choices: ["开始", "回答", "认识", "左边"],
          english: "Let's start studying now.",
          hint: "开始 takes an action verb directly (开始学习 = start studying)."
        },
        builder: {
          english: "I plan to go to Beijing to travel.",
          tokens: ["我", "准备", "去", "北京", "旅游"],
          punctuation: "。",
          pinyin: "Wǒ zhǔnbèi qù Běijīng lǚyóu.",
          hint: "Place 准备 directly before 去 + Place + Action: 我 准备 去 北京 旅游。"
        }
      }
    ],

    // ================= UNIT 11 (Words 201–220): Everyday Objects I & Positions II =================
    11: [
      {
        id: "hsk1_g21",
        focusWords: ["下面", "后面", "放", "下"],
        title: "Under & Behind (下面 / 后面) & Placing Objects",
        formula: "Object + 在 + Noun + 下面 / 后面 / 上面",
        note: "Like 旁边, position words 下面 and 后面 always follow the landmark noun (椅子下面, 门后面).",
        examples: [
          { hanzi: "包在椅子下面。", pinyin: "Bāo zài yǐzi xiàmiàn.", english: "The bag is under the chair.", highlight: ["下面"] },
          { hanzi: "谁在门后面？", pinyin: "Shéi zài mén hòumiàn?", english: "Who is behind the door?", highlight: ["后面"] }
        ],
        cloze: {
          before: "我的包在椅子",
          after: "。",
          answer: "下面",
          choices: ["下面", "告诉", "开始", "准备"],
          english: "My bag is underneath the chair.",
          hint: "Place 下面 directly after the reference noun (椅子下面)."
        },
        builder: {
          english: "My mobile phone is on top of the desk.",
          tokens: ["我", "的", "手机", "在", "桌子", "上面"],
          punctuation: "。",
          pinyin: "Wǒ de shǒujī zài zhuōzi shàngmiàn.",
          hint: "Follow Subject + 在 + Landmark + Position: 我 的 手机 在 桌子 上面。"
        }
      },
      {
        id: "hsk1_g22",
        focusWords: ["告诉", "懂"],
        title: "Telling Someone (告诉) & Understanding (听懂)",
        formula: "告诉 + Person + Info · Verb + 懂 + 了",
        note: "告诉 takes the person directly before the information. Attach 懂 after 听 or 看 to mean 'understand by listening/reading'.",
        examples: [
          { hanzi: "请告诉我你的名字。", pinyin: "Qǐng gàosu wǒ nǐ de míngzi.", english: "Please tell me your name.", highlight: ["告诉"] },
          { hanzi: "我听懂了。", pinyin: "Wǒ tīngdǒng le.", english: "I understood what I heard.", highlight: ["懂"] }
        ],
        cloze: {
          before: "请",
          after: "我银行在哪里。",
          answer: "告诉",
          choices: ["告诉", "回答", "准备", "知道"],
          english: "Please tell me where the bank is.",
          hint: "Use 告诉 + Person + Info to tell someone a piece of information."
        },
        builder: {
          english: "Please tell me your telephone number.",
          tokens: ["请", "告诉", "我", "你", "的", "电话"],
          punctuation: "。",
          pinyin: "Qǐng gàosu wǒ nǐ de diànhuà.",
          hint: "Follow 请 + 告诉 + Recipient + Information: 请 告诉 我 你 的 电话。"
        }
      }
    ],

    // ================= UNIT 12 (Words 221–240): Routine, Transit II & Directions II =================
    12: [
      {
        id: "hsk1_g23",
        focusWords: ["起床", "睡觉", "右边"],
        title: "Daily Routine & Workplace Frame",
        formula: "Subject + Time + 起床 / 睡觉 · Subject + 在 + Place + 工作",
        note: "Routine actions still follow Time / Place BEFORE the verb: 早上七点起床, 在大公司工作.",
        examples: [
          { hanzi: "我早上七点起床。", pinyin: "Wǒ zǎoshang qī diǎn qǐchuáng.", english: "I get up at 7 AM.", highlight: ["起床"] },
          { hanzi: "他在大公司工作。", pinyin: "Tā zài dà gōngsī gōngzuò.", english: "He works at a big company.", highlight: ["在"] }
        ],
        cloze: {
          before: "我早上七点",
          after: "。",
          answer: "起床",
          choices: ["起床", "机场", "右边", "电影院"],
          english: "I get up at 7 o'clock in the morning.",
          hint: "Place the time phrase (早上七点) directly before the routine verb 起床."
        },
        builder: {
          english: "He works at this company.",
          tokens: ["他", "在", "这", "个", "公司", "工作"],
          punctuation: "。",
          pinyin: "Tā zài zhè ge gōngsī gōngzuò.",
          hint: "Place 在 + Workplace BEFORE 工作: 他 在 这 个 公司 工作。"
        }
      },
      {
        id: "hsk1_g24",
        focusWords: ["多", "记得"],
        title: "Using 很多 Before Nouns & Remembering (记得)",
        formula: "很多 + Noun · Subject + 还 + 记得 + Noun",
        note: "Never put bare 多 before a noun — pair it with 很 (很多书). Place 还 before 记得 for 'still remember'.",
        examples: [
          { hanzi: "图书馆里面书很多。", pinyin: "Túshūguǎn lǐmiàn shū hěn duō.", english: "There are many books in the library.", highlight: ["多"] },
          { hanzi: "我还记得那个地方。", pinyin: "Wǒ hái jìde nà ge dìfang.", english: "I still remember that place.", highlight: ["记得"] }
        ],
        cloze: {
          before: "图书馆里面有很",
          after: "书。",
          answer: "多",
          choices: ["多", "长", "近", "远"],
          english: "There are many books inside the library.",
          hint: "Use 很多 (never bare 多) to mean 'many' before a noun."
        },
        builder: {
          english: "I still remember that place.",
          tokens: ["我", "还", "记得", "那", "个", "地方"],
          punctuation: "。",
          pinyin: "Wǒ hái jìde nà ge dìfang.",
          hint: "Adverb 还 sits directly before 记得: 我 还 记得 那 个 地方。"
        }
      }
    ],

    // ================= UNIT 13 (Words 241–260): Objects II, Modals & Colors I =================
    13: [
      {
        id: "hsk1_g25",
        focusWords: ["应该", "必须"],
        title: "Advice (应该) & Necessity (必须)",
        formula: "Subject + 应该 / 必须 + Verb",
        note: "Place 应该 (should) or 必须 (must) directly before the main verb to express advice or necessity.",
        examples: [
          { hanzi: "我们应该回家了。", pinyin: "Wǒmen yīnggāi huí jiā le.", english: "We should go home now.", highlight: ["应该"] },
          { hanzi: "我们必须找他。", pinyin: "Wǒmen bìxū zhǎo tā.", english: "We must look for him.", highlight: ["必须"] }
        ],
        cloze: {
          before: "外面下雨了，我们",
          after: "回家了。",
          answer: "应该",
          choices: ["应该", "中间", "相信", "希望"],
          english: "It is raining outside; we should go home now.",
          hint: "Use 应该 directly before the verb to express 'should / ought to'."
        },
        builder: {
          english: "We should help good friends.",
          tokens: ["我们", "应该", "帮助", "好", "朋友"],
          punctuation: "。",
          pinyin: "Wǒmen yīnggāi bāngzhù hǎo péngyou.",
          hint: "Place 应该 right before the verb 帮助: 我们 应该 帮助 好 朋友。"
        }
      },
      {
        id: "hsk1_g26",
        focusWords: ["让", "希望", "中间"],
        title: "Letting Someone Act (让) & Wishing (希望)",
        formula: "Subject + 让 + Person + Verb · 希望 + [Clause]",
        note: "让 creates a chain where one person lets or has another person do an action (老师让我读).",
        examples: [
          { hanzi: "老师让我看照片。", pinyin: "Lǎoshī ràng wǒ kàn zhàopiàn.", english: "The teacher let me look at the photo.", highlight: ["让"] },
          { hanzi: "我希望明天不下雨。", pinyin: "Wǒ xīwàng míngtiān bù xià yǔ.", english: "I hope it does not rain tomorrow.", highlight: ["希望"] }
        ],
        cloze: {
          before: "请",
          after: "我看这个照片。",
          answer: "让",
          choices: ["让", "在", "有", "是"],
          english: "Please let me look at this photo.",
          hint: "Use 让 + Person + Verb to say 'let someone do something'."
        },
        builder: {
          english: "The teacher lets me read this book aloud.",
          tokens: ["老师", "让", "我", "读", "这", "本", "书"],
          punctuation: "。",
          pinyin: "Lǎoshī ràng wǒ dú zhè běn shū.",
          hint: "Follow Subject + 让 + Person + Verb + Object: 老师 让 我 读 这 本 书。"
        }
      }
    ],

    // ================= UNIT 14 (Words 261–280): Nature I, Accessories & Colors II =================
    14: [
      {
        id: "hsk1_g27",
        focusWords: ["红", "黄", "忘"],
        title: "Direct Color Modifiers & Forgetting (忘了)",
        formula: "Single-Syllable Color + Noun · 忘 + 了 + Verb",
        note: "Single-syllable colors attach straight to nouns without 的 (红苹果). Pair 忘 with 了 for forgotten actions.",
        examples: [
          { hanzi: "我喜欢红苹果。", pinyin: "Wǒ xǐhuan hóng píngguǒ.", english: "I like red apples.", highlight: ["红"] },
          { hanzi: "我忘了拿伞。", pinyin: "Wǒ wàng le ná sǎn.", english: "I forgot to take my umbrella.", highlight: ["忘"] }
        ],
        cloze: {
          before: "我",
          after: "了拿我的伞。",
          answer: "忘",
          choices: ["忘", "玩", "唱", "忙"],
          english: "I forgot to take my umbrella.",
          hint: "Use 忘了 + Verb to say you forgot to do something."
        },
        builder: {
          english: "I forgot to take the key.",
          tokens: ["我", "忘", "了", "拿", "钥匙"],
          punctuation: "。",
          pinyin: "Wǒ wàng le ná yàoshi.",
          hint: "Follow Subject + 忘 + 了 + Verb + Object: 我 忘 了 拿 钥匙。"
        }
      },
      {
        id: "hsk1_g28",
        focusWords: ["玩", "少", "暖和"],
        title: "Going Out for Fun (去…玩) & Existential 有",
        formula: "Subject + 去 + Place + 玩 · Place + 有 + Noun",
        note: "Chain 去 + Place + 玩 for hanging out or having fun. Place + 里面 + 有 states what exists in a place.",
        examples: [
          { hanzi: "星期六去公园玩吧。", pinyin: "Xīngqī liù qù gōngyuán wán ba.", english: "Let's hang out at the park on Saturday.", highlight: ["玩"] },
          { hanzi: "公园里面有很多红花。", pinyin: "Gōngyuán lǐmiàn yǒu hěn duō hóng huā.", english: "There are many red flowers in the park.", highlight: ["有"] }
        ],
        cloze: {
          before: "星期六我们去公园",
          after: "吧。",
          answer: "玩",
          choices: ["玩", "忘", "少", "忙"],
          english: "Let's go hang out at the park on Saturday.",
          hint: "Use the serial-verb pattern 去 + Place + 玩 ('go to [Place] to have fun')."
        },
        builder: {
          english: "There are many red flowers inside the park.",
          tokens: ["公园", "里面", "有", "很", "多", "红", "花"],
          punctuation: "。",
          pinyin: "Gōngyuán lǐmiàn yǒu hěn duō hóng huā.",
          hint: "Start with Place + 里面 + 有 + 很 多 + Color + Noun: 公园 里面 有 很 多 红 花。"
        }
      }
    ],

    // ================= UNIT 15 (Words 281–300): Nature II, Traits & Colors III =================
    15: [
      {
        id: "hsk1_g29",
        focusWords: ["漂亮", "聪明", "容易"],
        title: "Two-Syllable Adjectives (的) & Easy to Do (容易)",
        formula: "Two-Syllable Adj + 的 + Noun · 很 + 容易 + Verb",
        note: "Two-syllable adjectives like 漂亮 and 聪明 take 的 before a noun. Place 容易 directly before a verb for 'easy to…'.",
        examples: [
          { hanzi: "她是一个聪明的学生。", pinyin: "Tā shì yī ge cōngming de xuésheng.", english: "She is a clever student.", highlight: ["聪明", "的"] },
          { hanzi: "这本书很容易读。", pinyin: "Zhè běn shū hěn róngyì dú.", english: "This book is very easy to read.", highlight: ["容易"] }
        ],
        cloze: {
          before: "这本书很",
          after: "读。",
          answer: "容易",
          choices: ["容易", "漂亮", "聪明", "结束"],
          english: "This book is very easy to read.",
          hint: "Use 容易 + Verb to express 'easy to [verb]'."
        },
        builder: {
          english: "She is a clever student.",
          tokens: ["她", "是", "一", "个", "聪明", "的", "学生"],
          punctuation: "。",
          pinyin: "Tā shì yī ge cōngming de xuésheng.",
          hint: "Two-syllable adjectives need 的 before the noun: 她 是 一 个 聪明 的 学生。"
        }
      },
      {
        id: "hsk1_g30",
        focusWords: ["结束", "跳", "累", "绿"],
        title: "Change of State (Adj / Event + 了) & Direction (跳上)",
        formula: "Event + 结束了 · Noun + Adj + 了 · 跳 + 上 + Place + 了",
        note: "Adding 了 after an adjective or verb signals a new state (天黑了, 树绿了, 结束了).",
        examples: [
          { hanzi: "今天的工作结束了。", pinyin: "Jīntiān de gōngzuò jiéshù le.", english: "Today's work is finished.", highlight: ["结束", "了"] },
          { hanzi: "公园里面的树都绿了。", pinyin: "Gōngyuán lǐmiàn de shù dōu lǜ le.", english: "All the trees in the park turned green.", highlight: ["绿", "了"] }
        ],
        cloze: {
          before: "今天的工作",
          after: "了。",
          answer: "结束",
          choices: ["结束", "容易", "漂亮", "认真"],
          english: "Today's work has finished.",
          hint: "Pair 结束 with 了 to express that an event or task has ended."
        },
        builder: {
          english: "The kitten jumped onto the table.",
          tokens: ["小", "猫", "跳", "上", "桌子", "了"],
          punctuation: "。",
          pinyin: "Xiǎo māo tiào shàng zhuōzi le.",
          hint: "Follow Subject + 跳 + 上 + Destination + 了: 小 猫 跳 上 桌子 了。"
        }
      }
    ]
  };
})();
