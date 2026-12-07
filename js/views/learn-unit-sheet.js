/* ==========================================================================
   View C2: Unit Word Sheet (词表 — 3-Tier Self-Paced Mastery & Final Test Hub)
   ========================================================================== */
(function () {
  window.HSKApp = window.HSKApp || {};

  function pickStudyBatch(words, getRec, batchSize) {
    // Prioritize ○ Don't Know first, then ◐ Familiar, then all for review
    var unknown = [];
    var familiar = [];
    words.forEach(function (w) {
      var tier = getRec(w.id).tier;
      if (tier === "none") unknown.push(w);
      else if (tier === "familiar") familiar.push(w);
    });
    var pool = unknown.concat(familiar);
    if (pool.length === 0) pool = words.slice();
    return batchSize >= pool.length ? pool.slice() : pool.slice(0, batchSize);
  }

  function pickPracticeBatch(words, getRec, batchSize) {
    // Prioritize ◐ Familiar words (ready to check!) first, then ○ Unknown, then all
    var familiar = [];
    var unknown = [];
    words.forEach(function (w) {
      var tier = getRec(w.id).tier;
      if (tier === "familiar") familiar.push(w);
      else if (tier === "none") unknown.push(w);
    });
    var pool = familiar.concat(unknown);
    if (pool.length === 0) pool = words.slice();
    return batchSize >= pool.length ? pool.slice() : pool.slice(0, batchSize);
  }

  function highlightGrammarHanzi(hanzi, highlights, esc) {
    var text = String(hanzi || "");
    var terms = Array.isArray(highlights)
      ? highlights.filter(Boolean).slice().sort(function (a, b) { return b.length - a.length; })
      : [];
    if (terms.length === 0) return esc(text);

    var out = "";
    var i = 0;
    while (i < text.length) {
      var matched = null;
      for (var t = 0; t < terms.length; t++) {
        var term = terms[t];
        if (text.slice(i, i + term.length) === term) {
          matched = term;
          break;
        }
      }
      if (matched) {
        out += '<span class="grammar-hl">' + esc(matched) + '</span>';
        i += matched.length;
      } else {
        out += esc(text[i]);
        i += 1;
      }
    }
    return out;
  }

  function renderUnitSheet(root, params) {
    var esc = window.HSKApp.esc;
    var icons = window.HSKApp.icons;
    var stateApi = window.HSKApp.state;
    var audioApi = window.HSKApp.audio;

    var levelId = (params && params.levelId) || stateApi.get().activeLevel || "hsk1";
    var unitNum = (params && params.unitNum) || 1;
    var units = window.HSKApp.getVocabUnits(levelId);
    var unitObj = units.find(function (u) { return u.unit === unitNum; });

    if (!unitObj || !unitObj.words || unitObj.words.length === 0) {
      window.HSKApp.router.navigate("learn-units", { levelId: levelId }, "back");
      return;
    }

    var batchSize = stateApi.getPref("batchSize") || 5;
    var expandedId = null;
    var showSkipConfirm = false;
    var grammarOpen = false;
    var grammarPatterns = window.HSKApp.getUnitGrammar(levelId, unitNum);

    function render() {
      var words = unitObj.words;
      var soundEnabled = stateApi.getPref("soundEnabled") !== false;
      var getRec = function (wid) { return stateApi.getWordRecord(levelId, unitNum, wid); };
      var prog = stateApi.getUnitProgress(levelId, unitNum, words);
      var isCompleted = stateApi.isUnitCompleted(levelId, unitNum);
      var bestScore = stateApi.getLevel(levelId).unitScores[String(unitNum)];

      var masteredPct = Math.round((prog.masteredCount / prog.total) * 100);
      var familiarPct = Math.round((prog.familiarCount / prog.total) * 100);
      var allMastered = prog.masteredCount >= prog.total;

      var studyBatch = pickStudyBatch(words, getRec, batchSize);
      var practiceBatch = pickPracticeBatch(words, getRec, batchSize);
      var unmasteredTotal = prog.unknownCount + prog.familiarCount;
      var allLabel = unmasteredTotal > 0 && unmasteredTotal < prog.total
        ? "All (" + unmasteredTotal + ")"
        : "All " + prog.total;

      // Final 20-Word Test block
      var finalAreaHtml = "";
      if (isCompleted) {
        finalAreaHtml =
          '<div class="sheet-final-area">' +
            '<div class="sheet-final-row">' +
              '<span class="sheet-mastery-note"><strong>Seal Earned (' + bestScore + '%)</strong> · Chapter ' + unitNum + ' unlocked.</span>' +
              '<button type="button" id="btn-final-test" class="sheet-testout-link">Retake Final Test →</button>' +
            '</div>' +
            '<button type="button" id="btn-sheet-story-books" class="zen-btn zen-btn--primary">Story Books · 阅览 →</button>' +
          '</div>';
      } else if (allMastered) {
        finalAreaHtml =
          '<div class="sheet-final-area">' +
            '<button type="button" id="btn-final-test" class="zen-btn zen-btn--seal">Take Final Test · 总测 →</button>' +
            '<p class="sheet-mastery-note" style="text-align:center;">All 20 words mastered! Score 80%+ (16/20) on the 20-question Final Test to earn the seal &amp; unlock Chapter ' + unitNum + '.</p>' +
          '</div>';
      } else {
        finalAreaHtml =
          '<div class="sheet-final-area">' +
            '<div class="sheet-final-row">' +
              '<span class="sheet-mastery-note">Master all 20 words (●) for the Final Test.</span>' +
              '<button type="button" id="btn-final-test" class="sheet-testout-link">Test Out Early →</button>' +
            '</div>' +
          '</div>';
      }

      var listHtml = words.map(function (w) {
        var rec = getRec(w.id);
        var dotClass = "mastery-dot" +
          (rec.tier === "mastered" ? " mastery-dot--mastered" : (rec.tier === "familiar" ? " mastery-dot--familiar" : ""));
        var tierLabel = rec.tier === "mastered" ? "Mastered" : (rec.tier === "familiar" ? "Kinda know" : "Don't know");
        var isOpen = expandedId === w.id;
        var detailHtml = "";

        if (isOpen) {
          var roleChip = w.role
            ? '<span class="word-role-chip">' + esc(w.role) + '</span>'
            : '';
          detailHtml =
            '<div class="word-sheet-detail">' +
              '<div class="word-check-chips">' +
                '<span class="word-check-chip' + (rec.read ? ' word-check-chip--done' : '') + '">Reading 认字 ' + (rec.read ? '✓' : '○') + '</span>' +
                '<span class="word-check-chip' + (rec.listen ? ' word-check-chip--done' : '') + '">Recall 识字 ' + (rec.listen ? '✓' : '○') + '</span>' +
                roleChip +
              '</div>' +
              (w.example
                ? '<div class="card-example-box">' +
                    '<p class="card-example-zh" lang="zh-Hans">' + esc(w.example.hanzi) + '</p>' +
                    '<p class="card-example-py">' + esc(w.example.pinyin) + '</p>' +
                    '<p class="card-example-en">' + esc(w.example.english) + '</p>' +
                  '</div>'
                : '') +
              (w.note ? '<p class="card-memory-note">' + esc(w.note) + '</p>' : '') +
            '</div>';
        }

        return (
          '<li class="word-sheet-item">' +
            '<button type="button" class="word-sheet-btn" data-word-id="' + esc(w.id) + '" aria-expanded="' + isOpen + '">' +
              '<span class="' + dotClass + '" aria-label="' + tierLabel + '"></span>' +
              '<span class="word-sheet-hanzi" lang="zh-Hans">' + esc(w.hanzi) + '</span>' +
              '<span class="word-sheet-mid">' +
                '<span class="word-sheet-pinyin">' + esc(w.pinyin) + '</span>' +
                '<span class="word-sheet-en">' + esc(w.english) + '</span>' +
              '</span>' +
              '<span class="word-sheet-sound">' + icons.get(soundEnabled ? "speaker" : "speakerOff", 16) + '</span>' +
            '</button>' +
            detailHtml +
          '</li>'
        );
      }).join("");

      var grammarCardHtml = "";
      if (grammarPatterns.length > 0) {
        var patternCountLabel = grammarPatterns.length === 1 ? "1 Pattern" : grammarPatterns.length + " Patterns";
        var patternsInnerHtml = grammarPatterns.map(function (p) {
          var examplesHtml = (p.examples || []).map(function (ex) {
            return (
              '<div class="grammar-example-row">' +
                '<p class="grammar-example-zh" lang="zh-Hans">' + highlightGrammarHanzi(ex.hanzi, ex.highlight, esc) + '</p>' +
                '<p class="grammar-example-py">' + esc(ex.pinyin) + '</p>' +
                '<p class="grammar-example-en">' + esc(ex.english) + '</p>' +
              '</div>'
            );
          }).join("");

          return (
            '<div class="grammar-pattern-item">' +
              '<h2 class="grammar-pattern-title">' + esc(p.title) + '</h2>' +
              '<p class="grammar-formula">' + esc(p.formula) + '</p>' +
              '<p class="grammar-rule-note">' + esc(p.note) + '</p>' +
              (examplesHtml ? '<div class="grammar-examples-list">' + examplesHtml + '</div>' : '') +
            '</div>'
          );
        }).join("");

        grammarCardHtml =
          '<details id="unit-grammar-card" class="grammar-card"' + (grammarOpen ? ' open' : '') + '>' +
            '<summary class="grammar-card-summary">' +
              '<span class="grammar-card-summary-left">' +
                '<span class="grammar-card-eyebrow">Grammar Notes · 语法 (' + patternCountLabel + ')</span>' +
                '<span class="grammar-card-sub">Tap to view sentence formulas &amp; examples</span>' +
              '</span>' +
            '</summary>' +
            '<div class="grammar-card-body">' +
              patternsInnerHtml +
              '<div class="grammar-card-footer">' +
                '<button type="button" data-launch-grammar="1" class="sheet-testout-link">Start Grammar Drill · 练语法 →</button>' +
              '</div>' +
            '</div>' +
          '</details>';
      }

      var grammarActionHtml = grammarPatterns.length > 0
        ? '<button type="button" id="btn-practice-grammar" data-launch-grammar="1" class="zen-btn btn-grammar-drill">' +
            '<span>Practice Grammar · 练语法</span>' +
            '<span class="btn-grammar-drill-meta">填空 · 组句 →</span>' +
          '</button>'
        : '';

      root.innerHTML =
        '<section class="view-screen" aria-labelledby="sheet-title">' +
          '<header class="top-bar">' +
            '<button type="button" id="btn-back-units" class="back-link">← Exercises</button>' +
            '<button type="button" id="btn-toggle-sound" class="sound-toggle-btn' + (soundEnabled ? '' : ' sound-toggle-btn--silent') + '" aria-pressed="' + (!soundEnabled) + '">' +
              icons.get(soundEnabled ? "speaker" : "speakerOff", 14) +
              '<span>' + (soundEnabled ? 'Sound On' : 'Silent Mode') + '</span>' +
            '</button>' +
          '</header>' +

          '<div class="section-intro" style="margin-bottom: 14px;">' +
            '<h1 id="sheet-title" class="section-heading">Exercise ' + esc(unitObj.roman) + (unitObj.title ? ' · ' + esc(unitObj.title) : ' · 词表') + '</h1>' +
            '<p class="section-sub">Words ' + esc(unitObj.wordRange) + ' · Tap any word to see its example &amp; check progress.</p>' +
            (unitObj.pattern ? '<p class="unit-pattern-line">Pattern: <em>' + esc(unitObj.pattern) + '</em></p>' : '') +
          '</div>' +

          '<div class="sheet-control-card">' +
            '<div class="sheet-tier-legend" aria-label="Word mastery breakdown">' +
              '<span class="tier-chip"><span class="mastery-dot"></span><strong>' + prog.unknownCount + '</strong> New</span>' +
              '<span class="tier-chip"><span class="mastery-dot mastery-dot--familiar"></span><strong>' + prog.familiarCount + '</strong> Kinda Know</span>' +
              '<span class="tier-chip"><span class="mastery-dot mastery-dot--mastered"></span><strong>' + prog.masteredCount + '</strong> Mastered</span>' +
            '</div>' +

            '<div class="progress-hairline progress-hairline--tiered" aria-hidden="true">' +
              '<div class="progress-seg--mastered" style="--mastered-pct: ' + masteredPct + '%;"></div>' +
              '<div class="progress-seg--familiar" style="--familiar-pct: ' + familiarPct + '%;"></div>' +
            '</div>' +

            '<div class="sheet-pace-row">' +
              '<span class="sheet-pace-label">Your Pace</span>' +
              '<div class="pace-pills" role="group" aria-label="Batch size">' +
                '<button type="button" data-pace="5" class="pace-pill' + (batchSize === 5 ? ' pace-pill--active' : '') + '" aria-pressed="' + (batchSize === 5) + '">5</button>' +
                '<button type="button" data-pace="10" class="pace-pill' + (batchSize === 10 ? ' pace-pill--active' : '') + '" aria-pressed="' + (batchSize === 10) + '">10</button>' +
                '<button type="button" data-pace="20" class="pace-pill' + (batchSize === 20 ? ' pace-pill--active' : '') + '" aria-pressed="' + (batchSize === 20) + '">' + esc(allLabel) + '</button>' +
              '</div>' +
            '</div>' +

            '<div class="sheet-actions">' +
              '<button type="button" id="btn-start-study" class="zen-btn zen-btn--secondary">Study ' + studyBatch.length + ' · 学词</button>' +
              '<button type="button" id="btn-start-practice" class="zen-btn zen-btn--primary">Practice ' + practiceBatch.length + ' · 测验</button>' +
            '</div>' +

            grammarActionHtml +

            finalAreaHtml +
          '</div>' +

          grammarCardHtml +

          '<div class="sheet-list-header">' +
            '<span class="sheet-list-title">Word Sheet · 20 Words</span>' +
            '<span class="tech-label">' + (soundEnabled ? 'Tap to listen &amp; expand' : 'Silent · Tap to expand') + '</span>' +
          '</div>' +

          '<ul class="word-sheet-list">' + listHtml + '</ul>' +

          (!isCompleted
            ? '<footer class="sheet-skip-footer">' +
                (!showSkipConfirm
                  ? '<button type="button" id="btn-skip-trigger" class="sheet-skip-trigger">Already know all 20 words? Skip test</button>'
                  : '<div class="sheet-skip-confirm" role="region" aria-label="Confirm skipping test">' +
                      '<p class="sheet-skip-confirm-text">Are you sure you have mastered all ' + prog.total + ' words in Exercise ' + esc(unitObj.roman) + '? This will mark all ' + prog.total + ' words Mastered (●), stamp the unit seal, and unlock Chapter ' + unitNum + '.</p>' +
                      '<div class="sheet-skip-confirm-actions">' +
                        '<button type="button" id="btn-skip-cancel" class="zen-btn zen-btn--subtle">Cancel</button>' +
                        '<button type="button" id="btn-skip-confirm" class="zen-btn zen-btn--seal">Yes, I Mastered All ' + prog.total + '</button>' +
                      '</div>' +
                    '</div>') +
              '</footer>'
            : '') +
        '</section>';

      root.querySelector("#btn-back-units").addEventListener("click", function () {
        window.HSKApp.router.navigate("learn-units", { levelId: levelId }, "back");
      });

      root.querySelector("#btn-toggle-sound").addEventListener("click", function () {
        var nextSound = !soundEnabled;
        stateApi.setPref("soundEnabled", nextSound);
        if (!nextSound) {
          audioApi.stop();
          stateApi.setPref("earOnly", false);
        }
        window.HSKApp.showToast(nextSound ? "Sound enabled." : "Silent Mode on — study quietly anywhere.");
        render();
      });

      root.querySelectorAll("[data-pace]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var nextSize = Number(btn.getAttribute("data-pace"));
          if (nextSize === batchSize) return;
          batchSize = nextSize;
          stateApi.setPref("batchSize", batchSize);
          render();
        });
      });

      root.querySelector("#btn-start-study").addEventListener("click", function () {
        window.HSKApp.router.navigate("learn-session", {
          levelId: levelId,
          unitNum: unitNum,
          phase: "study",
          batchWords: studyBatch
        }, "forward");
      });

      root.querySelector("#btn-start-practice").addEventListener("click", function () {
        window.HSKApp.router.navigate("learn-session", {
          levelId: levelId,
          unitNum: unitNum,
          phase: "practice",
          batchWords: practiceBatch
        }, "forward");
      });

      var finalBtn = root.querySelector("#btn-final-test");
      if (finalBtn) {
        finalBtn.addEventListener("click", function () {
          window.HSKApp.router.navigate("learn-session", {
            levelId: levelId,
            unitNum: unitNum,
            phase: "final",
            batchWords: words.slice()
          }, "forward");
        });
      }

      var sheetStoriesBtn = root.querySelector("#btn-sheet-story-books");
      if (sheetStoriesBtn) {
        sheetStoriesBtn.addEventListener("click", function () {
          window.HSKApp.router.navigate("reader-shelf", { levelId: levelId }, "forward");
        });
      }

      var grammarDetails = root.querySelector("#unit-grammar-card");
      if (grammarDetails) {
        grammarDetails.addEventListener("toggle", function () {
          grammarOpen = Boolean(grammarDetails.open);
        });
      }

      root.querySelectorAll("[data-launch-grammar]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          window.HSKApp.router.navigate("learn-session", {
            levelId: levelId,
            unitNum: unitNum,
            phase: "grammar"
          }, "forward");
        });
      });

      root.querySelectorAll("[data-word-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var wid = btn.getAttribute("data-word-id");
          var wordObj = words.find(function (w) { return w.id === wid; });
          if (wordObj && soundEnabled) audioApi.speak(wordObj.hanzi);
          expandedId = expandedId === wid ? null : wid;
          render();
        });
      });

      var skipTrigger = root.querySelector("#btn-skip-trigger");
      if (skipTrigger) {
        skipTrigger.addEventListener("click", function () {
          showSkipConfirm = true;
          render();
          var cancelBtn = root.querySelector("#btn-skip-cancel");
          if (cancelBtn) cancelBtn.focus();
        });
      }

      var skipCancel = root.querySelector("#btn-skip-cancel");
      if (skipCancel) {
        skipCancel.addEventListener("click", function () {
          showSkipConfirm = false;
          render();
        });
      }

      var skipConfirm = root.querySelector("#btn-skip-confirm");
      if (skipConfirm) {
        skipConfirm.addEventListener("click", function () {
          stateApi.skipUnitAsMastered(levelId, unitNum, words, units.length);
          showSkipConfirm = false;
          window.HSKApp.showToast("Exercise " + unitObj.roman + " mastered · Chapter " + unitNum + " unlocked.");
          render();
        });
      }
    }

    render();
  }

  window.HSKApp.router.register("learn-unit-sheet", renderUnitSheet);
})();
