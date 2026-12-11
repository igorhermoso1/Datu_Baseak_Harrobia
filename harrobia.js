// Aurkibidea: irakurtzen ari zaren atala nabarmendu, eta mugikorrean zabaldu/tolestu.
(function () {
  var nav = document.querySelector('.layout > nav');
  if (!nav) return;

  var label = nav.querySelector('.toc-label, .lbl');
  if (label) label.addEventListener('click', function () { nav.classList.toggle('open'); });

  var links = {};
  nav.querySelectorAll('a[href^="#"]').forEach(function (a) {
    links[decodeURIComponent(a.getAttribute('href').slice(1))] = a;
    a.addEventListener('click', function () { nav.classList.remove('open'); });
  });

  var current = null;
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      if (current) current.classList.remove('is-active');
      current = links[e.target.id];
      current.classList.add('is-active');
    });
  }, { rootMargin: '-80px 0px -70% 0px' });

  Object.keys(links).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) spy.observe(el);
  });
})();
