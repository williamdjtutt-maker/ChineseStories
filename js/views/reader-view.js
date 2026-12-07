/* ==========================================================================
   View D3: Continuous Focus Mode Book Reader
   Paperback-style multi-chapter pagination, book-wide page numbering,
   in-book Sealed Chapter Page, continuous scroll, Tap-to-Gloss & 目录 Drawer
   ========================================================================== */
(function () {
  window.HSKApp = window.HSKApp || {};

  var ROMAN = [
    "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X",
    "XI", "XII", "XIII", "XIV", "XV"
  ];

  function renderReaderView(root, params) {
    var esc = window.HSKApp.esc;
    var icons = window.HSKApp.icons;
    var stateApi = window.HSKApp.state;
    var audioApi = window.HSKApp.audio;

    var levelId = (params && params.levelId) || stateApi.get().activeLevel || "hsk1";
    var bookId = params && params.bookId;
    var books = window.HSKApp.getStoryBooks(levelId);
    var units = window.HSKApp.getVocabUnits(levelId);
    var totalArc = units.length || 15;
    var book = books.find(function (b) { return b.id === bookId && !b.locked; });

    if (!book) {
      window.HSKApp.router.navigate("reader-shelf", { levelId: levelId }, "back");
      return;
    }

    var authoredChapters = (book.chapters || []).slice().sort(function (a, b) {
      return a.chapter - b.chapter;
    });
    if (authoredChapters.length === 0) {
      window.HSKApp.router.navigate("reader-shelf", { levelId: levelId }, "back");
      return;
    }

    var vocabMap = window.HSKApp.vocabMap || {};
    var chapterByNum = {};
    authoredChapters.forEach(function (ch) {
      chapterByNum[ch.chapter] = ch;
    });

    // Build continuous sequence of book sections (unlocked chapters + frontier sealed gate / upcoming page)
    function buildBookSections() {
      var highestUnlocked = 0;
      authoredChapters.forEach(function (ch) {
        if (stateApi.isChapterUnlocked(levelId, ch.chapter) && ch.chapter > highestUnlocked) {
          highestUnlocked = ch.chapter;
        }
      });

      var maxAuthoredNum = authoredChapters[authoredChapters.length - 1].chapter;
      var maxFrontier = highestUnlocked === 0 ? authoredChapters[0].chapter : highestUnlocked + 1;
      var list = [];

      authoredChapters.forEach(function (ch) {
        if (ch.chapter <= maxFrontier) {
          var unlocked = stateApi.isChapterUnlocked(levelId, ch.chapter);
          list.push({
            chapter: ch.chapter,
            state: unlocked ? "open" : "locked",
            chapterObj: ch,
            titleZh: ch.titleZh,
            titleEn: ch.titleEn
          });
        }
      });

      if (highestUnlocked >= maxAuthoredNum && maxAuthoredNum < totalArc) {
        list.push({
          chapter: maxAuthoredNum + 1,
          state: "upcoming",
          chapterObj: null,
          titleZh: "未完待续",
          titleEn: "More Chapters Coming Soon"
        });
      }

      if (list.length === 0) {
        var first = authoredChapters[0];
        list.push({
          chapter: first.chapter,
          state: "locked",
          chapterObj: first,
          titleZh: first.titleZh,
          titleEn: first.titleEn
        });
      }
      return list;
    }

    var sections = buildBookSections();
    var lastRead = stateApi.getBookLastRead(levelId, book.id);

    // Determine initial target chapter & relative page offset
    var initialChapterNum = params && params.chapterNum ? Number(params.chapterNum) : null;
    var initialChapterPage = 0;
    if (!initialChapterNum) {
      if (lastRead && lastRead.chapter && stateApi.isChapterUnlocked(levelId, lastRead.chapter)) {
        initialChapterNum = lastRead.chapter;
        initialChapterPage = typeof lastRead.chapterPage === "number" ? lastRead.chapterPage : 0;
      } else {
        var firstOpenSec = sections.find(function (s) { return s.state === "open"; });
        initialChapterNum = firstOpenSec ? firstOpenSec.chapter : sections[0].chapter;
        initialChapterPage = 0;
      }
    } else if (lastRead && lastRead.chapter === initialChapterNum && typeof lastRead.chapterPage === "number") {
      initialChapterPage = lastRead.chapterPage;
    }

    var layout = stateApi.getPref("readerLayout") || "paginated"; // "paginated" | "scroll"
    var fontSize = stateApi.getPref("readerFontSize") || "md";    // "sm" | "md" | "lg"
    var showPinyin = Boolean(stateApi.getPref("showPinyin"));

    var currentPage = 0;
    var totalPages = 1;
    var totalReadablePages = 0;
    var pageStride = 0;
    var chapterRanges = []; // [{ chapter, state, titleZh, titleEn, startPage, endPage }]
    var pageMeta = [];      // per-page { chapter, state, titleZh, titleEn, chapterPage, readablePageNum }
    var activeChapterNum = initialChapterNum;

    var settingsOpen = false;
    var tocOpen = false;
    var headerHidden = false;
    var activeWordBtn = null;
    var currentGlossHanzi = "";
    var currentGlossSentence = "";
    var currentGlossVocab = null;
    var hasInitializedPosition = false;

    var COLUMN_GAP = 32;

    // Lookup word metadata using chapter-specific properNames first, then vocabMap
    function lookupToken(token, chNum) {
      var chObj = chNum ? chapterByNum[chNum] : null;
      if (chObj && chObj.properNames && chObj.properNames[token]) {
        return {
          hanzi: token,
          pinyin: chObj.properNames[token].pinyin,
          english: chObj.properNames[token].english,
          badge: "Character"
        };
      }
      // Fallback across all chapters' proper names in this book
      for (var i = 0; i < authoredChapters.length; i++) {
        var pn = authoredChapters[i].properNames;
        if (pn && pn[token]) {
          return {
            hanzi: token,
            pinyin: pn[token].pinyin,
            english: pn[token].english,
            badge: "Character"
          };
        }
      }
      if (vocabMap[token]) {
        var entry = vocabMap[token];
        return {
          hanzi: entry.hanzi,
          pinyin: entry.pinyin,
          english: entry.english,
          badge: entry.levelId.toUpperCase() + " · Unit " + entry.unitNum + (entry.role ? " · " + entry.role : ""),
          isVocab: true,
          wordId: entry.id,
          levelId: entry.levelId,
          unitNum: entry.unitNum
        };
      }
      return null;
    }

    var SENTENCE_END = { "。": 1, "？": 1, "！": 1 };
    function extractContainingSentence(chNum, pIdx, tIdx) {
      var chObj = chapterByNum[chNum];
      var tokens = chObj && chObj.paragraphs && chObj.paragraphs[pIdx];
      if (!Array.isArray(tokens) || tokens.length === 0) return "";
      var start = tIdx;
      while (start > 0 && !SENTENCE_END[tokens[start - 1]]) {
        start -= 1;
      }
      var end = tIdx;
      while (end < tokens.length - 1 && !SENTENCE_END[tokens[end]]) {
        end += 1;
      }
      if (end + 1 < tokens.length && tokens[end + 1] === "”") {
        end += 1;
      }
      return tokens.slice(start, end + 1).join("").replace(/^[“”]+/, "").replace(/[“”]+$/, "");
    }

    var TRAILING_PUNCT = { "，": 1, "。": 1, "？": 1, "！": 1, "：": 1, "、": 1, "”": 1 };
    var LEADING_PUNCT = { "“": 1 };

    function renderWordBtn(tok, info, chNum, pIdx, tIdx) {
      var content = showPinyin
        ? '<ruby>' + esc(tok) + '<rt>' + esc(info.pinyin) + '</rt></ruby>'
        : esc(tok);
      return '<button type="button" class="word-token" data-token="' + esc(tok) + '" data-ch="' + chNum + '" data-p="' + pIdx + '" data-t="' + tIdx + '" lang="zh-Hans">' + content + '</button>';
    }

    function buildOpenChapterHtml(sec) {
      var ch = sec.chapterObj;
      var paragraphsHtml = (ch.paragraphs || []).map(function (tokens, pIdx) {
        var chunks = [];
        var i = 0;
        while (i < tokens.length) {
          var prefix = "";
          while (i < tokens.length && LEADING_PUNCT[tokens[i]]) {
            prefix += '<span class="punct-token">' + esc(tokens[i]) + '</span>';
            i += 1;
          }

          if (i >= tokens.length) {
            if (prefix) chunks.push(prefix);
            break;
          }

          var tokIdx = i;
          var tok = tokens[i];
          var info = lookupToken(tok, ch.chapter);
          var core = info
            ? renderWordBtn(tok, info, ch.chapter, pIdx, tokIdx)
            : '<span class="punct-token">' + esc(tok) + '</span>';
          i += 1;

          var suffix = "";
          while (i < tokens.length && TRAILING_PUNCT[tokens[i]]) {
            suffix += '<span class="punct-token">' + esc(tokens[i]) + '</span>';
            i += 1;
          }

          if (prefix || suffix) {
            chunks.push('<span class="word-cluster">' + prefix + core + suffix + '</span>');
          } else {
            chunks.push(core);
          }
        }
        return '<p class="story-paragraph">' + chunks.join("") + '</p>';
      }).join("");

      return (
        '<section class="book-chapter-section" data-chapter-num="' + ch.chapter + '" data-section-state="open">' +
          '<header class="reader-chapter-head">' +
            '<h1 class="reader-chapter-title-zh" lang="zh-Hans">' + esc(ch.titleZh) + '</h1>' +
            '<p class="reader-chapter-title-en">' + esc(ch.titleEn) + '</p>' +
          '</header>' +
          paragraphsHtml +
        '</section>'
      );
    }

    function buildSealedChapterHtml(sec) {
      var n = sec.chapter;
      var roman = ROMAN[n - 1] || String(n);
      var unitUnlocked = stateApi.isUnitUnlocked(levelId, n);
      return (
        '<section class="book-chapter-section book-chapter-section--gate" data-chapter-num="' + n + '" data-section-state="locked">' +
          '<div class="reader-gate-page">' +
            '<span class="reader-gate-seal" aria-hidden="true">' + icons.get("lock", 20) + '</span>' +
            '<p class="reader-gate-eyebrow">Chapter ' + esc(roman) + ' · Sealed</p>' +
            '<h2 class="reader-gate-title-zh" lang="zh-Hans">' + esc(sec.titleZh) + '</h2>' +
            '<p class="reader-gate-title-en">' + esc(sec.titleEn) + '</p>' +
            '<p class="reader-gate-note">Complete Learn Exercise ' + esc(roman) + ' (80%+) to unlock Chapter ' + n + '.</p>' +
            '<div class="reader-gate-actions">' +
              '<button type="button" class="zen-btn zen-btn--primary" data-jump-unit="' + n + '" data-unit-open="' + (unitUnlocked ? '1' : '0') + '">' +
                (unitUnlocked ? 'Go to Exercise ' + esc(roman) + ' →' : 'Go to Learn Mode →') +
              '</button>' +
            '</div>' +
          '</div>' +
        '</section>'
      );
    }

    function buildUpcomingPageHtml(sec) {
      return (
        '<section class="book-chapter-section book-chapter-section--gate" data-chapter-num="' + sec.chapter + '" data-section-state="upcoming">' +
          '<div class="reader-gate-page">' +
            '<p class="reader-gate-eyebrow">' + esc(book.bookTitleEn) + '</p>' +
            '<h2 class="reader-gate-title-zh" lang="zh-Hans">未完待续</h2>' +
            '<p class="reader-gate-note">You have reached the end of the Version 1 chapters for this book. Chapters ' + sec.chapter + '–' + totalArc + ' are in preparation.</p>' +
            '<div class="reader-gate-actions">' +
              '<button type="button" class="zen-btn zen-btn--secondary" data-back-shelf="1">Back to Story Books</button>' +
            '</div>' +
          '</div>' +
        '</section>'
      );
    }

    function buildContinuousBookHtml() {
      return sections.map(function (sec) {
        if (sec.state === "open") return buildOpenChapterHtml(sec);
        if (sec.state === "locked") return buildSealedChapterHtml(sec);
        return buildUpcomingPageHtml(sec);
      }).join("");
    }

    function buildTocListHtml() {
      var items = "";
      for (var n = 1; n <= totalArc; n++) {
        var chObj = chapterByNum[n];
        var unlocked = chObj && stateApi.isChapterUnlocked(levelId, n);
        var roman = ROMAN[n - 1] || String(n);
        var isActive = activeChapterNum === n;

        if (chObj && unlocked) {
          items +=
            '<li>' +
              '<button type="button" class="reader-toc-item' + (isActive ? ' reader-toc-item--active' : '') + '" data-toc-chapter="' + n + '">' +
                '<span class="reader-toc-dot' + (isActive ? ' reader-toc-dot--active' : '') + '" aria-hidden="true"></span>' +
                '<span class="reader-toc-copy">' +
                  '<span class="reader-toc-zh" lang="zh-Hans">' + esc(chObj.titleZh) + '</span>' +
                  '<span class="reader-toc-en">' + esc(chObj.titleEn) + '</span>' +
                '</span>' +
              '</button>' +
            '</li>';
        } else if (chObj && !unlocked) {
          var unitOpen = stateApi.isUnitUnlocked(levelId, n);
          items +=
            '<li>' +
              '<div class="reader-toc-item reader-toc-item--locked' + (isActive ? ' reader-toc-item--active' : '') + '">' +
                '<span class="reader-toc-lock" aria-hidden="true">' + icons.get("lock", 13) + '</span>' +
                '<span class="reader-toc-copy">' +
                  '<span class="reader-toc-zh" lang="zh-Hans">第' + n + '章 · ' + esc(chObj.titleEn) + '</span>' +
                  '<span class="reader-toc-en">Complete Exercise ' + esc(roman) + ' (80%+)</span>' +
                '</span>' +
                '<button type="button" class="reader-toc-jump" data-jump-unit="' + n + '" data-unit-open="' + (unitOpen ? '1' : '0') + '">Ex. ' + esc(roman) + ' →</button>' +
              '</div>' +
            '</li>';
        } else {
          items +=
            '<li>' +
              '<div class="reader-toc-item reader-toc-item--upcoming">' +
                '<span class="reader-toc-copy">' +
                  '<span class="reader-toc-en">Chapter ' + esc(roman) + ' · In Preparation</span>' +
                '</span>' +
              '</div>' +
            '</li>';
        }
      }
      return items;
    }

    // Tap-to-Gloss Bottom Sheet controls
    var glossSheet = document.getElementById("gloss-sheet");
    var glossHanzi = document.getElementById("gloss-hanzi");
    var glossBadge = document.getElementById("gloss-badge");
    var glossPinyin = document.getElementById("gloss-pinyin");
    var glossEnglish = document.getElementById("gloss-english");
    var glossGrammar = document.getElementById("gloss-grammar");
    var glossGrammarFormula = document.getElementById("gloss-grammar-formula");
    var glossGrammarNote = document.getElementById("gloss-grammar-note");
    var glossTools = document.getElementById("gloss-tools");
    var glossSentenceBtn = document.getElementById("gloss-sentence-btn");
    var glossReviewBtn = document.getElementById("gloss-review-btn");
    var glossAudioBtn = document.getElementById("gloss-audio-btn");
    var glossCloseBtn = document.getElementById("gloss-close-btn");
    var glossAudioNote = document.getElementById("gloss-audio-note");

    function closeGlossSheet() {
      if (activeWordBtn) {
        activeWordBtn.classList.remove("word-token--active");
        activeWordBtn = null;
      }
      currentGlossHanzi = "";
      currentGlossSentence = "";
      currentGlossVocab = null;
      if (glossSheet) glossSheet.hidden = true;
    }

    function updateGlossReviewBtn() {
      if (!glossReviewBtn) return;
      if (!currentGlossVocab) {
        glossReviewBtn.hidden = true;
        return;
      }
      var rec = stateApi.getWordRecord(currentGlossVocab.levelId, currentGlossVocab.unitNum, currentGlossVocab.wordId);
      var isFlagged = rec.tier === "familiar";
      glossReviewBtn.hidden = false;
      glossReviewBtn.classList.toggle("gloss-tool-btn--flagged", isFlagged);
      glossReviewBtn.setAttribute("aria-pressed", String(isFlagged));
      glossReviewBtn.textContent = isFlagged ? "In Review Queue (◐)" : "Mark for Review (◐)";
    }

    function openGlossSheet(btn, token, chNum, pIdx, tIdx) {
      var info = lookupToken(token, chNum);
      if (!info || !glossSheet) return;

      if (activeWordBtn && activeWordBtn !== btn) {
        activeWordBtn.classList.remove("word-token--active");
      }
      activeWordBtn = btn;
      activeWordBtn.classList.add("word-token--active");
      currentGlossHanzi = info.hanzi;
      currentGlossSentence = extractContainingSentence(chNum, pIdx, tIdx);
      currentGlossVocab = info.isVocab ? {
        levelId: info.levelId,
        unitNum: info.unitNum,
        wordId: info.wordId,
        hanzi: info.hanzi
      } : null;

      glossHanzi.textContent = info.hanzi;
      glossBadge.textContent = info.badge;
      glossPinyin.textContent = info.pinyin;
      glossEnglish.textContent = info.english;

      if (glossGrammar && glossGrammarFormula && glossGrammarNote) {
        var gram = (window.HSKApp.grammarByWord || {})[info.hanzi];
        if (gram) {
          glossGrammarFormula.textContent = gram.formula;
          glossGrammarNote.textContent = gram.note;
          glossGrammar.hidden = false;
        } else {
          glossGrammar.hidden = true;
        }
      }

      var hasSentence = Boolean(currentGlossSentence && currentGlossSentence.length > info.hanzi.length);
      if (glossSentenceBtn) {
        glossSentenceBtn.hidden = !hasSentence;
      }
      updateGlossReviewBtn();
      if (glossTools) {
        glossTools.hidden = !hasSentence && !currentGlossVocab;
      }

      var warn = audioApi.hasVoiceWarning();
      glossAudioBtn.classList.toggle("icon-circle-btn--muted", warn);
      glossAudioNote.hidden = !warn;
      glossSheet.hidden = false;
    }

    window.HSKApp.closeGlossSheet = closeGlossSheet;

    function handleGlossAudio() {
      if (currentGlossHanzi) {
        audioApi.speak(currentGlossHanzi);
      }
    }

    function handleGlossSentenceAudio() {
      if (currentGlossSentence) {
        audioApi.speak(currentGlossSentence);
      }
    }

    function handleGlossReviewToggle() {
      if (!currentGlossVocab) return;
      var rec = stateApi.getWordRecord(currentGlossVocab.levelId, currentGlossVocab.unitNum, currentGlossVocab.wordId);
      if (rec.tier === "familiar") {
        window.HSKApp.showToast(currentGlossVocab.hanzi + " is already in Review Weak Words (◐).");
        return;
      }
      stateApi.flagWordForReview(currentGlossVocab.levelId, currentGlossVocab.unitNum, currentGlossVocab.wordId);
      updateGlossReviewBtn();
      window.HSKApp.showToast("Marked " + currentGlossVocab.hanzi + " for Review (◐) in Learn Mode.");
    }

    if (glossAudioBtn) glossAudioBtn.addEventListener("click", handleGlossAudio);
    if (glossSentenceBtn) glossSentenceBtn.addEventListener("click", handleGlossSentenceAudio);
    if (glossReviewBtn) glossReviewBtn.addEventListener("click", handleGlossReviewToggle);
    if (glossCloseBtn) glossCloseBtn.addEventListener("click", closeGlossSheet);

    function syncActiveChapterUI(chNum, titleZh) {
      activeChapterNum = chNum;
      var headerTitle = root.querySelector("#reader-header-title");
      if (headerTitle && titleZh) {
        headerTitle.textContent = titleZh;
      }
      var tocList = root.querySelector("#reader-toc-list");
      if (tocList) {
        tocList.querySelectorAll("[data-toc-chapter]").forEach(function (btn) {
          var isMatch = Number(btn.getAttribute("data-toc-chapter")) === chNum;
          btn.classList.toggle("reader-toc-item--active", isMatch);
          var dot = btn.querySelector(".reader-toc-dot");
          if (dot) dot.classList.toggle("reader-toc-dot--active", isMatch);
        });
      }
    }

    // Pagination calculation across all continuous book sections
    function recalcPagination(preserveRatio) {
      if (layout !== "paginated") return;
      var viewport = root.querySelector("#paginated-viewport");
      var track = root.querySelector("#paginated-track");
      if (!viewport || !track) return;

      var vw = Math.floor(viewport.clientWidth);
      var vh = Math.floor(viewport.clientHeight);
      if (vw <= 0 || vh <= 0) return;

      var prevMeta = pageMeta[currentPage] || null;
      var prevChRange = prevMeta
        ? chapterRanges.find(function (r) { return r.chapter === prevMeta.chapter; })
        : null;
      var prevChRatio = 0;
      if (prevMeta && prevChRange && prevChRange.endPage > prevChRange.startPage) {
        prevChRatio = (currentPage - prevChRange.startPage) / (prevChRange.endPage - prevChRange.startPage);
      }

      track.style.width = vw + "px";
      track.style.height = vh + "px";
      track.style.columnWidth = vw + "px";
      track.style.columnGap = COLUMN_GAP + "px";
      track.style.columnFill = "auto";
      pageStride = vw + COLUMN_GAP;

      var sw = track.scrollWidth;
      totalPages = Math.max(1, Math.round((sw + COLUMN_GAP) / pageStride));

      // Map each .book-chapter-section to its exact starting page (transform-invariant rect delta)
      var trackLeft = track.getBoundingClientRect().left;
      var secEls = track.querySelectorAll(".book-chapter-section");
      chapterRanges = [];
      secEls.forEach(function (el, idx) {
        var sec = sections[idx];
        if (!sec) return;
        var relLeft = el.getBoundingClientRect().left - trackLeft;
        var startPage = Math.max(0, Math.min(totalPages - 1, Math.round(relLeft / pageStride)));
        if (chapterRanges.length > 0 && startPage <= chapterRanges[chapterRanges.length - 1].startPage) {
          startPage = Math.min(totalPages - 1, chapterRanges[chapterRanges.length - 1].startPage + 1);
        }
        chapterRanges.push({
          chapter: sec.chapter,
          state: sec.state,
          titleZh: sec.titleZh,
          titleEn: sec.titleEn,
          startPage: startPage,
          endPage: totalPages - 1
        });
      });

      for (var i = 0; i < chapterRanges.length; i++) {
        if (i + 1 < chapterRanges.length) {
          chapterRanges[i].endPage = Math.max(chapterRanges[i].startPage, chapterRanges[i + 1].startPage - 1);
        } else {
          chapterRanges[i].endPage = totalPages - 1;
        }
      }

      // Build page-by-page metadata with book-wide readable page numbers
      pageMeta = [];
      totalReadablePages = 0;
      for (var p = 0; p < totalPages; p++) {
        var owner = chapterRanges[0] || sections[0];
        for (var r = 0; r < chapterRanges.length; r++) {
          if (p >= chapterRanges[r].startPage && p <= chapterRanges[r].endPage) {
            owner = chapterRanges[r];
            break;
          }
        }
        var readableNum = null;
        if (owner.state === "open") {
          totalReadablePages += 1;
          readableNum = totalReadablePages;
        }
        pageMeta.push({
          chapter: owner.chapter,
          state: owner.state,
          titleZh: owner.titleZh,
          titleEn: owner.titleEn,
          chapterPage: p - (owner.startPage || 0),
          readablePageNum: readableNum
        });
      }

      if (!hasInitializedPosition) {
        hasInitializedPosition = true;
        var initRange = chapterRanges.find(function (r) { return r.chapter === initialChapterNum; }) || chapterRanges[0];
        if (initRange) {
          var clampedOffset = Math.min(initialChapterPage, Math.max(0, initRange.endPage - initRange.startPage));
          currentPage = initRange.startPage + clampedOffset;
        }
      } else if (preserveRatio && prevMeta) {
        var matched = chapterRanges.find(function (r) { return r.chapter === prevMeta.chapter; });
        if (matched) {
          var span = Math.max(0, matched.endPage - matched.startPage);
          currentPage = matched.startPage + Math.round(prevChRatio * span);
        }
      }

      if (currentPage >= totalPages) currentPage = totalPages - 1;
      if (currentPage < 0) currentPage = 0;

      applyPageOffset();
    }

    function applyPageOffset() {
      var track = root.querySelector("#paginated-track");
      if (track) {
        track.style.setProperty("--page-offset", -(currentPage * pageStride) + "px");
      }

      var meta = pageMeta[currentPage] || {
        chapter: sections[0].chapter,
        state: sections[0].state,
        titleZh: sections[0].titleZh,
        chapterPage: 0,
        readablePageNum: 1
      };

      syncActiveChapterUI(meta.chapter, meta.titleZh);

      var footerCount = root.querySelector("#reader-footer-status");
      if (footerCount) {
        if (meta.state === "open") {
          footerCount.textContent = "Ch. " + meta.chapter + " · Page " + meta.readablePageNum + " of " + Math.max(1, totalReadablePages);
        } else if (meta.state === "locked") {
          footerCount.textContent = "Ch. " + meta.chapter + " · Sealed";
        } else {
          footerCount.textContent = "End of Preview";
        }
      }

      var btnPrev = root.querySelector("#btn-page-prev");
      var btnNext = root.querySelector("#btn-page-next");
      if (btnPrev) btnPrev.disabled = currentPage <= 0;
      if (btnNext) btnNext.disabled = currentPage >= totalPages - 1;

      if (meta.state === "open") {
        stateApi.saveReadingProgress(levelId, book.id, meta.chapter, {
          page: meta.chapterPage,
          bookPage: meta.readablePageNum - 1,
          totalPages: Math.max(1, totalReadablePages)
        });
        stateApi.touchBookRead(levelId, book.id, {
          chapter: meta.chapter,
          chapterPage: meta.chapterPage,
          page: meta.readablePageNum - 1,
          totalPages: Math.max(1, totalReadablePages),
          layout: "paginated"
        });
      }
    }

    function goPage(delta) {
      if (layout !== "paginated") return;
      var next = currentPage + delta;
      if (next < 0 || next >= totalPages) return;
      closeGlossSheet();
      currentPage = next;
      applyPageOffset();
    }

    function jumpToChapter(chNum) {
      closeGlossSheet();
      tocOpen = false;
      updatePopovers();

      if (layout === "paginated") {
        var range = chapterRanges.find(function (r) { return r.chapter === chNum; });
        if (range) {
          currentPage = range.startPage;
          applyPageOffset();
        }
      } else {
        var target = root.querySelector('.book-chapter-section[data-chapter-num="' + chNum + '"]');
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }

    // Continuous scroll tracking & live chapter detection
    var lastScrollY = 0;
    function onWindowScroll() {
      if (layout !== "scroll") return;
      var y = window.scrollY || 0;
      var header = root.querySelector("#reader-header");

      if (header && !settingsOpen && !tocOpen) {
        if (y > 48 && y > lastScrollY + 6) {
          headerHidden = true;
          header.classList.add("reader-header--hidden");
        } else if (y < lastScrollY - 6 || y <= 48) {
          headerHidden = false;
          header.classList.remove("reader-header--hidden");
        }
      }
      lastScrollY = y;

      // Determine active chapter near top of viewport
      var secEls = root.querySelectorAll(".book-chapter-section");
      var detected = sections[0];
      secEls.forEach(function (el, idx) {
        var rect = el.getBoundingClientRect();
        if (rect.top <= 96 && sections[idx]) {
          detected = sections[idx];
        }
      });

      syncActiveChapterUI(detected.chapter, detected.titleZh);

      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 1;
      var pct = Math.round(ratio * 100);
      var status = root.querySelector("#reader-footer-status");
      if (status) {
        status.textContent = detected.state === "locked"
          ? "Ch. " + detected.chapter + " · Sealed"
          : (detected.state === "upcoming" ? "End of Preview" : "Ch. " + detected.chapter + " · " + pct + "%");
      }

      if (detected.state === "open") {
        stateApi.saveReadingProgress(levelId, book.id, detected.chapter, { scrollRatio: ratio });
        stateApi.touchBookRead(levelId, book.id, {
          chapter: detected.chapter,
          scrollRatio: ratio,
          layout: "scroll"
        });
      }
    }

    function onWindowResize() {
      recalcPagination(true);
    }

    function updatePopovers() {
      var pop = root.querySelector("#reader-settings-popover");
      var aaBtn = root.querySelector("#btn-reader-aa");
      if (pop) pop.hidden = !settingsOpen;
      if (aaBtn) aaBtn.setAttribute("aria-expanded", String(settingsOpen));

      var toc = root.querySelector("#reader-toc-popover");
      var tocBtn = root.querySelector("#btn-reader-toc");
      if (toc) toc.hidden = !tocOpen;
      if (tocBtn) tocBtn.setAttribute("aria-expanded", String(tocOpen));
    }

    function onDocumentKeydown(e) {
      if (e.key === "Escape") {
        if (glossSheet && !glossSheet.hidden) {
          closeGlossSheet();
          return;
        }
        if (settingsOpen || tocOpen) {
          settingsOpen = false;
          tocOpen = false;
          updatePopovers();
        }
        return;
      }
      if (layout === "paginated" && !tocOpen && !settingsOpen) {
        if (e.key === "ArrowRight") goPage(1);
        if (e.key === "ArrowLeft") goPage(-1);
      }
    }

    function onDocumentClick(e) {
      if (settingsOpen) {
        var pop = root.querySelector("#reader-settings-popover");
        var aaBtn = root.querySelector("#btn-reader-aa");
        if (pop && !pop.contains(e.target) && aaBtn && !aaBtn.contains(e.target)) {
          settingsOpen = false;
          updatePopovers();
        }
      }
      if (tocOpen) {
        var toc = root.querySelector("#reader-toc-popover");
        var tocBtn = root.querySelector("#btn-reader-toc");
        if (toc && !toc.contains(e.target) && tocBtn && !tocBtn.contains(e.target)) {
          tocOpen = false;
          updatePopovers();
        }
      }
      if (glossSheet && !glossSheet.hidden) {
        var clickedWord = e.target && e.target.closest && e.target.closest(".word-token");
        if (!glossSheet.contains(e.target) && !clickedWord) {
          closeGlossSheet();
        }
      }
    }

    function render(preserveRatio) {
      closeGlossSheet();
      headerHidden = false;
      var contentClasses =
        "reader-content reader-content--" + fontSize + (showPinyin ? " reader-content--pinyin" : "");

      var initSec = sections.find(function (s) { return s.chapter === activeChapterNum; }) || sections[0];
      var bodyStageHtml = "";
      var footerHtml = "";

      if (layout === "paginated") {
        bodyStageHtml =
          '<div id="paginated-stage" class="reader-paginated-stage">' +
            '<div id="paginated-viewport" class="reader-paginated-viewport">' +
              '<article id="paginated-track" class="reader-paginated-track ' + contentClasses + '">' +
                buildContinuousBookHtml() +
              '</article>' +
            '</div>' +
          '</div>';

        footerHtml =
          '<footer class="reader-footer">' +
            '<button type="button" id="btn-page-prev" class="reader-page-nav-btn">‹ Prev</button>' +
            '<span id="reader-footer-status">Ch. ' + initSec.chapter + ' · Page 1 of 1</span>' +
            '<button type="button" id="btn-page-next" class="reader-page-nav-btn">Next ›</button>' +
          '</footer>';
      } else {
        bodyStageHtml =
          '<article id="scroll-stage" class="reader-scroll-stage ' + contentClasses + '">' +
            buildContinuousBookHtml() +
          '</article>';

        footerHtml =
          '<footer class="reader-footer">' +
            '<span>' + esc(book.bookTitleZh) + '</span>' +
            '<span id="reader-footer-status">Ch. ' + initSec.chapter + ' · 0%</span>' +
            '<span></span>' +
          '</footer>';
      }

      var shellClass = "view-screen view-screen--flush reader-shell" + (layout === "paginated" ? " reader-shell--paginated" : "");

      root.innerHTML =
        '<section class="' + shellClass + '" aria-label="Story Reader">' +
          '<header id="reader-header" class="reader-header">' +
            '<button type="button" id="btn-back-books" class="back-link">← Books</button>' +
            '<span id="reader-header-title" class="reader-header-title" lang="zh-Hans">' + esc(initSec.titleZh) + '</span>' +
            '<div class="reader-header-controls">' +
              '<button type="button" id="btn-reader-toc" class="reader-aa-btn" aria-expanded="' + tocOpen + '" aria-controls="reader-toc-popover" lang="zh-Hans">目录</button>' +
              '<button type="button" id="btn-reader-aa" class="reader-aa-btn" aria-expanded="' + settingsOpen + '" aria-controls="reader-settings-popover">Aa</button>' +
            '</div>' +
          '</header>' +

          '<nav id="reader-toc-popover" class="reader-toc-popover" aria-label="Table of Contents"' + (tocOpen ? '' : ' hidden') + '>' +
            '<div class="reader-toc-head">' +
              '<span class="reader-toc-book-zh" lang="zh-Hans">' + esc(book.bookTitleZh) + '</span>' +
              '<span class="reader-toc-book-en">' + esc(book.bookTitleEn) + '</span>' +
            '</div>' +
            '<ol id="reader-toc-list" class="reader-toc-list">' + buildTocListHtml() + '</ol>' +
          '</nav>' +

          '<div id="reader-settings-popover" class="reader-settings-popover"' + (settingsOpen ? '' : ' hidden') + '>' +
            '<div class="reader-setting-row">' +
              '<span class="reader-setting-label">Reading Layout</span>' +
              '<div class="reader-pill-group">' +
                '<button type="button" data-set-layout="paginated" class="reader-pill-btn' + (layout === "paginated" ? ' reader-pill-btn--active' : '') + '">Paginated</button>' +
                '<button type="button" data-set-layout="scroll" class="reader-pill-btn' + (layout === "scroll" ? ' reader-pill-btn--active' : '') + '">Scroll</button>' +
              '</div>' +
            '</div>' +

            '<div class="reader-setting-row">' +
              '<span class="reader-setting-label">Font Size</span>' +
              '<div class="reader-pill-group">' +
                '<button type="button" data-set-size="sm" class="reader-pill-btn' + (fontSize === "sm" ? ' reader-pill-btn--active' : '') + '">S</button>' +
                '<button type="button" data-set-size="md" class="reader-pill-btn' + (fontSize === "md" ? ' reader-pill-btn--active' : '') + '">M</button>' +
                '<button type="button" data-set-size="lg" class="reader-pill-btn' + (fontSize === "lg" ? ' reader-pill-btn--active' : '') + '">L</button>' +
              '</div>' +
            '</div>' +

            '<div class="reader-setting-row">' +
              '<span class="reader-setting-label">Pinyin Above Hanzi</span>' +
              '<div class="reader-pill-group">' +
                '<button type="button" data-set-pinyin="off" class="reader-pill-btn' + (!showPinyin ? ' reader-pill-btn--active' : '') + '">Off</button>' +
                '<button type="button" data-set-pinyin="on" class="reader-pill-btn' + (showPinyin ? ' reader-pill-btn--active' : '') + '">On</button>' +
              '</div>' +
            '</div>' +
          '</div>' +

          bodyStageHtml +
          footerHtml +
        '</section>';

      // Header controls
      root.querySelector("#btn-back-books").addEventListener("click", function () {
        window.HSKApp.router.navigate("reader-shelf", { levelId: levelId }, "back");
      });

      root.querySelector("#btn-reader-toc").addEventListener("click", function (e) {
        e.stopPropagation();
        tocOpen = !tocOpen;
        if (tocOpen) settingsOpen = false;
        updatePopovers();
      });

      root.querySelector("#btn-reader-aa").addEventListener("click", function (e) {
        e.stopPropagation();
        settingsOpen = !settingsOpen;
        if (settingsOpen) tocOpen = false;
        updatePopovers();
      });

      // TOC navigation
      root.querySelectorAll("[data-toc-chapter]").forEach(function (btn) {
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          jumpToChapter(Number(btn.getAttribute("data-toc-chapter")));
        });
      });

      // Settings popover controls
      root.querySelectorAll("[data-set-layout]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var next = btn.getAttribute("data-set-layout");
          if (next === layout) return;
          layout = next;
          stateApi.setPref("readerLayout", layout);
          render(true);
        });
      });

      root.querySelectorAll("[data-set-size]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var next = btn.getAttribute("data-set-size");
          if (next === fontSize) return;
          fontSize = next;
          stateApi.setPref("readerFontSize", fontSize);
          render(true);
        });
      });

      root.querySelectorAll("[data-set-pinyin]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var next = btn.getAttribute("data-set-pinyin") === "on";
          if (next === showPinyin) return;
          showPinyin = next;
          stateApi.setPref("showPinyin", showPinyin);
          render(true);
        });
      });

      // Word token Tap-to-Gloss
      root.querySelectorAll(".word-token").forEach(function (btn) {
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          var tok = btn.getAttribute("data-token");
          var chNum = Number(btn.getAttribute("data-ch")) || activeChapterNum;
          var pIdx = Number(btn.getAttribute("data-p"));
          var tIdx = Number(btn.getAttribute("data-t"));
          openGlossSheet(btn, tok, chNum, pIdx, tIdx);
        });
      });

      // Sealed page & TOC Exercise jump buttons
      root.querySelectorAll("[data-jump-unit]").forEach(function (btn) {
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          var uNum = Number(btn.getAttribute("data-jump-unit"));
          var unitOpen = btn.getAttribute("data-unit-open") === "1";
          if (unitOpen) {
            window.HSKApp.router.navigate("learn-unit-sheet", {
              levelId: levelId,
              unitNum: uNum
            }, "forward");
          } else {
            window.HSKApp.router.navigate("learn-units", { levelId: levelId }, "forward");
          }
        });
      });

      root.querySelectorAll("[data-back-shelf]").forEach(function (btn) {
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          window.HSKApp.router.navigate("reader-shelf", { levelId: levelId }, "back");
        });
      });

      // Paginated mode interactions
      if (layout === "paginated") {
        var stage = root.querySelector("#paginated-stage");
        var btnPrev = root.querySelector("#btn-page-prev");
        var btnNext = root.querySelector("#btn-page-next");

        if (btnPrev) btnPrev.addEventListener("click", function () { goPage(-1); });
        if (btnNext) btnNext.addEventListener("click", function () { goPage(1); });

        var touchStartX = 0;
        var touchStartY = 0;
        var swiped = false;

        if (stage) {
          stage.addEventListener("touchstart", function (e) {
            if (e.touches.length !== 1) return;
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
            swiped = false;
          }, { passive: true });

          stage.addEventListener("touchend", function (e) {
            if (!e.changedTouches || e.changedTouches.length !== 1) return;
            var dx = e.changedTouches[0].clientX - touchStartX;
            var dy = e.changedTouches[0].clientY - touchStartY;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
              swiped = true;
              if (dx < 0) goPage(1);
              else goPage(-1);
            }
          }, { passive: true });

          stage.addEventListener("click", function (e) {
            if (swiped) {
              swiped = false;
              return;
            }
            if (e.target.closest && (e.target.closest(".word-token") || e.target.closest("button"))) {
              return;
            }
            if (glossSheet && !glossSheet.hidden) {
              closeGlossSheet();
              return;
            }
            if (tocOpen || settingsOpen) {
              tocOpen = false;
              settingsOpen = false;
              updatePopovers();
              return;
            }
            var rect = stage.getBoundingClientRect();
            var relX = (e.clientX - rect.left) / rect.width;
            if (relX < 0.25) {
              goPage(-1);
            } else if (relX > 0.75) {
              goPage(1);
            } else {
              var header = root.querySelector("#reader-header");
              if (header && !settingsOpen && !tocOpen) {
                headerHidden = !headerHidden;
                header.classList.toggle("reader-header--hidden", headerHidden);
              }
            }
          });
        }

        window.requestAnimationFrame(function () {
          recalcPagination(Boolean(preserveRatio));
        });
      } else {
        var scrollStage = root.querySelector("#scroll-stage");
        if (scrollStage) {
          scrollStage.addEventListener("click", function (e) {
            if (e.target.closest && (e.target.closest(".word-token") || e.target.closest("button"))) {
              return;
            }
            if (glossSheet && !glossSheet.hidden) {
              closeGlossSheet();
              return;
            }
            if (tocOpen || settingsOpen) {
              tocOpen = false;
              settingsOpen = false;
              updatePopovers();
              return;
            }
            var header = root.querySelector("#reader-header");
            if (header && !settingsOpen && !tocOpen) {
              headerHidden = !headerHidden;
              header.classList.toggle("reader-header--hidden", headerHidden);
            }
          });
        }

        window.requestAnimationFrame(function () {
          var targetEl = root.querySelector('.book-chapter-section[data-chapter-num="' + activeChapterNum + '"]');
          if (!preserveRatio && lastRead && lastRead.layout === "scroll" && lastRead.scrollRatio > 0) {
            var docH = document.documentElement.scrollHeight - window.innerHeight;
            if (docH > 0) {
              window.scrollTo(0, Math.round(lastRead.scrollRatio * docH));
            }
          } else if (targetEl && activeChapterNum > sections[0].chapter) {
            targetEl.scrollIntoView({ behavior: "auto", block: "start" });
          }
          onWindowScroll();
        });
      }
    }

    window.addEventListener("scroll", onWindowScroll, { passive: true });
    window.addEventListener("resize", onWindowResize);
    document.addEventListener("keydown", onDocumentKeydown);
    document.addEventListener("click", onDocumentClick);

    render(false);

    return function cleanup() {
      window.removeEventListener("scroll", onWindowScroll);
      window.removeEventListener("resize", onWindowResize);
      document.removeEventListener("keydown", onDocumentKeydown);
      document.removeEventListener("click", onDocumentClick);
      if (glossAudioBtn) glossAudioBtn.removeEventListener("click", handleGlossAudio);
      if (glossSentenceBtn) glossSentenceBtn.removeEventListener("click", handleGlossSentenceAudio);
      if (glossReviewBtn) glossReviewBtn.removeEventListener("click", handleGlossReviewToggle);
      if (glossCloseBtn) glossCloseBtn.removeEventListener("click", closeGlossSheet);
      closeGlossSheet();
    };
  }

  window.HSKApp.router.register("reader-view", renderReaderView);
})();
