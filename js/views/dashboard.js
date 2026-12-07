/* ==========================================================================
   View B: 2-Button Main Dashboard (Table of Contents)
   ========================================================================== */
(function () {
  window.HSKApp = window.HSKApp || {};

  function renderDashboard(root, params) {
    var esc = window.HSKApp.esc;
    var icons = window.HSKApp.icons;
    var stateApi = window.HSKApp.state;
    var levelId = (params && params.levelId) || stateApi.get().activeLevel || "hsk1";
    var meta = window.HSKApp.getLevelMeta(levelId);
    var units = window.HSKApp.getVocabUnits(levelId);
    var books = window.HSKApp.getStoryBooks(levelId);
    var lvlState = stateApi.getLevel(levelId);

    // Calm empty state for unauthored volumes (HSK 2 & HSK 3 in v1)
    if (units.length === 0) {
      root.innerHTML =
        '<section class="view-screen" aria-labelledby="dash-title">' +
          '<header class="top-bar">' +
            '<button type="button" id="btn-back-hub" class="back-link">← Volumes</button>' +
            '<span class="level-pill">' + esc(meta.roman + ' · ' + meta.label) + '</span>' +
          '</header>' +

          '<div class="dashboard-heading">' +
            '<h1 id="dash-title" class="dashboard-vol-zh" lang="zh-Hans">' + esc(meta.zh) + '</h1>' +
            '<p class="dashboard-vol-en">' + esc(meta.roman + ' · ' + meta.label) + '</p>' +
          '</div>' +

          '<div class="empty-volume-card">' +
            '<p class="empty-volume-zh" lang="zh-Hans">敬请期待</p>' +
            '<p class="empty-volume-text">' +
              esc(meta.label) + ' (300 words &amp; 4 serialized books) is being prepared for a future edition. Begin your reading journey with Volume I (HSK 1).' +
            '</p>' +
            '<button type="button" id="btn-go-hsk1" class="zen-btn zen-btn--primary">Open Volume I · HSK 1</button>' +
          '</div>' +
        '</section>';

      root.querySelector("#btn-back-hub").addEventListener("click", function () {
        window.HSKApp.router.navigate("hub", {}, "back");
      });
      root.querySelector("#btn-go-hsk1").addEventListener("click", function () {
        stateApi.setActiveLevel("hsk1");
        window.HSKApp.router.navigate("dashboard", { levelId: "hsk1" }, "forward");
      });
      return;
    }

    var nextUnitNum = stateApi.getNextActiveUnit(levelId, units.length);
    var learnQueueText = "All " + units.length + " Exercises Mastered";
    if (nextUnitNum) {
      var nextUnitObj = units.find(function (u) { return u.unit === nextUnitNum; });
      if (nextUnitObj) {
        var prog = stateApi.getUnitProgress(levelId, nextUnitNum, nextUnitObj.words);
        if (prog.masteredCount >= prog.total && prog.total > 0) {
          learnQueueText = "Exercise " + nextUnitObj.roman + " · Final Test Ready";
        } else if (prog.masteredCount > 0 || prog.familiarCount > 0) {
          learnQueueText = "Exercise " + nextUnitObj.roman + " · ● " + prog.masteredCount + " · ◐ " + prog.familiarCount + " / " + prog.total;
        } else {
          learnQueueText = "Next: Exercise " + nextUnitObj.roman + " · Words " + nextUnitObj.wordRange;
        }
      } else {
        learnQueueText = "Next: Unit " + nextUnitNum;
      }
    }

    var classroomOn = stateApi.isClassroomMode();
    var activeBooks = books.filter(function (b) { return !b.locked; });
    var unlockedChaptersCount = lvlState.unlockedChapters.length;
    var booksSubtitle = classroomOn
      ? activeBooks.length + " Active Stories · Free Browse Open"
      : activeBooks.length + " Active Stories · " + unlockedChaptersCount + " / " + units.length + " Chapters Unlocked";
    var followedIds = stateApi.getFollowedBooks(levelId);
    var topBook = null;
    for (var fi = 0; fi < followedIds.length; fi++) {
      var candidate = activeBooks.find(function (b) { return b.id === followedIds[fi]; });
      if (candidate) {
        topBook = candidate;
        break;
      }
    }
    var activeBookContinueHtml = "";
    if (topBook) {
      var lastRead = stateApi.getBookLastRead(levelId, topBook.id);
      if (lastRead && lastRead.chapter && stateApi.isChapterUnlocked(levelId, lastRead.chapter)) {
        var posStr = lastRead.layout === "scroll"
          ? "Ch. " + lastRead.chapter + ", " + Math.round((lastRead.scrollRatio || 0) * 100) + "%"
          : "Ch. " + lastRead.chapter + ", Page " + ((lastRead.page || 0) + 1) + " of " + Math.max((lastRead.page || 0) + 1, lastRead.totalPages || 1);
        booksSubtitle = "Reading: " + topBook.bookTitleZh + " · " + posStr;
        activeBookContinueHtml =
          '<button type="button" id="btn-dash-continue-book" class="dashboard-continue-bar" data-book-id="' + esc(topBook.id) + '">' +
            '<span class="dashboard-continue-copy">' +
              '<span class="dashboard-continue-label">Continue Reading</span>' +
              '<span class="dashboard-continue-book" lang="zh-Hans">' + esc(topBook.bookTitleZh) + ' · ' + esc(posStr) + '</span>' +
            '</span>' +
            '<span class="dashboard-continue-cta">Resume →</span>' +
          '</button>';
      } else {
        booksSubtitle = "Following: " + topBook.bookTitleZh + " · " + unlockedChaptersCount + " / " + units.length + " Open";
      }
    }

    root.innerHTML =
      '<section class="view-screen" aria-labelledby="dash-title">' +
        '<header class="top-bar">' +
          '<button type="button" id="btn-back-hub" class="back-link">← Volumes</button>' +
          '<div class="level-pills-group">' +
            (classroomOn ? '<span class="classroom-pill">Classroom</span>' : '') +
            '<span class="level-pill">' + esc(meta.roman + ' · ' + meta.label) + '</span>' +
          '</div>' +
        '</header>' +

        '<div class="dashboard-heading">' +
          '<h1 id="dash-title" class="dashboard-vol-zh" lang="zh-Hans">' + esc(meta.zh) + '</h1>' +
          '<p class="dashboard-vol-en">' + esc(meta.roman + ' · ' + meta.label) + '</p>' +
        '</div>' +

        '<div class="dashboard-tiles">' +
          '<button type="button" id="tile-learn" class="dashboard-tile">' +
            '<span class="dashboard-tile-icon">' + icons.get("brush", 22) + '</span>' +
            '<span class="dashboard-tile-body">' +
              '<span class="dashboard-tile-zh" lang="zh-Hans">学习</span>' +
              '<span class="dashboard-tile-en">Learn Mode</span>' +
              '<span class="dashboard-tile-queue">' + esc(learnQueueText) + '</span>' +
            '</span>' +
          '</button>' +

          '<button type="button" id="tile-books" class="dashboard-tile">' +
            '<span class="dashboard-tile-icon">' + icons.get("book", 22) + '</span>' +
            '<span class="dashboard-tile-body">' +
              '<span class="dashboard-tile-zh" lang="zh-Hans">阅览</span>' +
              '<span class="dashboard-tile-en">Story Books</span>' +
              '<span class="dashboard-tile-queue">' + esc(booksSubtitle) + '</span>' +
            '</span>' +
          '</button>' +
        '</div>' +

        activeBookContinueHtml +

        '<button type="button" id="btn-dash-placement" class="placement-banner">' +
          '<span class="placement-banner-text">Already know some <strong>' + esc(meta.label) + '</strong>? Test all words shuffled to unlock chapters fast.</span>' +
          '<span class="placement-banner-cta" lang="zh-Hans">水平测试 →</span>' +
        '</button>' +

        '<p class="dashboard-progress-note" style="margin-top: 0;">' +
          'Study words (<strong>◐</strong>), pass Reading &amp; Recall checks (<strong>●</strong>), then score <strong>80%+ on the 20-question Final Test</strong> to earn the Cinnabar seal and unlock the matching chapter across your active stories.' +
        '</p>' +
      '</section>';

    root.querySelector("#btn-back-hub").addEventListener("click", function () {
      window.HSKApp.router.navigate("hub", {}, "back");
    });

    root.querySelector("#tile-learn").addEventListener("click", function () {
      window.HSKApp.router.navigate("learn-units", { levelId: levelId }, "forward");
    });

    root.querySelector("#tile-books").addEventListener("click", function () {
      window.HSKApp.router.navigate("reader-shelf", { levelId: levelId }, "forward");
    });

    var continueBookBtn = root.querySelector("#btn-dash-continue-book");
    if (continueBookBtn) {
      continueBookBtn.addEventListener("click", function () {
        var bId = continueBookBtn.getAttribute("data-book-id");
        window.HSKApp.router.navigate("reader-view", { levelId: levelId, bookId: bId }, "forward");
      });
    }

    root.querySelector("#btn-dash-placement").addEventListener("click", function () {
      window.HSKApp.router.navigate("placement", { levelId: levelId, returnTo: "dashboard" }, "forward");
    });
  }

  window.HSKApp.router.register("dashboard", renderDashboard);
})();
