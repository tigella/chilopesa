(function () {
  // Opened straight from disk (file://): folder links need an explicit index.html
  if (location.protocol === 'file:') {
    document.querySelectorAll('a[href]').forEach(function (a) {
      var h = a.getAttribute('href');
      if (!/^[a-z]+:/i.test(h) && !/^#/.test(h) && (h === '' || /\/$/.test(h))) a.setAttribute('href', h + 'index.html');
    });
    var m = document.querySelector('meta[http-equiv="refresh"]');
  }
  // External images that no longer exist: replace with a short note
  function broken(img) {
    var a = img.closest('a');
    var note = document.createElement('span');
    note.className = 'gone';
    note.textContent = 'Immagine non più disponibile';
    var target = (a && a.querySelectorAll('img').length === 1 && !a.textContent.trim()) ? a : img;
    target.replaceWith(note);
  }
  document.querySelectorAll('.content img').forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) broken(img);
    else img.addEventListener('error', function () { broken(img); });
  });
})();
