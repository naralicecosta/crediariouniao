/* =========================================================
   Crediário União | js/movimento.js
   Camada de movimento (melhoria progressiva): Lenis (scroll suave),
   GSAP + ScrollTrigger + SplitText. Sem framework, sem build.
   Regras:
   - Conteúdo é visível sem JS e com "movimento reduzido": só anima "a partir de".
   - Rede de segurança: nada fica preso invisível (força o fim se o gatilho passar).
   ========================================================= */
(function () {
  'use strict';
  var doc = document.documentElement;
  var calmo = doc.classList.contains('calmo');
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  function iniciar() {
    var gsap = window.gsap, ST = window.ScrollTrigger;
    var hdr = $('.hdr'), hero = $('#inicio'), menu = $('#menu-movel');

    // Header ganha sombra fora do topo (funciona mesmo sem GSAP)
    if ('IntersectionObserver' in window && hero && hdr) {
      new IntersectionObserver(function (e) {
        hdr.classList.toggle('hdr-scrolled', e[0].intersectionRatio < 0.95);
      }, { threshold: [0, 0.95] }).observe(hero);
    }

    if (!gsap || !ST || calmo) return; // sem libs ou movimento reduzido: página normal
    gsap.registerPlugin(ST);
    if (window.SplitText) gsap.registerPlugin(window.SplitText);
    doc.classList.add('anim');

    /* ---- Lenis: scroll suave + âncoras ---- */
    if (window.Lenis) {
      var lenis = new window.Lenis({ duration: 1.05, smoothWheel: true });
      lenis.on('scroll', ST.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
      $$('a[href^="#"]').forEach(function (a) {
        a.addEventListener('click', function (e) {
          var id = a.getAttribute('href'); if (id.length < 2) return;
          var alvo = $(id); if (!alvo) return;
          e.preventDefault();
          lenis.scrollTo(alvo, { offset: id === '#inicio' ? 0 : -90, duration: 1.2 });
        });
      });
    }

    /* ---- Header fixo: fica sempre visível (só ganha a pílula com blur ao rolar) ---- */

    /* ---- Revelação com rede de segurança (toca uma vez; nunca prende invisível) ---- */
    function entrar(el, inicio, criar) {
      if (!el) return;
      var anim = criar(); anim.pause(0);
      var tocou = false;
      function tocar() {
        if (tocou) return; tocou = true; anim.play();
        setTimeout(function () { if (anim.progress() < 1) anim.progress(1); }, anim.totalDuration() * 1000 + 500);
      }
      ST.create({ trigger: el, start: inicio || 'top 85%', once: true, onEnter: tocar,
        onRefresh: function (s) { if (s.scroll() >= s.start) tocar(); } });
    }

    /* ---- Hero: título em máscara + copy + badge ---- */
    (function () {
      var tl = gsap.timeline({ delay: 0.1 });
      var titulo = $('.hero-titulo');
      var copy = $$('.hero .kicker, .hero .lead, .hero .ctas');
      if (window.SplitText && titulo) {
        var s = new window.SplitText(titulo, { type: 'lines', mask: 'lines' });
        tl.from(s.lines, { yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.12 }, 0);
      } else if (titulo) {
        tl.from(titulo, { autoAlpha: 0, y: 24, duration: 1 }, 0);
      }
      tl.from(copy, { autoAlpha: 0, y: 20, duration: 0.8, ease: 'power3.out', stagger: 0.08 }, 0.25);
      // etiqueta giratória entra
      tl.from('.hero .seal', { autoAlpha: 0, scale: 0.6, rotate: -40, duration: 0.9, ease: 'back.out(1.5)', clearProps: 'transform' }, 0.45);
      tl.from('.hero-rolar', { autoAlpha: 0, duration: 0.6 }, 0.95);

      // Pílulas de vantagens (direita): entram "pulando" e depois flutuam de leve
      var pills = $$('.hero-flutua .float-pill');
      if (pills.length) {
        tl.from(pills, { autoAlpha: 0, y: 46, scale: 0.78, duration: 0.7, ease: 'back.out(2)', stagger: 0.14 }, 0.7);
        tl.add(function () {
          pills.forEach(function (p, i) {
            gsap.to(p, { y: '-=12', duration: 1.5 + i * 0.25, ease: 'sine.inOut', repeat: -1, yoyo: true });
          });
        });
      }
    })();

    /* ---- Cabeçalhos de seção (eyebrow + título + sub sobem juntos) ---- */
    function revelarCabecalhos() {
      $$('.sec .head').forEach(function (h) {
        entrar(h, 'top 86%', function () { return gsap.from(h.children, { autoAlpha: 0, y: 22, duration: 0.8, ease: 'power3.out', stagger: 0.1 }); });
      });
      ST.refresh();
    }
    if (document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(revelarCabecalhos); else revelarCabecalhos();

    /* ---- Categorias: cards entram; fotos abrem em zoom ---- */
    // Sem deslocamento vertical: no celular os cards ficam num carrossel horizontal,
    // então um "y" residual os cortaria e deixaria arrastar pra cima/baixo. Fade + escala.
    entrar($('.cats'), 'top 82%', function () { return gsap.from('.cat', { autoAlpha: 0, scale: 0.92, duration: 0.8, ease: 'power3.out', stagger: 0.08 }); });
    $$('.cat-ph img').forEach(function (img) {
      entrar(img, 'top 92%', function () { return gsap.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.2, ease: 'power3.out' }); });
    });

    /* ---- Condições: "10x" cresce; vantagens deslizam ---- */
    entrar($('.ten .big'), 'top 85%', function () { return gsap.from('.ten .big', { scale: 0.6, autoAlpha: 0, duration: 1, ease: 'back.out(1.5)' }); });
    entrar($('.perks'), 'top 82%', function () { return gsap.from('.perk', { x: 28, autoAlpha: 0, duration: 0.7, ease: 'power3.out', stagger: 0.1 }); });

    /* ---- Na loja ---- */
    entrar($('.shop'), 'top 84%', function () { return gsap.from('.shop', { y: 30, autoAlpha: 0, duration: 0.8, ease: 'power3.out' }); });
    entrar($('.ask'), 'top 88%', function () { return gsap.from('.ask', { y: 24, autoAlpha: 0, duration: 0.7, ease: 'power3.out' }); });

    /* ---- Vídeos ---- */
    // Sem deslocamento vertical: o trilho tem overflow-y:hidden, então um "y" residual
    // cortaria a base dos cards. Entram com fade + leve escala (sem transbordar).
    entrar($('.reels'), 'top 85%', function () { return gsap.from('.reel', { autoAlpha: 0, scale: 0.9, duration: 0.8, ease: 'power3.out', stagger: 0.1 }); });

    /* ---- Quem somos: foto abre com clip-path ---- */
    entrar($('.about-grid'), 'top 80%', function () {
      return gsap.timeline()
        .fromTo('.facade', { clipPath: 'inset(0 0 100% 0 round 28px)' }, { clipPath: 'inset(0 0 0% 0 round 28px)', duration: 1.2, ease: 'power3.inOut' }, 0)
        .fromTo('.facade img', { scale: 1.25 }, { scale: 1, duration: 1.6, ease: 'power3.out' }, 0)
        .from('.about-text > p, .about-text .place', { y: 24, autoAlpha: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08 }, 0.3);
    });

    /* ---- FAQ ---- */
    entrar($('.faq-cols'), 'top 85%', function () { return gsap.from('.faq', { y: 18, autoAlpha: 0, duration: 0.6, ease: 'power3.out', stagger: 0.05 }); });

    /* ---- Contato ---- */
    entrar($('.contact-grid'), 'top 82%', function () { return gsap.from('.info, .map', { y: 30, autoAlpha: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12 }); });

    /* ---- Chamada (band): foto abre com clip-path, texto entra ---- */
    entrar($('.band'), 'top 80%', function () {
      return gsap.timeline()
        .fromTo('.band-foto', { clipPath: 'inset(0 0 100% 0 round 26px)' }, { clipPath: 'inset(0 0 0% 0 round 26px)', duration: 1.1, ease: 'power3.inOut' }, 0)
        .fromTo('.band-foto img', { scale: 1.2 }, { scale: 1, duration: 1.5, ease: 'power3.out' }, 0)
        .from('.band-copy > *', { y: 22, autoAlpha: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08 }, 0.25);
    });

    /* ---- Botões magnéticos (só com mouse) ---- */
    if (window.matchMedia('(pointer: fine)').matches) {
      $$('.hero .ctas .btn, .band .btn').forEach(function (b) {
        var xT = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'power3' }), yT = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'power3' });
        b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); xT((e.clientX - r.left - r.width / 2) * 0.2); yT((e.clientY - r.top - r.height / 2) * 0.3); });
        b.addEventListener('pointerleave', function () { xT(0); yT(0); });
      });
    }

    document.fonts && document.fonts.ready.then(function () { ST.refresh(); });
    window.addEventListener('load', function () { ST.refresh(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
