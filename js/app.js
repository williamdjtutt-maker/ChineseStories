/* ==========================================================================
   App Bootstrap, Dictionary Indexer, Dialogs & Utilities
   ========================================================================== */
(function () {
  window.HSKApp = window.HSKApp || {};

  window.HSKApp.LEVELS = [
    { id: "hsk1", roman: "Volume I",   label: "HSK 1", zh: "汉语水平 · 一级", targetWords: 300 },
    { id: "hsk2", roman: "Volume II",  label: "HSK 2", zh: "汉语水平 · 二级", targetWords: 300 },
    { id: "hsk3", roman: "Volume III", label: "HSK 3", zh: "汉语水平 · 三级", targetWords: 300 },
    { id: "hsk4", roman: "Volume IV",  label: "HSK 4", zh: "汉语水平 · 四级", targetWords: 300 },
    { id: "hsk5", roman: "Volume V",   label: "HSK 5", zh: "汉语水平 · 五级", targetWords: 300 },
    { id: "hsk6", roman: "Volume VI",  label: "HSK 6", zh: "汉语水平 · 六级", targetWords: 300 }
  ];

  window.HSKApp.getLevelMeta = function (levelId) {
    return window.HSKApp.LEVELS.find(function (l) { return l.id === levelId; }) || window.HSKApp.LEVELS[0];
  };

  window.HSKApp.getVocabUnits = function (levelId) {
    var vocab = window.HSKData && window.HSKData.vocab;
    return (vocab && Array.isArray(vocab[levelId])) ? vocab[levelId] : [];
  };

  window.HSKApp.getStoryBooks = function (levelId) {
    var stories = window.HSKData && window.HSKData.stories;
    return (stories && Array.isArray(stories[levelId])) ? stories[levelId] : [];
  };

  window.HSKApp.getUnitGrammar = function (levelId, unitNum) {
    var gramRoot = window.HSKData && window.HSKData.grammar && window.HSKData.grammar[levelId];
    if (gramRoot && Array.isArray(gramRoot[unitNum]) && gramRoot[unitNum].length > 0) {
      return gramRoot[unitNum];
    }
    var units = window.HSKApp.getVocabUnits(levelId);
    var unitObj = units.find(function (u) { return u.unit === unitNum; });
    if (unitObj && Array.isArray(unitObj.grammar) && unitObj.grammar.length > 0) {
      return unitObj.grammar;
    }
    return [];
  };

  // Build O(1) grammar lookup map keyed by Hanzi focus word for Tap-to-Gloss
  function buildGrammarMap() {
    var map = {};
    window.HSKApp.LEVELS.forEach(function (lvl) {
      var levelId = lvl.id;
      var units = window.HSKApp.getVocabUnits(levelId);
      units.forEach(function (u) {
        var patterns = window.HSKApp.getUnitGrammar(levelId, u.unit);
        patterns.forEach(function (p) {
          (p.focusWords || []).forEach(function (hanzi) {
            if (hanzi && !map[hanzi]) {
              map[hanzi] = {
                id: p.id,
                title: p.title,
                formula: p.formula,
                note: p.note,
                unitNum: u.unit,
                levelId: levelId
              };
            }
          });
        });
      });
    });
    window.HSKApp.grammarByWord = map;
  }

  // Build O(1) dictionary lookup map for Tap-to-Gloss across all loaded HSK levels
  function buildVocabMap() {
    var map = {};
    window.HSKApp.LEVELS.forEach(function (lvl) {
      var levelId = lvl.id;
      var units = window.HSKApp.getVocabUnits(levelId);
      units.forEach(function (u) {
        (u.words || []).forEach(function (w) {
          if (!map[w.hanzi]) {
            map[w.hanzi] = Object.assign({}, w, {
              levelId: levelId,
              unitNum: u.unit
            });
          }
        });
      });
    });
    window.HSKApp.vocabMap = map;
  }

  // Quiet status toast
  var toastTimer = null;
  window.HSKApp.showToast = function (message) {
    var el = document.getElementById("app-toast");
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.hidden = true;
    }, 2600);
  };

  // Escape HTML utility for safe template rendering
  window.HSKApp.esc = function (str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  };

  // Safari fallback for <dialog closedby="any"> light-dismiss
  function initDialogLightDismissFallback() {
    if ("closedBy" in HTMLDialogElement.prototype) return;

    function isOutside(e, dialog) {
      var r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    }

    var dialogs = document.querySelectorAll('dialog[closedby="any"]');
    dialogs.forEach(function (dialog) {
      var pressedOutside = false;
      dialog.addEventListener("pointerdown", function (e) {
        pressedOutside = isOutside(e, dialog);
      });
      dialog.addEventListener("pointerup", function (e) {
        if (pressedOutside && isOutside(e, dialog)) {
          dialog.close();
        }
      });
    });
  }

  // Wire Settings & Progress native <dialog>
  function initSettingsDialog() {
    var dialog = document.getElementById("settings-dialog");
    if (!dialog) return;

    var toggleClassroom = document.getElementById("toggle-classroom-mode");
    var btnExport = document.getElementById("btn-export-progress");
    var inputImport = document.getElementById("input-import-progress");
    var btnResetHsk1 = document.getElementById("btn-reset-hsk1");
    var btnResetAll = document.getElementById("btn-reset-all");
    var initialRow = document.getElementById("reset-initial-actions");
    var confirmBox = document.getElementById("reset-confirm-box");
    var confirmText = document.getElementById("reset-confirm-text");
    var btnCancel = document.getElementById("btn-reset-cancel");
    var btnConfirm = document.getElementById("btn-reset-confirm");

    var pendingScope = null;

    function hideResetConfirm() {
      pendingScope = null;
      confirmBox.hidden = true;
      initialRow.hidden = false;
    }

    function showResetConfirm(scope) {
      pendingScope = scope;
      confirmText.textContent =
        scope === "all"
          ? "Reset all progress across HSK 1–6? Your seals and unlocked chapters will be cleared."
          : "Reset all progress for HSK 1? Your seals and unlocked chapters for HSK 1 will be cleared.";
      initialRow.hidden = true;
      confirmBox.hidden = false;
      btnCancel.focus();
    }

    dialog.addEventListener("close", function () {
      hideResetConfirm();
      dialog.returnValue = "";
    });

    if (toggleClassroom) {
      toggleClassroom.addEventListener("change", function () {
        var enabled = Boolean(toggleClassroom.checked);
        window.HSKApp.state.setPref("classroomMode", enabled);
        window.HSKApp.showToast(
          enabled ? "Classroom Mode on — all units & active chapters open." : "Classroom Mode off — sequential locking restored."
        );
        var cur = window.HSKApp.router.getCurrent();
        if (cur) {
          window.HSKApp.router.navigate(cur.name, cur.params, null);
        }
      });
    }

    btnExport.addEventListener("click", function () {
      var json = window.HSKApp.state.exportJSON();
      var blob = new Blob([json], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      var dateStr = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = "hsk-reader-backup-" + dateStr + ".json";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      window.HSKApp.showToast("Progress exported.");
    });

    inputImport.addEventListener("change", function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        var result = window.HSKApp.state.importJSON(String(reader.result || ""));
        inputImport.value = "";
        if (result.ok) {
          dialog.close();
          window.HSKApp.showToast("Progress restored.");
          window.HSKApp.router.navigate("hub", {}, null);
        } else {
          window.HSKApp.showToast(result.error || "Import failed.");
        }
      };
      reader.readAsText(file);
    });

    btnResetHsk1.addEventListener("click", function () {
      showResetConfirm("hsk1");
    });

    btnResetAll.addEventListener("click", function () {
      showResetConfirm("all");
    });

    btnCancel.addEventListener("click", hideResetConfirm);

    btnConfirm.addEventListener("click", function () {
      if (!pendingScope) return;
      window.HSKApp.state.resetProgress(pendingScope);
      var label = pendingScope === "all" ? "All progress reset." : "HSK 1 progress reset.";
      dialog.close();
      window.HSKApp.showToast(label);
      window.HSKApp.router.navigate("hub", {}, null);
    });

    window.HSKApp.openSettingsDialog = function () {
      hideResetConfirm();
      if (toggleClassroom) {
        toggleClassroom.checked = window.HSKApp.state.isClassroomMode();
      }
      dialog.showModal();
    };
  }

  document.addEventListener("DOMContentLoaded", function () {
    buildVocabMap();
    buildGrammarMap();
    window.HSKApp.state.init();
    window.HSKApp.audio.init();
    initDialogLightDismissFallback();
    initSettingsDialog();

    // Hydrate static gloss-sheet icons
    var audioIcon = document.getElementById("gloss-audio-icon");
    var closeIcon = document.getElementById("gloss-close-icon");
    if (audioIcon) audioIcon.innerHTML = window.HSKApp.icons.get("speaker", 18);
    if (closeIcon) closeIcon.innerHTML = window.HSKApp.icons.get("close", 18);

    window.HSKApp.router.navigate("hub", {}, null);
  });
})();
