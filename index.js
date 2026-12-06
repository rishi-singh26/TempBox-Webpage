// Reveal the hero image only once it has fully loaded; its box is already reserved by aspect-ratio.
(function () {
  var box = document.getElementById('shot'), img = document.getElementById('shotImg');
  function done() { box.classList.add('loaded'); }
  if (img.complete && img.naturalWidth) done();
  else { img.addEventListener('load', done); img.addEventListener('error', done); }
})();

// Scroll reveal
(function () {
  var els = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
  els.forEach(function (e) { io.observe(e); });
})();
