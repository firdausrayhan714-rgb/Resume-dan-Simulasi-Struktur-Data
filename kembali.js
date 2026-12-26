(function () {
  if (!document.querySelector('meta[name="viewport"]')) {
    var meta = document.createElement('meta');
    meta.name = 'viewport';
    meta.content = 'width=device-width, initial-scale=1';
    document.head.appendChild(meta);
  }

  var style = document.createElement('style');
  style.textContent =
    '.btn-beranda{position:fixed;top:12px;left:12px;z-index:99999;' +
    'background:#222;color:#fff;padding:8px 14px;border-radius:4px;' +
    'font:14px "Segoe UI",Roboto,Arial,sans-serif;text-decoration:none;' +
    'box-shadow:0 1px 4px rgba(0,0,0,.35);-webkit-tap-highlight-color:transparent}' +
    '.btn-beranda:hover,.btn-beranda:active{background:#7a2e0e}' +
    '@media (max-width:640px){.btn-beranda{top:auto;' +
    'bottom:calc(14px + env(safe-area-inset-bottom,0px));left:14px;' +
    'min-height:44px;display:flex;align-items:center;padding:0 18px;' +
    'border-radius:22px;font-size:15px}}';
  document.head.appendChild(style);

  var link = document.createElement('a');
  link.href = 'index.html';
  link.className = 'btn-beranda';
  link.textContent = '\u2190 Beranda';
  document.body.appendChild(link);
})();
