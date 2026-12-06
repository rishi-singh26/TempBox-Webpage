// Highlight the current page in the footer
document.querySelectorAll('footer .foot-bot a').forEach(function (a) {
  if (a.getAttribute('href') === location.pathname.split('/').pop()) a.style.color = 'var(--ink)';
});
