/* ==========================================================================
   HSK 1 Serialized Genre Stories — 4 Books × Chapters 1–5 (20 Stories)
   Strictly cumulative pre-tokenized arrays:
     Ch. 1 = Words 1–20  | Ch. 2 = Words 1–40 | Ch. 3 = Words 1–60
     Ch. 4 = Words 1–80  | Ch. 5 = Words 1–100
   ========================================================================== */
(function () {
  window.HSKData = window.HSKData || {};
  window.HSKData.stories = window.HSKData.stories || {};

  function paras(lines) {
    return lines.map(function (line) {
      return line.trim().split(/\s+/);
    });
  }

  window.HSKData.stories.hsk1 = [
    // ========================================================================
    // BOOK 1: ROMANCE (言情) — Recurring Cast: 林安 (Lin An) & 苏梅 (Su Mei)
    // ========================================================================
    {
      id: "romance",
      genreEn: "Romance",
      genreZh: "言情",
      icon: "heart",
      bookTitleZh: "秋雨初见",
      bookTitleEn: "Beneath the Autumn Rain",
      premise: "Follow Lin An and Su Mei from a quiet first glance to a rainy promise.",
      chapters: [
        {
          chapter: 1,
          requiredUnit: 1,
          titleZh: "第一章：初见",
          titleEn: "Chapter 1: First Meeting",
          properNames: {
            "林安": { pinyin: "Lín Ān", english: "Lin An (protagonist)" },
            "苏梅": { pinyin: "Sū Méi", english: "Su Mei (protagonist)" }
          },
          paragraphs: paras([
            "林安 看 她 。 这 人 是 谁 ？",
            "苏梅 看 林安 ， 不 说 什么 。",
            "林安 说 ： “ 你 好 ！ 我 是 林安 ， 我 是 学生 。 你 是 老师 ？ ”",
            "苏梅 说 ： “ 你 好 ！ 我 不 是 老师 ， 我 是 学生 。 我 是 苏梅 。 ”",
            "林安 看 这 ， 说 ： “ 请 看 ！ 这 是 什么 ？ 这 是 你 的 ？ ”",
            "苏梅 看 这 ， 说 ： “ 不 ， 这 不 是 我 的 。 我 没 有 这 。 ”",
            "林安 说 ： “ 这 是 谁 的 ？ 是 你 朋友 的 ？ ”",
            "苏梅 说 ： “ 我 没 有 朋友 。 这 是 老师 的 ！ ”",
            "林安 说 ： “ 请 ！ 我 是 你 的 朋友 ， 好 ？ ”",
            "苏梅 看 林安 ， 说 ： “ 好 ！ 林安 ， 你 是 好 人 ， 你 是 我 的 好 朋友 ！ ”"
          ])
        },
        {
          chapter: 2,
          requiredUnit: 2,
          titleZh: "第二章：好朋友",
          titleEn: "Chapter 2: Good Friends",
          properNames: {
            "林安": { pinyin: "Lín Ān", english: "Lin An" },
            "苏梅": { pinyin: "Sū Méi", english: "Su Mei" }
          },
          paragraphs: paras([
            "林安 来 ！ 他 看 苏梅 在 那 ， 说 ： “ 你 好 ， 苏梅 ！ 你 好 吗 ？ ”",
            "苏梅 很 高兴 ， 说 ： “ 你 好 ， 林安 ！ 我 很 好 ， 你 呢 ？ ”",
            "林安 说 ： “ 我 也 很 好 。 你 也 是 这 的 学生 吗 ？ ”",
            "苏梅 说 ： “ 是 的 ！ 我 是 学生 ， 你 也 是 吗 ？ ”",
            "林安 很 高兴 ， 说 ： “ 我们 都 是 学生 ， 我们 是 同学 ！ ”",
            "苏梅 看 林安 ， 说 ： “ 对不起 ， 我 叫 不 好 你 的 名字 。 ”",
            "林安 说 ： “ 没关系 ！ 我 叫 林安 。 我 很 喜欢 你 的 名字 ， 苏梅 是 很 好 的 名字 。 ”",
            "苏梅 说 ： “ 谢谢 你 ， 林安 ！ 你 是 很 好 的 朋友 。 ”",
            "老师 来 ！ 苏梅 说 ： “ 老师 来 ！ 林安 ， 我们 去 吧 ！ 再见 ！ ”",
            "林安 说 ： “ 再见 ， 苏梅 ！ 我们 都 很 高兴 ， 我们 是 好 朋友 ！ ”"
          ])
        },
        {
          chapter: 3,
          requiredUnit: 3,
          titleZh: "第三章：门前的书",
          titleEn: "Chapter 3: The Book by the Gate",
          properNames: {
            "林安": { pinyin: "Lín Ān", english: "Lin An" },
            "苏梅": { pinyin: "Sū Méi", english: "Su Mei" }
          },
          paragraphs: paras([
            "苏梅 在 学校 的 门 前面 。 她 很 不 高兴 ， 她 在 找 什么 东西 。",
            "林安 走 来 ， 说 ： “ 苏梅 ， 你 在 这里 找 什么 呢 ？ ”",
            "苏梅 说 ： “ 我 的 书 不 在 这里 了 ！ 你 看 我 的 书 在 哪里 吗 ？ ”",
            "林安 说 ： “ 没关系 ， 我 找 ！ 学校 里面 有 吗 ？ ”",
            "苏梅 说 ： “ 里面 不 在 ， 外面 也 不 在 。 我 很 喜欢 那 书 。 ”",
            "林安 去 门 后面 看 ， 也 去 路 前面 找 。 路 那里 有 水 ， 水 后面 有 书 ！",
            "林安 走 回 学校 门 前面 ， 说 ： “ 苏梅 ， 请 看 ！ 这 是 你 的 书 吗 ？ ”",
            "苏梅 很 高兴 ， 说 ： “ 是 我 的 书 ！ 谢谢 你 ， 林安 ！ 你 在 哪里 找 的 ？ ”",
            "林安 说 ： “ 在 那 路 的 后面 。 这 地方 很 好 ， 书 都 很 好 。 ”",
            "苏梅 说 ： “ 林安 ， 你 是 我 很 好 的 朋友 。 我们 回 家 吧 ？ ”",
            "林安 说 ： “ 好 ！ 我 走 前面 ， 我们 回 家 吧 。 ”"
          ])
        },
        {
          chapter: 4,
          requiredUnit: 4,
          titleZh: "第四章：书里的名字",
          titleEn: "Chapter 4: A Name in the Book",
          properNames: {
            "林安": { pinyin: "Lín Ān", english: "Lin An" },
            "苏梅": { pinyin: "Sū Méi", english: "Su Mei" }
          },
          paragraphs: paras([
            "苏梅 在 学校 读 书 。 她 有 三 本 书 ， 她 在 看 一 本 书 。",
            "书 里面 有 一 个 名字 ： 林安 。 苏梅 想 ， 这 是 林安 写 的 吗 ？",
            "林安 走 来 ， 说 ： “ 你 好 ， 苏梅 ！ 你 在 读 什么 书 呢 ？ ”",
            "苏梅 说 ： “ 我 在 读 你 找 回 的 那 本 书 。 你 写 了 你 的 名字 吗 ？ ”",
            "林安 说 ： “ 对不起 ！ 我 写 了 一 个 名字 。 我 想 学习 ， 也 想 看 你 。 ”",
            "苏梅 听 了 ， 很 高兴 。 她 说 ： “ 没关系 ， 我 很 喜欢 。 我 也 想 写 你 的 名字 ！ ”",
            "林安 说 ： “ 我 有 两 本 书 ， 想 读 ， 也 想 听 你 读 。 ”",
            "苏梅 说 ： “ 好 吧 ！ 我 也 有 两 本 书 ， 我们 有 四 本 书 了 ！ ”",
            "林安 说 ： “ 你 知道 吗 ？ 我 很 喜欢 在 学校 门 前面 看 书 。 我们 两 个 人 去 学习 吧 ！ ”",
            "苏梅 说 ： “ 好 ！ 我 要 去 ！ 再见 ， 林安 ！ ”"
          ])
        },
        {
          chapter: 5,
          requiredUnit: 5,
          titleZh: "第五章：雨中的笑",
          titleEn: "Chapter 5: A Smile in the Rain",
          properNames: {
            "林安": { pinyin: "Lín Ān", english: "Lin An" },
            "苏梅": { pinyin: "Sū Méi", english: "Su Mei" }
          },
          paragraphs: paras([
            "今天 早上 ， 外面 有 风 ， 也 有 雨 。 学校 门 前面 没 人 了 。",
            "但是 苏梅 在 那里 等 。 她 想 ： “ 雨 在 外面 ， 林安 会 来 吗 ？ ”",
            "林安 在 路 前面 走 来 。 因为 他 知道 苏梅 在 等 他 ， 所以 他 来 了 。",
            "林安 来 了 ！ 苏梅 看 了 他 ， 笑 了 。 她 说 ： “ 为什么 你 来 了 ？ 外面 有 风 和 雨 ！ ”",
            "林安 也 笑 了 ， 说 ： “ 因为 我 想 看 你 ， 也 想 和 你 一起 学习 ， 所以 我 来 了 。 ”",
            "林安 有 两 本 书 。 他 说 ： “ 这 两 本 书 ， 一 本 是 我 的 ， 一 本 是 你 的 ！ ”",
            "苏梅 很 高兴 ， 说 ： “ 谢谢 你 ！ 但是 这 书 怎么 没 有 水 ？ ”",
            "林安 笑 了 ， 说 ： “ 因为 我 看 好 了 ， 里面 没 有 水 。 ”",
            "苏梅 看 了 林安 ， 说 ： “ 林安 ， 我 很 喜欢 和 你 一起 学习 ， 也 爱 和 你 一起 走 。 ”",
            "林安 说 ： “ 我 也 喜欢 ！ 外面 有 雨 ， 我们 在 学校 里面 一起 读 书 吧 。 ”",
            "两 个 人 一起 笑 了 。 今天 外面 有 雨 ， 但是 林安 和 苏梅 很 高兴 。"
          ])
        }
      ]
    },

    // ========================================================================
    // BOOK 2: MANGA ADVENTURE (冒险) — Cast: 阿风, 小月, 黑影, 白老
    // ========================================================================
    {
      id: "adventure",
      genreEn: "Manga Adventure",
      genreZh: "冒险",
      icon: "compass",
      bookTitleZh: "青风少年",
      bookTitleEn: "Wind-Chaser Chronicles",
      premise: "A-Feng and Xiaoyue track the mysterious Black Shadow across ancient mountain roads.",
      chapters: [
        {
          chapter: 1,
          requiredUnit: 1,
          titleZh: "第一章：黑影",
          titleEn: "Chapter 1: Enter the Shadow",
          properNames: {
            "阿风": { pinyin: "Ā Fēng", english: "A-Feng (young hero)" },
            "小月": { pinyin: "Xiǎoyuè", english: "Xiaoyue (companion)" },
            "黑影": { pinyin: "Hēiyǐng", english: "Black Shadow (rival)" }
          },
          paragraphs: paras([
            "阿风 说 ： “ 小月 ， 请 看 ！ 这 人 是 谁 ？ ”",
            "小月 看 他 。 这 是 黑影 ！",
            "小月 说 ： “ 他 是 黑影 ！ 他 是 什么 人 ？ ”",
            "黑影 看 阿风 ， 看 小月 ， 不 说 什么 。",
            "阿风 说 ： “ 你 好 ！ 请 说 ， 你 是 谁 ？ 你 是 老师 的 朋友 ？ ”",
            "黑影 说 ： “ 我 不 是 你 的 朋友 ， 我 不 是 好 人 。 ”",
            "小月 看 黑影 ， 说 ： “ 阿风 ， 请 看 ！ 他 有 什么 ？ ”",
            "阿风 说 ： “ 这 是 老师 的 ！ 你 没 有 这 ！ 请 ！ ”",
            "黑影 不 说 什么 ， 看 阿风 ， 看 小月 。",
            "小月 说 ： “ 阿风 ， 我 是 你 的 朋友 ， 你 是 老师 的 学生 。 黑影 不 是 好 人 ！ ”"
          ])
        },
        {
          chapter: 2,
          requiredUnit: 2,
          titleZh: "第二章：白老老师",
          titleEn: "Chapter 2: Master Bai",
          properNames: {
            "阿风": { pinyin: "Ā Fēng", english: "A-Feng" },
            "小月": { pinyin: "Xiǎoyuè", english: "Xiaoyue" },
            "黑影": { pinyin: "Hēiyǐng", english: "Black Shadow" },
            "白老": { pinyin: "Bái Lǎo", english: "Elder Bai (mentor)" }
          },
          paragraphs: paras([
            "阿风 来 ， 小月 也 来 。 阿风 看 白老 在 那 。",
            "阿风 说 ： “ 老师 ， 你 好 ！ 黑影 来 ！ ”",
            "白老 说 ： “ 你 好 ， 阿风 ， 小月 ！ 你 好 吗 ？ 她 也 好 吗 ？ ”",
            "小月 说 ： “ 我们 都 很 好 ， 谢谢 老师 ！ 黑影 是 谁 ？ 他 叫 什么 名字 ？ ”",
            "白老 说 ： “ 他 也 是 我 的 学生 ， 是 很 好 的 人 。 ”",
            "阿风 说 ： “ 什么 ？ 黑影 是 老师 的 学生 吗 ？ 他 也 是 我们 的 同学 吗 ？ ”",
            "白老 说 ： “ 对不起 ， 我 不 说 。 他 不 在 这 ， 没关系 。 ”",
            "小月 说 ： “ 阿风 是 我 的 好 朋友 。 我们 都 是 老师 的 学生 ， 我们 都 去 吧 ！ ”",
            "白老 很 高兴 ， 说 ： “ 很 好 ！ 阿风 ， 小月 ， 谢谢 ！ ”",
            "阿风 说 ： “ 老师 ， 再见 ！ 我们 去 看 黑影 吧 ！ ”"
          ])
        },
        {
          chapter: 3,
          requiredUnit: 3,
          titleZh: "第三章：山路之门",
          titleEn: "Chapter 3: The Mountain Gate",
          properNames: {
            "阿风": { pinyin: "Ā Fēng", english: "A-Feng" },
            "小月": { pinyin: "Xiǎoyuè", english: "Xiaoyue" },
            "黑影": { pinyin: "Hēiyǐng", english: "Black Shadow" },
            "白老": { pinyin: "Bái Lǎo", english: "Elder Bai" }
          },
          paragraphs: paras([
            "阿风 ， 小月 在 山 路 前面 走 。 这 山 很 好 ， 路 前面 有 水 。",
            "小月 说 ： “ 阿风 ， 黑影 去 哪里 了 ？ ”",
            "阿风 看 山 前面 ， 说 ： “ 请 看 那里 ！ 山 里面 有 门 ！ ”",
            "阿风 走 去 门 前面 。 门 外面 有 东西 ！ 那 是 书 吗 ？ 是 白老 的 东西 ！",
            "小月 说 ： “ 门 里面 有 人 吗 ？ 黑影 在 里面 吗 ？ ”",
            "门 后面 有 人 走 来 。 是 黑影 ！",
            "黑影 说 ： “ 你 走 吧 ！ 她 也 走 吧 ！ 这 地方 不 是 家 ！ ”",
            "阿风 说 ： “ 不 ！ 你 有 白老 的 书 ！ 我们 来 找 书 ！ ”",
            "黑影 说 ： “ 书 不 在 这里 ， 书 在 山 后面 的 地方 。 ”",
            "黑影 走 回 山 后面 了 。 小月 说 ： “ 阿风 ， 我们 走 吧 ！ 我们 去 找 回 白老 的 书 ！ ”"
          ])
        },
        {
          chapter: 4,
          requiredUnit: 4,
          titleZh: "第四章：三本古书",
          titleEn: "Chapter 4: Three Ancient Books",
          properNames: {
            "阿风": { pinyin: "Ā Fēng", english: "A-Feng" },
            "小月": { pinyin: "Xiǎoyuè", english: "Xiaoyue" },
            "黑影": { pinyin: "Hēiyǐng", english: "Black Shadow" },
            "白老": { pinyin: "Bái Lǎo", english: "Elder Bai" }
          },
          paragraphs: paras([
            "阿风 ， 小月 走 去 山 后面 的 门 外面 。",
            "小月 说 ： “ 请 听 ！ 里面 有 人 在 读 书 ！ ”",
            "阿风 听 了 ， 说 ： “ 是 黑影 ！ 他 在 读 什么 书 ？ ”",
            "门 里面 有 三 本 书 。 两 本 书 是 白老 写 的 ， 一 本 是 黑影 写 的 。",
            "黑影 在 里面 说 ： “ 我 想 学习 这 三 本 书 ， 我 要 读 好 这 三 本 书 ！ ”",
            "阿风 走 去 门 里面 ， 说 ： “ 黑影 ！ 我们 知道 你 有 白老 的 两 本 书 ！ ”",
            "黑影 看 两 个 人 ， 说 ： “ 你 来 了 ， 她 也 来 了 ！ 我 要 回 去 找 老师 ！ ”",
            "小月 说 ： “ 是 吗 ？ 你 想 回 白老 那里 ？ ”",
            "黑影 说 ： “ 我 很 想 学习 ， 我 也 很 喜欢 白老 老师 。 我 读 不 好 这 三 本 书 。 ”",
            "阿风 说 ： “ 没关系 ！ 我们 三 个 人 在 这里 读 吧 ， 读 好 了 回 去 找 老师 ！ ”"
          ])
        },
        {
          chapter: 5,
          requiredUnit: 5,
          titleZh: "第五章：风雨同行",
          titleEn: "Chapter 5: Through Wind and Rain",
          properNames: {
            "阿风": { pinyin: "Ā Fēng", english: "A-Feng" },
            "小月": { pinyin: "Xiǎoyuè", english: "Xiaoyue" },
            "黑影": { pinyin: "Hēiyǐng", english: "Black Shadow" },
            "白老": { pinyin: "Bái Lǎo", english: "Elder Bai" }
          },
          paragraphs: paras([
            "今天 早上 ， 山 外面 有 风 和 雨 。 山 路 很 不 好 走 。",
            "小月 说 ： “ 外面 有 雨 ， 我们 怎么 回 山 前面 的 路 ？ ”",
            "阿风 笑 了 ， 说 ： “ 没关系 ！ 因为 我们 三 个 人 一起 走 ！ ”",
            "黑影 说 ： “ 对不起 ， 阿风 和 小月 。 因为 我 ， 所以 我们 在 风 和 雨 里面 走 。 ”",
            "小月 笑 了 ， 说 ： “ 没关系 ！ 你 现在 是 我们 的 好 朋友 了 ！ ”",
            "阿风 有 两 本 书 ， 黑影 有 一 本 书 。 三 个 人 在 风 和 雨 里面 一起 走 。",
            "白老 在 门 前面 等 。 他 看 三 个 人 一起 回 来 ， 很 高兴 ， 笑 了 。",
            "白老 说 ： “ 为什么 三 个 人 都 一起 来 了 ？ ”",
            "黑影 说 ： “ 老师 ， 对不起 ！ 这 三 本 书 回 来 了 ！ 我 回 来 和 阿风 、 小月 一起 学习 ！ ”",
            "阿风 说 ： “ 老师 ， 我们 爱 学习 ， 我们 现在 都 是 好 朋友 了 ！ ”",
            "白老 笑 了 ， 说 ： “ 很 好 ！ 今天 我们 都 很 高兴 ， 明天 早上 一起 学习 吧 ！ ”"
          ])
        }
      ]
    },

    // ========================================================================
    // BOOK 3: MYSTERY (悬疑) — Cast: 陈探 (Detective Chen), 周琳, 陆明
    // ========================================================================
    {
      id: "mystery",
      locked: true,
      genreEn: "Mystery",
      genreZh: "悬疑",
      icon: "magnifier",
      bookTitleZh: "旧门里的秘密",
      bookTitleEn: "The Secret Behind the Old Gate",
      premise: "Detective Chen and Zhou Lin unravel a quiet disappearance linked to Lu Ming.",
      chapters: [
        {
          chapter: 1,
          requiredUnit: 1,
          titleZh: "第一章：谁来了？",
          titleEn: "Chapter 1: Who Came?",
          properNames: {
            "陈探": { pinyin: "Chén Tàn", english: "Detective Chen" },
            "周琳": { pinyin: "Zhōu Lín", english: "Zhou Lin (assistant)" },
            "陆明": { pinyin: "Lù Míng", english: "Lu Ming (suspect)" }
          },
          paragraphs: paras([
            "陈探 来 了 。 周琳 在 这 。",
            "陈探 看 那 ， 说 ： “ 这 有 谁 来 了 ？ ”",
            "周琳 说 ： “ 我 看 他 来 了 。 ”",
            "陈探 说 ： “ 他 是 谁 ？ 他 叫 什么 ？ ”",
            "周琳 说 ： “ 他 叫 陆明 。 他 在 那 看 了 看 ， 不 说 什么 ， 去 了 。 ”",
            "陈探 看 这 ， 说 ： “ 这 是 什么 ？ 这 是 陆明 的 ？ ”",
            "周琳 看 了 那 ， 说 ： “ 不 ， 这 不 是 陆明 的 。 这 是 她 的 ！ ”",
            "陈探 说 ： “ 她 是 谁 ？ 她 在 那 ？ ”",
            "周琳 说 ： “ 她 不 在 这 了 。 她 去 了 ！ ”",
            "陈探 说 ： “ 我们 去 看 陆明 。 陆明 去 那 ， 我们 去 那 。 ”"
          ])
        },
        {
          chapter: 2,
          requiredUnit: 2,
          titleZh: "第二章：陌生的名字",
          titleEn: "Chapter 2: An Unfamiliar Name",
          properNames: {
            "陈探": { pinyin: "Chén Tàn", english: "Detective Chen" },
            "周琳": { pinyin: "Zhōu Lín", english: "Zhou Lin" },
            "陆明": { pinyin: "Lù Míng", english: "Lu Ming" }
          },
          paragraphs: paras([
            "陈探 来 了 ， 周琳 也 来 了 。 陈探 看 陆明 在 那 ， 说 ： “ 你好 ， 陆明 。 ”",
            "陆明 不 很 高兴 ， 说 ： “ 你好 。 你 是 谁 ？ 她 是 谁 ？ ”",
            "陈探 说 ： “ 我 叫 陈探 ， 她 是 我 的 朋友 周琳 。 ”",
            "周琳 说 ： “ 陆明 ， 你 是 这 的 老师 吗 ？ ”",
            "陆明 说 ： “ 不 ， 我 不 是 老师 ， 也 不 是 学生 。 ”",
            "陈探 说 ： “ 那 人 是 你 的 好 朋友 吗 ？ 她 叫 什么 名字 ？ ”",
            "陆明 看 了 看 周琳 ， 说 ： “ 对不起 ， 我 不 叫 她 的 名字 。 ”",
            "周琳 说 ： “ 你 喜欢 她 吗 ？ 你 也 是 她 的 同学 吗 ？ ”",
            "陆明 说 ： “ 没关系 ！ 她 很 好 。 再见 ！ ”",
            "陆明 去 了 。 陈探 说 ： “ 周琳 ， 他 不 说 名字 ， 这 人 很 不 好 说 。 ”"
          ])
        },
        {
          chapter: 3,
          requiredUnit: 3,
          titleZh: "第三章：门后的东西",
          titleEn: "Chapter 3: Something Behind the Door",
          properNames: {
            "陈探": { pinyin: "Chén Tàn", english: "Detective Chen" },
            "周琳": { pinyin: "Zhōu Lín", english: "Zhou Lin" },
            "陆明": { pinyin: "Lù Míng", english: "Lu Ming" }
          },
          paragraphs: paras([
            "陈探 ， 周琳 去 陆明 的 家 。 门 前面 不 有 人 ， 门 外面 很 好 看 。",
            "周琳 说 ： “ 陈探 ， 陆明 在 家 里面 吗 ？ ”",
            "陈探 说 ： “ 不 在 。 我 知道 他 去 哪里 了 ， 他 走 去 学校 后面 的 路 了 。 ”",
            "陈探 看 门 后面 。 门 后面 有 东西 ！ 是 书 ！",
            "周琳 说 ： “ 你 看 ！ 这 书 在 门 后面 ！ 这 是 谁 的 东西 ？ ”",
            "陈探 看 书 里面 ， 说 ： “ 这 是 学校 的 书 。 陆明 在 找 这 书 ！ ”",
            "周琳 说 ： “ 陆明 找 这 书 吗 ？ 这 地方 里面 有 什么 ？ ”",
            "陈探 说 ： “ 书 里面 有 地方 的 名字 ： 山 后面 的 水 门 。 ”",
            "周琳 说 ： “ 我们 去 那里 找 陆明 吗 ？ ”",
            "陈探 说 ： “ 去 ！ 我们 走 路 前面 ， 陆明 走 回 那里 了 ！ ”"
          ])
        },
        {
          chapter: 4,
          requiredUnit: 4,
          titleZh: "第四章：昨天的声音",
          titleEn: "Chapter 4: Yesterday's Voice",
          properNames: {
            "陈探": { pinyin: "Chén Tàn", english: "Detective Chen" },
            "周琳": { pinyin: "Zhōu Lín", english: "Zhou Lin" },
            "陆明": { pinyin: "Lù Míng", english: "Lu Ming" }
          },
          paragraphs: paras([
            "现在 是 晚上 。 陈探 ， 周琳 在 门 外面 听 。",
            "周琳 说 ： “ 陈探 ， 昨天 晚上 我 也 在 这里 。 我 听 了 两 个 人 说 ！ ”",
            "陈探 说 ： “ 昨天 晚上 什么 时候 ？ 你 听 了 什么 ？ ”",
            "周琳 说 ： “ 一 个 人 是 陆明 。 一 个 人 在 读 一 本 书 。 ”",
            "陈探 想 了 想 ， 说 ： “ 明天 早上 陆明 要 去 哪里 ？ ”",
            "周琳 说 ： “ 他 说 明天 早上 要 回 学校 ， 他 要 写 三 个 名字 。 ”",
            "陈探 说 ： “ 你 听 ！ 现在 里面 有 人 写 东西 ！ ”",
            "两 个 人 看 里面 。 陆明 在 里面 ， 他 有 两 本 书 。 他 在 读 ， 也 在 写 。",
            "陈探 说 ： “ 陆明 ！ 今天 晚上 你 在 这里 写 什么 ？ ”",
            "陆明 听 了 ， 看 门 外面 ， 说 ： “ 陈探 ， 你 知道 我 在 这里 吗 ？ ”"
          ])
        },
        {
          chapter: 5,
          requiredUnit: 5,
          titleZh: "第五章：雨夜真相",
          titleEn: "Chapter 5: Truth on a Rainy Night",
          properNames: {
            "陈探": { pinyin: "Chén Tàn", english: "Detective Chen" },
            "周琳": { pinyin: "Zhōu Lín", english: "Zhou Lin" },
            "陆明": { pinyin: "Lù Míng", english: "Lu Ming" }
          },
          paragraphs: paras([
            "外面 有 大 雨 和 风 。 门 里面 ， 陈探 、 周琳 和 陆明 三 个 人 在 一起 。",
            "陈探 说 ： “ 陆明 ， 为什么 你 昨天 晚上 来 这 老 地方 ？ ”",
            "陆明 怕 了 ， 说 ： “ 对不起 ！ 我 没 有 谁 的 东西 ！ ”",
            "周琳 说 ： “ 但是 你 有 这 两 本 老 书 。 为什么 你 不 说 ？ ”",
            "陆明 慢 慢 说 ： “ 因为 这 老 书 是 我 老师 的 。 老师 走 了 ， 所以 我 在 这里 等 老师 的 朋友 。 ”",
            "陈探 看 陆明 ， 说 ： “ 所以 你 写 了 名字 ， 想 给 她 ？ ”",
            "陆明 说 ： “ 是 的 ！ 我 怕 有 人 找 这 两 本 老 书 ， 所以 我 没 说 。 ”",
            "周琳 笑 了 ， 说 ： “ 陆明 ， 你 是 好 人 ！ 但是 为什么 你 走 很 快 ？ ”",
            "陆明 也 笑 了 ， 说 ： “ 因为 外面 雨 大 ， 我 想 快 回 去 找 书 。 ”",
            "陆明 给 陈探 一 本 老 书 ， 说 ： “ 谢谢 ！ 现在 我 不 怕 了 。 ”",
            "陈探 说 ： “ 没关系 ！ 雨 慢 了 ， 我们 三 个 人 一起 回 家 。 ”"
          ])
        }
      ]
    },

    // ========================================================================
    // BOOK 4: SCHOOL (校园) — Cast: 方宇 (Fang Yu), 何欣 (He Xin), 张文 (Teacher Zhang)
    // ========================================================================
    {
      id: "school",
      locked: true,
      genreEn: "School",
      genreZh: "校园",
      icon: "school",
      bookTitleZh: "三班的故事",
      bookTitleEn: "Stories of Class Three",
      premise: "Fang Yu, He Xin, and Teacher Zhang share laughs, lost books, and late study nights.",
      chapters: [
        {
          chapter: 1,
          requiredUnit: 1,
          titleZh: "第一章：我们来了",
          titleEn: "Chapter 1: Here We Are",
          properNames: {
            "方宇": { pinyin: "Fāng Yǔ", english: "Fang Yu (student)" },
            "何欣": { pinyin: "Hé Xīn", english: "He Xin (classmate)" },
            "张文": { pinyin: "Zhāng Wén", english: "Zhang Wen (teacher)" }
          },
          paragraphs: paras([
            "方宇 来 了 ！ 何欣 在 这 。",
            "方宇 说 ： “ 你 叫 什么 ？ ”",
            "何欣 看 方宇 ， 说 ： “ 我 叫 何欣 。 你 叫 什么 ？ ”",
            "方宇 说 ： “ 我 叫 方宇 。 我们 去 那 看 ！ ”",
            "那 有 谁 ？ 那 有 张文 。",
            "方宇 说 ： “ 他 是 谁 ？ 他 在 看 什么 ？ ”",
            "何欣 说 ： “ 他 叫 张文 。 他 在 看 我们 ！ ”",
            "张文 来 了 ， 说 ： “ 你 来 了 ！ 她 来 了 ！ 我 是 张文 。 ”",
            "方宇 说 ： “ 我 是 方宇 ， 她 是 何欣 。 ”",
            "张文 看 我们 ， 说 ： “ 来 ！ 这 是 我们 的 ！ ”"
          ])
        },
        {
          chapter: 2,
          requiredUnit: 2,
          titleZh: "第二章：新同学",
          titleEn: "Chapter 2: New Classmates",
          properNames: {
            "方宇": { pinyin: "Fāng Yǔ", english: "Fang Yu" },
            "何欣": { pinyin: "Hé Xīn", english: "He Xin" },
            "张文": { pinyin: "Zhāng Wén", english: "Teacher Zhang Wen" }
          },
          paragraphs: paras([
            "张文 说 ： “ 你好 ！ 我 是 老师 ， 我 叫 张文 。 ”",
            "方宇 、 何欣 都 说 ： “ 老师 你好 ！ ”",
            "张文 老师 很 高兴 ， 说 ： “ 我们 都 是 好 朋友 ， 同学 都 很 好 ！ ”",
            "方宇 看 何欣 ， 说 ： “ 你好 ， 何欣 ！ 你 高兴 吗 ？ ”",
            "何欣 说 ： “ 我 很 高兴 ！ 你 呢 ？ ”",
            "方宇 说 ： “ 我 也 很 高兴 ！ 对不起 ， 我 叫 不 好 老师 的 名字 。 ”",
            "何欣 说 ： “ 没关系 ！ 老师 叫 张文 。 他 是 很 好 的 老师 ， 我 很 喜欢 他 。 ”",
            "方宇 说 ： “ 谢谢 你 ， 何欣 ！ 我 很 喜欢 同学 ， 也 爱 这 的 人 。 ”",
            "张文 老师 说 ： “ 很 好 ！ 再见 ， 学生 ！ ”",
            "方宇 说 ： “ 老师 再见 ！ 何欣 再见 ！ ”"
          ])
        },
        {
          chapter: 3,
          requiredUnit: 3,
          titleZh: "第三章：在学校找书",
          titleEn: "Chapter 3: Finding the Lost Book",
          properNames: {
            "方宇": { pinyin: "Fāng Yǔ", english: "Fang Yu" },
            "何欣": { pinyin: "Hé Xīn", english: "He Xin" },
            "张文": { pinyin: "Zhāng Wén", english: "Teacher Zhang Wen" }
          },
          paragraphs: paras([
            "方宇 在 学校 里面 ， 他 很 不 高兴 。",
            "何欣 走 来 ， 说 ： “ 方宇 ， 你 不 高兴 吗 ？ 你 在 找 什么 ？ ”",
            "方宇 说 ： “ 我 的 书 不 在 这里 了 ！ 我 不 知道 书 在 哪里 。 ”",
            "何欣 说 ： “ 没关系 ！ 我们 找 ！ 书 在 学校 外面 吗 ？ ”",
            "方宇 、 何欣 走 去 门 前面 找 ， 也 去 门 后面 找 。 门 后面 不 在 。",
            "何欣 说 ： “ 你 走 回 家 的 路 那里 有 吗 ？ ”",
            "方宇 说 ： “ 我 不 回 家 ， 我 在 学校 水 那里 走 了 。 ”",
            "方宇 、 何欣 去 水 那里 看 。 张文 老师 在 那里 ！ 老师 有 方宇 的 书 ！",
            "张文 老师 说 ： “ 方宇 ， 这 是 你 的 书 吗 ？ 我 在 这 地方 找 了 。 ”",
            "方宇 很 高兴 ， 说 ： “ 是 我 的 书 ！ 谢谢 老师 ， 谢谢 何欣 ！ ”"
          ])
        },
        {
          chapter: 4,
          requiredUnit: 4,
          titleZh: "第四章：一起学习",
          titleEn: "Chapter 4: Studying Together",
          properNames: {
            "方宇": { pinyin: "Fāng Yǔ", english: "Fang Yu" },
            "何欣": { pinyin: "Hé Xīn", english: "He Xin" },
            "张文": { pinyin: "Zhāng Wén", english: "Teacher Zhang Wen" }
          },
          paragraphs: paras([
            "今天 早上 ， 张文 老师 有 三 本 书 。",
            "老师 说 ： “ 今天 学生 要 读 两 本 书 ， 明天 早上 要 写 一 个 名字 。 ”",
            "方宇 看 那 三 本 书 ， 说 ： “ 何欣 ， 我 不 会 读 这 本 书 ！ ”",
            "何欣 说 ： “ 没关系 ！ 我 会 读 ， 也 会 写 。 今天 晚上 我们 学习 ！ ”",
            "今天 晚上 ， 两 个 学生 在 学校 里面 学习 。",
            "何欣 读 ， 方宇 听 。 方宇 听 了 三 个 时候 ， 他 会 读 了 ！",
            "方宇 很 高兴 ， 说 ： “ 我 会 读 了 ！ 现在 我 想 写 ！ ”",
            "何欣 看 方宇 写 ， 说 ： “ 你 写 的 很 好 ！ 昨天 你 不 会 ， 今天 你 会 了 ！ ”",
            "方宇 说 ： “ 谢谢 你 ， 何欣 ！ 明天 早上 张文 老师 听 我 读 ， 我 很 高兴 ！ ”",
            "何欣 说 ： “ 我们 现在 回 家 ！ 明天 早上 再见 ！ ”"
          ])
        },
        {
          chapter: 5,
          requiredUnit: 5,
          titleZh: "第五章：新的一天",
          titleEn: "Chapter 5: A New Day",
          properNames: {
            "方宇": { pinyin: "Fāng Yǔ", english: "Fang Yu" },
            "何欣": { pinyin: "Hé Xīn", english: "He Xin" },
            "张文": { pinyin: "Zhāng Wén", english: "Teacher Zhang Wen" }
          },
          paragraphs: paras([
            "今天 早上 有 小 雨 和 小 风 。 何欣 在 学校 大 门 前面 等 方宇 。",
            "方宇 快 走 来 ， 说 ： “ 对不起 ！ 因为 雨 ， 我 走 慢 了 。 ”",
            "何欣 笑 了 ， 说 ： “ 没关系 ！ 我 也 来 了 。 你 今天 怕 吗 ？ ”",
            "方宇 说 ： “ 我 有 一 个 小 怕 ， 因为 我 读 的 很 慢 。 ”",
            "何欣 给 方宇 一 本 小 书 ， 说 ： “ 不 怕 ！ 我 和 你 一起 读 ！ ”",
            "张文 老师 来 了 。 他 说 ： “ 方宇 ， 今天 你 读 这 本 新 书 。 ”",
            "方宇 看 了 看 何欣 ， 何欣 笑 了 。 方宇 没 怕 ， 他 读 很 好 ， 也 读 很 快 ！",
            "张文 老师 很 高兴 ， 大 笑 了 ， 说 ： “ 方宇 ， 你 读 的 很 好 ！ 为什么 你 今天 很 好 ？ ”",
            "方宇 说 ： “ 因为 何欣 和 我 一起 学习 ， 所以 我 会 读 了 ！ ”",
            "老师 说 ： “ 很 好 ！ 好 朋友 一起 学习 ， 两 个 学生 都 很 好 ！ ”",
            "外面 雨 没 了 。 方宇 和 何欣 一起 笑 了 ， 今天 是 很 好 的 新 早上 。"
          ])
        }
      ]
    }
  ];
})();
