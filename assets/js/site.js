// Language switching (KO default, EN on request), shared by all pages
function setLang(lang) {
  document.body.classList.toggle('en', lang === 'en');
  document.documentElement.lang = lang === 'en' ? 'en' : 'ko';
  document.querySelectorAll('.lang-btn').forEach(function (b) {
    var on = b.getAttribute('data-lang') === lang;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  var l = document.getElementById('snLinks');
  if (l) l.classList.remove('open');
  try { localStorage.setItem('siteLang', lang); } catch (e) {}
}

(function () {
  var saved = null;
  try { saved = localStorage.getItem('siteLang'); } catch (e) {}
  if (saved === 'cn') saved = 'en';
  var lang = saved || ((navigator.language || '').toLowerCase().indexOf('ko') === 0 ? 'ko' : 'en');
  setLang(lang);
})();

// Header state on scroll
(function () {
  var sn = document.getElementById('sn');
  function upd() { if (sn) sn.classList.toggle('scrolled', window.scrollY > 30); }
  window.addEventListener('scroll', upd, { passive: true });
  upd();
})();

// Close the mobile menu after a link is chosen
document.querySelectorAll('.sn-links a').forEach(function (a) {
  a.addEventListener('click', function () { document.getElementById('snLinks').classList.remove('open'); });
});

// Fade-up on scroll (legacy sections use .fu, home uses .rv)
(function () {
  var els = document.querySelectorAll('.fu, .rv');
  if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('v'); }); return; }
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('v'); obs.unobserve(e.target); } });
  }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });
  els.forEach(function (e) { obs.observe(e); });
})();
