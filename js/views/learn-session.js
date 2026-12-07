/* ==========================================================================
   View C3: Learn Session
     1. Quizlet Active Study (学词): Hanzi -> Reveal -> ✕ Re-queue (○) / ✓ Kinda Know (◐)
     2. Dual-Check Practice (测验): Reading (认字) + Recall (识字 / optional Ear-Only) -> ● Red
     3. Cold 20-Word Final Test (总测): All 20 words, >=80% stamps seal & unlocks Chapter N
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

  // Spread identical word checks apart so Reading & Recall for the same word aren't adjacent
  function spreadQuestions(questions) {
    var list = shuffle(questions);
    for (var i = 1; i < list.length; i++) {
      var curId = list[i].word ? list[i].word.id : null;
      var prevId = list[i - 1].word ? list[i - 1].word.id : null;
      if (curId && prevId && curId === prevId) {
        for (var j = i + 1; j < list.length; j++) {
          var candId = list[j].word ? list[j].word.id : null;
          if (candId !== prevId) {
            var tmp = list[i];
            list[i] = list[j];
            list[j] = tmp;
            break;
          }
        }
      }
    }
    return list;
  }

  function highlightTargetInSentence(sentence, target, esc) {
    var text = String(sentence || "");
    var needle = String(target || "");
    if (!text || !needle) return esc(text);
    var idx = text.indexOf(needle);
    if (idx === -1) return esc(text);
    var out = "";
    var pos = 0;
    while (idx !== -1) {
      out += esc(text.slice(pos, idx));
      out += '<mark class="ctx-target">' + esc(needle) + '</mark>';
      pos = idx + needle.length;
      idx = text.indexOf(needle, pos);
    }
    out += esc(text.slice(pos));
    return out;
  }

  function buildShuffledTiles(tokens) {
    var targetStr = tokens.join("");
    var items = tokens.map(function (t, i) { return { id: i, text: t }; });
    var best = shuffle(items);
    for (var tries = 0; tries < 8; tries++) {
      if (best.map(function (x) { return x.text; }).join("") !== targetStr) {
        return best;
      }
      best = shuffle(items);
    }
    if (best.length >= 2 && best.map(function (x) { return x.text; }).join("") === targetStr) {
      for (var k = 1; k < best.length; k++) {
        if (best[k].text !== best[0].text) {
          var tmp = best[0];
          best[0] = best[k];
          best[k] = tmp;
          break;
        }
      }
    }
    return best;
  }

  function makeClozeQuestion(pattern) {
    return {
      kind: "cloze",
      patternId: pattern.id,
      patternTitle: pattern.title,
      cloze: pattern.cloze,
      choices: shuffle((pattern.cloze.choices || []).slice())
    };
  }

  function makeBuilderQuestion(pattern) {
    return {
      kind: "builder",
      patternId: pattern.id,
      patternTitle: pattern.title,
      builder: pattern.builder,
      bank: buildShuffledTiles(pattern.builder.tokens || [])
    };
  }

  function normalizeInput(str) {
    return String(str || "")
      .trim()
      .toLowerCase()
      .replace(/['’\-\s.,!?;:，。！？；：]/g, "")
      .replace(/u:/g, "v")
      .replace(/ü/g, "v");
  }

  function isTypeinMatch(userRaw, word) {
    var input = normalizeInput(userRaw);
    if (!input) return false;
    var candidates = [word.hanzi, word.pinyin, word.pinyinNum, word.pinyinPlain];
    for (var i = 0; i < candidates.length; i++) {
      if (candidates[i] && normalizeInput(candidates[i]) === input) return true;
    }
    return false;
  }

  function buildChoices(targetWord, unitWords) {
    var others = shuffle(unitWords.filter(function (w) { return w.id !== targetWord.id; }));
    return shuffle([targetWord].concat(others.slice(0, 3)));
  }

  function renderLearnSession(root, params) {
    var esc = window.HSKApp.esc;
    var icons = window.HSKApp.icons;
    var stateApi = window.HSKApp.state;
    var audioApi = window.HSKApp.audio;

    var levelId = (params && params.levelId) || stateApi.get().activeLevel || "hsk1";
    var unitNum = (params && params.unitNum) || 1;
    var units = window.HSKApp.getVocabUnits(levelId);
    var unitObj = units.find(function (u) { return u.unit === unitNum; });

    var phase = (params && params.phase) || "study"; // "study" | "study-done" | "practice" | "practice-summary" | "review" | "review-summary" | "grammar" | "grammar-summary" | "final" | "final-summary"
    var isReviewEntry = phase === "review";

    if (!isReviewEntry && (!unitObj || !unitObj.words || unitObj.words.length === 0)) {
      window.HSKApp.router.navigate("learn-units", { levelId: levelId }, "back");
      return;
    }

    var unlockedWordPool = [];
    units.forEach(function (u) {
      if (stateApi.isUnitUnlocked(levelId, u.unit)) {
        (u.words || []).forEach(function (w) { unlockedWordPool.push(w); });
      }
    });
    if (unlockedWordPool.length < 4 && units[0] && units[0].words) {
      unlockedWordPool = units[0].words.slice();
    }

    var deck = (params && Array.isArray(params.batchWords) && params.batchWords.length > 0)
      ? params.batchWords.slice()
      : (unitObj ? unitObj.words.slice(0, 5) : []);

    var quizStyle = stateApi.getPref("quizStyle") || "choice";
    var unitGrammar = unitObj ? window.HSKApp.getUnitGrammar(levelId, unitNum) : [];

    function isSoundOn() {
      return stateApi.getPref("soundEnabled") !== false;
    }

    function isEarOnlyOn() {
      return isSoundOn() && Boolean(stateApi.getPref("earOnly")) && !audioApi.hasVoiceWarning();
    }

    function isStudyContextOn() {
      return Boolean(stateApi.getPref("studyContext"));
    }

    function speakIfSoundOn(text) {
      if (isSoundOn() && text) {
        audioApi.speak(text);
      }
    }

    // ---- Study Phase state (single-pass Quizlet rating) ----
    var studyQueue = deck.slice();
    var studyTotal = deck.length;
    var studySeen = 0;
    var studyKnownWords = [];
    var studyUnknownWords = [];
    var studyRevealed = false;

    // ---- Practice / Grammar / Final Quiz state ----
    var questions = [];
    var qIndex = 0;
    var answered = false;
    var chosenId = null;
    var lastCorrect = false;
    var lastTyped = "";
    var builderPlaced = []; // indices into q.bank
    var practiceCorrect = 0;
    var practiceNewlyMastered = 0;
    var practiceMissedQuestions = [];
    var grammarCorrect = 0;
    var grammarMissedQuestions = [];
    var finalResults = [];
    var finalSummary = null;
    var finalHasGrammar = false;

    function startStudyPhase(words) {
      phase = "study";
      deck = words.slice();
      studyQueue = words.slice();
      studyTotal = words.length;
      studySeen = 0;
      studyKnownWords = [];
      studyUnknownWords = [];
      studyRevealed = false;
      render();
    }

    function startPracticePhase(words, explicitQuestions) {
      phase = "practice";
      if (Array.isArray(explicitQuestions) && explicitQuestions.length > 0) {
        questions = spreadQuestions(explicitQuestions.map(function (q) {
          return { word: q.word, kind: q.kind, choices: buildChoices(q.word, unitObj.words) };
        }));
      } else {
        deck = words.slice();
        var raw = [];
        deck.forEach(function (w) {
          var rec = stateApi.getWordRecord(levelId, unitNum, w.id);
          var needRead = !rec.read;
          var needRecall = !rec.listen;
          if (!needRead && !needRecall) {
            needRead = true;
            needRecall = true;
          }
          if (needRead) raw.push({ word: w, kind: "reading", choices: buildChoices(w, unitObj.words) });
          if (needRecall) raw.push({ word: w, kind: "recall", choices: buildChoices(w, unitObj.words) });
        });
        questions = spreadQuestions(raw);
      }

      qIndex = 0;
      answered = false;
      chosenId = null;
      lastCorrect = false;
      lastTyped = "";
      builderPlaced = [];
      practiceCorrect = 0;
      practiceNewlyMastered = 0;
      practiceMissedQuestions = [];
      speakCurrentQuestionIfAudioPrompt();
      render();
    }

    function startReviewPhase(words, explicitQuestions) {
      phase = "review";
      if (Array.isArray(explicitQuestions) && explicitQuestions.length > 0) {
        questions = spreadQuestions(explicitQuestions.map(function (q) {
          return { word: q.word, kind: q.kind, choices: buildChoices(q.word, unlockedWordPool) };
        }));
      } else {
        deck = (Array.isArray(words) ? words : []).slice();
        var raw = [];
        deck.forEach(function (w) {
          var srcUnit = w._unitNum || unitNum;
          var rec = stateApi.getWordRecord(levelId, srcUnit, w.id);
          var needRead = !rec.read;
          var needRecall = !rec.listen;
          if (!needRead && !needRecall) {
            needRead = true;
            needRecall = true;
          }
          if (needRead) raw.push({ word: w, kind: "reading", choices: buildChoices(w, unlockedWordPool) });
          if (needRecall) raw.push({ word: w, kind: "recall", choices: buildChoices(w, unlockedWordPool) });
        });
        questions = spreadQuestions(raw);
      }

      if (questions.length === 0) {
        window.HSKApp.router.navigate("learn-units", { levelId: levelId }, "back");
        return;
      }

      qIndex = 0;
      answered = false;
      chosenId = null;
      lastCorrect = false;
      lastTyped = "";
      builderPlaced = [];
      practiceCorrect = 0;
      practiceNewlyMastered = 0;
      practiceMissedQuestions = [];
      speakCurrentQuestionIfAudioPrompt();
      render();
    }

    function startGrammarPhase(explicitItems) {
      phase = "grammar";
      if (Array.isArray(explicitItems) && explicitItems.length > 0) {
        questions = explicitItems.map(function (item) {
          if (item.kind === "cloze") {
            return {
              kind: "cloze",
              patternId: item.patternId,
              patternTitle: item.patternTitle,
              cloze: item.cloze,
              choices: shuffle((item.cloze.choices || []).slice())
            };
          }
          return {
            kind: "builder",
            patternId: item.patternId,
            patternTitle: item.patternTitle,
            builder: item.builder,
            bank: buildShuffledTiles(item.builder.tokens || [])
          };
        });
      } else {
        var list = [];
        unitGrammar.forEach(function (p) {
          if (p.cloze) list.push(makeClozeQuestion(p));
          if (p.builder) list.push(makeBuilderQuestion(p));
        });
        questions = list;
      }

      if (questions.length === 0) {
        window.HSKApp.router.navigate("learn-unit-sheet", { levelId: levelId, unitNum: unitNum }, "back");
        return;
      }

      qIndex = 0;
      answered = false;
      chosenId = null;
      lastCorrect = false;
      lastTyped = "";
      builderPlaced = [];
      grammarCorrect = 0;
      grammarMissedQuestions = [];
      render();
    }

    function startFinalTestPhase() {
      phase = "final";
      var grammarItems = [];
      if (unitGrammar.length > 0) {
        var clozePool = unitGrammar.filter(function (p) { return Boolean(p.cloze); }).slice(0, 2);
        var builderPool = unitGrammar.filter(function (p) { return Boolean(p.builder); }).slice(0, 2);
        clozePool.forEach(function (p) { grammarItems.push(makeClozeQuestion(p)); });
        builderPool.forEach(function (p) { grammarItems.push(makeBuilderQuestion(p)); });
      }
      finalHasGrammar = grammarItems.length > 0;

      var targetTotal = unitObj.words.length || 20;
      var vocabCount = Math.max(0, targetTotal - grammarItems.length);
      var vocabShuffled = shuffle(unitObj.words).slice(0, vocabCount);
      var vocabItems = vocabShuffled.map(function (w, idx) {
        return {
          word: w,
          kind: idx % 2 === 0 ? "reading" : "recall",
          choices: buildChoices(w, unitObj.words)
        };
      });

      questions = shuffle(vocabItems.concat(grammarItems));
      qIndex = 0;
      answered = false;
      chosenId = null;
      lastCorrect = false;
      lastTyped = "";
      builderPlaced = [];
      finalResults = [];
      finalSummary = null;
      speakCurrentQuestionIfAudioPrompt();
      render();
    }

    function speakCurrentQuestionIfAudioPrompt() {
      var q = questions[qIndex];
      if (!q || !q.word) return;
      if (quizStyle === "typein" || q.kind === "recall") {
        speakIfSoundOn(q.word.hanzi);
      }
    }

    function renderSoundToggleHtml() {
      var soundOn = isSoundOn();
      return (
        '<button type="button" id="btn-session-sound" class="sound-toggle-btn' + (soundOn ? '' : ' sound-toggle-btn--silent') + '" aria-pressed="' + (!soundOn) + '">' +
          icons.get(soundOn ? "speaker" : "speakerOff", 14) +
          '<span>' + (soundOn ? 'Sound' : 'Silent') + '</span>' +
        '</button>'
      );
    }

    function bindSoundToggle() {
      var btn = root.querySelector("#btn-session-sound");
      if (!btn) return;
      btn.addEventListener("click", function () {
        var next = !isSoundOn();
        stateApi.setPref("soundEnabled", next);
        if (!next) {
          audioApi.stop();
          stateApi.setPref("earOnly", false);
        }
        window.HSKApp.showToast(next ? "Sound enabled." : "Silent Mode on.");
        render();
      });
    }

    // ==================== PHASE 1: QUIZLET-STYLE ACTIVE STUDY ====================
    function renderStudy() {
      if (studyQueue.length === 0) {
        phase = "study-done";
        render();
        return;
      }

      var w = studyQueue[0];
      var pct = Math.round(((studySeen + 1) / studyTotal) * 100);
      var soundOn = isSoundOn();
      var audioWarn = audioApi.hasVoiceWarning();
      var contextOn = isStudyContextOn();
      var hasContextMatch = Boolean(contextOn && w.example && w.example.hanzi && w.example.hanzi.indexOf(w.hanzi) !== -1);

      var cardHtml = "";
      var controlsHtml = "";

      if (!studyRevealed) {
        if (hasContextMatch) {
          cardHtml =
            '<span class="quiz-eyebrow">句 · Study In Context</span>' +
            '<p class="card-context-sentence" lang="zh-Hans">' + highlightTargetInSentence(w.example.hanzi, w.hanzi, esc) + '</p>' +
            '<p class="card-flip-cue">Recall the highlighted word in context. Tap to reveal.</p>';
        } else {
          cardHtml =
            '<span class="quiz-eyebrow">学词 · Active Study</span>' +
            '<p class="card-hanzi-large" lang="zh-Hans">' + esc(w.hanzi) + '</p>' +
            '<p class="card-flip-cue">Do you recognize this word? Tap to reveal.</p>';
        }

        controlsHtml =
          '<div class="session-controls session-controls--single">' +
            '<button type="button" id="btn-study-reveal" class="zen-btn zen-btn--secondary">Reveal Meaning · 查看</button>' +
          '</div>';
      } else {
        cardHtml =
          '<p class="card-hanzi-large" lang="zh-Hans">' + esc(w.hanzi) + '</p>' +
          '<button type="button" id="btn-play-audio" class="study-audio-btn' + ((!soundOn || audioWarn) ? ' study-audio-btn--muted' : '') + '" aria-label="Play pronunciation" lang="zh-Hans">听</button>' +
          '<p class="card-pinyin">' + esc(w.pinyin) + '</p>' +
          '<p class="card-english-hint">' + esc(w.english) + '</p>' +
          (w.example
            ? '<div class="card-example-box">' +
                '<p class="card-example-zh" lang="zh-Hans">' + highlightTargetInSentence(w.example.hanzi, w.hanzi, esc) + '</p>' +
                '<p class="card-example-py">' + esc(w.example.pinyin) + '</p>' +
                '<p class="card-example-en">' + esc(w.example.english) + '</p>' +
              '</div>'
            : '') +
          (w.note ? '<p class="card-memory-note">' + esc(w.note) + '</p>' : '');

        controlsHtml =
          '<div class="session-controls">' +
            '<button type="button" id="btn-dont-know" class="zen-btn btn-dont-know">✕ Don\'t Know (○)</button>' +
            '<button type="button" id="btn-kinda-know" class="zen-btn btn-kinda-know">✓ Kinda Know (◐)</button>' +
          '</div>';
      }

      root.innerHTML =
        '<section class="view-screen" aria-labelledby="study-heading">' +
          '<header class="session-top-bar">' +
            '<button type="button" id="btn-back-sheet" class="back-link">← Word Sheet</button>' +
            '<h1 id="study-heading" class="visually-hidden">Study Exercise ' + esc(unitObj.roman) + '</h1>' +
            '<span class="session-counter">Study · ' + (studySeen + 1) + ' / ' + studyTotal + '</span>' +
            renderSoundToggleHtml() +
          '</header>' +

          '<div class="study-mode-row">' +
            '<div class="segmented-control" role="group" aria-label="Study card front style">' +
              '<button type="button" data-study-ctx="word" class="segmented-btn' + (!contextOn ? ' segmented-btn--active' : '') + '" aria-pressed="' + (!contextOn) + '">词 Word</button>' +
              '<button type="button" data-study-ctx="context" class="segmented-btn' + (contextOn ? ' segmented-btn--active' : '') + '" aria-pressed="' + contextOn + '">句 In Context</button>' +
            '</div>' +
          '</div>' +

          '<div class="progress-hairline" aria-hidden="true">' +
            '<div class="progress-hairline-fill" style="--progress-pct: ' + pct + '%; background-color: var(--ochre-familiar);"></div>' +
          '</div>' +

          '<div id="study-card" class="study-card' + (studyRevealed ? '' : ' study-card--interactive') + '">' +
            cardHtml +
          '</div>' +

          controlsHtml +
        '</section>';

      root.querySelector("#btn-back-sheet").addEventListener("click", function () {
        window.HSKApp.router.navigate("learn-unit-sheet", { levelId: levelId, unitNum: unitNum }, "back");
      });
      bindSoundToggle();

      root.querySelectorAll("[data-study-ctx]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var nextCtx = btn.getAttribute("data-study-ctx") === "context";
          if (nextCtx === isStudyContextOn()) return;
          stateApi.setPref("studyContext", nextCtx);
          render();
        });
      });

      if (!studyRevealed) {
        var revealFn = function () {
          studyRevealed = true;
          speakIfSoundOn(w.hanzi);
          render();
        };
        root.querySelector("#study-card").addEventListener("click", revealFn);
        root.querySelector("#btn-study-reveal").addEventListener("click", revealFn);
      } else {
        root.querySelector("#btn-play-audio").addEventListener("click", function () {
          audioApi.speak(w.hanzi);
        });
        root.querySelector("#btn-dont-know").addEventListener("click", function () {
          stateApi.setWordStudyStatus(levelId, unitNum, w.id, false);
          studyUnknownWords.push(studyQueue.shift());
          studySeen += 1;
          studyRevealed = false;
          render();
        });
        root.querySelector("#btn-kinda-know").addEventListener("click", function () {
          stateApi.setWordStudyStatus(levelId, unitNum, w.id, true);
          studyKnownWords.push(studyQueue.shift());
          studySeen += 1;
          studyRevealed = false;
          render();
        });
      }
    }

    function renderStudyDone() {
      var knownCount = studyKnownWords.length;
      var unknownCount = studyUnknownWords.length;
      var detailText = unknownCount === 0
        ? "All " + studyTotal + " words are marked Kinda Know (◐). Now pass both Reading & Recall checks to turn them Mastered (●)."
        : knownCount + " of " + studyTotal + " marked Kinda Know (◐). The " + unknownCount +
          " word" + (unknownCount === 1 ? " stays" : "s stay") + " Clear (○) and will come up in your next Study group.";

      var practiceTarget = knownCount > 0 ? studyKnownWords : deck;
      var practiceBtnHtml = knownCount > 0
        ? '<button type="button" id="btn-go-practice" class="zen-btn zen-btn--primary">Practice Checks on ' + knownCount + ' Familiar →</button>'
        : '<button type="button" id="btn-restudy-batch" class="zen-btn zen-btn--primary">Study These ' + studyTotal + ' Again →</button>';

      root.innerHTML =
        '<section class="view-screen" aria-labelledby="study-done-heading">' +
          '<header class="top-bar">' +
            '<button type="button" id="btn-back-sheet" class="back-link">← Word Sheet</button>' +
            '<span class="level-pill">Exercise ' + esc(unitObj.roman) + '</span>' +
          '</header>' +

          '<div class="summary-card">' +
            '<div class="summary-seal summary-seal--progress" style="border-color: var(--ochre-familiar); background-color: var(--ochre-familiar-soft); color: var(--ochre-familiar);">' +
              '<span class="summary-seal-pct">' + knownCount + ' / ' + studyTotal + '</span>' +
              '<span class="summary-seal-zh" lang="zh-Hans">已初识</span>' +
            '</div>' +
            '<h1 id="study-done-heading" class="summary-title">Study Batch Complete</h1>' +
            '<p class="summary-detail">' + esc(detailText) + '</p>' +
            '<div class="summary-actions">' +
              practiceBtnHtml +
              '<button type="button" id="btn-return-sheet" class="zen-btn zen-btn--subtle">Back to Word Sheet</button>' +
            '</div>' +
          '</div>' +
        '</section>';

      var goSheet = function () {
        window.HSKApp.router.navigate("learn-unit-sheet", { levelId: levelId, unitNum: unitNum }, "back");
      };
      root.querySelector("#btn-back-sheet").addEventListener("click", goSheet);
      root.querySelector("#btn-return-sheet").addEventListener("click", goSheet);
      var btnPractice = root.querySelector("#btn-go-practice");
      if (btnPractice) {
        btnPractice.addEventListener("click", function () {
          startPracticePhase(practiceTarget, null);
        });
      }
      var btnRestudy = root.querySelector("#btn-restudy-batch");
      if (btnRestudy) {
        btnRestudy.addEventListener("click", function () {
          startStudyPhase(deck);
        });
      }
    }

    // ==================== PHASE 2, 3 & GRAMMAR: PRACTICE, GRAMMAR & FINAL TEST ====================
    function renderQuizScreen() {
      var isFinal = phase === "final";
      var isGrammar = phase === "grammar";
      var isReview = phase === "review";
      var q = questions[qIndex];
      var isCloze = q.kind === "cloze";
      var isBuilder = q.kind === "builder";
      var isGrammarItem = isCloze || isBuilder;
      var w = q.word || null;
      var pct = Math.round(((qIndex + 1) / questions.length) * 100);
      var soundOn = isSoundOn();
      var earOnly = isEarOnlyOn();
      var audioWarn = audioApi.hasVoiceWarning();
      var audioBtnClass = "study-audio-btn" + ((!soundOn || audioWarn) ? " study-audio-btn--muted" : "");

      var cardHtml = "";
      var choicesHtml = "";
      var footerHtml = "";
      var nextBtnLabel = qIndex + 1 >= questions.length
        ? (isFinal ? 'Finish Final Test →' : (isGrammar ? 'View Grammar Summary →' : (isReview ? 'View Review Summary →' : 'View Practice Summary →')))
        : 'Next Question →';

      if (isCloze) {
        var c = q.cloze;
        var fullClozeZh = c.before + c.answer + c.after;
        var blankClass = "cloze-blank" + (answered ? (lastCorrect ? " cloze-blank--correct" : " cloze-blank--wrong") : "");
        var blankText = answered ? c.answer : "___";

        cardHtml =
          '<span class="quiz-eyebrow">填空 · Particle Cloze</span>' +
          '<p class="cloze-sentence" lang="zh-Hans">' +
            esc(c.before) +
            '<span class="' + blankClass + '">' + esc(blankText) + '</span>' +
            esc(c.after) +
          '</p>' +
          '<p class="card-english-hint">' + esc(c.english) + '</p>';

        if (answered) {
          var clozeBadge = lastCorrect
            ? '<span class="typein-feedback typein-feedback--correct">✓ 正确 · Correct</span>'
            : '<span class="typein-feedback typein-feedback--wrong">✕ Missed · Answer: ' + esc(c.answer) + '</span>';
          cardHtml +=
            '<button type="button" id="btn-play-sentence" class="' + audioBtnClass + '" aria-label="Play full sentence" lang="zh-Hans">听</button>' +
            clozeBadge +
            '<div class="grammar-hint-box' + (lastCorrect ? '' : ' grammar-hint-box--wrong') + '">' +
              '<p class="grammar-hint-answer" lang="zh-Hans">' + esc(fullClozeZh) + '</p>' +
              '<p class="grammar-hint-rule">' + esc(c.hint) + '</p>' +
            '</div>';
        } else {
          cardHtml += '<p class="card-sub-hint">Choose the word that completes the sentence</p>';
        }

        choicesHtml =
          '<div class="choice-grid">' +
            q.choices.map(function (optText) {
              var cls = "choice-btn";
              if (answered) {
                if (optText === c.answer) cls += " choice-btn--correct";
                else if (optText === chosenId) cls += " choice-btn--wrong";
                else cls += " choice-btn--dim";
              }
              return (
                '<button type="button" class="' + cls + '" data-cloze-choice="' + esc(optText) + '"' + (answered ? ' disabled' : '') + '>' +
                  '<span class="choice-btn-hanzi" lang="zh-Hans">' + esc(optText) + '</span>' +
                '</button>'
              );
            }).join("") +
          '</div>';

        if (answered) {
          footerHtml =
            '<div class="session-controls session-controls--single">' +
              '<button type="button" id="btn-quiz-next" class="zen-btn zen-btn--primary">' + nextBtnLabel + '</button>' +
            '</div>';
        }
      } else if (isBuilder) {
        var b = q.builder;
        var expectedSentence = (b.tokens || []).join("") + (b.punctuation || "");
        var trayClass = "builder-tray" + (answered ? (lastCorrect ? " builder-tray--correct" : " builder-tray--wrong") : "");

        var trayInner = builderPlaced.length === 0
          ? '<span class="builder-placeholder">Tap word tiles below in order…</span>'
          : builderPlaced.map(function (bankIdx, pos) {
              var tile = q.bank[bankIdx];
              return (
                '<button type="button" class="builder-tile builder-tile--placed" data-remove-pos="' + pos + '"' + (answered ? ' disabled' : '') + ' lang="zh-Hans">' +
                  esc(tile.text) +
                '</button>'
              );
            }).join("");

        cardHtml =
          '<span class="quiz-eyebrow">组句 · Sentence Tile Builder</span>' +
          '<p class="builder-prompt-en">' + esc(b.english) + '</p>' +
          '<div class="' + trayClass + '" aria-label="Built Chinese sentence">' +
            trayInner +
            (b.punctuation ? '<span class="builder-punct" lang="zh-Hans">' + esc(b.punctuation) + '</span>' : '') +
          '</div>';

        if (answered) {
          var builderBadge = lastCorrect
            ? '<span class="typein-feedback typein-feedback--correct">✓ 正确 · Word Order Spot On</span>'
            : '<span class="typein-feedback typein-feedback--wrong">✕ Check Word Order</span>';
          cardHtml +=
            '<button type="button" id="btn-play-sentence" class="' + audioBtnClass + '" aria-label="Play correct sentence" lang="zh-Hans">听</button>' +
            builderBadge +
            '<div class="grammar-hint-box' + (lastCorrect ? '' : ' grammar-hint-box--wrong') + '">' +
              '<p class="grammar-hint-answer" lang="zh-Hans">' + esc(expectedSentence) + '</p>' +
              (b.pinyin ? '<p class="grammar-hint-py">' + esc(b.pinyin) + '</p>' : '') +
              '<p class="grammar-hint-rule">' + esc(b.hint) + '</p>' +
            '</div>';

          footerHtml =
            '<div class="session-controls session-controls--single">' +
              '<button type="button" id="btn-quiz-next" class="zen-btn zen-btn--primary">' + nextBtnLabel + '</button>' +
            '</div>';
        } else {
          choicesHtml =
            '<div class="builder-bank" aria-label="Available word tiles">' +
              q.bank.map(function (tile, idx) {
                var isUsed = builderPlaced.indexOf(idx) !== -1;
                return (
                  '<button type="button" class="builder-tile' + (isUsed ? ' builder-tile--used' : '') + '" data-bank-idx="' + idx + '"' + (isUsed ? ' disabled' : '') + ' lang="zh-Hans">' +
                    esc(tile.text) +
                  '</button>'
                );
              }).join("") +
            '</div>';

          var canCheck = builderPlaced.length === q.bank.length;
          footerHtml =
            '<div class="builder-actions">' +
              '<button type="button" id="btn-builder-clear" class="zen-btn zen-btn--subtle"' + (builderPlaced.length === 0 ? ' disabled' : '') + '>Clear</button>' +
              '<button type="button" id="btn-builder-check" class="zen-btn zen-btn--primary"' + (canCheck ? '' : ' disabled') + '>Check Sentence · 检查</button>' +
            '</div>';
        }
      } else if (quizStyle === "choice") {
        if (q.kind === "reading") {
          cardHtml =
            '<span class="quiz-eyebrow">认字 · Reading Check</span>' +
            '<p class="card-hanzi-large" lang="zh-Hans">' + esc(w.hanzi) + '</p>' +
            (answered
              ? '<button type="button" id="btn-play-audio" class="' + audioBtnClass + '" aria-label="Play pronunciation" lang="zh-Hans">听</button>' +
                '<p class="card-pinyin">' + esc(w.pinyin) + '</p>'
              : '<p class="card-sub-hint">Choose the matching meaning</p>');
        } else {
          // Recall Check: Meaning (+ Audio when Sound On), OR pure Audio if Ear-Only enabled!
          if (earOnly) {
            cardHtml =
              '<span class="quiz-eyebrow">听辨 · Ear-Only Recall</span>' +
              '<button type="button" id="btn-play-audio" class="' + audioBtnClass + '" aria-label="Play Mandarin pronunciation" lang="zh-Hans">听</button>' +
              (answered
                ? '<p class="card-english-hint">' + esc(w.english) + '</p>' +
                  '<p class="card-pinyin">' + esc(w.pinyin) + '</p>'
                : '<p class="card-sub-hint">Listen and choose the matching Hanzi</p>');
          } else {
            cardHtml =
              '<span class="quiz-eyebrow">识字 · Character Recall</span>' +
              (soundOn
                ? '<button type="button" id="btn-play-audio" class="' + audioBtnClass + '" aria-label="Play Mandarin pronunciation" lang="zh-Hans">听</button>'
                : '') +
              '<p class="card-english-hint" style="font-size: 1.25rem;">' + esc(w.english) + '</p>' +
              (answered
                ? '<p class="card-pinyin">' + esc(w.pinyin) + '</p>'
                : '<p class="card-sub-hint">' + (soundOn ? 'Choose the matching Hanzi' : 'Silent Mode · Choose the matching Hanzi') + '</p>');
          }
        }

        if (answered && w.example) {
          cardHtml +=
            '<div class="card-example-box">' +
              '<p class="card-example-zh" lang="zh-Hans">' + esc(w.example.hanzi) + '</p>' +
              '<p class="card-example-py">' + esc(w.example.pinyin) + '</p>' +
              '<p class="card-example-en">' + esc(w.example.english) + '</p>' +
            '</div>';
        }

        choicesHtml =
          '<div class="choice-grid">' +
            q.choices.map(function (opt) {
              var cls = "choice-btn";
              if (answered) {
                if (opt.id === w.id) cls += " choice-btn--correct";
                else if (opt.id === chosenId) cls += " choice-btn--wrong";
                else cls += " choice-btn--dim";
              }

              var inner = q.kind === "reading"
                ? '<span class="choice-btn-en">' + esc(opt.english) + '</span>' +
                  (answered ? '<span class="choice-btn-py">' + esc(opt.pinyin) + '</span>' : '')
                : '<span class="choice-btn-hanzi" lang="zh-Hans">' + esc(opt.hanzi) + '</span>' +
                  (answered ? '<span class="choice-btn-py">' + esc(opt.pinyin) + '</span>' : '');

              return (
                '<button type="button" class="' + cls + '" data-choice-id="' + esc(opt.id) + '"' + (answered ? ' disabled' : '') + '>' +
                  inner +
                '</button>'
              );
            }).join("") +
          '</div>';

        if (answered) {
          footerHtml =
            '<div class="session-controls session-controls--single">' +
              '<button type="button" id="btn-quiz-next" class="zen-btn zen-btn--primary">' + nextBtnLabel + '</button>' +
            '</div>';
        }
      } else {
        // Optional IME-safe Type-in mode
        if (!answered) {
          cardHtml =
            '<span class="quiz-eyebrow">听写 · Type-in Recall</span>' +
            (soundOn
              ? '<button type="button" id="btn-play-audio" class="' + audioBtnClass + '" aria-label="Play Mandarin pronunciation" lang="zh-Hans">听</button>'
              : '') +
            '<p class="card-english-hint">' + esc(w.english) + '</p>' +
            '<form id="typein-form" class="typein-form">' +
              '<label for="typein-input" class="visually-hidden">Type Hanzi or Pinyin</label>' +
              '<input id="typein-input" class="typein-input" type="text" placeholder="Type Hanzi or Pinyin..." autocomplete="off" autocapitalize="none" spellcheck="false">' +
              '<button type="submit" class="zen-btn zen-btn--primary">Check · 检查</button>' +
            '</form>';
        } else {
          var badge = lastCorrect
            ? '<span class="typein-feedback typein-feedback--correct">✓ 正确 · Correct</span>'
            : '<span class="typein-feedback typein-feedback--wrong">✕ Missed · Typed: ' + esc(lastTyped || "—") + '</span>';

          cardHtml =
            '<button type="button" id="btn-play-audio" class="' + audioBtnClass + '" aria-label="Play pronunciation" lang="zh-Hans">听</button>' +
            badge +
            '<p class="card-hanzi-large" lang="zh-Hans">' + esc(w.hanzi) + '</p>' +
            '<p class="card-pinyin">' + esc(w.pinyin) + '</p>' +
            '<p class="card-english-hint">' + esc(w.english) + '</p>' +
            (w.example
              ? '<div class="card-example-box">' +
                  '<p class="card-example-zh" lang="zh-Hans">' + esc(w.example.hanzi) + '</p>' +
                  '<p class="card-example-py">' + esc(w.example.pinyin) + '</p>' +
                  '<p class="card-example-en">' + esc(w.example.english) + '</p>' +
                '</div>'
              : '');

          footerHtml =
            '<div class="session-controls session-controls--single">' +
              '<button type="button" id="btn-quiz-next" class="zen-btn zen-btn--primary">' + nextBtnLabel + '</button>' +
            '</div>';
        }
      }

      var earToggleHtml = (!isGrammarItem && soundOn && quizStyle === "choice" && !audioWarn)
        ? '<button type="button" id="btn-toggle-ear" class="sound-toggle-btn' + (earOnly ? ' sound-toggle-btn--active' : '') + '" aria-pressed="' + earOnly + '">' +
            (earOnly ? 'Ear Only: On' : 'Ear Only') +
          '</button>'
        : '';

      var toolbarLeftHtml = isGrammarItem
        ? '<span class="tech-label">' + esc(q.patternTitle || 'Grammar Check · 语法') + '</span>'
        : '<div class="segmented-control" role="group" aria-label="Quiz style">' +
            '<button type="button" data-qstyle="choice" class="segmented-btn' + (quizStyle === "choice" ? ' segmented-btn--active' : '') + '" aria-pressed="' + (quizStyle === "choice") + '">选词 4-Choice</button>' +
            '<button type="button" data-qstyle="typein" class="segmented-btn' + (quizStyle === "typein" ? ' segmented-btn--active' : '') + '" aria-pressed="' + (quizStyle === "typein") + '">听写 Type-in</button>' +
          '</div>';

      var headerCounterPrefix = isFinal ? 'Final Test · ' : (isGrammar ? 'Grammar · ' : (isReview ? 'Review · ' : 'Practice · '));
      var backLabel = isReview ? '← Exercises' : '← Word Sheet';

      root.innerHTML =
        '<section class="view-screen" aria-labelledby="quiz-heading">' +
          '<header class="session-top-bar">' +
            '<button type="button" id="btn-back-sheet" class="back-link">' + backLabel + '</button>' +
            '<h1 id="quiz-heading" class="visually-hidden">' + (isFinal ? 'Final Test' : (isGrammar ? 'Grammar Practice' : (isReview ? 'Weak Words Review' : 'Practice Checks'))) + '</h1>' +
            '<span class="session-counter">' + headerCounterPrefix + (qIndex + 1) + ' / ' + questions.length + '</span>' +
          '</header>' +

          '<div class="quiz-toolbar">' +
            toolbarLeftHtml +
            '<div class="quiz-toolbar-right">' +
              earToggleHtml +
              renderSoundToggleHtml() +
            '</div>' +
          '</div>' +

          '<div class="progress-hairline" aria-hidden="true">' +
            '<div class="progress-hairline-fill" style="--progress-pct: ' + pct + '%;' + (isFinal ? ' background-color: var(--seal-cinnabar);' : (isReview ? ' background-color: var(--ochre-familiar);' : '')) + '"></div>' +
          '</div>' +

          '<div class="study-card">' + cardHtml + '</div>' +
          choicesHtml +
          footerHtml +
        '</section>';

      root.querySelector("#btn-back-sheet").addEventListener("click", function () {
        if (isReview) {
          window.HSKApp.router.navigate("learn-units", { levelId: levelId }, "back");
        } else {
          window.HSKApp.router.navigate("learn-unit-sheet", { levelId: levelId, unitNum: unitNum }, "back");
        }
      });
      bindSoundToggle();

      var earBtn = root.querySelector("#btn-toggle-ear");
      if (earBtn) {
        earBtn.addEventListener("click", function () {
          var nextEar = !isEarOnlyOn();
          stateApi.setPref("earOnly", nextEar);
          window.HSKApp.showToast(nextEar ? "Ear-Only mode on (audio-only Recall)." : "Ear-Only mode off.");
          render();
        });
      }

      root.querySelectorAll("[data-qstyle]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var nextStyle = btn.getAttribute("data-qstyle");
          if (nextStyle === quizStyle) return;
          quizStyle = nextStyle;
          stateApi.setPref("quizStyle", quizStyle);
          answered = false;
          chosenId = null;
          lastTyped = "";
          speakCurrentQuestionIfAudioPrompt();
          render();
        });
      });

      var audioBtn = root.querySelector("#btn-play-audio");
      if (audioBtn && w) {
        audioBtn.addEventListener("click", function () {
          audioApi.speak(w.hanzi);
        });
      }

      var sentenceAudioBtn = root.querySelector("#btn-play-sentence");
      if (sentenceAudioBtn) {
        sentenceAudioBtn.addEventListener("click", function () {
          var textToSpeak = isCloze
            ? (q.cloze.before + q.cloze.answer + q.cloze.after)
            : ((q.builder.tokens || []).join("") + (q.builder.punctuation || ""));
          audioApi.speak(textToSpeak);
        });
      }

      function handleGrammarAnswered(wasCorrect, spokenSentence) {
        lastCorrect = wasCorrect;
        answered = true;
        speakIfSoundOn(spokenSentence);

        if (phase === "grammar") {
          if (wasCorrect) {
            grammarCorrect += 1;
          } else {
            grammarMissedQuestions.push(q);
          }
        } else if (phase === "final") {
          finalResults.push({ wordId: null, kind: q.kind, passed: wasCorrect });
        }
        render();
      }

      function handleAnswered(wasCorrect) {
        lastCorrect = wasCorrect;
        answered = true;
        speakIfSoundOn(w.hanzi);

        var checkKind = quizStyle === "typein" ? "typein" : q.kind;
        if (phase === "practice" || phase === "review") {
          var targetUnitNum = (phase === "review" && w._unitNum) ? w._unitNum : unitNum;
          var res = stateApi.recordPracticeCheck(levelId, targetUnitNum, w.id, checkKind, wasCorrect);
          if (wasCorrect) {
            practiceCorrect += 1;
            if (res.newlyMastered) practiceNewlyMastered += 1;
          } else {
            practiceMissedQuestions.push({ word: w, kind: q.kind });
          }
        } else if (phase === "final") {
          finalResults.push({ wordId: w.id, kind: checkKind, passed: wasCorrect });
        }
        render();
      }

      if (isCloze && !answered) {
        root.querySelectorAll("[data-cloze-choice]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            chosenId = btn.getAttribute("data-cloze-choice");
            var fullSentence = q.cloze.before + q.cloze.answer + q.cloze.after;
            handleGrammarAnswered(chosenId === q.cloze.answer, fullSentence);
          });
        });
      } else if (isBuilder && !answered) {
        root.querySelectorAll("[data-bank-idx]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var idx = Number(btn.getAttribute("data-bank-idx"));
            if (builderPlaced.indexOf(idx) === -1) {
              builderPlaced.push(idx);
              render();
            }
          });
        });
        root.querySelectorAll("[data-remove-pos]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var pos = Number(btn.getAttribute("data-remove-pos"));
            builderPlaced.splice(pos, 1);
            render();
          });
        });
        var clearBtn = root.querySelector("#btn-builder-clear");
        if (clearBtn) {
          clearBtn.addEventListener("click", function () {
            builderPlaced = [];
            render();
          });
        }
        var checkBtn = root.querySelector("#btn-builder-check");
        if (checkBtn) {
          checkBtn.addEventListener("click", function () {
            var placedText = builderPlaced.map(function (i) { return q.bank[i].text; }).join("");
            var expectedText = (q.builder.tokens || []).join("");
            var fullSentence = expectedText + (q.builder.punctuation || "");
            handleGrammarAnswered(placedText === expectedText, fullSentence);
          });
        }
      } else if (!isGrammarItem && quizStyle === "choice" && !answered) {
        root.querySelectorAll("[data-choice-id]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            chosenId = btn.getAttribute("data-choice-id");
            handleAnswered(chosenId === w.id);
          });
        });
      } else if (!isGrammarItem && quizStyle === "typein" && !answered) {
        var form = root.querySelector("#typein-form");
        var input = root.querySelector("#typein-input");
        if (input) {
          input.focus();
          // Modern Web Guidance: IME-safe Enter handling
          input.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
              event.preventDefault();
              if (event.isComposing || event.keyCode === 229) return;
              form.requestSubmit();
            }
          });
        }
        if (form) {
          form.addEventListener("submit", function (e) {
            e.preventDefault();
            lastTyped = input ? input.value : "";
            handleAnswered(isTypeinMatch(lastTyped, w));
          });
        }
      }

      var nextBtn = root.querySelector("#btn-quiz-next");
      if (nextBtn) {
        nextBtn.focus();
        nextBtn.addEventListener("click", function () {
          if (qIndex + 1 >= questions.length) {
            if (phase === "final") {
              finalSummary = stateApi.recordFinalTestResult(levelId, unitNum, finalResults, units.length);
              phase = "final-summary";
            } else if (phase === "grammar") {
              phase = "grammar-summary";
            } else if (phase === "review") {
              phase = "review-summary";
            } else {
              phase = "practice-summary";
            }
            render();
          } else {
            qIndex += 1;
            answered = false;
            chosenId = null;
            lastCorrect = false;
            lastTyped = "";
            builderPlaced = [];
            speakCurrentQuestionIfAudioPrompt();
            render();
          }
        });
      }
    }

    // ==================== GRAMMAR DRILL SUMMARY ====================
    function renderGrammarSummary() {
      var total = questions.length;
      var perfect = grammarCorrect >= total;

      root.innerHTML =
        '<section class="view-screen" aria-labelledby="gram-summary-heading">' +
          '<header class="top-bar">' +
            '<button type="button" id="btn-back-sheet" class="back-link">← Word Sheet</button>' +
            '<span class="level-pill">Exercise ' + esc(unitObj.roman) + ' · 语法</span>' +
          '</header>' +

          '<div class="summary-card">' +
            '<div class="summary-seal' + (perfect ? '' : ' summary-seal--progress') + '">' +
              '<span class="summary-seal-pct">' + grammarCorrect + ' / ' + total + '</span>' +
              '<span class="summary-seal-zh" lang="zh-Hans">' + (perfect ? '语法通' : '语法练') + '</span>' +
            '</div>' +

            '<h1 id="gram-summary-heading" class="summary-title">' +
              (perfect ? 'All Grammar Patterns Mastered!' : 'Grammar Drill Complete') +
            '</h1>' +

            '<p class="summary-detail">' +
              'Passed ' + grammarCorrect + ' of ' + total + ' Cloze &amp; Sentence Builder checks for Exercise ' + esc(unitObj.roman) + '.' +
              (grammarMissedQuestions.length > 0 ? ' Retry the missed patterns below to lock in word order.' : ' You are ready to spot these patterns directly inside the Story Books.') +
            '</p>' +

            '<div class="summary-actions">' +
              (grammarMissedQuestions.length > 0
                ? '<button type="button" id="btn-retry-grammar-missed" class="zen-btn zen-btn--primary">Retry Missed (' + grammarMissedQuestions.length + ')</button>'
                : '') +
              '<button type="button" id="btn-grammar-again" class="zen-btn zen-btn--secondary">Practice Grammar Again</button>' +
              '<button type="button" id="btn-return-sheet" class="zen-btn zen-btn--subtle">Back to Word Sheet</button>' +
            '</div>' +
          '</div>' +
        '</section>';

      var goSheet = function () {
        window.HSKApp.router.navigate("learn-unit-sheet", { levelId: levelId, unitNum: unitNum }, "back");
      };
      root.querySelector("#btn-back-sheet").addEventListener("click", goSheet);
      root.querySelector("#btn-return-sheet").addEventListener("click", goSheet);
      root.querySelector("#btn-grammar-again").addEventListener("click", function () {
        startGrammarPhase(null);
      });
      var retryBtn = root.querySelector("#btn-retry-grammar-missed");
      if (retryBtn) {
        retryBtn.addEventListener("click", function () {
          startGrammarPhase(grammarMissedQuestions.slice());
        });
      }
    }

    // ==================== CROSS-UNIT WEAK WORDS REVIEW SUMMARY ====================
    function renderReviewSummary() {
      var remainingWeak = stateApi.getWeakWords(levelId, units);
      var allCleared = remainingWeak.length === 0;

      root.innerHTML =
        '<section class="view-screen" aria-labelledby="review-summary-heading">' +
          '<header class="top-bar">' +
            '<button type="button" id="btn-back-units" class="back-link">← Exercises</button>' +
            '<span class="level-pill" lang="zh-Hans">复习 · Weak Words</span>' +
          '</header>' +

          '<div class="summary-card">' +
            '<div class="summary-seal' + (allCleared ? '' : ' summary-seal--progress') + '">' +
              '<span class="summary-seal-pct">' + practiceCorrect + ' / ' + questions.length + '</span>' +
              '<span class="summary-seal-zh" lang="zh-Hans">' + (allCleared ? '已巩固' : '已复习') + '</span>' +
            '</div>' +

            '<h1 id="review-summary-heading" class="summary-title">' +
              (allCleared ? 'All Weak Words Cleared!' : 'Weak Words Review Complete') +
            '</h1>' +

            '<p class="summary-detail">' +
              'Passed ' + practiceCorrect + ' of ' + questions.length + ' checks' +
              (practiceNewlyMastered > 0 ? ' and restored ' + practiceNewlyMastered + ' word' + (practiceNewlyMastered === 1 ? '' : 's') + ' to Mastered (●)' : '') + '. ' +
              (allCleared
                ? 'Every unlocked exercise is clear of flagged words.'
                : remainingWeak.length + ' weak word' + (remainingWeak.length === 1 ? ' remains' : 's remain') + ' across your unlocked exercises.') +
            '</p>' +

            '<div class="summary-actions">' +
              (practiceMissedQuestions.length > 0
                ? '<button type="button" id="btn-retry-review-missed" class="zen-btn zen-btn--primary">Retry Missed Checks (' + practiceMissedQuestions.length + ')</button>'
                : (remainingWeak.length > 0
                    ? '<button type="button" id="btn-review-next-batch" class="zen-btn zen-btn--primary">Review Next ' + Math.min(10, remainingWeak.length) + ' Weak Words →</button>'
                    : '')) +
              '<button type="button" id="btn-done-review" class="zen-btn zen-btn--subtle">Back to Exercises</button>' +
            '</div>' +
          '</div>' +
        '</section>';

      var goUnits = function () {
        window.HSKApp.router.navigate("learn-units", { levelId: levelId }, "back");
      };
      root.querySelector("#btn-back-units").addEventListener("click", goUnits);
      root.querySelector("#btn-done-review").addEventListener("click", goUnits);

      var btnMissed = root.querySelector("#btn-retry-review-missed");
      if (btnMissed) {
        btnMissed.addEventListener("click", function () {
          startReviewPhase(deck, practiceMissedQuestions.slice());
        });
      }
      var btnNextBatch = root.querySelector("#btn-review-next-batch");
      if (btnNextBatch) {
        btnNextBatch.addEventListener("click", function () {
          startReviewPhase(remainingWeak.slice(0, 10), null);
        });
      }
    }

    // ==================== PRACTICE SUMMARY ====================
    function renderPracticeSummary() {
      var prog = stateApi.getUnitProgress(levelId, unitNum, unitObj.words);
      var allMastered = prog.masteredCount >= prog.total;
      var batchSize = stateApi.getPref("batchSize") || 5;

      var remainingStudy = unitObj.words.filter(function (w) {
        return stateApi.getWordRecord(levelId, unitNum, w.id).tier !== "mastered";
      });
      var nextStudyBatch = remainingStudy.slice(0, Math.min(batchSize, remainingStudy.length));

      var primaryCta = allMastered
        ? '<button type="button" id="btn-launch-final" class="zen-btn zen-btn--seal">Take Final Test · 总测 →</button>'
        : (practiceMissedQuestions.length > 0
            ? '<button type="button" id="btn-retry-missed" class="zen-btn zen-btn--primary">Retry Missed Checks (' + practiceMissedQuestions.length + ')</button>'
            : (nextStudyBatch.length > 0
                ? '<button type="button" id="btn-study-next" class="zen-btn zen-btn--primary">Study Next ' + nextStudyBatch.length + ' Words →</button>'
                : ''));

      var secondaryMissed = (allMastered && practiceMissedQuestions.length > 0)
        ? '<button type="button" id="btn-retry-missed" class="zen-btn zen-btn--secondary">Retry Missed Checks (' + practiceMissedQuestions.length + ')</button>'
        : '';

      root.innerHTML =
        '<section class="view-screen" aria-labelledby="prac-summary-heading">' +
          '<header class="top-bar">' +
            '<button type="button" id="btn-back-sheet" class="back-link">← Word Sheet</button>' +
            '<span class="level-pill">Exercise ' + esc(unitObj.roman) + '</span>' +
          '</header>' +

          '<div class="summary-card">' +
            '<div class="summary-seal' + (allMastered ? '' : ' summary-seal--progress') + '">' +
              '<span class="summary-seal-pct">' + prog.masteredCount + ' / ' + prog.total + '</span>' +
              '<span class="summary-seal-zh" lang="zh-Hans">' + (allMastered ? '可总测' : '已掌握') + '</span>' +
            '</div>' +

            '<h1 id="prac-summary-heading" class="summary-title">' +
              (allMastered ? 'All 20 Words Mastered (●)!' : 'Practice Checks Complete') +
            '</h1>' +

            '<p class="summary-detail">' +
              'Passed ' + practiceCorrect + ' of ' + questions.length + ' checks' +
              (practiceNewlyMastered > 0 ? ' (+' + practiceNewlyMastered + ' newly mastered ●)' : '') + '. ' +
              (allMastered
                ? 'You are ready for the cold 20-question Final Test (80%+) to earn the seal and unlock Chapter ' + unitNum + '.'
                : 'Master all 20 words (●) to prepare for the 20-question Final Test.') +
            '</p>' +

            '<div class="summary-actions">' +
              primaryCta +
              secondaryMissed +
              '<button type="button" id="btn-return-sheet" class="zen-btn zen-btn--subtle">Back to Word Sheet</button>' +
            '</div>' +
          '</div>' +
        '</section>';

      var goSheet = function () {
        window.HSKApp.router.navigate("learn-unit-sheet", { levelId: levelId, unitNum: unitNum }, "back");
      };
      root.querySelector("#btn-back-sheet").addEventListener("click", goSheet);
      root.querySelector("#btn-return-sheet").addEventListener("click", goSheet);

      var btnFinal = root.querySelector("#btn-launch-final");
      if (btnFinal) btnFinal.addEventListener("click", startFinalTestPhase);

      var btnMissed = root.querySelector("#btn-retry-missed");
      if (btnMissed) {
        btnMissed.addEventListener("click", function () {
          startPracticePhase(deck, practiceMissedQuestions.slice());
        });
      }

      var btnNext = root.querySelector("#btn-study-next");
      if (btnNext) {
        btnNext.addEventListener("click", function () {
          startStudyPhase(nextStudyBatch);
        });
      }
    }

    // ==================== FINAL 20-WORD TEST SUMMARY ====================
    function renderFinalSummary() {
      var res = finalSummary || {
        correctCount: 0,
        totalCount: 20,
        score: 0,
        passed: false,
        newlyUnlockedUnit: null,
        newlyUnlockedChapter: null
      };
      var missedCount = res.totalCount - res.correctCount;
      var books = window.HSKApp.getStoryBooks(levelId).filter(function (b) { return !b.locked; });
      var hasAuthoredChapter = books.some(function (b) {
        return (b.chapters || []).some(function (c) { return c.chapter === unitNum; });
      });

      var unlockBanner = "";
      if (res.passed && (res.newlyUnlockedChapter || res.newlyUnlockedUnit)) {
        var msgs = [];
        if (res.newlyUnlockedChapter) {
          msgs.push("Chapter " + res.newlyUnlockedChapter + " unlocked across all " + books.length + " Story Books");
        }
        if (res.newlyUnlockedUnit) {
          msgs.push("Exercise " + res.newlyUnlockedUnit + " unlocked");
        }
        unlockBanner = '<div class="summary-unlock-banner">' + esc(msgs.join(" · ")) + '</div>';
      }

      var testLabel = finalHasGrammar ? "20-question Final Test (Vocab + Grammar)" : "20-word Final Test";
      var detailText = res.passed
        ? "You scored " + res.correctCount + " / " + res.totalCount + " (" + res.score + "%) on the " + testLabel + "." +
          (missedCount > 0 ? " Any missed vocabulary words were marked Kinda Know (◐) on the Word Sheet." : "")
        : "You scored " + res.correctCount + " / " + res.totalCount + " (" + res.score + "%). Score at least 80% (16/20) to earn the seal. Missed vocabulary words have been marked Kinda Know (◐) on the Word Sheet so you can drill them.";

      var primaryCta = "";
      var nextUnitCta = "";
      if (res.passed) {
        primaryCta = '<button type="button" id="btn-read-stories" class="zen-btn zen-btn--primary">Story Books · 阅览 →</button>';
        if (unitNum < units.length) {
          nextUnitCta = '<button type="button" id="btn-next-unit" class="zen-btn zen-btn--secondary">Open Exercise ' + (unitNum + 1) + ' →</button>';
        }
      } else {
        primaryCta = '<button type="button" id="btn-review-sheet" class="zen-btn zen-btn--primary">Review Missed Words on Sheet →</button>';
      }

      root.innerHTML =
        '<section class="view-screen" aria-labelledby="final-summary-heading">' +
          '<header class="top-bar">' +
            '<button type="button" id="btn-back-sheet" class="back-link">← Word Sheet</button>' +
            '<span class="level-pill">Exercise ' + esc(unitObj.roman) + ' · 总测</span>' +
          '</header>' +

          '<div class="summary-card">' +
            '<div class="summary-seal' + (res.passed ? '' : ' summary-seal--progress') + '">' +
              '<span class="summary-seal-pct">' + res.score + '%</span>' +
              '<span class="summary-seal-zh" lang="zh-Hans">' + (res.passed ? '已通过' : '再习练') + '</span>' +
            '</div>' +

            '<h1 id="final-summary-heading" class="summary-title">' +
              (res.passed ? 'Exercise ' + esc(unitObj.roman) + ' Seal Earned!' : 'Not Yet — Keep Drilling') +
            '</h1>' +

            '<p class="summary-detail">' + esc(detailText) + '</p>' +
            unlockBanner +

            '<div class="summary-actions">' +
              primaryCta +
              nextUnitCta +
              '<button type="button" id="btn-retake-final" class="zen-btn zen-btn--secondary">Retake Final Test</button>' +
              '<button type="button" id="btn-done-units" class="zen-btn zen-btn--subtle">Back to Exercises</button>' +
            '</div>' +
          '</div>' +
        '</section>';

      var goSheet = function () {
        window.HSKApp.router.navigate("learn-unit-sheet", { levelId: levelId, unitNum: unitNum }, "back");
      };
      root.querySelector("#btn-back-sheet").addEventListener("click", goSheet);
      var btnReview = root.querySelector("#btn-review-sheet");
      if (btnReview) btnReview.addEventListener("click", goSheet);

      root.querySelector("#btn-retake-final").addEventListener("click", startFinalTestPhase);
      root.querySelector("#btn-done-units").addEventListener("click", function () {
        window.HSKApp.router.navigate("learn-units", { levelId: levelId }, "back");
      });

      var btnRead = root.querySelector("#btn-read-stories");
      if (btnRead) {
        btnRead.addEventListener("click", function () {
          window.HSKApp.router.navigate("reader-shelf", { levelId: levelId }, "forward");
        });
      }

      var btnNextUnit = root.querySelector("#btn-next-unit");
      if (btnNextUnit) {
        btnNextUnit.addEventListener("click", function () {
          window.HSKApp.router.navigate("learn-unit-sheet", { levelId: levelId, unitNum: unitNum + 1 }, "forward");
        });
      }
    }

    function render() {
      if (phase === "study") renderStudy();
      else if (phase === "study-done") renderStudyDone();
      else if (phase === "practice" || phase === "review" || phase === "grammar" || phase === "final") renderQuizScreen();
      else if (phase === "practice-summary") renderPracticeSummary();
      else if (phase === "review-summary") renderReviewSummary();
      else if (phase === "grammar-summary") renderGrammarSummary();
      else renderFinalSummary();
    }

    if (phase === "practice") {
      startPracticePhase(deck, null);
    } else if (phase === "review") {
      startReviewPhase(deck, null);
    } else if (phase === "grammar") {
      startGrammarPhase(null);
    } else if (phase === "final") {
      startFinalTestPhase();
    } else {
      startStudyPhase(deck);
    }
  }

  window.HSKApp.router.register("learn-session", renderLearnSession);
})();
