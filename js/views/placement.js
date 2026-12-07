/* ==========================================================================
   HSK Level Placement Check (水平测试)
   Shuffled whole-level assessment in two learner-chosen modes:
     1. Shuffled 4-Choice Exam (with "Don't Know" button & fast 1-tap pace)
     2. Shuffled Self-Rating Cards (rapid Know / Don't Know with tap-to-peek)
   Auto-credits every known word (●) & unlocks all >=80% units and chapters.
   ========================================================================== */
(function () {
  window.HSKApp = window.HSKApp || {};

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function buildPoolChoices(targetItem, allItems) {
    var seenEn = {};
    seenEn[targetItem.word.english] = true;
    var distractors = [];
    var attempts = 0;
    while (distractors.length < 3 && attempts < 120) {
      attempts += 1;
      var pick = allItems[Math.floor(Math.random() * allItems.length)];
      if (pick.word.id !== targetItem.word.id && !seenEn[pick.word.english]) {
        seenEn[pick.word.english] = true;
        distractors.push(pick.word);
      }
    }
    return shuffle([targetItem.word].concat(distractors));
  }

  function renderPlacement(root, params) {
    var esc = window.HSKApp.esc;
    var icons = window.HSKApp.icons;
    var stateApi = window.HSKApp.state;
    var audioApi = window.HSKApp.audio;

    var levelId = (params && params.levelId) || stateApi.get().activeLevel || "hsk1";
    var returnTo = (params && params.returnTo) || "dashboard";
    var meta = window.HSKApp.getLevelMeta(levelId);
    var units = window.HSKApp.getVocabUnits(levelId);

    if (units.length === 0) {
      window.HSKApp.router.navigate(returnTo, { levelId: levelId }, "back");
      return;
    }

    // Flatten all words across the HSK level
    var allItems = [];
    units.forEach(function (u) {
      (u.words || []).forEach(function (w) {
        allItems.push({ unitNum: u.unit, word: w });
      });
    });

    var phase = "intro"; // "intro" | "choice" | "self" | "summary"
    var deck = [];
    var index = 0;
    var answers = [];
    var currentChoices = [];
    var lockedChoice = false;
    var flashChoiceId = null;
    var flashWasDontKnow = false;
    var peeked = false;
    var lastWhisper = null;
    var report = null;
    var advanceTimer = null;

    function clearTimer() {
      if (advanceTimer) {
        clearTimeout(advanceTimer);
        advanceTimer = null;
      }
    }

    function isSoundOn() {
      return stateApi.getPref("soundEnabled") !== false;
    }

    function renderSoundBtn() {
      var soundOn = isSoundOn();
      return (
        '<button type="button" id="btn-place-sound" class="sound-toggle-btn' + (soundOn ? '' : ' sound-toggle-btn--silent') + '" aria-pressed="' + (!soundOn) + '">' +
          icons.get(soundOn ? "speaker" : "speakerOff", 14) +
          '<span>' + (soundOn ? 'Sound' : 'Silent') + '</span>' +
        '</button>'
      );
    }

    function bindSoundBtn() {
      var btn = root.querySelector("#btn-place-sound");
      if (!btn) return;
      btn.addEventListener("click", function () {
        var next = !isSoundOn();
        stateApi.setPref("soundEnabled", next);
        if (!next) audioApi.stop();
        window.HSKApp.showToast(next ? "Sound enabled." : "Silent Mode on.");
        render();
      });
    }

    function startMode(mode) {
      clearTimer();
      phase = mode;
      deck = shuffle(allItems);
      index = 0;
      answers = [];
      lockedChoice = false;
      flashChoiceId = null;
      flashWasDontKnow = false;
      peeked = false;
      lastWhisper = null;
      report = null;
      if (mode === "choice" && deck[0]) {
        currentChoices = buildPoolChoices(deck[0], allItems);
      }
      render();
    }

    function finishAndGrade() {
      clearTimer();
      report = stateApi.applyPlacementResults(levelId, answers, units);
      phase = "summary";
      render();
    }

    // ==================== INTRO SCREEN (2-MODE PICKER) ====================
    function renderIntro() {
      root.innerHTML =
        '<section class="view-screen" aria-labelledby="place-title">' +
          '<header class="top-bar">' +
            '<button type="button" id="btn-place-back" class="back-link">← Back</button>' +
            renderSoundBtn() +
          '</header>' +

          '<div class="section-intro">' +
            '<h1 id="place-title" class="section-heading">' + esc(meta.label) + ' Placement Check · 水平测试</h1>' +
            '<p class="section-sub">Already know some Chinese? Test across all ' + allItems.length + ' ' + esc(meta.label) + ' words in random order. Choose your preferred format:</p>' +
          '</div>' +

          '<div class="placement-mode-list">' +
            '<button type="button" id="btn-start-choice" class="placement-mode-card">' +
              '<span class="placement-mode-tag">Recommended · Objective</span>' +
              '<span class="placement-mode-zh" lang="zh-Hans">客观测试 · Shuffled 4-Choice Exam</span>' +
              '<span class="placement-mode-desc">See Hanzi only, pick the right meaning from 4 options or tap Don\'t Know. Snappy 1-tap advance with zero guessing.</span>' +
            '</button>' +

            '<button type="button" id="btn-start-self" class="placement-mode-card">' +
              '<span class="placement-mode-tag">Fastest · Honor System</span>' +
              '<span class="placement-mode-zh" lang="zh-Hans">快速自测 · Shuffled Self-Rating Cards</span>' +
              '<span class="placement-mode-desc">Rapidly go through all ' + allItems.length + ' shuffled Hanzi tapping Know or Don\'t Know (tap any card to peek if unsure).</span>' +
            '</button>' +
          '</div>' +

          '<p class="dashboard-progress-note">' +
            'Tap <strong>Finish &amp; Grade</strong> at any time. Every word you know is saved as <strong>Mastered (●)</strong>, and every exercise scoring <strong>80%+ (16/20)</strong> automatically earns its seal and unlocks its Story Chapter.' +
          '</p>' +
        '</section>';

      root.querySelector("#btn-place-back").addEventListener("click", function () {
        window.HSKApp.router.navigate(returnTo, { levelId: levelId }, "back");
      });
      bindSoundBtn();

      root.querySelector("#btn-start-choice").addEventListener("click", function () {
        startMode("choice");
      });
      root.querySelector("#btn-start-self").addEventListener("click", function () {
        startMode("self");
      });
    }

    // ==================== MODE 1: SHUFFLED 4-CHOICE EXAM ====================
    function renderChoiceExam() {
      var item = deck[index];
      if (!item) {
        finishAndGrade();
        return;
      }
      var w = item.word;
      var pct = Math.round(((index + 1) / deck.length) * 100);

      var choicesHtml = currentChoices.map(function (opt) {
        var cls = "choice-btn";
        if (lockedChoice) {
          if (opt.id === w.id) cls += " choice-btn--correct";
          else if (opt.id === flashChoiceId) cls += " choice-btn--wrong";
          else cls += " choice-btn--dim";
        }
        return (
          '<button type="button" class="' + cls + '" data-pick-id="' + esc(opt.id) + '"' + (lockedChoice ? ' disabled' : '') + '>' +
            '<span class="choice-btn-en">' + esc(opt.english) + '</span>' +
          '</button>'
        );
      }).join("");

      var whisperHtml = lastWhisper
        ? '<p class="placement-whisper ' + (lastWhisper.known ? 'placement-whisper--ok' : 'placement-whisper--miss') + '">' +
            'Last: <span lang="zh-Hans">' + esc(lastWhisper.hanzi) + '</span> (' + esc(lastWhisper.pinyin) + ') — ' + esc(lastWhisper.english) +
            (lastWhisper.known ? ' ✓' : ' ✕') +
          '</p>'
        : '<p class="placement-whisper">Shuffled across all ' + units.length + ' exercises · tap an option or Don\'t Know</p>';

      root.innerHTML =
        '<section class="view-screen" aria-labelledby="place-exam-title">' +
          '<header class="session-top-bar">' +
            '<button type="button" id="btn-place-exit" class="back-link">← Exit</button>' +
            '<h1 id="place-exam-title" class="visually-hidden">' + esc(meta.label) + ' Shuffled Placement Exam</h1>' +
            '<span class="session-counter">' + (index + 1) + ' / ' + deck.length + '</span>' +
            '<button type="button" id="btn-finish-now" class="placement-finish-btn"' + (answers.length === 0 ? ' disabled' : '') + '>Finish &amp; Grade</button>' +
          '</header>' +

          '<div class="progress-hairline" aria-hidden="true">' +
            '<div class="progress-hairline-fill" style="--progress-pct: ' + pct + '%; background-color: var(--seal-cinnabar);"></div>' +
          '</div>' +

          '<div class="study-card" style="min-height: 180px;">' +
            '<span class="quiz-eyebrow">水平测试 · Shuffled Exam</span>' +
            '<p class="card-hanzi-large" lang="zh-Hans">' + esc(w.hanzi) + '</p>' +
          '</div>' +

          '<div class="choice-grid">' + choicesHtml + '</div>' +

          '<div class="session-controls session-controls--single" style="margin-top: 10px;">' +
            '<button type="button" id="btn-choice-dontknow" class="zen-btn zen-btn--subtle' + (flashWasDontKnow ? ' choice-btn--wrong' : '') + '"' + (lockedChoice ? ' disabled' : '') + '>✕ Don\'t Know — Skip</button>' +
          '</div>' +

          whisperHtml +
        '</section>';

      root.querySelector("#btn-place-exit").addEventListener("click", function () {
        clearTimer();
        window.HSKApp.router.navigate(returnTo, { levelId: levelId }, "back");
      });

      root.querySelector("#btn-finish-now").addEventListener("click", finishAndGrade);

      function recordChoice(pickedId, isDontKnow) {
        if (lockedChoice) return;
        var isCorrect = !isDontKnow && pickedId === w.id;
        lockedChoice = true;
        flashChoiceId = pickedId;
        flashWasDontKnow = Boolean(isDontKnow);

        answers.push({ unitNum: item.unitNum, wordId: w.id, known: isCorrect });
        lastWhisper = { hanzi: w.hanzi, pinyin: w.pinyin, english: w.english, known: isCorrect };
        if (isSoundOn()) audioApi.speak(w.hanzi);
        render();

        advanceTimer = setTimeout(function () {
          advanceTimer = null;
          if (index + 1 >= deck.length) {
            finishAndGrade();
          } else {
            index += 1;
            lockedChoice = false;
            flashChoiceId = null;
            flashWasDontKnow = false;
            currentChoices = buildPoolChoices(deck[index], allItems);
            render();
          }
        }, 360);
      }

      root.querySelectorAll("[data-pick-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          recordChoice(btn.getAttribute("data-pick-id"), false);
        });
      });

      var dkBtn = root.querySelector("#btn-choice-dontknow");
      if (dkBtn) {
        dkBtn.addEventListener("click", function () {
          recordChoice(null, true);
        });
      }
    }

    // ==================== MODE 2: SHUFFLED SELF-RATING CARDS ====================
    function renderSelfCards() {
      var item = deck[index];
      if (!item) {
        finishAndGrade();
        return;
      }
      var w = item.word;
      var pct = Math.round(((index + 1) / deck.length) * 100);

      var cardBody = !peeked
        ? '<span class="quiz-eyebrow">快速自测 · Self-Rating</span>' +
          '<p class="card-hanzi-large" lang="zh-Hans">' + esc(w.hanzi) + '</p>' +
          '<p class="card-flip-cue">Tap card to peek if unsure</p>'
        : '<span class="quiz-eyebrow">快速自测 · Peek</span>' +
          '<p class="card-hanzi-large" lang="zh-Hans">' + esc(w.hanzi) + '</p>' +
          '<p class="card-pinyin">' + esc(w.pinyin) + '</p>' +
          '<p class="card-english-hint">' + esc(w.english) + '</p>';

      root.innerHTML =
        '<section class="view-screen" aria-labelledby="place-self-title">' +
          '<header class="session-top-bar">' +
            '<button type="button" id="btn-place-exit" class="back-link">← Exit</button>' +
            '<h1 id="place-self-title" class="visually-hidden">' + esc(meta.label) + ' Self-Rating Check</h1>' +
            '<span class="session-counter">' + (index + 1) + ' / ' + deck.length + '</span>' +
            '<button type="button" id="btn-finish-now" class="placement-finish-btn"' + (answers.length === 0 ? ' disabled' : '') + '>Finish &amp; Grade</button>' +
          '</header>' +

          '<div class="progress-hairline" aria-hidden="true">' +
            '<div class="progress-hairline-fill" style="--progress-pct: ' + pct + '%; background-color: var(--pine-sage);"></div>' +
          '</div>' +

          '<div id="self-card" class="study-card study-card--interactive">' +
            cardBody +
          '</div>' +

          '<div class="session-controls">' +
            '<button type="button" id="btn-self-no" class="zen-btn btn-dont-know">✕ Don\'t Know</button>' +
            '<button type="button" id="btn-self-yes" class="zen-btn zen-btn--primary" style="padding: 13px 12px;">✓ I Know This</button>' +
          '</div>' +

          '<p class="placement-whisper">Shuffled across all ' + units.length + ' exercises · Known so far: ' +
            answers.filter(function (a) { return a.known; }).length + ' / ' + answers.length +
          '</p>' +
        '</section>';

      root.querySelector("#btn-place-exit").addEventListener("click", function () {
        window.HSKApp.router.navigate(returnTo, { levelId: levelId }, "back");
      });

      root.querySelector("#btn-finish-now").addEventListener("click", finishAndGrade);

      root.querySelector("#self-card").addEventListener("click", function () {
        peeked = !peeked;
        if (peeked && isSoundOn()) audioApi.speak(w.hanzi);
        render();
      });

      function submitSelf(known) {
        answers.push({ unitNum: item.unitNum, wordId: w.id, known: known });
        if (index + 1 >= deck.length) {
          finishAndGrade();
        } else {
          index += 1;
          peeked = false;
          render();
        }
      }

      root.querySelector("#btn-self-no").addEventListener("click", function () { submitSelf(false); });
      root.querySelector("#btn-self-yes").addEventListener("click", function () { submitSelf(true); });
    }

    // ==================== PLACEMENT SUMMARY & 15-UNIT BREAKDOWN ====================
    function renderSummary() {
      var r = report || {
        answeredCount: 0,
        knownCount: 0,
        totalWords: allItems.length,
        passedUnitsCount: 0,
        newlyUnlockedChapters: [],
        unitBreakdown: []
      };

      var unlockedAny = stateApi.getLevel(levelId).unlockedChapters.length > 0;
      var overallPct = r.answeredCount > 0 ? Math.round((r.knownCount / r.answeredCount) * 100) : 0;

      var unlockBanner = r.newlyUnlockedChapters.length > 0
        ? '<div class="summary-unlock-banner">Unlocked Chapters ' + esc(r.newlyUnlockedChapters.join(", ")) + ' across your active Story Books!</div>'
        : (r.passedUnitsCount > 0
            ? '<div class="summary-unlock-banner">' + r.passedUnitsCount + ' of ' + units.length + ' exercises mastered (≥80%).</div>'
            : '');

      var gridHtml = r.unitBreakdown.map(function (u) {
        var isUnlocked = stateApi.isUnitUnlocked(levelId, u.unit);
        var cls = "placement-unit-tile" + (u.passed ? " placement-unit-tile--passed" : (u.totalMastered > 0 ? " placement-unit-tile--partial" : ""));
        var badge = u.passed
          ? '<span class="placement-tile-seal">' + u.pct + '%</span>'
          : '<span class="placement-tile-count">● ' + u.totalMastered + '/' + u.total + '</span>';

        return (
          '<button type="button" class="' + cls + '" data-open-unit="' + u.unit + '"' + (isUnlocked ? '' : ' disabled') + '>' +
            '<span class="placement-tile-roman">Ex. ' + esc(u.roman) + '</span>' +
            badge +
          '</button>'
        );
      }).join("");

      root.innerHTML =
        '<section class="view-screen" aria-labelledby="place-sum-title">' +
          '<header class="top-bar">' +
            '<button type="button" id="btn-place-done" class="back-link">← Contents</button>' +
            '<span class="level-pill">' + esc(meta.label + ' · 水平测试') + '</span>' +
          '</header>' +

          '<div class="summary-card">' +
            '<div class="summary-seal' + (r.passedUnitsCount > 0 ? '' : ' summary-seal--progress') + '">' +
              '<span class="summary-seal-pct">' + r.knownCount + ' / ' + r.answeredCount + '</span>' +
              '<span class="summary-seal-zh" lang="zh-Hans">' + overallPct + '%</span>' +
            '</div>' +

            '<h1 id="place-sum-title" class="summary-title">Placement Results</h1>' +

            '<p class="summary-detail">' +
              'You knew <strong>' + r.knownCount + '</strong> of ' + r.answeredCount + ' tested words. ' +
              'Every known word is now marked <strong>Mastered (●)</strong>, and <strong>' + r.passedUnitsCount + ' of ' + units.length + '</strong> exercises reached 80%+.' +
            '</p>' +

            unlockBanner +

            '<div class="placement-grid" aria-label="Unit breakdown">' + gridHtml + '</div>' +

            '<div class="summary-actions">' +
              (unlockedAny ? '<button type="button" id="btn-sum-books" class="zen-btn zen-btn--primary">Story Books · 阅览 →</button>' : '') +
              '<button type="button" id="btn-sum-exercises" class="zen-btn ' + (unlockedAny ? 'zen-btn--secondary' : 'zen-btn--primary') + '">View Learn Exercises →</button>' +
              '<button type="button" id="btn-sum-retake" class="zen-btn zen-btn--subtle">Run Placement Check Again</button>' +
            '</div>' +
          '</div>' +
        '</section>';

      root.querySelector("#btn-place-done").addEventListener("click", function () {
        window.HSKApp.router.navigate("dashboard", { levelId: levelId }, "back");
      });

      var booksBtn = root.querySelector("#btn-sum-books");
      if (booksBtn) {
        booksBtn.addEventListener("click", function () {
          window.HSKApp.router.navigate("reader-shelf", { levelId: levelId }, "forward");
        });
      }

      root.querySelector("#btn-sum-exercises").addEventListener("click", function () {
        window.HSKApp.router.navigate("learn-units", { levelId: levelId }, "forward");
      });

      root.querySelector("#btn-sum-retake").addEventListener("click", function () {
        phase = "intro";
        render();
      });

      root.querySelectorAll("[data-open-unit]:not(:disabled)").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var uNum = Number(btn.getAttribute("data-open-unit"));
          window.HSKApp.router.navigate("learn-unit-sheet", { levelId: levelId, unitNum: uNum }, "forward");
        });
      });
    }

    function render() {
      if (phase === "intro") renderIntro();
      else if (phase === "choice") renderChoiceExam();
      else if (phase === "self") renderSelfCards();
      else renderSummary();
    }

    render();

    return function cleanup() {
      clearTimer();
    };
  }

  window.HSKApp.router.register("placement", renderPlacement);
})();
