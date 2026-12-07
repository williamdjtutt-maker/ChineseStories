/* ==========================================================================
   Audio Engine — Browser-Native Web Speech API (zh-CN)
   ========================================================================== */
(function () {
  window.HSKApp = window.HSKApp || {};

  var supported = typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  var selectedVoice = null;
  var voicesChecked = false;
  var lastSpeakFailed = false;

  function pickChineseVoice() {
    if (!supported) return null;
    var voices = window.speechSynthesis.getVoices() || [];
    if (voices.length === 0) return null;
    voicesChecked = true;

    // 1. Prefer local zh-CN voice
    var match = voices.find(function (v) {
      return v.lang && v.lang.toLowerCase() === "zh-cn" && v.localService;
    });
    // 2. Any zh-CN voice
    if (!match) {
      match = voices.find(function (v) {
        return v.lang && v.lang.toLowerCase().replace("_", "-") === "zh-cn";
      });
    }
    // 3. Any zh voice
    if (!match) {
      match = voices.find(function (v) {
        return v.lang && v.lang.toLowerCase().indexOf("zh") === 0;
      });
    }
    selectedVoice = match || null;
    return selectedVoice;
  }

  window.HSKApp.audio = {
    init: function () {
      if (!supported) return;
      pickChineseVoice();
      if (typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
        window.speechSynthesis.addEventListener("voiceschanged", pickChineseVoice);
      }
    },

    isAvailable: function () {
      if (!supported) return false;
      if (voicesChecked && !selectedVoice && lastSpeakFailed) return false;
      return true;
    },

    hasVoiceWarning: function () {
      if (!supported) return true;
      return voicesChecked && !selectedVoice;
    },

    stop: function () {
      if (supported) {
        try {
          window.speechSynthesis.cancel();
        } catch (e) {
          // Ignore cancel errors
        }
      }
    },

    speak: function (text) {
      if (!supported || !text) return false;
      try {
        window.speechSynthesis.cancel();
        var utter = new window.SpeechSynthesisUtterance(text);
        utter.lang = "zh-CN";
        utter.rate = 0.85;
        utter.pitch = 1.0;

        var voice = selectedVoice || pickChineseVoice();
        if (voice) {
          utter.voice = voice;
        }
        utter.onerror = function () {
          lastSpeakFailed = true;
        };
        window.speechSynthesis.speak(utter);
        return true;
      } catch (e) {
        lastSpeakFailed = true;
        return false;
      }
    }
  };
})();
