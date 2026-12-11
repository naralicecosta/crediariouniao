/* Scrollytelling do Crediário União.
   A entrada do hero é feita por CSS (classe .anim). Aqui ficam os reveals
   ao rolar, com GSAP ScrollTrigger. Tudo é progressivo: se o GSAP não
   carregar ou o visitante pedir menos movimento, o conteúdo aparece normal. */
(function () {
  try {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.gsap || !window.ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);

    // Itens isolados: sobem e aparecem ao entrar na tela.
    function one(sel, vars) {
      gsap.utils.toArray(sel).forEach(function (el) {
        gsap.from(el, Object.assign({
          autoAlpha: 0, y: 30, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' }
        }, vars || {}));
      });
    }

    // Grupos: os filhos entram em cascata (stagger) quando o grupo aparece.
    function group(containerSel, itemSel, stagger, vars) {
      gsap.utils.toArray(containerSel).forEach(function (c) {
        var items = c.querySelectorAll(itemSel);
        if (!items.length) return;
        gsap.from(items, Object.assign({
          autoAlpha: 0, y: 32, duration: 0.7, ease: 'power3.out', stagger: stagger || 0.1,
          scrollTrigger: { trigger: c, start: 'top 86%' }
        }, vars || {}));
      });
    }

    // Títulos de seção e blocos de destaque
    one('.sec-head');
    one('.sim-result');
    one('#loja .ph', { x: -34, y: 0, duration: 0.9 });
    one('#loja .txt', { y: 26 });

    // Filtro da loja
    one('.store-filter', { y: 18, duration: 0.6 });

    // Grades com cascata
    group('.rev-grid', '.rev', 0.06);
    group('#faq', 'details', 0.05, { y: 20, duration: 0.6 });
    // Obs.: os reveals por item foram removidos dos blocos interativos
    // (.steps vira pilha sticky no mobile + borda animada; .ig-reels é
    // carrossel com snap) para não deixar transform preso desalinhando.

    ScrollTrigger.refresh();
  } catch (e) { /* animação é um extra; nunca deve quebrar a página */ }
})();
