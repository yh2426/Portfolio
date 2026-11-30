/* Print / Save-as-PDF support.
   On screen nothing changes. When printing, each video is replaced by its
   thumbnail plus a note, and nav/footer are hidden. */
(function () {
  var css = [
    '.print-thumb{display:none}',
    '@media print{',
    '  @page{size:landscape;margin:12mm}',
    '  body{animation:none!important;opacity:1!important;background:#fff}',
    '  .site-nav,.site-foot,.source-link{display:none!important}',
    '  .sidebar-box,.image-side{position:static!important}',
    '  .main-grid{display:flex!important;flex-direction:column;gap:24px}',
    '  .main-grid .sidebar{order:-1}',
    '  .sidebar-box p{margin-bottom:10px}',
    '  iframe,video{display:none!important}',
    '  .video-embed,.video-container,.video-hero,.hero-media:has(iframe){height:auto!important;padding:0!important;aspect-ratio:auto!important;background:none!important}',
    '  .print-thumb{display:block;margin:12px 0 4px}',
    '  .print-thumb img{display:block;width:100%;max-height:120mm;object-fit:contain;background:#000}',
    '  .print-thumb p{font-size:12px!important;color:#5f5f5f!important;margin:6px 0 0!important}',
    '  img,.print-thumb,.problem-card,.solution-card,.gallery-item,.pub-note{break-inside:avoid;page-break-inside:avoid}',
    '  h2,.gallery-title{break-after:avoid;page-break-after:avoid}',
    '  .gallery-title{margin-top:32px}',
    '  .gallery-grid{margin-bottom:32px}',
    '  .gallery-item img{transform:none!important}',
    '}'
  ].join('\n');
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  function note(text) {
    var p = document.createElement('p');
    p.textContent = '▶ ' + text + ' — video submitted as a separate file in this portfolio.';
    return p;
  }

  function addThumb(el, src, label) {
    var box = document.createElement('div');
    box.className = 'print-thumb';
    if (src) {
      var img = document.createElement('img');
      img.src = src;
      img.alt = label;
      img.onerror = function () {
        if (img.src.indexOf('maxresdefault') > -1) img.src = img.src.replace('maxresdefault', 'hqdefault');
      };
      box.appendChild(img);
    }
    box.appendChild(note(label));
    // put the thumbnail after the video's wrapper so it isn't clipped by it
    var wrap = el.closest('.video-embed,.video-container,.video-hero,.hero-media,.gallery-item') || el;
    wrap.parentNode.insertBefore(box, wrap.nextSibling);
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('iframe').forEach(function (f) {
      var m = (f.getAttribute('src') || '').match(/youtube\.com\/embed\/([\w-]+)/);
      var thumb = m ? 'https://img.youtube.com/vi/' + m[1] + '/maxresdefault.jpg' : null;
      addThumb(f, thumb, f.getAttribute('title') || 'Video demo');
    });
    document.querySelectorAll('video').forEach(function (v) {
      // local looping clips inside galleries: just drop them from print
      var item = v.closest('.gallery-item');
      if (item) item.classList.add('print-hide');
    });
    var s = document.createElement('style');
    s.textContent = '@media print{.print-hide{display:none!important}}';
    document.head.appendChild(s);
  });
})();
