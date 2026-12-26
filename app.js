(function () {
  'use strict';

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('lang');
    if (q === 'en' || q === 'ja') return q;
    try {
      const saved = localStorage.getItem('guideclean_site_lang');
      if (saved === 'en' || saved === 'ja') return saved;
    } catch (_e) {}
    return navigator.language && navigator.language.toLowerCase().startsWith('ja') ? 'ja' : 'en';
  }

  let currentLang = detectInitialLang();

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('guideclean_site_lang', lang);
    } catch (_e) {}
    document.querySelectorAll('[data-ja][data-en]').forEach((el) => {
      const val = el.getAttribute(lang === 'en' ? 'data-en' : 'data-ja');
      if (val !== null) el.textContent = val;
    });
    const btn = document.getElementById('langSwitchBtn');
    if (btn) btn.textContent = lang === 'ja' ? 'English' : '日本語';
  }

  function init() {
    const btn = document.getElementById('langSwitchBtn');
    if (btn) {
      btn.addEventListener('click', () => applyLang(currentLang === 'ja' ? 'en' : 'ja'));
    }
    applyLang(currentLang);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
