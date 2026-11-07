(function () {
  'use strict';
  function apply() {
    var notice = document.getElementById('skdg-public-static-notice');
    if (notice && notice.parentNode) notice.parentNode.removeChild(notice);
    Array.prototype.forEach.call(document.querySelectorAll('input[type="password"]'), function (el) {
      el.value = '';
      el.disabled = true;
      el.setAttribute('title', 'この公開ページではパスワード入力に対応していません');
    });
  }
  document.addEventListener('submit', function (ev) {
    if (ev.target && ev.target.querySelector && ev.target.querySelector('input[type="password"]')) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
    }
  }, true);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      apply();
      if (window.MutationObserver && document.body) {
        var observer = new MutationObserver(apply);
        observer.observe(document.body, { childList: true, subtree: true });
      }
    }, {once:true});
  } else {
    apply();
    if (window.MutationObserver && document.body) {
      var observer = new MutationObserver(apply);
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }
})();
