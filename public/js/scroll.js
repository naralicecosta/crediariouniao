/* Reveals ao rolar do Crediário União.
   A entrada do hero é feita por CSS (classe .anim). Aqui os blocos abaixo
   sobem e aparecem quando entram na tela, com IntersectionObserver + transições
   CSS (leve, sem forçar layout). Tudo é progressivo: se o navegador não tiver
   IntersectionObserver ou o visitante pedir menos movimento, o conteúdo aparece
   normal. */
(function () {
  try {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    var items = [];

    // Itens isolados: sobem e aparecem ao entrar na tela.
    function mark(sel, opts) {
      opts = opts || {};
      Array.prototype.forEach.call(document.querySelectorAll(sel), function (el) {
        el.classList.add('reveal');
        if (opts.x) el.classList.add('reveal-x');
        items.push(el);
      });
    }

    // Grupos: os filhos entram em cascata (stagger) quando aparecem.
    function group(containerSel, itemSel, stagger) {
      Array.prototype.forEach.call(document.querySelectorAll(containerSel), function (c) {
        Array.prototype.forEach.call(c.querySelectorAll(itemSel), function (el, i) {
          el.classList.add('reveal');
          el.style.transitionDelay = (i * (stagger || 0.06)).toFixed(2) + 's';
          items.push(el);
        });
      });
    }

    // Títulos de seção e blocos de destaque
    mark('.sec-head');
    mark('.sim-result');
    mark('#loja .ph', { x: true });
    mark('#loja .txt');

    // Filtro da loja
    mark('.store-filter');

    // Grades com cascata
    group('.rev-grid', '.rev', 0.06);
    group('#faq', 'details', 0.05);

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('revealed');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px' });

    items.forEach(function (el) { io.observe(el); });
  } catch (e) { /* animação é um extra; nunca deve quebrar a página */ }
})();
