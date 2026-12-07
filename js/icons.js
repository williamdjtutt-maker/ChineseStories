/* ==========================================================================
   Inline SVG Line-Art Icon Library (Zero external assets)
   ========================================================================== */
(function () {
  window.HSKApp = window.HSKApp || {};

  function svg(paths, size) {
    var s = size || 22;
    return (
      '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" ' +
      'fill="none" stroke="currentColor" stroke-width="1.5" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      paths +
      '</svg>'
    );
  }

  var PATHS = {
    // Learn Mode (Brush / Study Card)
    brush:
      '<path d="M18.5 3.5a2.1 2.1 0 0 1 2 3L11 16l-4 1 1-4 10.5-9.5z"/>' +
      '<path d="M4 20h16"/>',

    // Story Books (Open Book)
    book:
      '<path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v16H4.5A2.5 2.5 0 0 0 2 21.5V5.5z"/>' +
      '<path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v16h6.5a2.5 2.5 0 0 1 2.5 2.5V5.5z"/>',

    // Audio Speaker
    speaker:
      '<path d="M11 5L6 9H3v6h3l5 4V5z"/>' +
      '<path d="M15.5 8.5a5 5 0 0 1 0 7"/>' +
      '<path d="M18.5 5.5a9 9 0 0 1 0 13"/>',

    // Audio Muted (Public Silent Mode)
    speakerOff:
      '<path d="M11 5L6 9H3v6h3l5 4V5z"/>' +
      '<path d="M22 9l-6 6"/>' +
      '<path d="M16 9l6 6"/>',

    // Paper Lock
    lock:
      '<rect x="5" y="11" width="14" height="9" rx="2"/>' +
      '<path d="M8 11V8a4 4 0 0 1 8 0v3"/>',

    // Close X
    close:
      '<path d="M6 6l12 12"/>' +
      '<path d="M18 6L6 18"/>',

    // Bookmark (Outline — Library)
    bookmark:
      '<path d="M6 4h12a1 1 0 0 1 1 1v16l-7-4.5L5 21V5a1 1 0 0 1 1-1z"/>',

    // Bookmark (Filled — Currently Reading)
    bookmarkFilled:
      '<path d="M6 4h12a1 1 0 0 1 1 1v16l-7-4.5L5 21V5a1 1 0 0 1 1-1z" fill="currentColor"/>',

    // Genre 1: Romance (Heart / Plum Blossom)
    heart:
      '<path d="M12 20.2C12 20.2 4.5 15.2 4.5 9.6A4.1 4.1 0 0 1 12 7.2a4.1 4.1 0 0 1 7.5 2.4c0 5.6-7.5 10.6-7.5 10.6z"/>',

    // Genre 2: Manga Adventure (Adventure Compass)
    compass:
      '<circle cx="12" cy="12" r="9"/>' +
      '<polygon points="15.8 8.2 13.7 13.7 8.2 15.8 10.3 10.3 15.8 8.2"/>',

    // Genre 3: Mystery (Magnifying Glass)
    magnifier:
      '<circle cx="10.5" cy="10.5" r="6.5"/>' +
      '<path d="M15.5 15.5L21 21"/>',

    // Genre 4: School (Academy / Scholar Cap & Tassel)
    school:
      '<path d="M2 10l10-5 10 5-10 5-10-5z"/>' +
      '<path d="M6 12v5c0 1.8 2.7 3 6 3s6-1.2 6-3v-5"/>' +
      '<path d="M22 10v6"/>'
  };

  window.HSKApp.icons = {
    get: function (name, size) {
      return svg(PATHS[name] || PATHS.book, size);
    }
  };
})();
