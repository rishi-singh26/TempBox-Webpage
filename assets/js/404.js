// Show the path the visitor actually requested, struck through.
(function () {
  try {
    var p = location.pathname + location.search;
    if (p && p !== '/') document.getElementById('path').textContent = p.length > 40 ? p.slice(0, 37) + '…' : p;
  } catch (e) {}
})();
