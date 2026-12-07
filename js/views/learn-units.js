/* ==========================================================================
   View C1: Learn Mode — Unit Selection Index (Exercises I–XV)
   ========================================================================== */
(function () {
  window.HSKApp = window.HSKApp || {};

  function renderLearnUnits(root, params) {
    var esc = window.HSKApp.esc;
    var icons = window.HSKApp.icons;
    var stateApi = window.HSKApp.state;
    var levelId = (params && params.levelId) || stateApi.get().activeLevel || "hsk1";
    var meta = window.HSKApp.getLevelMeta(levelId);
    var units = window.HSKApp.getVocabUnits(levelId);
    var lvlState = stateApi.getLevel(levelId);
    var weakWords = stateApi.getWeakWords(levelId, units);

    var listHtml = units.map(function (unitObj) {
      var uNum = unitObj.unit;
      var unlocked = stateApi.isUnitUnlocked(levelId, uNum);
      var completed = stateApi.isUnitCompleted(levelId, uNum);
      var score = lvlState.unitScores[String(uNum)];
      var prog = stateApi.getUnitProgress(levelId, uNum, unitObj.words);

      var rightHtml = "";
      if (completed && typeof score === "number") {
        rightHtml = '<span class="seal-stamp" aria-label="Passed Final Test with ' + score + ' percent">' + score + '%</span>';
      } else if (unlocked && prog.masteredCount >= prog.total && prog.total > 0) {
        rightHtml = '<span class="unit-row-progress unit-row-progress--ready">Final Test Ready →</span>';
      } else if (unlocked && (prog.masteredCount > 0 || prog.familiarCount > 0)) {
        rightHtml = '<span class="unit-row-progress">● ' + prog.masteredCount + ' · ◐ ' + prog.familiarCount + ' / ' + prog.total + '</span>';
      } else if (unlocked) {
        rightHtml = '<span class="unit-row-action">Open →</span>';
      } else {
        rightHtml =
          '<span class="unit-row-lock">' +
            icons.get("lock", 15) +
            '<span>Pass Unit ' + (uNum - 1) + '</span>' +
          '</span>';
      }

      var titleLine = "Exercise " + esc(unitObj.roman) + (unitObj.title ? " · " + esc(unitObj.title) : "");
      var patternLine = unitObj.pattern
        ? '<span class="unit-row-pattern">' + esc(unitObj.pattern) + '</span>'
        : '';

      return (
        '<li>' +
          '<button type="button" class="unit-row' + (unlocked ? '' : ' unit-row--locked') + '" ' +
            'data-unit="' + uNum + '"' + (unlocked ? '' : ' disabled') + '>' +
            '<span class="unit-row-left">' +
              '<span class="unit-row-title">' + titleLine + '</span>' +
              '<span class="unit-row-range">Words ' + esc(unitObj.wordRange) + '</span>' +
              patternLine +
            '</span>' +
            rightHtml +
          '</button>' +
        '</li>'
      );
    }).join("");

    root.innerHTML =
      '<section class="view-screen" aria-labelledby="units-title">' +
        '<header class="top-bar">' +
          '<button type="button" id="btn-back-dash" class="back-link">← Contents</button>' +
          '<div class="level-pills-group">' +
            (stateApi.isClassroomMode() ? '<span class="classroom-pill">Classroom</span>' : '') +
            '<span class="level-pill">' + esc(meta.label + ' · 学习') + '</span>' +
          '</div>' +
        '</header>' +

        '<div class="section-intro">' +
          '<h1 id="units-title" class="section-heading">Learn Mode · Exercises</h1>' +
          '<p class="section-sub">Study (◐), pass Reading &amp; Recall checks (●), then score 80%+ on the 20-question Final Test to unlock the next unit &amp; story chapter.</p>' +
        '</div>' +

        (weakWords.length > 0
          ? '<button type="button" id="btn-review-weak" class="review-weak-banner">' +
              '<span class="review-weak-copy">' +
                '<span class="review-weak-title"><span class="mastery-dot mastery-dot--familiar" aria-hidden="true"></span> Review Weak Words · 复习 (' + weakWords.length + ')</span>' +
                '<span class="review-weak-sub">Drill flagged story words &amp; missed checks across unlocked exercises.</span>' +
              '</span>' +
              '<span class="review-weak-cta">Practice →</span>' +
            '</button>'
          : '') +

        '<button type="button" id="btn-units-placement" class="placement-banner" style="margin-top: 0;">' +
          '<span class="placement-banner-text">Already know some <strong>' + esc(meta.label) + '</strong>? Take a shuffled Placement Check.</span>' +
          '<span class="placement-banner-cta" lang="zh-Hans">水平测试 →</span>' +
        '</button>' +

        '<ol class="unit-list">' + listHtml + '</ol>' +
      '</section>';

    root.querySelector("#btn-back-dash").addEventListener("click", function () {
      window.HSKApp.router.navigate("dashboard", { levelId: levelId }, "back");
    });

    var reviewWeakBtn = root.querySelector("#btn-review-weak");
    if (reviewWeakBtn) {
      reviewWeakBtn.addEventListener("click", function () {
        window.HSKApp.router.navigate("learn-session", {
          levelId: levelId,
          phase: "review",
          batchWords: weakWords.slice(0, 10)
        }, "forward");
      });
    }

    root.querySelector("#btn-units-placement").addEventListener("click", function () {
      window.HSKApp.router.navigate("placement", { levelId: levelId, returnTo: "learn-units" }, "forward");
    });

    root.querySelectorAll("[data-unit]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var unitNum = Number(btn.getAttribute("data-unit"));
        window.HSKApp.router.navigate("learn-unit-sheet", {
          levelId: levelId,
          unitNum: unitNum
        }, "forward");
      });
    });
  }

  window.HSKApp.router.register("learn-units", renderLearnUnits);
})();
