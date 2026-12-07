/* ==========================================================================
   For Teachers (教师词表) — HSK Curriculum Overview & Printable PDF Word Lists
   ========================================================================== */
(function () {
  window.HSKApp = window.HSKApp || {};

  // Teacher Hub: Lists HSK 1–6
  function renderTeacherHub(root) {
    var esc = window.HSKApp.esc;
    var icons = window.HSKApp.icons;

    var cardsHtml = window.HSKApp.LEVELS.map(function (lvl) {
      var units = window.HSKApp.getVocabUnits(lvl.id);
      var hasContent = units.length > 0;
      var wordTotal = units.reduce(function (sum, u) { return sum + (u.words ? u.words.length : 0); }, 0);

      var badgeHtml = hasContent
        ? '<span class="volume-stamp">' + units.length + ' Units · PDF Ready</span>'
        : '<span class="volume-stamp volume-stamp--muted volume-stamp--locked" lang="zh-Hans">' +
            icons.get("lock", 13) +
            '<span>Locked · 未开放</span>' +
          '</span>';

      return (
        '<li>' +
          '<button type="button" class="volume-card' + (hasContent ? '' : ' volume-card--locked') + '" ' +
            'data-teacher-level="' + lvl.id + '"' + (hasContent ? '' : ' disabled') + '>' +
            '<div class="volume-meta">' +
              '<span class="volume-roman">' + esc(lvl.roman) + '</span>' +
              '<span class="volume-title">' + esc(lvl.label) + ' Word List</span>' +
              '<span class="volume-words">' + (hasContent ? wordTotal + ' Words · ' + units.length + ' Exercises (20/unit)' : lvl.targetWords + ' Words · 15 Units') + '</span>' +
            '</div>' +
            badgeHtml +
          '</button>' +
        '</li>'
      );
    }).join("");

    root.innerHTML =
      '<section class="view-screen" aria-labelledby="teacher-hub-title">' +
        '<header class="top-bar">' +
          '<button type="button" id="btn-back-hub" class="back-link">← Volumes</button>' +
          '<span class="level-pill" lang="zh-Hans">For Teachers · 教师词表</span>' +
        '</header>' +

        '<div class="section-intro">' +
          '<h1 id="teacher-hub-title" class="section-heading">Teacher Word Lists</h1>' +
          '<p class="section-sub">Inspect how each HSK level is divided into 20-word exercises and print or save classroom checklists as a crisp PDF.</p>' +
        '</div>' +

        '<ul class="volume-list">' + cardsHtml + '</ul>' +
      '</section>';

    root.querySelector("#btn-back-hub").addEventListener("click", function () {
      window.HSKApp.router.navigate("hub", {}, "back");
    });

    root.querySelectorAll("[data-teacher-level]:not(:disabled)").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var levelId = btn.getAttribute("data-teacher-level");
        window.HSKApp.router.navigate("teacher-level", { levelId: levelId }, "forward");
      });
    });
  }

  // Teacher Level Detail: Exact Unit Split Table + Download / Print PDF
  function renderTeacherLevel(root, params) {
    var esc = window.HSKApp.esc;
    var levelId = (params && params.levelId) || "hsk1";
    var meta = window.HSKApp.getLevelMeta(levelId);
    var units = window.HSKApp.getVocabUnits(levelId);

    if (units.length === 0) {
      window.HSKApp.router.navigate("teacher-hub", {}, "back");
      return;
    }

    var totalWords = units.reduce(function (sum, u) { return sum + (u.words ? u.words.length : 0); }, 0);
    var selectedUnit = "all"; // "all" or string unit number e.g. "1"
    var printDensity = "20";  // "20" (1 unit/page) | "40" (2 units/page compact)
    var exportMode = "words"; // "words" | "both" | "grammar"

    function hasLevelGrammar() {
      return units.some(function (u) {
        return window.HSKApp.getUnitGrammar(levelId, u.unit).length > 0;
      });
    }

    function buildGrammarStripHtml(unitObj, compactMode) {
      var patterns = window.HSKApp.getUnitGrammar(levelId, unitObj.unit);
      if (patterns.length === 0) return "";

      if (compactMode) {
        var compactItems = patterns.map(function (p) {
          return (
            '<div class="teacher-gram-compact-item">' +
              '<strong>' + esc(p.title) + ':</strong> ' +
              '<span class="teacher-gram-compact-formula">' + esc(p.formula) + '</span>' +
            '</div>'
          );
        }).join("");
        return (
          '<div class="teacher-gram-compact-group">' +
            '<span class="teacher-gram-compact-label">Ex. ' + esc(unitObj.roman) + ' Grammar:</span>' +
            compactItems +
          '</div>'
        );
      }

      var cards = patterns.map(function (p) {
        var firstEx = p.examples && p.examples[0];
        return (
          '<div class="teacher-gram-card">' +
            '<div class="teacher-gram-title">' + esc(p.title) + '</div>' +
            '<div class="teacher-gram-formula">' + esc(p.formula) + '</div>' +
            '<div class="teacher-gram-note">' + esc(p.note) + '</div>' +
            (firstEx
              ? '<div class="teacher-gram-ex" lang="zh-Hans">' +
                  esc(firstEx.hanzi) + ' <span class="teacher-gram-ex-en" lang="en">— ' + esc(firstEx.english) + '</span>' +
                '</div>'
              : '') +
          '</div>'
        );
      }).join("");

      return (
        '<div class="teacher-grammar-box">' +
          '<div class="teacher-grammar-box-label">Grammar Rules · 语法</div>' +
          '<div class="teacher-grammar-grid">' + cards + '</div>' +
        '</div>'
      );
    }

    function buildGrammarOnlyBlockHtml(unitObj) {
      var patterns = window.HSKApp.getUnitGrammar(levelId, unitObj.unit);
      var bodyHtml = "";
      if (patterns.length === 0) {
        bodyHtml = '<p class="teacher-print-tip">No grammar patterns authored for this exercise yet.</p>';
      } else {
        bodyHtml = '<div class="teacher-grammar-grid teacher-grammar-grid--full">' +
          patterns.map(function (p) {
            var examplesHtml = (p.examples || []).map(function (ex) {
              return (
                '<div class="teacher-gram-full-ex">' +
                  '<span class="teacher-gram-full-zh" lang="zh-Hans">' + esc(ex.hanzi) + '</span>' +
                  '<span class="teacher-gram-full-py">' + esc(ex.pinyin) + '</span>' +
                  '<span class="teacher-gram-full-en">' + esc(ex.english) + '</span>' +
                '</div>'
              );
            }).join("");
            var focusHtml = (p.focusWords && p.focusWords.length > 0)
              ? '<div class="teacher-gram-focus">Focus: ' + p.focusWords.map(function (fw) {
                  return '<span class="teacher-gram-focus-pill" lang="zh-Hans">' + esc(fw) + '</span>';
                }).join("") + '</div>'
              : '';
            return (
              '<div class="teacher-gram-card teacher-gram-card--full">' +
                '<div class="teacher-gram-title">' + esc(p.title) + '</div>' +
                '<div class="teacher-gram-formula">' + esc(p.formula) + '</div>' +
                '<div class="teacher-gram-note">' + esc(p.note) + '</div>' +
                (examplesHtml ? '<div class="teacher-gram-full-examples">' + examplesHtml + '</div>' : '') +
                focusHtml +
              '</div>'
            );
          }).join("") +
        '</div>';
      }

      return (
        '<section class="teacher-unit-block teacher-unit-block--grammar-only" data-unit-block="' + unitObj.unit + '">' +
          '<div class="teacher-unit-header">' +
            '<div>' +
              '<h2 class="teacher-unit-title">Exercise ' + esc(unitObj.roman) + (unitObj.title ? ' · ' + esc(unitObj.title) : '') + '</h2>' +
              '<span class="teacher-unit-range">' + esc(meta.label) + ' · Grammar Rules · Words ' + esc(unitObj.wordRange) + '</span>' +
            '</div>' +
            '<button type="button" class="teacher-unit-print-btn" data-print-single="' + unitObj.unit + '">Print Grammar PDF</button>' +
            '<span class="teacher-unit-print-label">' + esc(meta.label) + ' · Grammar Reference</span>' +
          '</div>' +
          bodyHtml +
        '</section>'
      );
    }

    function buildRowHtml(w, num, isSplitStart) {
      var exZh = w.example ? w.example.hanzi : "";
      var exEn = w.example ? w.example.english : "";
      var roleTag = w.role ? '<span class="teacher-role-tag">' + esc(w.role) + '</span>' : '';
      return (
        '<tr' + (isSplitStart ? ' class="row-unit-split"' : '') + '>' +
          '<td class="col-check"><span class="print-checkbox" aria-hidden="true"></span>' + num + '</td>' +
          '<td class="col-hanzi" lang="zh-Hans">' + esc(w.hanzi) + '</td>' +
          '<td class="col-pinyin">' + esc(w.pinyin) + '</td>' +
          '<td class="col-english">' + esc(w.english) + roleTag + '</td>' +
          '<td class="col-sentence" lang="zh-Hans">' +
            esc(exZh) +
            (exEn ? '<span class="col-sentence-en" lang="en">' + esc(exEn) + '</span>' : '') +
          '</td>' +
        '</tr>'
      );
    }

    function buildUnitBlockHtml(unitObj) {
      var startIndex = (unitObj.unit - 1) * 20;
      var rowsHtml = (unitObj.words || []).map(function (w, idx) {
        return buildRowHtml(w, startIndex + idx + 1, false);
      }).join("");

      var grammarHtml = exportMode === "both" ? buildGrammarStripHtml(unitObj, false) : "";

      return (
        '<section class="teacher-unit-block" data-unit-block="' + unitObj.unit + '">' +
          '<div class="teacher-unit-header">' +
            '<div>' +
              '<h2 class="teacher-unit-title">Exercise ' + esc(unitObj.roman) + (unitObj.title ? ' · ' + esc(unitObj.title) : '') + '</h2>' +
              '<span class="teacher-unit-range">' + esc(meta.label) + ' · Words ' + esc(unitObj.wordRange) + (unitObj.pattern ? ' · ' + esc(unitObj.pattern) : '') + '</span>' +
            '</div>' +
            '<button type="button" class="teacher-unit-print-btn" data-print-single="' + unitObj.unit + '">Print Unit PDF</button>' +
            '<span class="teacher-unit-print-label">' + esc(meta.label) + ' · Teacher Checklist</span>' +
          '</div>' +
          grammarHtml +
          '<div class="teacher-table-wrap">' +
            '<table class="teacher-table">' +
              '<thead>' +
                '<tr>' +
                  '<th scope="col">✓ #</th>' +
                  '<th scope="col">Chinese</th>' +
                  '<th scope="col">Pinyin</th>' +
                  '<th scope="col">English</th>' +
                  '<th scope="col">Sentence</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody>' + rowsHtml + '</tbody>' +
            '</table>' +
          '</div>' +
        '</section>'
      );
    }

    // Compact 40/page mode: merges pairs (e.g. Exercise I & II) into ONE 40-row table per A4 page
    function buildCompactPairHtml(u1, u2) {
      var rowsHtml = "";
      var start1 = (u1.unit - 1) * 20;
      (u1.words || []).forEach(function (w, idx) {
        rowsHtml += buildRowHtml(w, start1 + idx + 1, false);
      });
      if (u2) {
        var start2 = (u2.unit - 1) * 20;
        (u2.words || []).forEach(function (w, idx) {
          rowsHtml += buildRowHtml(w, start2 + idx + 1, idx === 0);
        });
      }

      var blockKey = u2 ? (u1.unit + "-" + u2.unit) : String(u1.unit);
      var titleText = u2
        ? "Exercise " + u1.roman + " (" + meta.label + " · Words " + u1.wordRange + ") & Exercise " + u2.roman + " (Words " + u2.wordRange + ")"
        : "Exercise " + u1.roman + " (" + meta.label + " · Words " + u1.wordRange + ")";

      var compactGrammarHtml = "";
      if (exportMode === "both") {
        var g1 = buildGrammarStripHtml(u1, true);
        var g2 = u2 ? buildGrammarStripHtml(u2, true) : "";
        if (g1 || g2) {
          compactGrammarHtml = '<div class="teacher-gram-compact-bar">' + g1 + g2 + '</div>';
        }
      }

      return (
        '<section class="teacher-unit-block teacher-unit-block--compact" data-unit-block="' + esc(blockKey) + '">' +
          '<div class="teacher-unit-header">' +
            '<h2 class="teacher-unit-title">' + esc(titleText) + '</h2>' +
            '<button type="button" class="teacher-unit-print-btn" data-print-single="' + esc(blockKey) + '">Print Page PDF</button>' +
            '<span class="teacher-unit-print-label">HSK Reader · ' + esc(meta.label) + '</span>' +
          '</div>' +
          compactGrammarHtml +
          '<div class="teacher-table-wrap">' +
            '<table class="teacher-table">' +
              '<thead>' +
                '<tr>' +
                  '<th scope="col">✓ #</th>' +
                  '<th scope="col">Chinese</th>' +
                  '<th scope="col">Pinyin</th>' +
                  '<th scope="col">English</th>' +
                  '<th scope="col">Sentence</th>' +
                '</tr>' +
              '</thead>' +
              '<tbody>' + rowsHtml + '</tbody>' +
            '</table>' +
          '</div>' +
        '</section>'
      );
    }

    function triggerPrint(singleUnitNum) {
      var container = root.querySelector("#teacher-sheets");
      if (!container) return;

      // Clear any previous print target
      container.removeAttribute("data-print-unit");
      container.querySelectorAll(".is-print-target").forEach(function (el) {
        el.classList.remove("is-print-target");
      });

      var prevTitle = document.title;
      var suffix = exportMode === "grammar"
        ? "Grammar Rules"
        : (exportMode === "both" ? "Word List & Grammar" : "Word List");

      if (singleUnitNum) {
        var key = String(singleUnitNum);
        var target = container.querySelector('[data-unit-block="' + key + '"]');
        if (target) {
          container.setAttribute("data-print-unit", key);
          target.classList.add("is-print-target");
        }
        document.title = meta.label + " - Exercise " + key + " " + suffix;
      } else {
        document.title = exportMode === "grammar"
          ? meta.label + " - Complete Grammar Rules (" + units.length + " Exercises)"
          : meta.label + " - Complete " + suffix + " (" + totalWords + " Words)";
      }

      window.print();

      // Restore after print dialog closes
      setTimeout(function () {
        document.title = prevTitle;
        container.removeAttribute("data-print-unit");
        container.querySelectorAll(".is-print-target").forEach(function (el) {
          el.classList.remove("is-print-target");
        });
      }, 300);
    }

    function render() {
      var visibleUnits = selectedUnit === "all"
        ? units
        : units.filter(function (u) { return String(u.unit) === selectedUnit; });

      var optionsHtml =
        '<option value="all"' + (selectedUnit === "all" ? ' selected' : '') + '>All ' + units.length + ' Exercises (' + totalWords + ' Words)</option>' +
        units.map(function (u) {
          return '<option value="' + u.unit + '"' + (selectedUnit === String(u.unit) ? ' selected' : '') + '>Exercise ' + esc(u.roman) + ' (Words ' + esc(u.wordRange) + ')</option>';
        }).join("");

      var grammarAvailable = hasLevelGrammar();
      if (!grammarAvailable && exportMode !== "words") {
        exportMode = "words";
      }

      var printBtnLabel = "";
      if (exportMode === "grammar") {
        printBtnLabel = selectedUnit === "all"
          ? "Download / Print Full " + meta.label + " Grammar PDF (" + units.length + " Exercises)"
          : "Download / Print Exercise " + selectedUnit + " Grammar PDF";
      } else {
        var modeTag = exportMode === "both" ? " + Grammar" : "";
        printBtnLabel = selectedUnit === "all"
          ? "Download / Print Full " + meta.label + modeTag + " PDF (" + (printDensity === "40" ? Math.ceil(units.length / 2) + " Pages" : units.length + " Pages") + ")"
          : "Download / Print Exercise " + selectedUnit + modeTag + " PDF";
      }

      var tipText = "";
      if (exportMode === "grammar") {
        tipText = "Grammar Reference mode exports each exercise's sentence formulas, 1-line rules, and cumulative examples neatly across A4 pages. Choose Save as PDF in the print dialog.";
      } else if (printDensity === "40") {
        tipText = exportMode === "both"
          ? "Compact + Grammar fits 2 exercises (40 words) plus a formula header strip on 1 A4 page. Choose Save as PDF in the print dialog."
          : "Compact mode fits 2 exercises (40 words) per page to save paper. Choose Save as PDF in the print dialog.";
      } else {
        tipText = exportMode === "both"
          ? "Standard + Grammar fits each exercise's 2 grammar rule cards and 20-word checklist together on 1 single A4 page. Choose Save as PDF in the print dialog."
          : "Standard mode fills 1 full page per exercise (20 words) with comfortable writing space. Choose Save as PDF in the print dialog.";
      }

      var sheetsHtml = "";
      if (exportMode === "grammar") {
        sheetsHtml = visibleUnits.map(buildGrammarOnlyBlockHtml).join("");
      } else if (printDensity === "40" && selectedUnit === "all") {
        for (var i = 0; i < visibleUnits.length; i += 2) {
          sheetsHtml += buildCompactPairHtml(visibleUnits[i], visibleUnits[i + 1] || null);
        }
      } else {
        sheetsHtml = visibleUnits.map(buildUnitBlockHtml).join("");
      }

      var grammarToggleRowHtml = grammarAvailable
        ? '<div class="teacher-toolbar-row">' +
            '<span class="teacher-filter-label">Include:</span>' +
            '<div class="pace-pills" role="group" aria-label="PDF export content">' +
              '<button type="button" data-export-mode="words" class="pace-pill' + (exportMode === "words" ? ' pace-pill--active' : '') + '" aria-pressed="' + (exportMode === "words") + '">Words</button>' +
              '<button type="button" data-export-mode="both" class="pace-pill' + (exportMode === "both" ? ' pace-pill--active' : '') + '" aria-pressed="' + (exportMode === "both") + '">Words + Grammar</button>' +
              '<button type="button" data-export-mode="grammar" class="pace-pill' + (exportMode === "grammar" ? ' pace-pill--active' : '') + '" aria-pressed="' + (exportMode === "grammar") + '">Grammar Only</button>' +
            '</div>' +
          '</div>'
        : '';

      var densityRowHtml = exportMode !== "grammar"
        ? '<div class="teacher-toolbar-row">' +
            '<span class="teacher-filter-label">PDF Density:</span>' +
            '<div class="pace-pills" role="group" aria-label="PDF print density">' +
              '<button type="button" data-density="20" class="pace-pill' + (printDensity === "20" ? ' pace-pill--active' : '') + '" aria-pressed="' + (printDensity === "20") + '">20 / Page</button>' +
              '<button type="button" data-density="40" class="pace-pill' + (printDensity === "40" ? ' pace-pill--active' : '') + '" aria-pressed="' + (printDensity === "40") + '">40 / Page (Compact)</button>' +
            '</div>' +
          '</div>'
        : '';

      root.innerHTML =
        '<section class="view-screen" aria-labelledby="teacher-lvl-title">' +
          '<header class="top-bar">' +
            '<button type="button" id="btn-back-teachers" class="back-link">← Teacher Lists</button>' +
            '<span class="level-pill">' + esc(meta.label + ' · 教师词表') + '</span>' +
          '</header>' +

          '<div class="section-intro">' +
            '<h1 id="teacher-lvl-title" class="section-heading">' + esc(meta.label) + ' Curriculum Breakdown</h1>' +
            '<p class="section-sub">' + totalWords + ' words &amp; grammar patterns split into ' + units.length + ' classroom exercises (20 words each), matching the app unit-for-unit.</p>' +
          '</div>' +

          '<div class="teacher-toolbar">' +
            '<div class="teacher-toolbar-row">' +
              '<label for="teacher-unit-select" class="teacher-filter-label">View / Print:</label>' +
              '<select id="teacher-unit-select" class="teacher-select">' + optionsHtml + '</select>' +
            '</div>' +

            grammarToggleRowHtml +
            densityRowHtml +

            '<button type="button" id="btn-print-pdf" class="zen-btn zen-btn--primary">' + esc(printBtnLabel) + '</button>' +
            '<p class="teacher-print-tip">' + esc(tipText) + '</p>' +
          '</div>' +

          '<div class="teacher-print-header">' +
            '<span class="teacher-print-title">HSK Reader · ' + esc(meta.label) + ' Teacher Checklist</span>' +
            '<span class="teacher-print-sub">' + totalWords + ' Words · 20 Words per Exercise</span>' +
          '</div>' +

          '<div id="teacher-sheets" class="teacher-sheets" data-print-density="' + printDensity + '" data-export-mode="' + exportMode + '">' +
            sheetsHtml +
          '</div>' +
        '</section>';

      root.querySelector("#btn-back-teachers").addEventListener("click", function () {
        window.HSKApp.router.navigate("teacher-hub", {}, "back");
      });

      root.querySelector("#teacher-unit-select").addEventListener("change", function (e) {
        selectedUnit = e.target.value;
        render();
      });

      root.querySelectorAll("[data-export-mode]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var nextMode = btn.getAttribute("data-export-mode");
          if (nextMode === exportMode) return;
          exportMode = nextMode;
          render();
        });
      });

      root.querySelectorAll("[data-density]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var next = btn.getAttribute("data-density");
          if (next === printDensity) return;
          printDensity = next;
          render();
        });
      });

      root.querySelector("#btn-print-pdf").addEventListener("click", function () {
        triggerPrint(selectedUnit === "all" ? null : selectedUnit);
      });

      root.querySelectorAll("[data-print-single]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          triggerPrint(btn.getAttribute("data-print-single"));
        });
      });
    }

    render();
  }

  window.HSKApp.router.register("teacher-hub", renderTeacherHub);
  window.HSKApp.router.register("teacher-level", renderTeacherLevel);
})();
