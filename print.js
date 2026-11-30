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
    '  p,li{orphans:3;widows:3}',
    '  .hero-img,.hero-media img,.full-width-img,.gallery-img{width:auto!important;max-width:100%;max-height:150mm;margin-left:auto;margin-right:auto;object-fit:contain}',
    '  .hero-img,.hero-media{margin-bottom:32px!important}',
    '  .process-gallery{margin:16px 0 24px;grid-template-columns:repeat(2,minmax(0,1fr))!important}',
    '  .grid-img{aspect-ratio:auto!important;max-height:85mm;object-fit:contain}',
    '  .gallery-grid{margin-bottom:32px;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:10px}',
    '  .video-caption{display:none!important}',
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
      // local looping clips: show a still frame (<name>_poster.jpg) in print
      var srcEl = v.querySelector('source');
      var src = (srcEl && srcEl.getAttribute('src')) || v.getAttribute('src') || '';
      if (!src) return;
      var img = document.createElement('img');
      img.src = src.replace(/\.mp4$/i, '_poster.jpg');
      img.className = 'print-still';
      img.alt = '';
      v.parentNode.insertBefore(img, v.nextSibling);
    });
    document.querySelectorAll('.gallery-grid').forEach(function (g) {
      if (g.children.length > 4) g.classList.add('print-dense');
    });
    var s = document.createElement('style');
    s.textContent = '@media print{.gallery-grid.print-dense{grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:8px!important}}.print-still{display:none}@media print{.print-still{display:block!important;width:100%;height:100%;object-fit:cover}}';
    document.head.appendChild(s);
  });
})();
