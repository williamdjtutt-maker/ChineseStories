/* ==========================================================================
   HSK 1 Complete Vocabulary — 300 Words across 15 Units (20 words per unit)
   Hybrid S+Time+Place+Verb+Object progression with unit titles/patterns,
   functional role tags, grammar-first notes, and strictly cumulative examples.
   ========================================================================== */
(function () {
  window.HSKData = window.HSKData || {};
  window.HSKData.vocab = window.HSKData.vocab || {};

  var ROMAN = [
    "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X",
    "XI", "XII", "XIII", "XIV", "XV"
  ];

  var UNIT_META = [
    { title: "Core Sentence Frame",               pattern: "Subject + Time + 在 + Place + Verb + Object" },
    { title: "Introductions & Motion",            pattern: "这/那 + 是 + Noun · Subject + 来/去 + Place · …吗 / 呢?" },
    { title: "Politeness, Space & 了",            pattern: "Subject + 也/都 + Verb + 了 · Place + 里面/外面 · …吧!" },
    { title: "Numbers, Classifiers & Study",      pattern: "Number + 个/本 + Noun · Subject + 想/要 + Verb" },
    { title: "Time, Connectors & Weather",        pattern: "因为…, 所以… · …但是… · A + 和 + B + 一起 + Verb" },
    { title: "Shopping, Calendar & Adverbs",      pattern: "Noun + 多少钱? · 几 + Measure + Noun? · Month + Day + Clock" },
    { title: "Family, Duration & Daily Verbs",    pattern: "Subject + 已经 + Verb + Duration + 了 · 住 + 在 + Place" },
    { title: "Food, Drink & Dining Out",          pattern: "请坐 · Subject + 觉得 + Noun + 非常 + Adjective" },
    { title: "Campus, City & Positions I",        pattern: "Place A + 在 + Place B + 旁边/上面/前面 · 能/可以 + Verb" },
    { title: "Travel, Transit & Directions I",    pattern: "Subject + 坐 + Vehicle + 去 + Place · 准备/开始 + Verb" },
    { title: "Everyday Objects I & Positions II", pattern: "Object + 在 + Place + 下面/后面 · 告诉 + Person + Info" },
    { title: "Routine, Transit II & Directions II", pattern: "Time + 起床/工作/睡觉 · Place + 在 + 右边 / 很近" },
    { title: "Objects II, Modals & Colors I",     pattern: "Subject + 应该/必须 + Verb · 让 + Person + Verb" },
    { title: "Nature I, Accessories & Colors II", pattern: "Color + Noun + 很 + Adjective · 星期 + Day + 去 + Place + 玩" },
    { title: "Nature II, Traits & Colors III",    pattern: "Subject + 非常 + Trait · Event + 结束了" }
  ];

  // Compact builder: [hanzi, pinyin, pinyinNum, english, role, exZh, exPy, exEn, note]
  function buildUnits(rawUnits) {
    var counter = 0;
    return rawUnits.map(function (rows, idx) {
      var unitNum = idx + 1;
      var start = idx * 20 + 1;
      var end = start + rows.length - 1;
      var meta = UNIT_META[idx] || { title: "", pattern: "" };
      return {
        unit: unitNum,
        roman: ROMAN[idx] || String(unitNum),
        title: meta.title,
        pattern: meta.pattern,
        wordRange: start + "–" + end,
        words: rows.map(function (r) {
          counter += 1;
          var pad = String(counter).padStart(3, "0");
          var pinyinPlain = r[2].replace(/[0-5\s]/g, "").toLowerCase();
          return {
            id: "hsk1_" + pad,
            hanzi: r[0],
            pinyin: r[1],
            pinyinNum: r[2],
            pinyinPlain: pinyinPlain,
            english: r[3],
            role: r[4],
            example: {
              hanzi: r[5],
              pinyin: r[6],
              english: r[7]
            },
            note: r[8]
          };
        })
      };
    });
  }

  var RAW_HSK1 = [
    // ================= UNIT 1 (Words 1–20): Core Sentence Frame =================
    [
      ["我", "wǒ", "wo3", "I; me", "Pronoun", "我今天在家吃米饭。", "Wǒ jīntiān zài jiā chī mǐfàn.", "Today I eat rice at home.", "Same form for subject and object ('I' and 'me'). Placed at the start of Subject + Time + Place + Verb."],
      ["你", "nǐ", "ni3", "you", "Pronoun", "你好！请喝水。", "Nǐ hǎo! Qǐng hē shuǐ.", "Hello! Please drink water.", "Tone sandhi: before another 3rd tone (like 好 hǎo), nǐ shifts to 2nd tone — 你好 sounds like 'ní hǎo'."],
      ["他", "tā", "ta1", "he; him", "Pronoun", "他现在在学校喝水。", "Tā xiànzài zài xuéxiào hē shuǐ.", "He is drinking water at school now.", "Same form for 'he' and 'him'; shares sound with 她 (she) but uses the person radical (亻)."],
      ["她", "tā", "ta1", "she; her", "Pronoun", "她今天在家。", "Tā jīntiān zài jiā.", "She is at home today.", "Same pronunciation as 他 (tā); uses the woman radical (女) on the left."],
      ["今天", "jīntiān", "jin1tian1", "today", "Time", "我今天在学校吃米饭。", "Wǒ jīntiān zài xuéxiào chī mǐfàn.", "Today I eat rice at school.", "Word order: time words go right before or right after the Subject — never at the end of the sentence."],
      ["现在", "xiànzài", "xian4zai4", "now; at present", "Time", "我现在在家喝水。", "Wǒ xiànzài zài jiā hē shuǐ.", "I am drinking water at home right now.", "Word order: place before or right after the Subject (现在我在家 / 我现在在家). Compound: 现 (present) + 在 (at)."],
      ["在", "zài", "zai4", "at; in; to be at", "Verb", "他在学校吃米饭。", "Tā zài xuéxiào chī mǐfàn.", "He eats rice at school.", "Word order: '在 + Place' goes BEFORE the main verb (Subject + Time + 在 + Place + Verb), not after."],
      ["家", "jiā", "jia1", "home; family", "Place", "我今天不在家。", "Wǒ jīntiān bù zài jiā.", "I am not at home today.", "Use directly after 在 (在家, at home) or as a noun for family (我的家)."],
      ["学校", "xuéxiào", "xue2xiao4", "school", "Place", "她现在在学校。", "Tā xiànzài zài xuéxiào.", "She is at school now.", "Place after 在 for location (在学校). Compound: 学 (learn) + 校 (campus)."],
      ["是", "shì", "shi4", "to be; yes", "Verb", "学校是我的家。", "Xuéxiào shì wǒ de jiā.", "School is my home.", "Links two nouns (A 是 B). Do NOT use 是 before adjectives — Mandarin links adjectives directly."],
      ["有", "yǒu", "you3", "to have; there is", "Verb", "我有水，他有米饭。", "Wǒ yǒu shuǐ, tā yǒu mǐfàn.", "I have water; he has rice.", "Negation rule: ALWAYS negate 有 with 没 (没有), NEVER with 不."],
      ["没", "méi", "mei2", "not have; did not", "Adverb", "我现在没有水。", "Wǒ xiànzài méi yǒu shuǐ.", "I don't have water right now.", "Use 没 before 有 (没有, don't have) and to negate past actions; use 不 for present habits and 是."],
      ["不", "bù", "bu4", "not; no", "Adverb", "我今天不吃米饭。", "Wǒ jīntiān bù chī mǐfàn.", "I am not eating rice today.", "Placement: goes directly before a verb or adjective. Tone sandhi: shifts to 2nd tone (bú) before a 4th tone (不是 bú shì)."],
      ["的", "de", "de5", "of; possessive particle", "Particle", "我的水在家。", "Wǒ de shuǐ zài jiā.", "My water is at home.", "Links possessor or modifier to a noun (Modifier + 的 + Noun). Always neutral tone."],
      ["好", "hǎo", "hao3", "good; well; fine", "Adjective", "你好！今天好！", "Nǐ hǎo! Jīntiān hǎo!", "Hello! Good day!", "Pair with 你 for 你好 ('ní hǎo' by 3rd-tone sandhi). Before a noun, 好 modifies directly (好水, good water)."],
      ["请", "qǐng", "qing3", "please; to invite", "Verb", "请喝水，请吃米饭！", "Qǐng hē shuǐ, qǐng chī mǐfàn!", "Please drink water, please eat rice!", "Placed at the start of a request right before the verb (请 + Verb). Also means 'to treat/invite'."],
      ["吃", "chī", "chi1", "to eat", "Verb", "她现在在家吃米饭。", "Tā xiànzài zài jiā chī mǐfàn.", "She is eating rice at home now.", "Transitive verb taking a food object (吃米饭). Mouth radical (口) on the left."],
      ["喝", "hē", "he1", "to drink", "Verb", "我在学校喝水。", "Wǒ zài xuéxiào hē shuǐ.", "I drink water at school.", "Transitive verb taking a drink object (喝水). Mouth radical (口) on the left."],
      ["水", "shuǐ", "shui3", "water", "Noun", "请喝好水。", "Qǐng hē hǎo shuǐ.", "Please drink good water.", "Uncountable noun used directly after 喝 (喝水) or 有 (有水)."],
      ["米饭", "mǐfàn", "mi3fan4", "cooked rice", "Noun", "我今天吃米饭。", "Wǒ jīntiān chī mǐfàn.", "I eat rice today.", "Direct object for 吃 (吃米饭). Compound: 米 (uncooked rice) + 饭 (meal)."]
    ],

    // ================= UNIT 2 (Words 21–40): Introductions & Motion =================
    [
      ["我们", "wǒmen", "wo3men5", "we; us", "Pronoun", "我们今天去学校。", "Wǒmen jīntiān qù xuéxiào.", "We are going to school today.", "Plural of 我 using 们 (people-only plural suffix). Never add 们 after a number."],
      ["这", "zhè", "zhe4", "this", "Pronoun", "这是我的朋友。", "Zhè shì wǒ de péngyou.", "This is my friend.", "Points to something close. Stands alone before 是 (这是…); needs a measure word before a noun."],
      ["那", "nà", "na4", "that", "Pronoun", "那是我的老师。", "Nà shì wǒ de lǎoshī.", "That is my teacher.", "Points to something farther away. Stands alone before 是 (那是…); needs a measure word before a noun."],
      ["谁", "shéi", "shei2", "who", "Question", "那是谁？", "Nà shì shéi?", "Who is that?", "Word order: stays in the exact slot where the answer goes (他是谁？ → 他是老师。). Do NOT add 吗."],
      ["什么", "shénme", "shen2me5", "what", "Question", "你现在在看什么？", "Nǐ xiànzài zài kàn shénme?", "What are you looking at right now?", "Stays in the answer slot (你看什么？ → 我看书。). Never combine with 吗."],
      ["叫", "jiào", "jiao4", "to be called; to call", "Verb", "你叫什么名字？", "Nǐ jiào shénme míngzi?", "What is your name?", "Used to give or ask names (我叫 + Name). Literally 'to call out'."],
      ["名字", "míngzi", "ming2zi5", "name", "Noun", "她的名字很好。", "Tā de míngzi hěn hǎo.", "Her name is very nice.", "Pairs with 叫 (叫什么名字). Compound: 名 (name) + 字 (character)."],
      ["人", "rén", "ren2", "person; people", "Noun", "他是好人。", "Tā shì hǎo rén.", "He is a good person.", "No plural change in Mandarin — 人 means both 'person' and 'people'."],
      ["朋友", "péngyou", "peng2you5", "friend", "Noun", "他是我的好朋友。", "Tā shì wǒ de hǎo péngyou.", "He is my good friend.", "Second syllable is neutral tone. Compound: 朋 (companions) + 友 (friends)."],
      ["学生", "xuésheng", "xue2sheng5", "student", "Noun", "我是学校的学生。", "Wǒ shì xuéxiào de xuésheng.", "I am a student at the school.", "Used with 是 (我是学生). Compound: 学 (study) + 生 (learner)."],
      ["老师", "lǎoshī", "lao3shi1", "teacher", "Noun", "老师好！请喝茶。", "Lǎoshī hǎo! Qǐng hē chá.", "Hello, teacher! Please have tea.", "Used as a title on its own or after a surname (Surname + 老师)."],
      ["书", "shū", "shu1", "book", "Noun", "我今天在家看书。", "Wǒ jīntiān zài jiā kàn shū.", "Today I read books at home.", "Pairs with 看 (看书, to read). Takes the classifier 本 (Unit 4) when counted."],
      ["茶", "chá", "cha2", "tea", "Noun", "请来我家喝茶！", "Qǐng lái wǒ jiā hē chá!", "Please come to my home to drink tea!", "Direct object of 喝 (喝茶). Grass radical (艹) on top reflects tea leaves."],
      ["看", "kàn", "kan4", "to look; to see; to read", "Verb", "他在学校看书。", "Tā zài xuéxiào kàn shū.", "He reads books at school.", "Means 'look at' (看他) or 'read silently' (看书). Put 在 before 看 for ongoing action (在看书)."],
      ["说", "shuō", "shuo1", "to speak; to say", "Verb", "老师说什么？", "Lǎoshī shuō shénme?", "What is the teacher saying?", "Takes quoted speech or a topic directly after the verb (说 + what)."],
      ["来", "lái", "lai2", "to come", "Verb", "朋友今天来我家。", "Péngyou jīntiān lái wǒ jiā.", "My friend is coming to my home today.", "Movement toward the speaker (来 + Place). No preposition needed before the destination."],
      ["去", "qù", "qu4", "to go", "Verb", "我现在去学校。", "Wǒ xiànzài qù xuéxiào.", "I am going to school now.", "Movement away from the speaker (去 + Place). Can chain directly into a purpose verb (去学校看书)."],
      ["很", "hěn", "hen3", "very", "Adverb", "她的茶很好。", "Tā de chá hěn hǎo.", "Her tea is very good.", "Grammar rule: links Subject + Adjective (茶很好) instead of 是; often softens to neutral 'is' rather than strong 'very'."],
      ["吗", "ma", "ma5", "yes/no question particle", "Particle", "你好吗？你是学生吗？", "Nǐ hǎo ma? Nǐ shì xuésheng ma?", "How are you? Are you a student?", "Add to the end of any statement to make a yes/no question. Never use with 谁 or 什么."],
      ["呢", "ne", "ne5", "and how about...?; question particle", "Particle", "我很好，你呢？", "Wǒ hěn hǎo, nǐ ne?", "I'm fine, and you?", "Bounces a question back (你呢？) or asks 'where is…?' (我的书呢？). Always neutral tone."]
    ],

    // ================= UNIT 3 (Words 41–60): Politeness, Space & 了 =================
    [
      ["同学", "tóngxué", "tong2xue2", "classmate", "Noun", "他也是我的同学。", "Tā yě shì wǒ de tóngxué.", "He is also my classmate.", "Compound: 同 (same) + 学 (study). Often used to address fellow students politely."],
      ["也", "yě", "ye3", "also; too", "Adverb", "我也喜欢喝茶。", "Wǒ yě xǐhuan hē chá.", "I also like drinking tea.", "Word order: ALWAYS goes before the verb or adjective (我也去), never at the end of the sentence."],
      ["都", "dōu", "dou1", "all; both", "Adverb", "我们都很高兴。", "Wǒmen dōu hěn gāoxìng.", "We are all very happy.", "Word order: ALWAYS placed after the plural subject and before the verb/adjective (我们都是…)."],
      ["吧", "ba", "ba5", "suggestion / softening particle", "Particle", "我们去学校吧！", "Wǒmen qù xuéxiào ba!", "Let's go to school!", "Sentence-final particle that turns a statement into a friendly suggestion ('let's…') or gentle confirmation."],
      ["谢谢", "xièxie", "xie4xie5", "thank you", "Expression", "谢谢你！请喝茶。", "Xièxie nǐ! Qǐng hē chá.", "Thank you! Please have tea.", "Can stand alone or take a person directly (谢谢老师). Second syllable is neutral tone."],
      ["对不起", "duìbuqǐ", "dui4bu5qi3", "sorry; excuse me", "Expression", "对不起，我没看。", "Duìbuqǐ, wǒ méi kàn.", "Sorry, I didn't look.", "Standard apology; the natural reply is 没关系."],
      ["没关系", "méi guānxi", "mei2guan1xi5", "it doesn't matter; no problem", "Expression", "没关系，我们走吧。", "Méi guānxi, wǒmen zǒu ba.", "No problem, let's go.", "Polite response to 对不起. Literally 'no issue / no consequence'."],
      ["再见", "zàijiàn", "zai4jian4", "goodbye; see you again", "Expression", "老师，再见！", "Lǎoshī, zàijiàn!", "Goodbye, teacher!", "Standard farewell. Compound: 再 (again) + 见 (see)."],
      ["喜欢", "xǐhuan", "xi3huan5", "to like", "Verb", "我很喜欢看书。", "Wǒ hěn xǐhuan kàn shū.", "I really like reading books.", "Takes either a noun (喜欢茶) or a verb phrase (喜欢看书). Negated with 不 (不喜欢)."],
      ["高兴", "gāoxìng", "gao1xing4", "happy; glad", "Adjective", "今天我很高兴。", "Jīntiān wǒ hěn gāoxìng.", "I am very happy today.", "Links with 很 (很高兴), never 是. Compound: 高 (high) + 兴 (spirits)."],
      ["地方", "dìfang", "di4fang5", "place; spot", "Noun", "这里是好地方。", "Zhèlǐ shì hǎo dìfang.", "This is a good place.", "General noun for a spot or location. Second syllable is neutral tone."],
      ["这里", "zhèlǐ", "zhe4li3", "here", "Place", "请来这里看书吧。", "Qǐng lái zhèlǐ kàn shū ba.", "Please come here to read.", "Location pronoun ('here'). Used directly after 在/来/去 (在这里, 来这里)."],
      ["那里", "nàlǐ", "na4li3", "there", "Place", "我的朋友在那里。", "Wǒ de péngyou zài nàlǐ.", "My friend is over there.", "Location pronoun ('there'). Used directly after 在/来/去 (去那里)."],
      ["哪里", "nǎlǐ", "na3li3", "where", "Question", "你现在在哪里？", "Nǐ xiànzài zài nǎlǐ?", "Where are you right now?", "Stays in the place slot (你在哪里？ / 你去哪里？). Do NOT add 吗."],
      ["里面", "lǐmiàn", "li3mian4", "inside", "Place", "学校里面有朋友。", "Xuéxiào lǐmiàn yǒu péngyou.", "There are friends inside the school.", "Word order: comes AFTER the reference noun (学校里面 = inside the school)."],
      ["外面", "wàimiàn", "wai4mian4", "outside", "Place", "老师在外面。", "Lǎoshī zài wàimiàn.", "The teacher is outside.", "Word order: comes AFTER the reference noun (家外面 = outside the home) or stands alone after 在."],
      ["东西", "dōngxi", "dong1xi5", "thing; object", "Noun", "这是什么东西？", "Zhè shì shénme dōngxi?", "What is this thing?", "Everyday word for physical items. Literally 'east-west'; second syllable is neutral tone."],
      ["走", "zǒu", "zou3", "to walk; to leave", "Verb", "我们走吧！", "Wǒmen zǒu ba!", "Let's go!", "Means both 'to walk' and 'to depart/leave' (他走了 = he left)."],
      ["回", "huí", "hui2", "to return; to go back", "Verb", "我现在回家了。", "Wǒ xiànzài huí jiā le.", "I am heading back home now.", "Takes a destination directly with no preposition (回家, 回学校)."],
      ["了", "le", "le5", "completed action / change particle", "Particle", "他回学校了。", "Tā huí xuéxiào le.", "He went back to school.", "Marks completed action (after verb) or a new state (end of sentence). Negate past actions with 没 and DROP 了 (他没去)."]
    ],

    // ================= UNIT 4 (Words 61–80): Numbers, Classifiers & Study =================
    [
      ["一", "yī", "yi1", "one", "Number", "我有一个好朋友。", "Wǒ yǒu yī ge hǎo péngyou.", "I have one good friend.", "Tone sandhi: yī alone/counting, yí before a 4th tone (一个 yí gè), yì before 1st/2nd/3rd tones (一本 yì běn)."],
      ["二", "èr", "er4", "two (number)", "Number", "一、二、三！", "Yī, èr, sān!", "One, two, three!", "Use 二 for counting, phone numbers, and dates; switch to 两 before measure words (两个, 两本)."],
      ["三", "sān", "san1", "three", "Number", "我有三本书。", "Wǒ yǒu sān běn shū.", "I have three books.", "Requires a measure word before a noun (三本书, 三个学生)."],
      ["四", "sì", "si4", "four", "Number", "这里有四个学生。", "Zhèlǐ yǒu sì ge xuésheng.", "There are four students here.", "Number + Measure + Noun pattern (四个学生)."],
      ["五", "wǔ", "wu3", "five", "Number", "我有五本书。", "Wǒ yǒu wǔ běn shū.", "I have five books.", "Number + Measure + Noun pattern (五本书)."],
      ["六", "liù", "liu4", "six", "Number", "学校有六个老师。", "Xuéxiào yǒu liù ge lǎoshī.", "The school has six teachers.", "Number + Measure + Noun pattern; in Chinese culture, 6 symbolizes smoothness."],
      ["七", "qī", "qi1", "seven", "Number", "那里有七个同学。", "Nàlǐ yǒu qī ge tóngxué.", "There are seven classmates over there.", "Number + Measure + Noun pattern (七个同学)."],
      ["八", "bā", "ba1", "eight", "Number", "我有八本书。", "Wǒ yǒu bā běn shū.", "I have eight books.", "Lucky number in Chinese (sounds like 'prosper')."],
      ["九", "jiǔ", "jiu3", "nine", "Number", "这里有九个人。", "Zhèlǐ yǒu jiǔ ge rén.", "There are nine people here.", "Sounds like 久 (long-lasting)."],
      ["十", "shí", "shi2", "ten", "Number", "十个人都来了。", "Shí ge rén dōu lái le.", "All ten people came.", "Combine with 1–9 for 11–19 (十一 = 11, 十五 = 15) and tens (二十 = 20)."],
      ["两", "liǎng", "liang3", "two (with measure word)", "Number", "两个人来学校了。", "Liǎng ge rén lái xuéxiào le.", "Two people came to school.", "Grammar rule: ALWAYS use 两 (not 二) directly before measure words like 个 and 本 (两个人, 两本书)."],
      ["个", "gè", "ge4", "general measure word", "Measure", "这三个学生都在学习。", "Zhè sān ge xuésheng dōu zài xuéxí.", "These three students are all studying.", "Grammar rule: required between a number or 这/那 and a noun (一个人, 这个地方). Often neutral tone in speech."],
      ["本", "běn", "ben3", "measure word for books", "Measure", "这两本书很好。", "Zhè liǎng běn shū hěn hǎo.", "These two books are very good.", "Classifier specifically for bound volumes (一本书, 那本书)."],
      ["知道", "zhīdào", "zhi1dao4", "to know", "Verb", "我知道他的名字。", "Wǒ zhīdào tā de míngzi.", "I know his name.", "Used for knowing facts or information (negated with 不知道). For knowing people, use 认识 (Unit 8)."],
      ["听", "tīng", "ting1", "to listen; to hear", "Verb", "请听老师说。", "Qǐng tīng lǎoshī shuō.", "Please listen to the teacher speak.", "Action verb for listening attentively (听老师说)."],
      ["写", "xiě", "xie3", "to write", "Verb", "她在写名字。", "Tā zài xiě míngzi.", "She is writing a name.", "Takes what is written as direct object (写名字, 写书)."],
      ["读", "dú", "du2", "to read aloud; to study", "Verb", "老师读了这本书。", "Lǎoshī dú le zhè běn shū.", "The teacher read this book aloud.", "Emphasizes reading with voice (compare 看书, silent reading). Speech radical (讠) on the left."],
      ["学习", "xuéxí", "xue2xi2", "to study; to learn", "Verb", "我今天在学校学习。", "Wǒ jīntiān zài xuéxiào xuéxí.", "Today I study at school.", "Can stand alone or take a subject. Compound: 学 (learn) + 习 (practice)."],
      ["想", "xiǎng", "xiang3", "to think; to want; to miss", "Modal", "我想去学校看书。", "Wǒ xiǎng qù xuéxiào kàn shū.", "I would like to go to school to read.", "Before a verb = 'would like to / want to' (softer than 要). Before a person/place = 'to miss'."],
      ["要", "yào", "yao4", "to want; to need; will", "Modal", "我要学习这本书。", "Wǒ yào xuéxí zhè běn shū.", "I need to study this book.", "Before a verb = strong intent ('need to / going to'). Negate 'don't want' with 不想; 不要 means 'don't!'."]
    ],

    // ================= UNIT 5 (Words 81–100): Time, Connectors & Weather =================
    [
      ["明天", "míngtiān", "ming2tian1", "tomorrow", "Time", "明天我们一起去学校吧。", "Míngtiān wǒmen yìqǐ qù xuéxiào ba.", "Tomorrow let's go to school together.", "Time word: place before or right after Subject (明天我去 / 我明天去), never at sentence end."],
      ["昨天", "zuótiān", "zuo2tian1", "yesterday", "Time", "昨天你去哪里了？", "Zuótiān nǐ qù nǎlǐ le?", "Where did you go yesterday?", "Time word for past day; often pairs with 了 (affirmative) or 没 (negative)."],
      ["时候", "shíhou", "shi2hou5", "time; moment", "Time", "你什么时候来？", "Nǐ shénme shíhou lái?", "When are you coming?", "Pair with 什么 for 'when?' (什么时候), placed in the Time slot right after Subject."],
      ["早上", "zǎoshang", "zao3shang5", "morning", "Time", "早上好！我今天早上学习。", "Zǎoshang hǎo! Wǒ jīntiān zǎoshang xuéxí.", "Good morning! I study this morning.", "Big-to-small time order: 今天早上 (today + morning), never 早上今天."],
      ["晚上", "wǎnshang", "wan3shang5", "evening; night", "Time", "今天晚上我在家看书。", "Jīntiān wǎnshang wǒ zài jiā kàn shū.", "Tonight I read at home.", "Big-to-small time order: 今天晚上 (tonight), 昨天晚上 (last night)."],
      ["和", "hé", "he2", "and; with", "Connector", "我和他是好朋友。", "Wǒ hé tā shì hǎo péngyou.", "He and I are good friends.", "Grammar rule: 和 ONLY connects nouns/pronouns (A 和 B) — never use 和 to join two full sentences."],
      ["但是", "dànshì", "dan4shi4", "but; however", "Connector", "我想去，但是外面有雨。", "Wǒ xiǎng qù, dànshì wàimiàn yǒu yǔ.", "I want to go, but there is rain outside.", "Starts the contrasting second clause after a comma."],
      ["因为", "yīnwèi", "yin1wei4", "because", "Connector", "因为有雨，所以我回家了。", "Yīnwèi yǒu yǔ, suǒyǐ wǒ huí jiā le.", "Because it rained, I went home.", "Standard frame: 因为 [cause], 所以 [result]. Both words often appear together in Chinese."],
      ["所以", "suǒyǐ", "suo3yi3", "so; therefore", "Connector", "外面有风，所以我没去。", "Wàimiàn yǒu fēng, suǒyǐ wǒ méi qù.", "It's windy outside, so I didn't go.", "Introduces the result clause, either paired with 因为 or on its own."],
      ["一起", "yìqǐ", "yi4qi3", "together", "Adverb", "我们一起学习吧。", "Wǒmen yìqǐ xuéxí ba.", "Let's study together.", "Word order: ALWAYS goes right BEFORE the verb (一起学习), never at sentence end."],
      ["为什么", "wèishénme", "wei4shen2me5", "why", "Question", "你为什么不笑？", "Nǐ wèishénme bù xiào?", "Why aren't you smiling?", "Placed before or right after the Subject (你为什么…?). Answer with 因为…. Do NOT add 吗."],
      ["怎么", "zěnme", "zen3me5", "how; why", "Question", "这个名字怎么读？", "Zhè ge míngzi zěnme dú?", "How do you read this name?", "Word order: goes directly BEFORE the verb (怎么 + Verb = 'how to…')."],
      ["会", "huì", "hui4", "can (learned skill); will", "Modal", "我会写你的名字。", "Wǒ huì xiě nǐ de míngzi.", "I can write your name.", "Expresses a learned skill (会写, 会读) or likely future event (明天会来)."],
      ["爱", "ài", "ai4", "to love", "Verb", "我爱我的家。", "Wǒ ài wǒ de jiā.", "I love my family.", "Takes a person, place, or activity (爱看书). Stronger than 喜欢."],
      ["雨", "yǔ", "yu3", "rain", "Noun", "今天外面有雨。", "Jīntiān wàimiàn yǒu yǔ.", "There is rain outside today.", "Use with 有 (有雨) or later with 下 (下雨, Unit 11)."],
      ["风", "fēng", "feng1", "wind", "Noun", "今天外面有风。", "Jīntiān wàimiàn yǒu fēng.", "There is wind outside today.", "Use with 有 (有风) for windy weather."],
      ["笑", "xiào", "xiao4", "to smile; to laugh", "Verb", "她看了看我，笑了。", "Tā kàn le kàn wǒ, xiào le.", "She looked at me and smiled.", "Intransitive verb; add 了 for a sudden smile or laugh (笑了)."],
      ["等", "děng", "deng3", "to wait", "Verb", "我在门外面等你。", "Wǒ zài mén wàimiàn děng nǐ.", "I'll wait for you outside the door.", "Takes a person or time duration directly (等你, no 'for' needed)."],
      ["找", "zhǎo", "zhao3", "to look for; to find", "Verb", "我在找我的书。", "Wǒ zài zhǎo wǒ de shū.", "I am looking for my book.", "Means 'to look for' directly (找 + Object, no preposition needed)."],
      ["门", "mén", "men2", "door; gate", "Noun", "老师在学校门外面。", "Lǎoshī zài xuéxiào mén wàimiàn.", "The teacher is outside the school gate.", "Pair with location nouns after it (门外面, 门里面). Pictograph of double courtyard doors."]
    ],

    // ================= UNIT 6 (Words 101–120): Shopping, Calendar & Adverbs =================
    [
      ["多少", "duōshao", "duo1shao5", "how much; how many", "Question", "这本书多少钱？", "Zhè běn shū duōshao qián?", "How much is this book?", "Use for prices (多少钱) and numbers over 10; measure word is optional after 多少."],
      ["几", "jǐ", "ji3", "how many; a few", "Question", "你有几本书？", "Nǐ yǒu jǐ běn shū?", "How many books do you have?", "Expects a small number (1–10) and REQUIRES a measure word (几个人, 几本书) or time unit (几点, 几月)."],
      ["钱", "qián", "qian2", "money", "Noun", "我今天有钱。", "Wǒ jīntiān yǒu qián.", "I have money today.", "Uncountable noun; pairs with 多少 (多少钱) and 块 (十块钱)."],
      ["块", "kuài", "kuai4", "yuan (colloquial); piece", "Measure", "这本书十块钱。", "Zhè běn shū shí kuài qián.", "This book is ten yuan.", "Everyday spoken currency unit (Number + 块 + optional 钱)."],
      ["买", "mǎi", "mai3", "to buy", "Verb", "我想买两本新书。", "Wǒ xiǎng mǎi liǎng běn xīn shū.", "I want to buy two new books.", "Takes the item directly (买书, 买水). Compare 卖 (to sell, Unit 12)."],
      ["商店", "shāngdiàn", "shang1dian4", "shop; store", "Place", "我去商店买东西。", "Wǒ qù shāngdiàn mǎi dōngxi.", "I'm going to the store to buy things.", "Place after 去 or 在 (在商店买书). Compound: 商 (commerce) + 店 (shop)."],
      ["零", "líng", "ling2", "zero", "Number", "一百零一块钱。", "Yī bǎi líng yī kuài qián.", "One hundred and one yuan.", "Spoken placeholder for skipped zeros inside larger numbers (一百零一 = 101)."],
      ["百", "bǎi", "bai3", "hundred", "Number", "这个东西一百块。", "Zhè ge dōngxi yī bǎi kuài.", "This item is one hundred yuan.", "Use 两百 or 二百 for 200; 一百 is 100."],
      ["年", "nián", "nian2", "year", "Time", "新的一年来了。", "Xīn de yī nián lái le.", "A new year has arrived.", "Big-to-small date order: Year + Month + Day. Takes no 个 when counting years (两年)."],
      ["月", "yuè", "yue4", "month; moon", "Time", "九月我们去学校。", "Jiǔ yuè wǒmen qù xuéxiào.", "In September we go to school.", "Numbers 1–12 + 月 = January–December (一月 to 十二月)."],
      ["日", "rì", "ri4", "day; sun", "Time", "今天是五月一日。", "Jīntiān shì wǔ yuè yī rì.", "Today is May 1st.", "Written/formal word for calendar dates (五月一日); spoken Mandarin prefers 号."],
      ["号", "hào", "hao4", "day of month; number", "Time", "明天是十月十号。", "Míngtiān shì shí yuè shí hào.", "Tomorrow is October 10th.", "Spoken word for calendar dates (十月十号) and room/building numbers."],
      ["星期", "xīngqī", "xing1qi1", "week", "Time", "星期一我们一起学习。", "Xīngqī yī wǒmen yìqǐ xuéxí.", "On Monday we study together.", "Add 1–6 for Mon–Sat (星期一 to 星期六); Sunday is 星期日."],
      ["点", "diǎn", "dian3", "o'clock; a little", "Time", "现在三点了。", "Xiànzài sān diǎn le.", "It is three o'clock now.", "Clock hours: Number + 点 (use 两点 for 2:00, not 二点)."],
      ["分", "fēn", "fen1", "minute; point; cent", "Time", "现在八点十分。", "Xiànzài bā diǎn shí fēn.", "It is 8:10 now.", "Clock minutes after 点 (八点十分); for duration ('ten minutes'), use 分钟 (Unit 7)."],
      ["给", "gěi", "gei3", "to give; for", "Verb", "我给你一本新书。", "Wǒ gěi nǐ yī běn xīn shū.", "I give you a new book.", "Double-object verb: 给 + Recipient + Thing (给你书). Also acts as 'for/to' before a verb."],
      ["还", "hái", "hai2", "still; also; yet", "Adverb", "她还在门外面等你。", "Tā hái zài mén wàimiàn děng nǐ.", "She is still waiting for you outside the gate.", "Word order: placed before the verb or adjective (还在, 还有)."],
      ["真", "zhēn", "zhen1", "really; truly; genuine", "Adverb", "今天真好！", "Jīntiān zhēn hǎo!", "Today is truly wonderful!", "Replaces 很 before adjectives for warm exclamations (真好！)."],
      ["大", "dà", "da4", "big; large", "Adjective", "这个学校很大。", "Zhè ge xuéxiào hěn dà.", "This school is very big.", "Single-syllable adjective: attach directly to nouns (大商店) or pair with 很 (很大)."],
      ["新", "xīn", "xin1", "new", "Adjective", "我买了一本新书。", "Wǒ mǎi le yī běn xīn shū.", "I bought a new book.", "Modifies nouns directly without 的 (新书, 新商店)."]
    ],

    // ================= UNIT 7 (Words 121–140): Family, Duration & Daily Verbs =================
    [
      ["爸爸", "bàba", "ba4ba5", "father; dad", "Noun", "我爸爸是老师。", "Wǒ bàba shì lǎoshī.", "My dad is a teacher.", "的 is commonly omitted for close family members (我爸爸 = my dad). Second syllable neutral tone."],
      ["妈妈", "māma", "ma1ma5", "mother; mom", "Noun", "妈妈在家等我们。", "Māma zài jiā děng wǒmen.", "Mom is waiting for us at home.", "Omit 的 after pronouns for natural phrasing (我妈妈). Second syllable neutral tone."],
      ["哥哥", "gēge", "ge1ge5", "older brother", "Noun", "我哥哥住在这里。", "Wǒ gēge zhù zài zhèlǐ.", "My older brother lives here.", "Chinese distinguishes older vs. younger siblings; second syllable neutral tone."],
      ["姐姐", "jiějie", "jie3jie5", "older sister", "Noun", "姐姐喜欢看书。", "Jiějie xǐhuan kàn shū.", "Older sister likes reading.", "Woman radical (女); second syllable neutral tone."],
      ["儿子", "érzi", "er2zi5", "son", "Noun", "这是他的儿子。", "Zhè shì tā de érzi.", "This is his son.", "Compound: 儿 (child) + 子 (neutral-tone noun suffix)."],
      ["女儿", "nǚ'ér", "nv3er2", "daughter", "Noun", "她有一个女儿。", "Tā yǒu yī ge nǚ'ér.", "She has a daughter.", "Compound: 女 (female) + 儿 (child). Note the apostrophe separating syllables in pinyin."],
      ["大家", "dàjiā", "da4jia1", "everyone; everybody", "Pronoun", "大家好！", "Dàjiā hǎo!", "Hello everyone!", "Group pronoun; often paired with 都 before the verb (大家都来了)."],
      ["自己", "zìjǐ", "zi4ji3", "oneself; self", "Pronoun", "我自己去商店。", "Wǒ zìjǐ qù shāngdiàn.", "I'll go to the store by myself.", "Place right after a pronoun to emphasize doing something independently (我自己)."],
      ["孩子", "háizi", "hai2zi5", "child; kid", "Noun", "这个孩子很高兴。", "Zhè ge háizi hěn gāoxìng.", "This child is very happy.", "Refers to children of any gender; takes measure word 个."],
      ["先生", "xiānsheng", "xian1sheng5", "Mr.; sir; gentleman", "Noun", "先生，请进！", "Xiānsheng, qǐng jìn!", "Please come in, sir!", "Title goes AFTER a surname (Surname + 先生) or stands alone politely."],
      ["分钟", "fēnzhōng", "fen1zhong1", "minute (duration)", "Time", "请等五分钟。", "Qǐng děng wǔ fēnzhōng.", "Please wait five minutes.", "Duration rule: goes AFTER the verb (等五分钟) and takes NO 个 (unlike 小时)."],
      ["小时", "xiǎoshí", "xiao3shi2", "hour", "Time", "我学习了一个小时。", "Wǒ xuéxí le yī ge xiǎoshí.", "I studied for one hour.", "Duration rule: REQUIRES 个 when counting hours (一个小时, 两个小时), placed after the verb."],
      ["住", "zhù", "zhu4", "to live; to reside; to stay", "Verb", "你住在哪里？", "Nǐ zhù zài nǎlǐ?", "Where do you live?", "Exception to '在 before verb': 住 takes 在 AFTER it (住在 + Place)."],
      ["做", "zuò", "zuo4", "to do; to make", "Verb", "你今天在做什么？", "Nǐ jīntiān zài zuò shénme?", "What are you doing today?", "General action verb for doing tasks or making things (做米饭)."],
      ["问", "wèn", "wen4", "to ask", "Verb", "我想问你一个名字。", "Wǒ xiǎng wèn nǐ yī ge míngzi.", "I want to ask you a name.", "Takes the person directly (问你, ask you). Pair with 请 for 'excuse me, may I ask' (请问)."],
      ["回答", "huídá", "hui2da2", "to answer; to reply", "Verb", "我问了，他没回答。", "Wǒ wèn le, tā méi huídá.", "I asked, and he didn't answer.", "Can stand alone or take a person/question directly. Compound: 回 (return) + 答 (reply)."],
      ["进", "jìn", "jin4", "to enter", "Verb", "请进门吧！", "Qǐng jìn mén ba!", "Please come in through the door!", "Takes a place directly (进门, 进学校) or combines with 来/去 (进来, 进去)."],
      ["出", "chū", "chu1", "to go out; to exit", "Verb", "他出门去了。", "Tā chū mén qù le.", "He went out the door.", "Opposite of 进; combines with 来/去 for direction (出来, 出去)."],
      ["怕", "pà", "pa4", "to fear; to be afraid", "Verb", "我不怕风和雨。", "Wǒ bù pà fēng hé yǔ.", "I am not afraid of wind and rain.", "Takes a noun or clause directly (怕雨). Heart radical (忄) on the left."],
      ["已经", "yǐjīng", "yi3jing1", "already", "Adverb", "他已经回家了。", "Tā yǐjīng huí jiā le.", "He has already gone home.", "Word order: goes BEFORE the verb and usually pairs with 了 at the end (已经 + Verb + 了)."]
    ],

    // ================= UNIT 8 (Words 141–160): Food, Drink & Dining Out =================
    [
      ["咖啡", "kāfēi", "ka1fei1", "coffee", "Noun", "早上我喝咖啡。", "Zǎoshang wǒ hē kāfēi.", "I drink coffee in the morning.", "Direct object of 喝 (喝咖啡). Phonetic loanword with mouth radicals (口)."],
      ["牛奶", "niúnǎi", "niu2nai3", "milk", "Noun", "孩子喜欢喝牛奶。", "Háizi xǐhuan hē niúnǎi.", "Children like drinking milk.", "Compound: 牛 (cow) + 奶 (milk)."],
      ["面条", "miàntiáo", "mian4tiao2", "noodles", "Noun", "这里的面条很好吃。", "Zhèlǐ de miàntiáo hěn hǎochī.", "The noodles here are delicious.", "Compound: 面 (flour) + 条 (strips)."],
      ["菜", "cài", "cai4", "dish; vegetable", "Noun", "妈妈做的菜真好吃！", "Māma zuò de cài zhēn hǎochī!", "The dishes Mom makes are really delicious!", "Means both 'cooked dish' (做菜) and 'vegetable' (买菜)."],
      ["水果", "shuǐguǒ", "shui3guo3", "fruit", "Noun", "我去商店买了水果。", "Wǒ qù shāngdiàn mǎi le shuǐguǒ.", "I went to the store and bought fruit.", "Category noun for all fruit. Compound: 水 (water) + 果 (fruit)."],
      ["苹果", "píngguǒ", "ping2guo3", "apple", "Noun", "我买了一个苹果。", "Wǒ mǎi le yī ge píngguǒ.", "I bought an apple.", "Counted with measure word 个 (一个苹果)."],
      ["鸡蛋", "jīdàn", "ji1dan4", "chicken egg", "Noun", "早上我吃一个鸡蛋。", "Zǎoshang wǒ chī yī ge jīdàn.", "In the morning I eat one egg.", "Counted with 个 (两个鸡蛋). Compound: 鸡 (chicken) + 蛋 (egg)."],
      ["包子", "bāozi", "bao1zi5", "steamed bun", "Noun", "热包子真好吃！", "Rè bāozi zhēn hǎochī!", "Hot steamed buns are really delicious!", "Counted with 个 (三个包子). Second syllable is neutral tone."],
      ["饭店", "fàndiàn", "fan4dian4", "restaurant; hotel", "Place", "我们去那个饭店吃吧。", "Wǒmen qù nà ge fàndiàn chī ba.", "Let's go eat at that restaurant.", "Can mean a larger restaurant or hotel. Compound: 饭 (meal) + 店 (shop)."],
      ["饭馆", "fànguǎn", "fan4guan3", "small restaurant; eatery", "Place", "学校外面有小饭馆。", "Xuéxiào wàimiàn yǒu xiǎo fànguǎn.", "There's a small eatery outside school.", "Specifically a cozy eatery (not a hotel). Compound: 饭 (food) + 馆 (hall)."],
      ["饿", "è", "e4", "hungry", "Adjective", "我已经饿了。", "Wǒ yǐjīng è le.", "I am already hungry.", "Pair with 很 (很饿) or 了 for a new state (我饿了 = I'm hungry now)."],
      ["好吃", "hǎochī", "hao3chi1", "delicious; tasty", "Adjective", "这个菜非常好吃。", "Zhè ge cài fēicháng hǎochī.", "This dish is extraordinarily delicious.", "Pattern: 好 + Verb = 'good to [verb]' (好吃 = good to eat). Link with 很/非常/真."],
      ["甜", "tián", "tian2", "sweet", "Adjective", "这个苹果很甜。", "Zhè ge píngguǒ hěn tián.", "This apple is very sweet.", "Taste adjective; link directly with 很/真 (很甜), never 是."],
      ["热", "rè", "re4", "hot (temperature)", "Adjective", "请喝热茶。", "Qǐng hē rè chá.", "Please drink hot tea.", "Temperature only (use 辣 in Unit 13 for spicy). Modifies nouns directly (热茶, 热牛奶)."],
      ["小", "xiǎo", "xiao3", "small; little", "Adjective", "这个小商店很好。", "Zhè ge xiǎo shāngdiàn hěn hǎo.", "This small shop is very nice.", "Opposite of 大 (Unit 6). Attaches directly before nouns (小饭馆, 小苹果)."],
      ["快", "kuài", "kuai4", "fast; quick; soon", "Adjective", "我们快走吧！", "Wǒmen kuài zǒu ba!", "Let's hurry!", "Before a verb = 'hurry / quickly' (快走, 快吃)."],
      ["非常", "fēicháng", "fei1chang2", "very; extraordinarily", "Adverb", "今天我非常高兴。", "Jīntiān wǒ fēicháng gāoxìng.", "I am extraordinarily happy today.", "Word order: goes directly before adjectives or feeling verbs (非常好吃, 非常喜欢). Stronger than 很."],
      ["认识", "rènshi", "ren4shi5", "to know (a person/character)", "Verb", "很高兴认识你！", "Hěn gāoxìng rènshi nǐ!", "Very glad to meet you!", "Use for knowing people or recognizing characters (compare 知道 for knowing facts)."],
      ["觉得", "juéde", "jue2de5", "to feel; to think", "Verb", "我觉得这本书很好。", "Wǒ juéde zhè běn shū hěn hǎo.", "I think this book is great.", "Introduces a personal opinion clause: Subject + 觉得 + [opinion sentence]."],
      ["坐", "zuò", "zuo4", "to sit; to ride (transport)", "Verb", "请坐，请喝茶！", "Qǐng zuò, qǐng hē chá!", "Please sit, please have tea!", "Polite invitation 请坐! Also used for riding vehicles in Unit 10 (坐 + Vehicle)."]
    ],

    // ================= UNIT 9 (Words 161–180): Campus, City & Positions I =================
    [
      ["北京", "Běijīng", "bei3jing1", "Beijing", "Place", "我想去北京看看。", "Wǒ xiǎng qù Běijīng kànkan.", "I want to go visit Beijing.", "Proper place noun used directly after 在/去/来 (去北京). Compound: 北 (north) + 京 (capital)."],
      ["中国", "Zhōngguó", "zhong1guo2", "China", "Place", "我非常喜欢中国茶。", "Wǒ fēicháng xǐhuan Zhōngguó chá.", "I really like Chinese tea.", "Place before another noun without 的 for origin (中国茶, 中国人)."],
      ["医院", "yīyuàn", "yi1yuan4", "hospital", "Place", "医院在学校旁边。", "Yīyuàn zài xuéxiào pángbiān.", "The hospital is beside the school.", "Location frame: Place A + 在 + Place B + Position. Compound: 医 (medical) + 院 (courtyard)."],
      ["公园", "gōngyuán", "gong1yuan2", "park", "Place", "我们去公园走走吧。", "Wǒmen qù gōngyuán zǒuzou ba.", "Let's go walk in the park.", "Doubling a verb (走走, 看看) softens it to 'take a quick walk / have a look'."],
      ["图书馆", "túshūguǎn", "tu2shu1guan3", "library", "Place", "我们在图书馆学习。", "Wǒmen zài túshūguǎn xuéxí.", "We study in the library.", "Used with 在/去 (在图书馆看书). Compound: 图书 (books) + 馆 (hall)."],
      ["教室", "jiàoshì", "jiao4shi4", "classroom", "Place", "老师已经在教室里面了。", "Lǎoshī yǐjīng zài jiàoshì lǐmiàn le.", "The teacher is already inside the classroom.", "Used with 在/进/出. Compound: 教 (teach) + 室 (room)."],
      ["房间", "fángjiān", "fang2jian1", "room", "Place", "这个房间很大。", "Zhè ge fángjiān hěn dà.", "This room is very big.", "Counted with 个 (一个房间). Compound: 房 (house) + 间 (space)."],
      ["城市", "chéngshì", "cheng2shi4", "city", "Place", "北京是一个大城市。", "Běijīng shì yī ge dà chéngshì.", "Beijing is a big city.", "Counted with 个 (一个城市). Compound: 城 (walled city) + 市 (market)."],
      ["弟弟", "dìdi", "di4di5", "younger brother", "Noun", "弟弟在学校学习。", "Dìdi zài xuéxiào xuéxí.", "Younger brother is studying at school.", "Spaced from 哥哥 (Unit 7) to avoid mix-ups. Second syllable is neutral tone."],
      ["妹妹", "mèimei", "mei4mei5", "younger sister", "Noun", "妹妹喜欢吃苹果。", "Mèimei xǐhuan chī píngguǒ.", "Younger sister likes eating apples.", "Spaced from 姐姐 (Unit 7). Woman radical (女); second syllable neutral tone."],
      ["小姐", "xiǎojiě", "xiao3jie3", "Miss; young lady", "Noun", "小姐，请问图书馆在哪里？", "Xiǎojiě, qǐngwèn túshūguǎn zài nǎlǐ?", "Excuse me, Miss, where is the library?", "Polite title placed AFTER a surname (Surname + 小姐) or used on its own."],
      ["别人", "biérén", "bie2ren2", "other people; others", "Pronoun", "这不是别人的书。", "Zhè bù shì biérén de shū.", "This is not someone else's book.", "Refers to anyone other than the speaker/group. Compound: 别 (other) + 人 (person)."],
      ["医生", "yīshēng", "yi1sheng1", "doctor", "Noun", "医生说没关系。", "Yīshēng shuō méi guānxi.", "The doctor said it's fine.", "Works at a 医院. Compound: 医 (medicine) + 生 (professional)."],
      ["老板", "lǎobǎn", "lao3ban3", "boss; shop owner", "Noun", "饭店老板人很好。", "Fàndiàn lǎobǎn rén hěn hǎo.", "The restaurant owner is very kind.", "Used both as a noun and as a direct polite address for a shopkeeper."],
      ["旁边", "pángbiān", "pang2bian1", "beside; next to", "Place", "商店在公园旁边。", "Shāngdiàn zài gōngyuán pángbiān.", "The shop is next to the park.", "Word order: goes AFTER the reference noun (公园旁边 = next to the park)."],
      ["上面", "shàngmiàn", "shang4mian4", "above; on top", "Place", "书在上面。", "Shū zài shàngmiàn.", "The book is on top.", "Word order: goes AFTER the reference noun (书上面 = on top of the book) or alone after 在."],
      ["前面", "qiánmiàn", "qian2mian4", "in front; ahead", "Place", "前面是学校。", "Qiánmiàn shì xuéxiào.", "Ahead is the school.", "Word order: goes AFTER the reference noun (门前面 = in front of the door). Spaced from 后面 (Unit 11)."],
      ["上", "shàng", "shang4", "up; to go up; to attend", "Verb", "我可以上去吗？", "Wǒ kěyǐ shàng qù ma?", "May I go up?", "Verb for going up/boarding (上去, 上来) and attending; also short location suffix after nouns."],
      ["能", "néng", "neng2", "can; be able to", "Modal", "今天你能来吗？", "Jīntiān nǐ néng lái ma?", "Can you come today?", "Modal verb before main verb: expresses physical or practical ability (compare 会 for learned skills)."],
      ["可以", "kěyǐ", "ke3yi3", "may; can; okay", "Modal", "我可以进来吗？", "Wǒ kěyǐ jìnlái ma?", "May I come in?", "Polite modal for asking/granting permission (我可以…吗？). Negative answer uses 不能, not 不可以 for polite 'can't'."]
    ],

    // ================= UNIT 10 (Words 181–200): Travel, Transit & Directions I =================
    [
      ["开", "kāi", "kai1", "to open; to drive; to start", "Verb", "请开门。", "Qǐng kāi mén.", "Please open the door.", "Versatile verb: 开门 (open a door), 开车 (drive a car), 开商店 (open a shop)."],
      ["车", "chē", "che1", "vehicle; car", "Noun", "外面有车来了。", "Wàimiàn yǒu chē lái le.", "A car has arrived outside.", "Core root for wheeled vehicles (出租车, 火车, 公共汽车)."],
      ["出租车", "chūzūchē", "chu1zu1che1", "taxi", "Noun", "我们坐出租车去吧。", "Wǒmen zuò chūzūchē qù ba.", "Let's take a taxi.", "Transport frame: 坐 + Vehicle + 去 + Place (坐出租车去公园)."],
      ["公共汽车", "gōnggòng qìchē", "gong1gong4qi4che1", "bus", "Noun", "我坐公共汽车去学校。", "Wǒ zuò gōnggòng qìchē qù xuéxiào.", "I take the bus to school.", "Used after 坐 (坐公共汽车). Compound: 公共 (public) + 汽车 (motor vehicle)."],
      ["地铁", "dìtiě", "di4tie3", "subway; metro", "Noun", "坐地铁很快。", "Zuò dìtiě hěn kuài.", "Taking the subway is fast.", "Used after 坐 (坐地铁). Compound: 地 (underground) + 铁 (iron rail)."],
      ["火车", "huǒchē", "huo3che1", "train", "Noun", "我坐火车回家。", "Wǒ zuò huǒchē huí jiā.", "I take the train home.", "Used after 坐 (坐火车). Compound: 火 (fire/steam) + 车 (vehicle)."],
      ["票", "piào", "piao4", "ticket", "Noun", "我买了火车票。", "Wǒ mǎi le huǒchē piào.", "I bought a train ticket.", "Modifier goes BEFORE 票: 火车票 (train ticket), 车票 (bus/transit ticket)."],
      ["旅游", "lǚyóu", "lv3you2", "to travel; trip", "Verb", "我想去北京旅游。", "Wǒ xiǎng qù Běijīng lǚyóu.", "I want to travel to Beijing.", "Serial verb frame: 去 + Place + 旅游 (go to [Place] to travel)."],
      ["地图", "dìtú", "di4tu2", "map", "Noun", "请看这个地图。", "Qǐng kàn zhè ge dìtú.", "Please look at this map.", "Compound: 地 (earth) + 图 (drawing). Pairs with 看 (看地图) and 买 (买地图)."],
      ["路", "lù", "lu4", "road; path; way", "Noun", "前面有路。", "Qiánmiàn yǒu lù.", "There is a road ahead.", "Foot radical (足) on the left; pairs with 走 (走路, to walk)."],
      ["山", "shān", "shan1", "mountain; hill", "Noun", "我们去上山吧！", "Wǒmen qù shàng shān ba!", "Let's go climb the mountain!", "Pairs with 上 (上山, go up the mountain). Pictograph of three peaks."],
      ["渴", "kě", "ke3", "thirsty", "Adjective", "我很渴，想喝水。", "Wǒ hěn kě, xiǎng hē shuǐ.", "I'm thirsty and want to drink water.", "Spaced from 饿 (Unit 8). Water radical (氵) on the left; pair with 很 or 了 (渴了)."],
      ["远", "yuǎn", "yuan3", "far; distant", "Adjective", "那个地方很远。", "Nà ge dìfang hěn yuǎn.", "That place is very far.", "Link with 很 (很远) or 不 (不远). Spaced from 近 (Unit 12)."],
      ["东", "dōng", "dong1", "east", "Place", "东山很远。", "Dōng shān hěn yuǎn.", "The eastern mountain is very far.", "Compass direction; modifies nouns directly (东山, 东门). Spaced from 西 (Unit 12)."],
      ["南", "nán", "nan2", "south", "Place", "我去南山旅游。", "Wǒ qù nán shān lǚyóu.", "I am traveling to the south mountain.", "Compass direction; modifies nouns directly (南山, 南门). Spaced from 北 (Unit 12)."],
      ["左边", "zuǒbiān", "zuo3bian1", "left side", "Place", "图书馆在左边。", "Túshūguǎn zài zuǒbiān.", "The library is on the left.", "Word order: stands after 在 or after a reference noun (学校左边). Spaced from 右边 (Unit 12)."],
      ["慢", "màn", "man4", "slow", "Adjective", "请慢走。", "Qǐng màn zǒu.", "Walk slowly / take care.", "Before a verb = 'slowly' (慢走 is a polite send-off). Spaced from 快 (Unit 8)."],
      ["老", "lǎo", "lao3", "old (age / long-standing)", "Adjective", "那是一个老地方。", "Nà shì yī ge lǎo dìfang.", "That is an old familiar spot.", "Spaced from 新 (Unit 6). Used for age, long-standing places, and warm respect (老师, 老板)."],
      ["准备", "zhǔnbèi", "zhun3bei4", "to prepare; to plan", "Verb", "我准备去旅游了。", "Wǒ zhǔnbèi qù lǚyóu le.", "I am getting ready to travel.", "Before a verb = 'planning / getting ready to' (准备 + Verb); before a noun = 'prepare [thing]'."],
      ["开始", "kāishǐ", "kai1shi3", "to begin; to start", "Verb", "现在开始学习吧。", "Xiànzài kāishǐ xuéxí ba.", "Let's start studying now.", "Takes an action verb directly (开始学习, 开始吃). Spaced from 结束 (Unit 15)."]
    ],

    // ================= UNIT 11 (Words 201–220): Everyday Objects I & Positions II =================
    [
      ["桌子", "zhuōzi", "zhuo1zi5", "table; desk", "Noun", "书在桌子上面。", "Shū zài zhuōzi shàngmiàn.", "The book is on top of the desk.", "Follow with a position word for location (桌子上面, 桌子下面). Second syllable neutral tone."],
      ["椅子", "yǐzi", "yi3zi5", "chair", "Noun", "房间里面有椅子。", "Fángjiān lǐmiàn yǒu yǐzi.", "There are chairs inside the room.", "Wood radical (木) on the left; second syllable neutral tone."],
      ["床", "chuáng", "chuang2", "bed", "Noun", "包在床旁边。", "Bāo zài chuáng pángbiān.", "The bag is next to the bed.", "Pairs with 上/下/旁边 (床上面, 床旁边)."],
      ["手机", "shǒujī", "shou3ji1", "mobile phone", "Noun", "我的手机在哪里？", "Wǒ de shǒujī zài nǎlǐ?", "Where is my phone?", "Counted with 个 (一个手机). Literally 'hand machine' (手 + 机)."],
      ["电话", "diànhuà", "dian4hua4", "telephone; phone call", "Noun", "桌子上面有电话。", "Zhuōzi shàngmiàn yǒu diànhuà.", "There is a telephone on the desk.", "Compound: 电 (electric) + 话 (speech)."],
      ["笔", "bǐ", "bi3", "pen; brush", "Noun", "请给我笔。", "Qǐng gěi wǒ bǐ.", "Please give me a pen.", "Used for pens, pencils, and calligraphy brushes (竹 bamboo + 毛 hair)."],
      ["纸", "zhǐ", "zhi3", "paper", "Noun", "我有笔和纸。", "Wǒ yǒu bǐ hé zhǐ.", "I have pen and paper.", "Pairs naturally with 笔 and 写."],
      ["包", "bāo", "bao1", "bag; pack", "Noun", "书在我的包里面。", "Shū zài wǒ de bāo lǐmiàn.", "The book is inside my bag.", "Also combines with 书 for 书包 (schoolbag)."],
      ["银行", "yínháng", "yin2hang2", "bank", "Place", "银行九点开门。", "Yínháng jiǔ diǎn kāimén.", "The bank opens at nine.", "Note pronunciation: 行 is 'háng' here (firm/business), not 'xíng'."],
      ["宿舍", "sùshè", "su4she4", "dormitory", "Place", "我回宿舍拿书。", "Wǒ huí sùshè ná shū.", "I'm going back to the dorm to get a book.", "Serial verb frame: 回宿舍拿书 (go back to the dorm to fetch a book)."],
      ["办公室", "bàngōngshì", "ban4gong1shi4", "office", "Place", "老师在办公室等你。", "Lǎoshī zài bàngōngshì děng nǐ.", "The teacher is waiting in the office.", "Compound: 办公 (do office work) + 室 (room)."],
      ["警察", "jǐngchá", "jing3cha2", "police; police officer", "Noun", "警察在找东西。", "Jǐngchá zài zhǎo dōngxi.", "The police are looking for something.", "Refers to both an officer and the police force. Compound: 警 (alert) + 察 (investigate)."],
      ["下面", "xiàmiàn", "xia4mian4", "below; underneath", "Place", "包在椅子下面。", "Bāo zài yǐzi xiàmiàn.", "The bag is under the chair.", "Word order: comes AFTER the reference noun (椅子下面). Spaced from 上面 (Unit 9)."],
      ["后面", "hòumiàn", "hou4mian4", "behind; in back", "Place", "谁在门后面？", "Shéi zài mén hòumiàn?", "Who is behind the door?", "Word order: comes AFTER the reference noun (门后面). Spaced from 前面 (Unit 9)."],
      ["下", "xià", "xia4", "down; to descend; next", "Verb", "外面下雨了。", "Wàimiàn xià yǔ le.", "It is raining outside.", "Verb for falling weather (下雨), descending (下山, 下车), and 'next' before time units (下个星期)."],
      ["拿", "ná", "na2", "to hold; to take", "Verb", "请拿这本书。", "Qǐng ná zhè běn shū.", "Please take this book.", "Physical action of picking up, holding, or fetching an object (拿书, 拿包)."],
      ["放", "fàng", "fang4", "to put; to place", "Verb", "请放桌子上面。", "Qǐng fàng zhuōzi shàngmiàn.", "Please put it on the desk.", "Often followed by 在 + Place (放在桌子上面 = put it on the desk)."],
      ["告诉", "gàosu", "gao4su5", "to tell; to inform", "Verb", "请告诉我你的名字。", "Qǐng gàosu wǒ nǐ de míngzi.", "Please tell me your name.", "Double-object verb: 告诉 + Person + Information (告诉我 + fact). Second syllable neutral tone."],
      ["懂", "dǒng", "dong3", "to understand", "Verb", "我听懂了。", "Wǒ tīngdǒng le.", "I understood what I heard.", "Result complement pattern: Verb + 懂 (听懂 = understand by listening, 看懂 = understand by reading)."],
      ["冷", "lěng", "leng3", "cold", "Adjective", "今天有风，很冷。", "Jīntiān yǒu fēng, hěn lěng.", "It's windy and very cold today.", "Spaced from 热 (Unit 8) and 暖和 (Unit 14). Ice radical (冫) on the left."]
    ],

    // ================= UNIT 12 (Words 221–240): Routine, Transit II & Directions II =================
    [
      ["工作", "gōngzuò", "gong1zuo4", "work; job; to work", "Verb", "他很喜欢他的工作。", "Tā hěn xǐhuan tā de gōngzuò.", "He likes his job very much.", "Works as both verb (在公司工作) and noun (我的工作)."],
      ["卖", "mài", "mai4", "to sell", "Verb", "这个商店卖老书。", "Zhè ge shāngdiàn mài lǎo shū.", "This shop sells old books.", "Spaced 6 units from 买 (to buy, Unit 6). Extra 十 on top signals 'selling out'."],
      ["睡觉", "shuìjiào", "shui4jiao4", "to go to sleep; to sleep", "Verb", "十一点了，去睡觉吧。", "Shíyī diǎn le, qù shuìjiào ba.", "It's 11 o'clock, go to sleep.", "Separable verb-object: does NOT take an extra object (just 去睡觉)."],
      ["起床", "qǐchuáng", "qi3chuang2", "to get up (out of bed)", "Verb", "我早上七点起床。", "Wǒ zǎoshang qī diǎn qǐchuáng.", "I get up at 7 AM.", "Time goes BEFORE the verb: 早上七点起床. Compound: 起 (rise) + 床 (bed)."],
      ["洗", "xǐ", "xi3", "to wash", "Verb", "我洗了两个苹果。", "Wǒ xǐ le liǎng ge píngguǒ.", "I washed two apples.", "Takes the washed item directly (洗苹果). Water radical (氵) on the left."],
      ["穿", "chuān", "chuan1", "to wear (clothes/shoes)", "Verb", "今天很冷，多穿点吧。", "Jīntiān hěn lěng, duō chuān diǎn ba.", "It's cold today, wear a bit more.", "Used for garments and footwear (clothes, pants, shoes)."],
      ["帮助", "bāngzhù", "bang1zhu4", "to help; assistance", "Verb", "谢谢你的帮助。", "Xièxie nǐ de bāngzhù.", "Thank you for your help.", "Used as both verb (帮助朋友) and noun (你的帮助)."],
      ["记得", "jìde", "ji4de5", "to remember", "Verb", "我还记得那个地方。", "Wǒ hái jìde nà ge dìfang.", "I still remember that place.", "Negated with 不 (不记得). Spaced from 忘 (Unit 14)."],
      ["机场", "jīchǎng", "ji1chang3", "airport", "Place", "我们坐出租车去机场。", "Wǒmen zuò chūzūchē qù jīchǎng.", "Let's take a taxi to the airport.", "Compound: 机 (airplane) + 场 (open field)."],
      ["火车站", "huǒchēzhàn", "huo3che1zhan4", "train station", "Place", "火车站很近。", "Huǒchēzhàn hěn jìn.", "The train station is very close.", "Compound: 火车 (train) + 站 (station)."],
      ["公司", "gōngsī", "gong1si1", "company", "Place", "他在大公司工作。", "Tā zài dà gōngsī gōngzuò.", "He works at a big company.", "Location frame: 在 + 公司 + 工作."],
      ["电影院", "diànyǐngyuàn", "dian4ying3yuan4", "movie theater; cinema", "Place", "晚上我们去电影院吧。", "Wǎnshang wǒmen qù diànyǐngyuàn ba.", "Let's go to the cinema tonight.", "Compound: 电影 (movie) + 院 (hall)."],
      ["飞机", "fēijī", "fei1ji1", "airplane", "Noun", "明天我坐飞机去北京。", "Míngtiān wǒ zuò fēijī qù Běijīng.", "Tomorrow I fly to Beijing.", "Used after 坐 (坐飞机去… = fly to…). Compound: 飞 (fly) + 机 (machine)."],
      ["船", "chuán", "chuan2", "boat; ship", "Noun", "水上面有小船。", "Shuǐ shàngmiàn yǒu xiǎo chuán.", "There is a small boat on the water.", "Also used with 坐 (坐船 = go by boat). Boat radical (舟) on the left."],
      ["近", "jìn", "jin4", "near; close", "Adjective", "公园很近，我们走去吧。", "Gōngyuán hěn jìn, wǒmen zǒu qù ba.", "The park is close, let's walk there.", "Spaced from 远 (Unit 10). Link with 很/不 (很近, 不近)."],
      ["西", "xī", "xi1", "west", "Place", "西山很近。", "Xī shān hěn jìn.", "The western mountain is very close.", "Compass direction; spaced from 东 (Unit 10). Modifies nouns directly (西山, 西门)."],
      ["北", "běi", "bei3", "north", "Place", "北山路很长。", "Běi shān lù hěn cháng.", "The north mountain road is very long.", "Compass direction; spaced from 南 (Unit 10). Also appears in 北京."],
      ["右边", "yòubiān", "you4bian1", "right side", "Place", "电影院在右边。", "Diànyǐngyuàn zài yòubiān.", "The cinema is on the right.", "Spaced from 左边 (Unit 10). Goes after 在 or after a reference noun (学校右边)."],
      ["多", "duō", "duo1", "many; much; more", "Adjective", "图书馆里面书很多。", "Túshūguǎn lǐmiàn shū hěn duō.", "There are many books in the library.", "Grammar rule: 多 needs 很 before a noun (很多书, not 多书). Before a verb = 'more' (多喝水). Spaced from 少 (Unit 14)."],
      ["长", "cháng", "chang2", "long", "Adjective", "这个路很长。", "Zhè ge lù hěn cháng.", "This road is very long.", "Describes physical length or time duration. Spaced from 短 (Unit 14)."]
    ],

    // ================= UNIT 13 (Words 241–260): Objects II, Modals & Colors I =================
    [
      ["电脑", "diànnǎo", "dian4nao3", "computer", "Noun", "我有新电脑。", "Wǒ yǒu xīn diànnǎo.", "I have a new computer.", "Literally 'electric brain' (电 + 脑)."],
      ["电视", "diànshì", "dian4shi4", "television", "Noun", "爸爸在看电视。", "Bàba zài kàn diànshì.", "Dad is watching TV.", "Pairs with 看 (看电视). Compound: 电 (electric) + 视 (view)."],
      ["照片", "zhàopiàn", "zhao4pian4", "photograph; photo", "Noun", "这是老照片。", "Zhè shì lǎo zhàopiàn.", "This is an old photo.", "Pairs with 看 (看照片)."],
      ["衣服", "yīfu", "yi1fu5", "clothes; clothing", "Noun", "我买了新衣服。", "Wǒ mǎi le xīn yīfu.", "I bought new clothes.", "Direct object of 穿 (穿衣服) and 买 (买衣服). Second syllable neutral tone."],
      ["鞋", "xié", "xie2", "shoe", "Noun", "他穿了白鞋。", "Tā chuān le bái xié.", "He wore white shoes.", "Pairs with 穿 (穿鞋). Leather radical (革) on the left."],
      ["钥匙", "yàoshi", "yao4shi5", "key", "Noun", "我的钥匙在哪里？", "Wǒ de yàoshi zài nǎlǐ?", "Where is my key?", "Second syllable neutral tone. Metal radical (钅) in 钥."],
      ["伞", "sǎn", "san3", "umbrella", "Noun", "下雨了，我有伞。", "Xià yǔ le, wǒ yǒu sǎn.", "It's raining, I have an umbrella.", "Pairs with 拿 (拿伞). Pictograph shaped like an open umbrella."],
      ["男", "nán", "nan2", "male; man", "Adjective", "那个男学生很高。", "Nà ge nán xuésheng hěn gāo.", "That male student is very tall.", "Modifies people nouns directly without 的 (男学生, 男老师). Spaced from 女 (Unit 15)."],
      ["客人", "kèrén", "ke4ren2", "guest; customer", "Noun", "家里面来了客人。", "Jiā lǐmiàn lái le kèrén.", "A guest arrived at home.", "Word order note: Place + 来/有 + Person introduces someone newly arriving. Compound: 客 (guest) + 人."],
      ["中间", "zhōngjiān", "zhong1jian1", "middle; between", "Place", "我坐在中间。", "Wǒ zuò zài zhōngjiān.", "I sit in the middle.", "Pattern: A 和 B 中间 = between A and B."],
      ["白", "bái", "bai2", "white", "Adjective", "这个纸很白。", "Zhè ge zhǐ hěn bái.", "This paper is very white.", "Single-syllable color attaches directly to nouns (白纸, 白鞋). Spaced from 黑 (Unit 15)."],
      ["蓝", "lán", "lan2", "blue", "Adjective", "她喜欢穿蓝衣服。", "Tā xǐhuan chuān lán yīfu.", "She likes wearing blue clothes.", "Attaches directly before nouns (蓝衣服). Grass radical (艹) — indigo plant."],
      ["希望", "xīwàng", "xi1wang4", "to hope; hope", "Verb", "我希望明天不下雨。", "Wǒ xīwàng míngtiān bù xià yǔ.", "I hope it doesn't rain tomorrow.", "Takes a full wish clause directly (希望 + Clause)."],
      ["相信", "xiāngxìn", "xiang1xin4", "to believe; to trust", "Verb", "我相信你。", "Wǒ xiāngxìn nǐ.", "I trust you.", "Takes a person (相信你) or statement directly. Compound: 相 (mutual) + 信 (trust)."],
      ["让", "ràng", "rang4", "to let; to allow; to make", "Verb", "让我看看。", "Ràng wǒ kànkan.", "Let me take a look.", "Pivotal frame: Subject + 让 + Person + Verb (让我看 = let me look)."],
      ["应该", "yīnggāi", "ying1gai1", "should; ought to", "Modal", "我们应该回家了。", "Wǒmen yīnggāi huí jiā le.", "We should go home now.", "Modal before main verb for advice or reasonable expectation. Negated with 不应该."],
      ["必须", "bìxū", "bi4xu1", "must; have to", "Modal", "我们必须找他。", "Wǒmen bìxū zhǎo tā.", "We must look for him.", "Strong necessity modal placed directly before the verb (必须 + Verb)."],
      ["高", "gāo", "gao1", "tall; high", "Adjective", "那个山很高。", "Nà ge shān hěn gāo.", "That mountain is very tall.", "Used for both people's height and mountains/buildings. Spaced from 矮 (Unit 15)."],
      ["难", "nán", "nan2", "difficult; hard", "Adjective", "这本书不难。", "Zhè běn shū bù nán.", "This book isn't hard.", "Spaced from 容易 (Unit 15). Before a verb = 'hard to…' (难写, 难读)."],
      ["辣", "là", "la4", "spicy; hot", "Adjective", "我不怕辣。", "Wǒ bù pà là.", "I am not afraid of spicy food.", "Spicy flavor only (compare 热 for temperature in Unit 8, 甜 in Unit 8)."]
    ],

    // ================= UNIT 14 (Words 261–280): Nature I, Accessories & Colors II =================
    [
      ["天", "tiān", "tian1", "sky; day; weather", "Noun", "今天天很蓝。", "Jīntiān tiān hěn lán.", "The sky is very blue today.", "Takes no measure word when counting days (一天, 两天, 三天)."],
      ["太阳", "tàiyáng", "tai4yang2", "sun", "Noun", "太阳出来了。", "Tàiyáng chūlái le.", "The sun came out.", "Pairs with 出来 (rise/come out) and 下去 (set)."],
      ["花", "huā", "hua1", "flower; to spend", "Noun", "公园里面有很多红花。", "Gōngyuán lǐmiàn yǒu hěn duō hóng huā.", "There are many red flowers in the park.", "Noun = flower; as a verb = to spend money or time (花钱)."],
      ["猫", "māo", "mao1", "cat", "Noun", "学校里面有白猫。", "Xuéxiào lǐmiàn yǒu bái māo.", "There is a white cat at school.", "Animal radical (犭) + 苗 (sounds like 'meow')."],
      ["狗", "gǒu", "gou3", "dog", "Noun", "那个小狗很胖。", "Nà ge xiǎo gǒu hěn pàng.", "That little dog is plump.", "Animal radical (犭) on the left; pair with 小 for 'puppy / little dog'."],
      ["红", "hóng", "hong2", "red", "Adjective", "我喜欢红苹果。", "Wǒ xǐhuan hóng píngguǒ.", "I like red apples.", "Attaches directly before nouns (红花, 红苹果). Spaced from 绿 (Unit 15)."],
      ["黄", "huáng", "huang2", "yellow", "Adjective", "她买了黄帽子。", "Tā mǎi le huáng màozi.", "She bought a yellow hat.", "Attaches directly before nouns (黄帽子, 黄猫)."],
      ["裤子", "kùzi", "ku4zi5", "trousers; pants", "Noun", "我买了新裤子。", "Wǒ mǎi le xīn kùzi.", "I bought new pants.", "Pairs with 穿 (穿裤子). Clothing radical (衤); second syllable neutral tone."],
      ["帽子", "màozi", "mao4zi5", "hat; cap", "Noun", "桌子上面有白帽子。", "Zhuōzi shàngmiàn yǒu bái màozi.", "There is a white hat on the table.", "Second syllable is neutral tone. Cloth radical (巾) on the left."],
      ["眼镜", "yǎnjìng", "yan3jing4", "eyeglasses", "Noun", "老师有眼镜。", "Lǎoshī yǒu yǎnjìng.", "The teacher has glasses.", "Note 4th tone on 镜 (jìng) — distinguishes 'glasses' from 眼睛 (eyes, Unit 15)."],
      ["手表", "shǒubiǎo", "shou3biao3", "wristwatch", "Noun", "我买了新手表。", "Wǒ mǎi le xīn shǒubiǎo.", "I bought a new wristwatch.", "Compound: 手 (hand/wrist) + 表 (watch)."],
      ["杯子", "bēizi", "bei1zi5", "cup; glass", "Noun", "杯子里面有热茶。", "Bēizi lǐmiàn yǒu rè chá.", "There is hot tea in the cup.", "Follow with 里面 for contents (杯子里面). Second syllable neutral tone."],
      ["玩", "wán", "wan2", "to play; to have fun", "Verb", "星期六去公园玩吧。", "Xīngqī liù qù gōngyuán wán ba.", "Let's hang out at the park on Saturday.", "Serial verb frame: 去 + Place + 玩 (used for both kids playing and adults hanging out)."],
      ["唱", "chàng", "chang4", "to sing", "Verb", "妹妹很喜欢唱。", "Mèimei hěn xǐhuan chàng.", "Younger sister loves to sing.", "Mouth radical (口) on the left."],
      ["忘", "wàng", "wang4", "to forget", "Verb", "我忘了拿伞。", "Wǒ wàng le ná sǎn.", "I forgot to take my umbrella.", "Almost always followed by 了 for a forgotten action (忘了 + Verb). Spaced from 记得 (Unit 12)."],
      ["少", "shǎo", "shao3", "few; little; less", "Adjective", "这里人很少。", "Zhèlǐ rén hěn shǎo.", "There are very few people here.", "Before a verb = 'less' (少吃, 少说). Spaced from 多 (Unit 12)."],
      ["短", "duǎn", "duan3", "short (length/time)", "Adjective", "这个路很短。", "Zhè ge lù hěn duǎn.", "This road is very short.", "Length or duration ONLY (use 矮 in Unit 15 for height). Spaced from 长 (Unit 12)."],
      ["胖", "pàng", "pang4", "plump; chubby", "Adjective", "那个黄猫很胖。", "Nà ge huáng māo hěn pàng.", "That yellow cat is plump.", "Spaced from 瘦 (Unit 15). Body radical (月) on the left."],
      ["暖和", "nuǎnhuo", "nuan3huo5", "warm; cozy", "Adjective", "房间里面很暖和。", "Fángjiān lǐmiàn hěn nuǎnhuo.", "It is warm inside the room.", "Spaced from 冷 (Unit 11). Second syllable neutral tone."],
      ["忙", "máng", "mang2", "busy", "Adjective", "今天你忙吗？", "Jīntiān nǐ máng ma?", "Are you busy today?", "Adjective (not verb): link with 很/不 (很忙, 不忙), never 是. Spaced from 累 (Unit 15)."]
    ],

    // ================= UNIT 15 (Words 281–300): Nature II, Traits & Colors III =================
    [
      ["月亮", "yuèliang", "yue4liang5", "moon", "Noun", "今天晚上月亮很漂亮。", "Jīntiān wǎnshang yuèliang hěn piàoliang.", "Tonight the moon is very pretty.", "Compound: 月 (moon) + 亮 (bright, neutral tone)."],
      ["星星", "xīngxing", "xing1xing5", "star; stars", "Noun", "天上面有很多星星。", "Tiān shàngmiàn yǒu hěn duō xīngxing.", "There are many stars in the sky.", "Reduplicated noun; second syllable is neutral tone."],
      ["树", "shù", "shu4", "tree", "Noun", "树下面很暖和。", "Shù xiàmiàn hěn nuǎnhuo.", "It is warm under the tree.", "Follow with 下面/上面 for positions (树下面). Wood radical (木) on the left."],
      ["鸟", "niǎo", "niao3", "bird", "Noun", "树上面有小鸟。", "Shù shàngmiàn yǒu xiǎo niǎo.", "There are little birds in the tree.", "Pictograph of a perched bird with a dot for its eye."],
      ["鱼", "yú", "yu2", "fish", "Noun", "水里面有很多红鱼。", "Shuǐ lǐmiàn yǒu hěn duō hóng yú.", "There are many red fish in the water.", "Used for both living fish and fish as food (吃鱼)."],
      ["黑", "hēi", "hei1", "black; dark", "Adjective", "天黑了，快回家吧。", "Tiān hēi le, kuài huí jiā ba.", "It's dark, hurry home.", "Spaced from 白 (Unit 13). Pairs with 天 + 了 for nightfall (天黑了)."],
      ["绿", "lǜ", "lv4", "green", "Adjective", "公园里面的树都绿了。", "Gōngyuán lǐmiàn de shù dōu lǜ le.", "All the trees in the park turned green.", "Adjective + 了 signals a change of state ('turned green'). Spaced from 红 (Unit 14)."],
      ["女", "nǚ", "nv3", "female; woman", "Adjective", "那个女老师很聪明。", "Nà ge nǚ lǎoshī hěn cōngming.", "That female teacher is very smart.", "Modifies people nouns directly without 的 (女老师, 女朋友). Spaced from 男 (Unit 13)."],
      ["眼睛", "yǎnjing", "yan3jing5", "eye; eyes", "Noun", "她的眼睛很漂亮。", "Tā de yǎnjing hěn piàoliang.", "Her eyes are very pretty.", "Neutral tone on 睛 (compare 眼镜 yǎnjìng, eyeglasses in Unit 14)."],
      ["手", "shǒu", "shou3", "hand", "Noun", "我洗了手。", "Wǒ xǐ le shǒu.", "I washed my hands.", "Core body-part noun; also root of 手机 and 手表."],
      ["矮", "ǎi", "ai3", "short (height)", "Adjective", "小树还很矮。", "Xiǎo shù hái hěn ǎi.", "The young tree is still short.", "Height ONLY (compare 短 for length in Unit 14). Spaced from 高 (Unit 13)."],
      ["瘦", "shòu", "shou4", "thin; slim", "Adjective", "他很高也很瘦。", "Tā hěn gāo yě hěn shòu.", "He is tall and slim.", "Parallel trait pattern: 很 [Adj 1] 也很 [Adj 2]. Spaced from 胖 (Unit 14)."],
      ["累", "lèi", "lei4", "tired", "Adjective", "走了三个小时，我累了。", "Zǒu le sān ge xiǎoshí, wǒ lèi le.", "Walked for three hours, I'm tired.", "Adjective + 了 expresses becoming tired (我累了). Spaced from 忙 (Unit 14)."],
      ["容易", "róngyì", "rong2yi4", "easy", "Adjective", "这本书很容易读。", "Zhè běn shū hěn róngyì dú.", "This book is very easy to read.", "Pattern: 容易 + Verb = 'easy to [verb]' (容易读, 容易写). Spaced from 难 (Unit 13)."],
      ["漂亮", "piàoliang", "piao4liang5", "pretty; beautiful", "Adjective", "公园里面的花真漂亮！", "Gōngyuán lǐmiàn de huā zhēn piàoliang!", "The flowers in the park are truly pretty!", "Two-syllable adjective: needs 的 before a noun (漂亮的花). Second syllable neutral tone."],
      ["帅", "shuài", "shuai4", "handsome; cool", "Adjective", "哥哥穿黑衣服很帅。", "Gēge chuān hēi yīfu hěn shuài.", "Older brother looks cool in black clothes.", "Describes handsome appearance or cool style."],
      ["聪明", "cōngming", "cong1ming5", "clever; smart", "Adjective", "她是一个聪明的学生。", "Tā shì yī ge cōngming de xuésheng.", "She is a clever student.", "Two-syllable adjective: use 的 before a noun (聪明的学生). Second syllable neutral tone."],
      ["认真", "rènzhēn", "ren4zhen1", "earnest; serious; diligent", "Adjective", "他学习非常认真。", "Tā xuéxí fēicháng rènzhēn.", "He studies very earnestly.", "Can describe a person (很认真) or how an action is done (学习非常认真)."],
      ["结束", "jiéshù", "jie2shu4", "to end; to finish", "Verb", "今天的工作结束了。", "Jīntiān de gōngzuò jiéshù le.", "Today's work is finished.", "Often paired with 了 (结束了 = is over). Spaced from 开始 (Unit 10)."],
      ["跳", "tiào", "tiao4", "to jump; to dance", "Verb", "小猫跳上桌子了。", "Xiǎo māo tiào shàng zhuōzi le.", "The kitten jumped onto the table.", "Directional complement pattern: 跳 + 上/下 (跳上桌子 = jumped onto the table)."]
    ]
  ];

  window.HSKData.vocab.hsk1 = buildUnits(RAW_HSK1);
})();
