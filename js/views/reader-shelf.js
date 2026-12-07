/* ==========================================================================
   View D1 & D2: Story Reader — "Currently Reading" Bookshelf & Chapter Index
   ========================================================================== */
(function () {
  window.HSKApp = window.HSKApp || {};

  var ROMAN = [
    "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X",
    "XI", "XII", "XIII", "XIV", "XV"
  ];

  function formatReadingPosition(lastRead, book, stateApi, levelId) {
    if (lastRead && lastRead.chapter && stateApi.isChapterUnlocked(levelId, lastRead.chapter)) {
      if (lastRead.layout === "scroll") {
        var pct = Math.round((lastRead.scrollRatio || 0) * 100);
        return {
          label: "Ch. " + lastRead.chapter + " · " + pct + "%",
          targetChapter: lastRead.chapter,
          cta: "Continue →"
        };
      }
      var pageNum = (lastRead.page || 0) + 1;
      var total = Math.max(pageNum, lastRead.totalPages || 1);
      return {
        label: "Ch. " + lastRead.chapter + " · Page " + pageNum + " of " + total,
        targetChapter: lastRead.chapter,
        cta: "Continue →"
      };
    }

    // Book was pinned manually before reading a chapter
    var firstOpen = (book.chapters || []).find(function (c) {
      return stateApi.isChapterUnlocked(levelId, c.chapter);
    });
    if (firstOpen) {
      return {
        label: "Ready · Chapter " + firstOpen.chapter,
        targetChapter: firstOpen.chapter,
        cta: "Start Ch. " + firstOpen.chapter + " →"
      };
    }
    return {
      label: "Complete Exercise I to begin reading",
      targetChapter: null,
      cta: null
    };
  }

  // View D1: Genre Bookshelf with "Currently Reading · 在读" pinned at top
  function renderReaderShelf(root, params) {
    var esc = window.HSKApp.esc;
    var icons = window.HSKApp.icons;
    var stateApi = window.HSKApp.state;
    var levelId = (params && params.levelId) || stateApi.get().activeLevel || "hsk1";
    var meta = window.HSKApp.getLevelMeta(levelId);
    var books = window.HSKApp.getStoryBooks(levelId);
    var units = window.HSKApp.getVocabUnits(levelId);
    var totalArc = units.length || 15;

    function buildBookItemHtml(book, isFollowing) {
      var lvlState = stateApi.getLevel(levelId);
      var authoredCount = (book.chapters || []).length;
      var readableUnlocked = (book.chapters || []).filter(function (ch) {
        return stateApi.isChapterUnlocked(levelId, ch.chapter);
      }).length;

      var lastRead = stateApi.getBookLastRead(levelId, book.id);
      var pos = formatReadingPosition(lastRead, book, stateApi, levelId);

      var followBarHtml = "";
      if (isFollowing) {
        followBarHtml =
          '<div class="genre-follow-bar">' +
            '<span class="genre-reading-pos"><strong>' + esc(pos.label) + '</strong></span>' +
            (pos.targetChapter
              ? '<button type="button" class="genre-continue-btn" data-continue-book="' + esc(book.id) + '" data-continue-ch="' + pos.targetChapter + '">' + esc(pos.cta) + '</button>'
              : '<span class="tech-label">' + readableUnlocked + ' / ' + authoredCount + ' Open</span>') +
          '</div>';
      }

      return (
        '<li class="genre-item' + (isFollowing ? ' genre-item--following' : '') + '">' +
          '<div class="genre-item-top">' +
            '<button type="button" class="genre-card" data-book="' + esc(book.id) + '">' +
              '<span class="genre-emblem">' + icons.get(book.icon, 22) + '</span>' +
              '<span class="genre-info">' +
                '<span class="genre-tag">' + esc(book.genreEn + ' · ' + book.genreZh) + '</span>' +
                '<span class="genre-title-zh" lang="zh-Hans">' + esc(book.bookTitleZh) + '</span>' +
                '<span class="genre-title-en">' + esc(book.bookTitleEn) + '</span>' +
                (!isFollowing
                  ? '<span class="genre-meta-foot">' + readableUnlocked + ' / ' + authoredCount + ' Chapters Open</span>'
                  : '') +
              '</span>' +
            '</button>' +
            '<button type="button" class="genre-bookmark-btn' + (isFollowing ? ' genre-bookmark-btn--active' : '') + '" ' +
              'data-toggle-follow="' + esc(book.id) + '" ' +
              'aria-pressed="' + isFollowing + '" ' +
              'aria-label="' + (isFollowing ? 'Unpin ' + esc(book.bookTitleEn) : 'Follow ' + esc(book.bookTitleEn)) + '">' +
              icons.get(isFollowing ? "bookmarkFilled" : "bookmark", 18) +
            '</button>' +
          '</div>' +
          followBarHtml +
        '</li>'
      );
    }

    function buildLockedBookHtml(book) {
      return (
        '<li class="genre-item genre-item--locked">' +
          '<div class="genre-card genre-card--locked">' +
            '<span class="genre-emblem">' + icons.get(book.icon, 22) + '</span>' +
            '<span class="genre-info">' +
              '<span class="genre-tag">' + esc(book.genreEn + ' · ' + book.genreZh) + '</span>' +
              '<span class="genre-title-zh" lang="zh-Hans">' + esc(book.bookTitleZh) + '</span>' +
              '<span class="genre-title-en">' + esc(book.bookTitleEn) + '</span>' +
            '</span>' +
            '<span class="genre-lock-pill" lang="zh-Hans">' +
              icons.get("lock", 13) +
              '<span>Locked · 未开放</span>' +
            '</span>' +
          '</div>' +
        '</li>'
      );
    }

    function render() {
      var lvlState = stateApi.getLevel(levelId);
      var activeBooks = books.filter(function (b) { return !b.locked; });
      var lockedBooks = books.filter(function (b) { return Boolean(b.locked); });
      var followedIds = stateApi.getFollowedBooks(levelId);
      var activeById = {};
      activeBooks.forEach(function (b) { activeById[b.id] = b; });

      var followedBooks = [];
      followedIds.forEach(function (id) {
        if (activeById[id]) followedBooks.push(activeById[id]);
      });
      var libraryBooks = activeBooks.filter(function (b) {
        return followedIds.indexOf(b.id) === -1;
      });

      var sectionsHtml = "";
      if (followedBooks.length > 0) {
        sectionsHtml +=
          '<div class="shelf-section">' +
            '<h2 class="shelf-section-heading shelf-section-heading--active">Currently Reading · 在读</h2>' +
            '<ul class="genre-list">' +
              followedBooks.map(function (b) { return buildBookItemHtml(b, true); }).join("") +
            '</ul>' +
          '</div>';
      }

      if (libraryBooks.length > 0) {
        sectionsHtml +=
          '<div class="shelf-section">' +
            '<h2 class="shelf-section-heading">' + (followedBooks.length > 0 ? 'Library · 书架' : 'Active Stories · 书架') + '</h2>' +
            '<ul class="genre-list">' +
              libraryBooks.map(function (b) { return buildBookItemHtml(b, false); }).join("") +
            '</ul>' +
          '</div>';
      }

      if (lockedBooks.length > 0) {
        sectionsHtml +=
          '<div class="shelf-section">' +
            '<h2 class="shelf-section-heading">Locked · 未开放</h2>' +
            '<ul class="genre-list">' +
              lockedBooks.map(buildLockedBookHtml).join("") +
            '</ul>' +
          '</div>';
      }

      root.innerHTML =
        '<section class="view-screen" aria-labelledby="shelf-title">' +
          '<header class="top-bar">' +
            '<button type="button" id="btn-back-dash" class="back-link">← Contents</button>' +
            '<span class="level-pill">' + esc(meta.label + ' · 阅览') + '</span>' +
          '</header>' +

          '<div class="section-intro">' +
            '<h1 id="shelf-title" class="section-heading">Story Books · 阅览</h1>' +
            '<p class="section-sub">Follow one or two serialized stories at your own pace. Tap the bookmark to pin any book to the top.</p>' +
          '</div>' +

          sectionsHtml +

          '<p class="dashboard-progress-note">' +
            'Unlocked Chapters in ' + esc(meta.label) + ': <strong>' + lvlState.unlockedChapters.length + ' / ' + totalArc + '</strong>.' +
          '</p>' +
        '</section>';

      root.querySelector("#btn-back-dash").addEventListener("click", function () {
        window.HSKApp.router.navigate("dashboard", { levelId: levelId }, "back");
      });

      root.querySelectorAll("[data-book]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var bookId = btn.getAttribute("data-book");
          window.HSKApp.router.navigate("reader-view", { levelId: levelId, bookId: bookId }, "forward");
        });
      });

      root.querySelectorAll("[data-continue-book]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var bookId = btn.getAttribute("data-continue-book");
          window.HSKApp.router.navigate("reader-view", {
            levelId: levelId,
            bookId: bookId
          }, "forward");
        });
      });

      root.querySelectorAll("[data-toggle-follow]").forEach(function (btn) {
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          var bookId = btn.getAttribute("data-toggle-follow");
          var nowFollowed = stateApi.toggleFollowBook(levelId, bookId);
          window.HSKApp.showToast(nowFollowed ? "Pinned to Currently Reading." : "Removed from Currently Reading.");
          render();
        });
      });
    }

    render();
  }

  // View D2: Chapter Index for Selected Book
  function renderReaderChapters(root, params) {
    var esc = window.HSKApp.esc;
    var icons = window.HSKApp.icons;
    var stateApi = window.HSKApp.state;
    var levelId = (params && params.levelId) || stateApi.get().activeLevel || "hsk1";
    var bookId = params && params.bookId;
    var books = window.HSKApp.getStoryBooks(levelId);
    var book = books.find(function (b) { return b.id === bookId && !b.locked; });
    var units = window.HSKApp.getVocabUnits(levelId);
    var totalArc = units.length || 15;

    if (!book) {
      window.HSKApp.router.navigate("reader-shelf", { levelId: levelId }, "back");
      return;
    }

    var chapterMap = {};
    (book.chapters || []).forEach(function (ch) {
      chapterMap[ch.chapter] = ch;
    });

    var lastRead = stateApi.getBookLastRead(levelId, book.id);
    var rowsHtml = "";
    for (var n = 1; n <= totalArc; n++) {
      var chObj = chapterMap[n];
      var unlocked = stateApi.isChapterUnlocked(levelId, n);
      var maxWord = n * 20;
      var roman = ROMAN[n - 1] || String(n);

      if (chObj && unlocked) {
        var chProg = stateApi.getReadingProgress(levelId, book.id, n);
        var isCurrentCh = lastRead && lastRead.chapter === n;
        var pageHint = "";
        if (isCurrentCh && lastRead.layout !== "scroll" && lastRead.totalPages) {
          pageHint = " · Page " + ((lastRead.page || 0) + 1) + " of " + lastRead.totalPages;
        } else if (chProg && chProg.page > 0 && chProg.totalPages) {
          pageHint = " · Page " + (chProg.page + 1) + " of " + chProg.totalPages;
        }

        rowsHtml +=
          '<li>' +
            '<button type="button" class="chapter-row chapter-row--unlocked" data-open-chapter="' + n + '">' +
              '<span class="unit-row-left">' +
                '<span class="chapter-title-zh" lang="zh-Hans">' + esc(chObj.titleZh) + '</span>' +
                '<span class="chapter-title-en">' + esc(chObj.titleEn) + ' · Words 1–' + maxWord + esc(pageHint) + '</span>' +
              '</span>' +
              '<span class="unit-row-action">' + (isCurrentCh ? 'Continue →' : 'Read →') + '</span>' +
            '</button>' +
          '</li>';
      } else if (chObj && !unlocked) {
        var unitUnlocked = stateApi.isUnitUnlocked(levelId, n);
        rowsHtml +=
          '<li>' +
            '<div class="chapter-row chapter-row--locked">' +
              '<div class="chapter-lock-header">' +
                icons.get("lock", 16) +
                '<span>Chapter ' + roman + ' · Words 1–' + maxWord + '</span>' +
              '</div>' +
              '<p class="chapter-lock-note">Master Learn Exercise ' + roman + ' (Unit ' + n + ') to unlock this chapter.</p>' +
              '<button type="button" class="chapter-jump-link" data-jump-unit="' + n + '" data-unit-open="' + (unitUnlocked ? '1' : '0') + '">' +
                (unitUnlocked ? 'Go to Exercise ' + roman + ' →' : 'View Learn Exercises →') +
              '</button>' +
            '</div>' +
          '</li>';
      } else {
        rowsHtml +=
          '<li>' +
            '<div class="chapter-row chapter-row--upcoming">' +
              '<span class="unit-row-left">' +
                '<span class="unit-row-title">Chapter ' + roman + '</span>' +
                '<span class="unit-row-range">Words 1–' + maxWord + '</span>' +
              '</span>' +
              '<span class="tech-label" lang="zh-Hans">In Preparation · 敬请期待</span>' +
            '</div>' +
          '</li>';
      }
    }

    root.innerHTML =
      '<section class="view-screen" aria-labelledby="book-title">' +
        '<header class="top-bar">' +
          '<button type="button" id="btn-back-shelf" class="back-link">← Books</button>' +
          '<span class="level-pill">' + esc(book.genreEn + ' · ' + book.genreZh) + '</span>' +
        '</header>' +

        '<div class="book-banner">' +
          '<span class="genre-emblem">' + icons.get(book.icon, 24) + '</span>' +
          '<div class="genre-info">' +
            '<h1 id="book-title" class="genre-title-zh" lang="zh-Hans">' + esc(book.bookTitleZh) + '</h1>' +
            '<p class="genre-title-en">' + esc(book.bookTitleEn) + '</p>' +
            (book.premise ? '<p class="tech-label" style="margin-top:4px;">' + esc(book.premise) + '</p>' : '') +
          '</div>' +
        '</div>' +

        '<ol class="chapter-list">' + rowsHtml + '</ol>' +
      '</section>';

    root.querySelector("#btn-back-shelf").addEventListener("click", function () {
      window.HSKApp.router.navigate("reader-shelf", { levelId: levelId }, "back");
    });

    root.querySelectorAll("[data-open-chapter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var chNum = Number(btn.getAttribute("data-open-chapter"));
        window.HSKApp.router.navigate("reader-view", {
          levelId: levelId,
          bookId: book.id,
          chapterNum: chNum
        }, "forward");
      });
    });

    root.querySelectorAll("[data-jump-unit]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var uNum = Number(btn.getAttribute("data-jump-unit"));
        var isOpen = btn.getAttribute("data-unit-open") === "1";
        if (isOpen) {
          window.HSKApp.router.navigate("learn-unit-sheet", {
            levelId: levelId,
            unitNum: uNum
          }, "forward");
        } else {
          window.HSKApp.router.navigate("learn-units", { levelId: levelId }, "forward");
        }
      });
    });
  }

  window.HSKApp.router.register("reader-shelf", renderReaderShelf);
  window.HSKApp.router.register("reader-chapters", renderReaderChapters);
})();
