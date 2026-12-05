// Número do WhatsApp com DDI + DDD, só dígitos. Ex.: '5584999999999'.
// Vazio: todos os botões usam o link oficial da loja (mensagem fixa).
const NUMERO_WHATSAPP = '5584998420036';

// Toda mensagem traz "Vim pelo site" para o dono mapear a origem do contato.
const MENSAGENS = {
  "geral": "Olá! Vim pelo site e gostaria de falar com o Crediário União.",
  "catalogo": "Olá! Vim pelo site e gostaria de receber o catálogo do Crediário União.",
  "condicoes": "Olá! Vim pelo site e gostaria de saber mais sobre as condições de pagamento.",
  "vendedor": "Olá! Vim pelo site e gostaria de falar com um vendedor do Crediário União.",
  "videos": "Olá! Vim pelo site e quero saber sobre os produtos mostrados nos vídeos.",
  "disp": "Olá! Vim pelo site e gostaria de consultar a disponibilidade de um produto.",
  "quarto": "Olá! Vim pelo site e gostaria de conhecer o catálogo de móveis para quarto do Crediário União.",
  "sala": "Olá! Vim pelo site e tenho interesse nos móveis para sala. Poderia me enviar as opções?",
  "cozinha": "Olá! Vim pelo site e tenho interesse nos móveis para cozinha. Poderia me enviar as opções?",
  "eletro": "Olá! Vim pelo site e gostaria de conhecer as opções de eletrodomésticos do Crediário União.",
  "colchoes": "Olá! Vim pelo site e tenho interesse em colchões. Poderia me enviar as opções?",
  "outros": "Olá! Vim pelo site e gostaria de conhecer outros móveis e utilidades para casa do Crediário União.",
  "i1": "Olá! Vim pelo site e queria saber sobre sofás. Vocês têm?",
  "i2": "Olá! Vim pelo site e queria saber sobre racks. Vocês têm?",
  "i3": "Olá! Vim pelo site e queria saber sobre painéis para TV. Vocês têm?",
  "i4": "Olá! Vim pelo site e queria saber sobre aparadores. Vocês têm?",
  "i5": "Olá! Vim pelo site e queria saber sobre mesas de centro. Vocês têm?",
  "i6": "Olá! Vim pelo site e queria saber sobre aparelhos de som. Vocês têm?",
  "i7": "Olá! Vim pelo site e queria saber sobre guarda-roupas. Vocês têm?",
  "i8": "Olá! Vim pelo site e queria saber sobre camas. Vocês têm?",
  "i9": "Olá! Vim pelo site e queria saber sobre colchões. Vocês têm?",
  "i10": "Olá! Vim pelo site e queria saber sobre armários de cozinha. Vocês têm?",
  "i11": "Olá! Vim pelo site e queria saber sobre mesas e cadeiras. Vocês têm?",
  "i12": "Olá! Vim pelo site e queria saber sobre fogões. Vocês têm?",
  "i13": "Olá! Vim pelo site e queria saber sobre cooktops. Vocês têm?",
  "i14": "Olá! Vim pelo site e queria saber sobre panelas. Vocês têm?",
  "i15": "Olá! Vim pelo site e queria saber sobre potes. Vocês têm?",
  "i16": "Olá! Vim pelo site e queria saber sobre sanduicheiras. Vocês têm?",
  "i17": "Olá! Vim pelo site e queria saber sobre geladeiras. Vocês têm?",
  "i18": "Olá! Vim pelo site e queria saber sobre máquinas de lavar. Vocês têm?",
  "i19": "Olá! Vim pelo site e queria saber sobre ventiladores. Vocês têm?"
};

(function () {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  // WhatsApp: mensagem diferente por botão (precisa do número)
  const numero = NUMERO_WHATSAPP.replace(/\D/g, '');
  if (numero.length >= 12) {
    $$('[data-wa]').forEach((a) => {
      a.href = 'https://wa.me/' + numero + '?text=' + encodeURIComponent(MENSAGENS[a.dataset.wa] || MENSAGENS.geral);
    });
  }

  // Menu do celular
  const botao = $('#botao-menu');
  const menu = $('#menu-movel');
  function abrirMenu(aberto) {
    menu.hidden = !aberto;
    botao.setAttribute('aria-expanded', String(aberto));
    botao.querySelector('.ic-open').hidden = aberto;
    botao.querySelector('.ic-close').hidden = !aberto;
  }
  botao.addEventListener('click', () => abrirMenu(menu.hidden));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrirMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) { abrirMenu(false); botao.focus(); }
  });

  // Carrossel do topo e botão de pausa
  const fotos = $$('.car .slide');
  const pontos = $$('.dot');
  let atual = 0;
  let pausado = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function mostrar(i) {
    atual = i;
    fotos.forEach((f, n) => f.classList.toggle('on', n === i));
    pontos.forEach((p, n) => p.setAttribute('aria-pressed', String(n === i)));
  }
  function pausar(valor) {
    pausado = valor;
    $('.site').classList.toggle('paused', valor);
  }
  pontos.forEach((p) => p.addEventListener('click', () => mostrar(Number(p.dataset.slide))));
  pausar(pausado);
  setInterval(() => { if (!pausado && !document.hidden) mostrar((atual + 1) % fotos.length); }, 3500);

  // Um vídeo por vez
  const videos = $$('video');
  videos.forEach((v) => v.addEventListener('play', () => videos.forEach((o) => { if (o !== v) o.pause(); })));

  // Vídeos: botão de play customizado (sem a barra nativa até tocar)
  $$('.reel').forEach((reel) => {
    const v = reel.querySelector('video');
    const btn = reel.querySelector('.reel-play');
    if (!v || !btn) return;
    btn.addEventListener('click', () => {
      v.controls = true;
      reel.classList.add('is-playing');
      v.play();
    });
  });

  // Carrossel de vídeos: setas (desktop)
  const trilho = $('.reels');
  const btPrev = $('.reels-arrow.prev');
  const btNext = $('.reels-arrow.next');
  if (trilho && btPrev && btNext) {
    const passo = () => {
      const reel = trilho.querySelector('.reel');
      return (reel ? reel.getBoundingClientRect().width : 240) + 18;
    };
    const atualizar = () => {
      const max = trilho.scrollWidth - trilho.clientWidth - 2;
      btPrev.disabled = trilho.scrollLeft <= 2;
      btNext.disabled = trilho.scrollLeft >= max;
    };
    btPrev.addEventListener('click', () => trilho.scrollBy({ left: -passo() * 2, behavior: 'smooth' }));
    btNext.addEventListener('click', () => trilho.scrollBy({ left: passo() * 2, behavior: 'smooth' }));
    trilho.addEventListener('scroll', atualizar, { passive: true });
    window.addEventListener('resize', atualizar);
    atualizar();
  }

  // "Direto da loja" (marquee): no celular dá pra arrastar com o dedo e o movimento
  // sozinho retoma uns instantes depois que o dedo solta.
  const mqToque = window.matchMedia('(max-width: 760px)');
  function iniciarMarqueeToque() {
    if (!mqToque.matches) return;
    $$('.tour .lane').forEach((lane) => {
      if (lane.dataset.toque || !lane.offsetParent) return; // ignora as ocultas
      lane.dataset.toque = '1';
      lane.classList.add('lane-touch');
      let pausado = false;
      let timer;
      const vel = 0.5;
      function passo() {
        const meio = lane.scrollWidth / 2; // conteúdo é duplicado 2x
        if (!pausado && meio > 0) {
          lane.scrollLeft += vel;
          if (lane.scrollLeft >= meio) lane.scrollLeft -= meio;
        }
        requestAnimationFrame(passo);
      }
      lane.addEventListener('touchstart', () => { pausado = true; clearTimeout(timer); }, { passive: true });
      const retomar = () => { clearTimeout(timer); timer = setTimeout(() => { pausado = false; }, 1400); };
      lane.addEventListener('touchend', retomar, { passive: true });
      lane.addEventListener('touchcancel', retomar, { passive: true });
      requestAnimationFrame(passo);
    });
  }
  iniciarMarqueeToque();
  if (mqToque.addEventListener) mqToque.addEventListener('change', iniciarMarqueeToque);

  // Bolinhas (bullets) embaixo dos carrosséis de cards. No CSS só aparecem no celular.
  function montarBullets(trilho, seletorItem) {
    if (!trilho) return;
    const itens = Array.from(trilho.querySelectorAll(seletorItem));
    if (itens.length < 2) return;
    if (trilho.nextElementSibling && trilho.nextElementSibling.classList.contains('dots-nav')) return;
    const nav = document.createElement('div');
    nav.className = 'dots-nav';
    itens.forEach((it, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'dot-nav' + (i === 0 ? ' is-on' : '');
      b.setAttribute('aria-label', 'Ir para o item ' + (i + 1));
      b.addEventListener('click', () => it.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }));
      nav.appendChild(b);
    });
    trilho.insertAdjacentElement('afterend', nav);
    const dots = Array.from(nav.querySelectorAll('.dot-nav'));
    let raf;
    const sync = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const sc = trilho.getBoundingClientRect();
        const centro = sc.left + sc.width / 2; // centro do carrossel na tela
        let idx = 0, best = Infinity;
        itens.forEach((it, i) => {
          const r = it.getBoundingClientRect();
          const c = r.left + r.width / 2;
          const d = Math.abs(c - centro);
          if (d < best) { best = d; idx = i; }
        });
        dots.forEach((d, i) => d.classList.toggle('is-on', i === idx));
      });
    };
    trilho.addEventListener('scroll', sync, { passive: true });
    sync();
  }
  montarBullets($('.cats'), '.cat');
  montarBullets($('.insta .reels'), '.reel');

  // Abas da seção "Na loja" (conteúdo já vem no HTML; aqui só alternamos o ativo)
  const abas = $$('.shop-tab');
  const paineis = $$('.shop-panel');
  function ativarAba(id) {
    abas.forEach((b) => {
      const ativo = b.dataset.tab === id;
      b.classList.toggle('is-active', ativo);
      b.setAttribute('aria-pressed', String(ativo));
    });
    paineis.forEach((p) => p.classList.toggle('is-active', p.id === 'painel-' + id));
  }
  abas.forEach((b) => b.addEventListener('click', () => ativarAba(b.dataset.tab)));

  // FAQ: só uma pergunta aberta por vez (ao abrir uma, fecha as demais)
  const faqs = $$('.faq');
  faqs.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      faqs.forEach((outro) => { if (outro !== item) outro.open = false; });
    });
  });
})();
