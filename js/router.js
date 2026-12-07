/* ==========================================================================
   Lightweight SPA Router with Directional Page-Turn Transitions
   ========================================================================== */
(function () {
  window.HSKApp = window.HSKApp || {};

  var routes = {};
  var currentRoute = null;
  var currentCleanup = null;

  window.HSKApp.router = {
    register: function (name, renderFn) {
      routes[name] = renderFn;
    },

    getCurrent: function () {
      return currentRoute;
    },

    navigate: function (name, params, direction) {
      var renderFn = routes[name];
      if (!renderFn) return;

      if (typeof currentCleanup === "function") {
        try {
          currentCleanup();
        } catch (e) {
          // Ignore cleanup errors
        }
        currentCleanup = null;
      }

      if (window.HSKApp.audio) {
        window.HSKApp.audio.stop();
      }
      if (window.HSKApp.closeGlossSheet) {
        window.HSKApp.closeGlossSheet();
      }

      var root = document.getElementById("app-root");
      if (!root) return;

      root.innerHTML = "";
      window.scrollTo(0, 0);

      currentRoute = { name: name, params: params || {} };
      var cleanup = renderFn(root, params || {});
      if (typeof cleanup === "function") {
        currentCleanup = cleanup;
      }

      var screen = root.querySelector(".view-screen");
      if (screen && direction) {
        screen.classList.add(
          direction === "back" ? "view-screen--enter-back" : "view-screen--enter-forward"
        );
      }

      root.focus({ preventScroll: true });
    }
  };
})();
