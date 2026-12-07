/* ==========================================================================
   View A: Level Hub (The Cover & Spine — HSK 1–6)
   ========================================================================== */
(function () {
  window.HSKApp = window.HSKApp || {};

  function renderHub(root) {
    var esc = window.HSKApp.esc;
    var icons = window.HSKApp.icons;
    var stateApi = window.HSKApp.state;

    var cardsHtml = window.HSKApp.LEVELS.map(function (lvl) {
      var units = window.HSKApp.getVocabUnits(lvl.id);
      var hasContent = units.length > 0;
      var lvlState = stateApi.getLevel(lvl.id);
      var unlockedCount = lvlState.unlockedChapters.length;
      var totalUnits = hasContent ? units.length : 15;

      var stampHtml = hasContent
        ? '<span class="volume-stamp">' + unlockedCount + ' / ' + totalUnits + ' Unlocked</span>'
        : '<span class="volume-stamp volume-stamp--muted volume-stamp--locked" lang="zh-Hans">' +
            icons.get("lock", 13) +
            '<span>Locked · 未开放</span>' +
          '</span>';

      return (
        '<li>' +
          '<button type="button" class="volume-card' + (hasContent ? '' : ' volume-card--locked') + '" ' +
            'data-level="' + lvl.id + '"' + (hasContent ? '' : ' disabled') + '>' +
            '<div class="volume-meta">' +
              '<span class="volume-roman">' + esc(lvl.roman) + '</span>' +
              '<span class="volume-title">' + esc(lvl.label) + '</span>' +
              '<span class="volume-words">' + lvl.targetWords + ' Words · ' + totalUnits + ' Units</span>' +
            '</div>' +
            stampHtml +
          '</button>' +
        '</li>'
      );
    }).join("");

    root.innerHTML =
      '<section class="view-screen" aria-labelledby="hub-title">' +
        '<header class="hub-header">' +
          '<div class="hub-seal-mark" aria-hidden="true" lang="zh-Hans">墨</div>' +
          '<h1 id="hub-title" class="hub-title-en">HSK Reader</h1>' +
          '<p class="hub-title-zh" lang="zh-Hans">汉语阶梯阅读</p>' +
          '<p class="hub-subtitle">Literary Zen &amp; Ink · HSK 1–6</p>' +
        '</header>' +

        '<nav aria-label="HSK Volumes">' +
          '<ul class="volume-list">' + cardsHtml + '</ul>' +
        '</nav>' +

        '<footer class="hub-footer">' +
          '<button type="button" id="btn-open-settings" class="hub-settings-link">Settings / Progress</button>' +
          '<span class="hub-footer-sep" aria-hidden="true">·</span>' +
          '<button type="button" id="btn-open-teachers" class="hub-settings-link">For Teachers</button>' +
        '</footer>' +
      '</section>';

    root.querySelectorAll("[data-level]:not(:disabled)").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var levelId = btn.getAttribute("data-level");
        stateApi.setActiveLevel(levelId);
        window.HSKApp.router.navigate("dashboard", { levelId: levelId }, "forward");
      });
    });

    var settingsBtn = root.querySelector("#btn-open-settings");
    if (settingsBtn) {
      settingsBtn.addEventListener("click", function () {
        if (window.HSKApp.openSettingsDialog) {
          window.HSKApp.openSettingsDialog();
        }
      });
    }

    var teachersBtn = root.querySelector("#btn-open-teachers");
    if (teachersBtn) {
      teachersBtn.addEventListener("click", function () {
        window.HSKApp.router.navigate("teacher-hub", {}, "forward");
      });
    }
  }

  window.HSKApp.router.register("hub", renderHub);
})();
