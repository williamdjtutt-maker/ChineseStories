/* ==========================================================================
   State Management & localStorage Engine (hsk_reader_state_v1)
   3-Tier Word Mastery (○ Clear -> ◐ Warm Ochre -> ● Cinnabar Red),
   Final 20-Word Test gating, Silent Mode, & "Currently Reading" tracking.
   ========================================================================== */
(function () {
  window.HSKApp = window.HSKApp || {};

  var STORAGE_KEY = "hsk_reader_state_v1";
  var SCHEMA_VERSION = 1;
  var PASS_THRESHOLD = 80;

  function createEmptyLevelState() {
    return {
      unlockedUnits: [1],
      completedUnits: [],
      unlockedChapters: [],
      unitScores: {},
      wordStatus: {},      // { "1": { "hsk1_001": { study, read, listen } } }
      followedBooks: [],   // ["romance", "mystery"] (most recent first)
      bookLastRead: {},    // { "romance": { chapter, page, totalPages, scrollRatio, layout, updatedAt } }
      readingProgress: {}
    };
  }

  function createDefaultState() {
    return {
      schemaVersion: SCHEMA_VERSION,
      activeLevel: "hsk1",
      preferences: {
        batchSize: 5,                // 5 | 10 | 20
        quizStyle: "choice",         // "choice" | "typein"
        soundEnabled: true,          // false = Public Silent Mode
        earOnly: false,              // true = hide English prompt on Recall check (headphones)
        studyContext: false,         // true = show In Context (句) sentence on Study card front
        classroomMode: false,        // true = Free Browse (unlocks all active units & chapters)
        readerLayout: "paginated",   // "paginated" | "scroll"
        readerFontSize: "md",        // "sm" | "md" | "lg"
        showPinyin: false
      },
      levels: {
        hsk1: createEmptyLevelState(),
        hsk2: createEmptyLevelState(),
        hsk3: createEmptyLevelState(),
        hsk4: createEmptyLevelState(),
        hsk5: createEmptyLevelState(),
        hsk6: createEmptyLevelState()
      }
    };
  }

  function computeTier(rec) {
    if (!rec) return "none";
    if (rec.read && rec.listen) return "mastered";
    if (rec.study || rec.read || rec.listen) return "familiar";
    return "none";
  }

  function sanitizeWordRecord(raw) {
    return {
      study: Boolean(raw && raw.study),
      read: Boolean(raw && raw.read),
      listen: Boolean(raw && raw.listen)
    };
  }

  function sanitizeLevel(raw) {
    var base = createEmptyLevelState();
    if (!raw || typeof raw !== "object") return base;

    if (Array.isArray(raw.unlockedUnits) && raw.unlockedUnits.length > 0) {
      base.unlockedUnits = raw.unlockedUnits.filter(function (n) {
        return typeof n === "number" && n >= 1;
      });
      if (base.unlockedUnits.indexOf(1) === -1) base.unlockedUnits.unshift(1);
    }
    if (Array.isArray(raw.completedUnits)) {
      base.completedUnits = raw.completedUnits.filter(function (n) {
        return typeof n === "number" && n >= 1;
      });
    }
    if (Array.isArray(raw.unlockedChapters)) {
      base.unlockedChapters = raw.unlockedChapters.filter(function (n) {
        return typeof n === "number" && n >= 1;
      });
    }
    if (raw.unitScores && typeof raw.unitScores === "object") {
      base.unitScores = Object.assign({}, raw.unitScores);
    }

    // Load 3-tier wordStatus
    if (raw.wordStatus && typeof raw.wordStatus === "object") {
      Object.keys(raw.wordStatus).forEach(function (uKey) {
        var unitMap = raw.wordStatus[uKey];
        if (unitMap && typeof unitMap === "object") {
          base.wordStatus[uKey] = {};
          Object.keys(unitMap).forEach(function (wId) {
            base.wordStatus[uKey][wId] = sanitizeWordRecord(unitMap[wId]);
          });
        }
      });
    }

    // Backward-compatible migration from legacy masteredWords arrays
    if (raw.masteredWords && typeof raw.masteredWords === "object") {
      Object.keys(raw.masteredWords).forEach(function (uKey) {
        if (Array.isArray(raw.masteredWords[uKey])) {
          if (!base.wordStatus[uKey]) base.wordStatus[uKey] = {};
          raw.masteredWords[uKey].forEach(function (wId) {
            if (typeof wId === "string" && !base.wordStatus[uKey][wId]) {
              base.wordStatus[uKey][wId] = { study: true, read: true, listen: true };
            }
          });
        }
      });
    }

    if (Array.isArray(raw.followedBooks)) {
      base.followedBooks = raw.followedBooks.filter(function (id) {
        return typeof id === "string";
      });
    }
    if (raw.bookLastRead && typeof raw.bookLastRead === "object") {
      base.bookLastRead = Object.assign({}, raw.bookLastRead);
    }
    if (raw.readingProgress && typeof raw.readingProgress === "object") {
      base.readingProgress = Object.assign({}, raw.readingProgress);
    }
    return base;
  }

  function sanitizeState(raw) {
    var def = createDefaultState();
    if (!raw || typeof raw !== "object" || raw.schemaVersion !== SCHEMA_VERSION) {
      return null;
    }
    if (["hsk1", "hsk2", "hsk3", "hsk4", "hsk5", "hsk6"].indexOf(raw.activeLevel) !== -1) {
      def.activeLevel = raw.activeLevel;
    }
    if (raw.preferences && typeof raw.preferences === "object") {
      if (raw.preferences.batchSize === 5 || raw.preferences.batchSize === 10 || raw.preferences.batchSize === 20) {
        def.preferences.batchSize = raw.preferences.batchSize;
      }
      if (raw.preferences.quizStyle === "choice" || raw.preferences.quizStyle === "typein") {
        def.preferences.quizStyle = raw.preferences.quizStyle;
      }
      if (typeof raw.preferences.soundEnabled === "boolean") {
        def.preferences.soundEnabled = raw.preferences.soundEnabled;
      }
      if (typeof raw.preferences.earOnly === "boolean") {
        def.preferences.earOnly = raw.preferences.earOnly;
      }
      if (typeof raw.preferences.studyContext === "boolean") {
        def.preferences.studyContext = raw.preferences.studyContext;
      }
      if (typeof raw.preferences.classroomMode === "boolean") {
        def.preferences.classroomMode = raw.preferences.classroomMode;
      }
      if (raw.preferences.readerLayout === "paginated" || raw.preferences.readerLayout === "scroll") {
        def.preferences.readerLayout = raw.preferences.readerLayout;
      }
      if (raw.preferences.readerFontSize === "sm" || raw.preferences.readerFontSize === "md" || raw.preferences.readerFontSize === "lg") {
        def.preferences.readerFontSize = raw.preferences.readerFontSize;
      }
      if (typeof raw.preferences.showPinyin === "boolean") {
        def.preferences.showPinyin = raw.preferences.showPinyin;
      }
    }
    if (raw.levels && typeof raw.levels === "object") {
      ["hsk1", "hsk2", "hsk3", "hsk4", "hsk5", "hsk6"].forEach(function (id) {
        def.levels[id] = sanitizeLevel(raw.levels[id]);
      });
    }
    return def;
  }

  var state = createDefaultState();

  function load() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        var clean = sanitizeState(parsed);
        if (clean) {
          state = clean;
          return state;
        }
      }
    } catch (e) {
      // Private browsing or corrupted storage: keep clean in-memory state
    }
    state = createDefaultState();
    save();
    return state;
  }

  function save() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors gracefully
    }
  }

  function pushUniqueNum(arr, val) {
    if (arr.indexOf(val) === -1) {
      arr.push(val);
      arr.sort(function (a, b) { return a - b; });
      return true;
    }
    return false;
  }

  function ensureWordRec(lvl, unitNum, wordId) {
    var uKey = String(unitNum);
    if (!lvl.wordStatus[uKey]) lvl.wordStatus[uKey] = {};
    if (!lvl.wordStatus[uKey][wordId]) {
      lvl.wordStatus[uKey][wordId] = { study: false, read: false, listen: false };
    }
    return lvl.wordStatus[uKey][wordId];
  }

  window.HSKApp.state = {
    PASS_THRESHOLD: PASS_THRESHOLD,

    init: function () {
      return load();
    },

    get: function () {
      return state;
    },

    getLevel: function (levelId) {
      return state.levels[levelId] || createEmptyLevelState();
    },

    setActiveLevel: function (levelId) {
      if (state.levels[levelId]) {
        state.activeLevel = levelId;
        save();
      }
    },

    getPref: function (key) {
      return state.preferences[key];
    },

    setPref: function (key, value) {
      state.preferences[key] = value;
      save();
    },

    isClassroomMode: function () {
      return Boolean(state.preferences.classroomMode);
    },

    isUnitUnlocked: function (levelId, unitNum) {
      if (state.preferences.classroomMode) return true;
      var lvl = this.getLevel(levelId);
      return lvl.unlockedUnits.indexOf(unitNum) !== -1;
    },

    isUnitCompleted: function (levelId, unitNum) {
      var lvl = this.getLevel(levelId);
      return lvl.completedUnits.indexOf(unitNum) !== -1;
    },

    isChapterUnlocked: function (levelId, chapterNum) {
      if (state.preferences.classroomMode) return true;
      var lvl = this.getLevel(levelId);
      return lvl.unlockedChapters.indexOf(chapterNum) !== -1;
    },

    getWordRecord: function (levelId, unitNum, wordId) {
      var lvl = this.getLevel(levelId);
      var unitMap = lvl.wordStatus && lvl.wordStatus[String(unitNum)];
      var raw = (unitMap && unitMap[wordId]) || { study: false, read: false, listen: false };
      return {
        study: Boolean(raw.study),
        read: Boolean(raw.read),
        listen: Boolean(raw.listen),
        tier: computeTier(raw)
      };
    },

    getUnitProgress: function (levelId, unitNum, words) {
      var list = Array.isArray(words) ? words : [];
      var masteredCount = 0;
      var familiarCount = 0;
      var unknownCount = 0;
      var self = this;

      list.forEach(function (w) {
        var tier = self.getWordRecord(levelId, unitNum, w.id).tier;
        if (tier === "mastered") masteredCount += 1;
        else if (tier === "familiar") familiarCount += 1;
        else unknownCount += 1;
      });

      return {
        masteredCount: masteredCount,
        familiarCount: familiarCount,
        unknownCount: unknownCount,
        total: list.length
      };
    },

    getNextActiveUnit: function (levelId, totalUnits) {
      var lvl = this.getLevel(levelId);
      for (var i = 1; i <= totalUnits; i++) {
        if (lvl.completedUnits.indexOf(i) === -1) {
          return i;
        }
      }
      return null;
    },

    // Quizlet Study rating: Don't Know (○) vs Kinda Know (◐)
    setWordStudyStatus: function (levelId, unitNum, wordId, recognized) {
      var lvl = state.levels[levelId];
      if (!lvl || !wordId) return { study: false, read: false, listen: false, tier: "none" };
      var rec = ensureWordRec(lvl, unitNum, wordId);

      if (recognized) {
        rec.study = true;
      } else {
        rec.study = false;
        rec.read = false;
        rec.listen = false;
      }
      save();
      return { study: rec.study, read: rec.read, listen: rec.listen, tier: computeTier(rec) };
    },

    // Flag a vocab word from Story Reader for review (sets tier to ◐ Familiar)
    flagWordForReview: function (levelId, unitNum, wordId) {
      var lvl = state.levels[levelId];
      if (!lvl || !unitNum || !wordId) {
        return { study: false, read: false, listen: false, tier: "none" };
      }
      var rec = ensureWordRec(lvl, unitNum, wordId);
      rec.study = true;
      rec.read = false;
      rec.listen = false;
      save();
      return { study: true, read: false, listen: false, tier: "familiar" };
    },

    // Collect all ◐ Familiar / flagged words across unlocked units for cross-unit review
    getWeakWords: function (levelId, units) {
      var list = Array.isArray(units) ? units : [];
      var weak = [];
      var self = this;
      list.forEach(function (u) {
        if (!self.isUnitUnlocked(levelId, u.unit)) return;
        (u.words || []).forEach(function (w) {
          var rec = self.getWordRecord(levelId, u.unit, w.id);
          if (rec.tier === "familiar") {
            weak.push(Object.assign({}, w, { _unitNum: u.unit }));
          }
        });
      });
      return weak;
    },

    // Dual-Check Practice Quiz: requires BOTH reading & recall to reach Cinnabar Red (●)
    recordPracticeCheck: function (levelId, unitNum, wordId, checkKind, passed) {
      var lvl = state.levels[levelId];
      if (!lvl || !wordId) {
        return { study: false, read: false, listen: false, tier: "none", newlyMastered: false };
      }
      var rec = ensureWordRec(lvl, unitNum, wordId);
      var wasMastered = computeTier(rec) === "mastered";

      if (passed) {
        rec.study = true;
        if (checkKind === "reading") rec.read = true;
        else if (checkKind === "recall") rec.listen = true;
        else if (checkKind === "typein") {
          rec.read = true;
          rec.listen = true;
        }
      } else {
        // Missed check drops mastered back to familiar (◐) or clears that check
        if (checkKind === "reading") rec.read = false;
        else if (checkKind === "recall") rec.listen = false;
        else if (checkKind === "typein") {
          rec.read = false;
          rec.listen = false;
        }
      }

      var nowTier = computeTier(rec);
      save();
      return {
        study: rec.study,
        read: rec.read,
        listen: rec.listen,
        tier: nowTier,
        newlyMastered: !wasMastered && nowTier === "mastered"
      };
    },

    // Cold 20-Word Final Test: >=80% stamps unit seal & unlocks next unit + Story Chapter
    recordFinalTestResult: function (levelId, unitNum, results, totalUnits) {
      var lvl = state.levels[levelId];
      var list = Array.isArray(results) ? results : [];
      var totalCount = list.length || 20;
      var correctCount = 0;

      list.forEach(function (item) {
        if (!item) return;
        if (item.passed) {
          correctCount += 1;
        }
        if (!item.wordId || !lvl) return;
        var rec = ensureWordRec(lvl, unitNum, item.wordId);
        if (item.passed) {
          rec.study = true;
          rec.read = true;
          rec.listen = true;
        } else {
          // Missed word drops back to Warm Ochre Yellow (◐) so weak spots stand out clearly
          rec.study = true;
          if (item.kind === "reading") rec.read = false;
          else if (item.kind === "recall") rec.listen = false;
          else {
            rec.read = false;
            rec.listen = false;
          }
        }
      });

      var score = Math.round((correctCount / totalCount) * 100);
      var passed = score >= PASS_THRESHOLD;
      var newlyUnlockedUnit = null;
      var newlyUnlockedChapter = null;
      var bestScore = score;

      if (lvl && passed) {
        var uKey = String(unitNum);
        var prevBest = typeof lvl.unitScores[uKey] === "number" ? lvl.unitScores[uKey] : 0;
        bestScore = Math.max(prevBest, score);
        lvl.unitScores[uKey] = bestScore;
        pushUniqueNum(lvl.completedUnits, unitNum);

        if (pushUniqueNum(lvl.unlockedChapters, unitNum)) {
          newlyUnlockedChapter = unitNum;
        }
        var maxUnits = totalUnits || 15;
        if (unitNum < maxUnits && pushUniqueNum(lvl.unlockedUnits, unitNum + 1)) {
          newlyUnlockedUnit = unitNum + 1;
        }
      }

      save();
      return {
        correctCount: correctCount,
        totalCount: totalCount,
        score: score,
        passed: passed,
        bestScore: bestScore,
        newlyUnlockedUnit: newlyUnlockedUnit,
        newlyUnlockedChapter: newlyUnlockedChapter
      };
    },

    // Quiet skip: mark all 20 words mastered & unlock unit/chapter directly
    skipUnitAsMastered: function (levelId, unitNum, words, totalUnits) {
      var list = (Array.isArray(words) ? words : []).map(function (w) {
        return { wordId: w.id, kind: "typein", passed: true };
      });
      return this.recordFinalTestResult(levelId, unitNum, list, totalUnits);
    },

    // Whole-Level Placement Check: credits every known word (●) & auto-unlocks all >=80% units
    applyPlacementResults: function (levelId, answers, units) {
      var lvl = state.levels[levelId];
      var unitList = Array.isArray(units) ? units : [];
      var answerList = Array.isArray(answers) ? answers : [];

      var knownByUnit = {};
      var answeredByUnit = {};
      var knownCount = 0;

      answerList.forEach(function (item) {
        if (!item || !item.wordId || !item.unitNum) return;
        var uKey = String(item.unitNum);
        answeredByUnit[uKey] = (answeredByUnit[uKey] || 0) + 1;

        if (item.known) {
          knownCount += 1;
          knownByUnit[uKey] = (knownByUnit[uKey] || 0) + 1;
          if (lvl) {
            var rec = ensureWordRec(lvl, item.unitNum, item.wordId);
            rec.study = true;
            rec.read = true;
            rec.listen = true;
          }
        }
      });

      var totalWords = 0;
      var passedUnitsCount = 0;
      var highestPassedUnit = 0;
      var newlyUnlockedChapters = [];
      var unitBreakdown = [];
      var self = this;

      unitList.forEach(function (u) {
        var words = u.words || [];
        var denom = words.length || 20;
        totalWords += denom;
        var uKey = String(u.unit);

        var prog = self.getUnitProgress(levelId, u.unit, words);
        var pct = Math.round((prog.masteredCount / denom) * 100);
        var passed = pct >= PASS_THRESHOLD;

        if (lvl && passed) {
          passedUnitsCount += 1;
          if (u.unit > highestPassedUnit) highestPassedUnit = u.unit;
          var prevBest = typeof lvl.unitScores[uKey] === "number" ? lvl.unitScores[uKey] : 0;
          lvl.unitScores[uKey] = Math.max(prevBest, pct);
          pushUniqueNum(lvl.completedUnits, u.unit);
          if (pushUniqueNum(lvl.unlockedChapters, u.unit)) {
            newlyUnlockedChapters.push(u.unit);
          }
        } else if (passed) {
          passedUnitsCount += 1;
        }

        unitBreakdown.push({
          unit: u.unit,
          roman: u.roman,
          answeredInRun: answeredByUnit[uKey] || 0,
          knownInRun: knownByUnit[uKey] || 0,
          totalMastered: prog.masteredCount,
          total: denom,
          pct: pct,
          passed: passed
        });
      });

      // Ensure all exercises up to highestPassedUnit + 1 are unlocked so missed middle units are reachable
      if (lvl && highestPassedUnit > 0) {
        var maxUnlock = Math.min(unitList.length, highestPassedUnit + 1);
        for (var n = 1; n <= maxUnlock; n++) {
          pushUniqueNum(lvl.unlockedUnits, n);
        }
      }

      save();
      return {
        answeredCount: answerList.length,
        knownCount: knownCount,
        totalWords: totalWords,
        passedUnitsCount: passedUnitsCount,
        newlyUnlockedChapters: newlyUnlockedChapters,
        unitBreakdown: unitBreakdown
      };
    },

    // Book following & reading position
    getFollowedBooks: function (levelId) {
      var lvl = this.getLevel(levelId);
      return Array.isArray(lvl.followedBooks) ? lvl.followedBooks.slice() : [];
    },

    isBookFollowed: function (levelId, bookId) {
      return this.getFollowedBooks(levelId).indexOf(bookId) !== -1;
    },

    toggleFollowBook: function (levelId, bookId) {
      var lvl = state.levels[levelId];
      if (!lvl) return false;
      var idx = lvl.followedBooks.indexOf(bookId);
      if (idx !== -1) {
        lvl.followedBooks.splice(idx, 1);
        save();
        return false;
      }
      lvl.followedBooks.unshift(bookId);
      save();
      return true;
    },

    touchBookRead: function (levelId, bookId, info) {
      var lvl = state.levels[levelId];
      if (!lvl || !bookId) return;
      var prev = lvl.bookLastRead[bookId] || {};
      lvl.bookLastRead[bookId] = Object.assign({}, prev, info, {
        updatedAt: Date.now()
      });

      var idx = lvl.followedBooks.indexOf(bookId);
      if (idx !== -1) {
        lvl.followedBooks.splice(idx, 1);
      }
      lvl.followedBooks.unshift(bookId);
      save();
    },

    getBookLastRead: function (levelId, bookId) {
      var lvl = this.getLevel(levelId);
      return (lvl.bookLastRead && lvl.bookLastRead[bookId]) || null;
    },

    getReadingProgress: function (levelId, bookId, chapterNum) {
      var lvl = this.getLevel(levelId);
      var key = bookId + "_ch" + chapterNum;
      return lvl.readingProgress[key] || { page: 0, totalPages: 1, scrollRatio: 0 };
    },

    saveReadingProgress: function (levelId, bookId, chapterNum, patch) {
      var lvl = state.levels[levelId];
      if (!lvl) return;
      var key = bookId + "_ch" + chapterNum;
      var existing = lvl.readingProgress[key] || { page: 0, totalPages: 1, scrollRatio: 0 };
      lvl.readingProgress[key] = Object.assign({}, existing, patch);
      save();
    },

    exportJSON: function () {
      return JSON.stringify(state, null, 2);
    },

    importJSON: function (jsonText) {
      try {
        var parsed = JSON.parse(jsonText);
        var clean = sanitizeState(parsed);
        if (!clean) {
          return { ok: false, error: "Invalid backup format." };
        }
        state = clean;
        save();
        return { ok: true };
      } catch (e) {
        return { ok: false, error: "Could not read JSON file." };
      }
    },

    resetProgress: function (scope) {
      if (scope === "all") {
        var prefs = Object.assign({}, state.preferences);
        state = createDefaultState();
        state.preferences = prefs;
      } else if (state.levels[scope]) {
        state.levels[scope] = createEmptyLevelState();
      }
      save();
    }
  };
})();
