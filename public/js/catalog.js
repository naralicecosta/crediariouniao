(function () {
  var WA = '5584998420036'
  var API = '/api/products?where[published][equals]=true&sort=order&limit=100&depth=2'

  function waLink(name) {
    return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(
      'Olá! Tenho interesse em: ' + name + ' (vi no site). Pode me passar mais detalhes?'
    )
  }
  function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML }
  function slug(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '') }

  var PLACEHOLDER = '<div class="ph-placeholder"><svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg></div>'

  function buildCard(p) {
    var cat = (p.category && typeof p.category === 'object') ? p.category : null
    var catName = cat ? cat.name : 'Outros'
    var catSlug = slug(catName)
    var img = (p.image && typeof p.image === 'object' && p.image.url) ? p.image.url : ''
    var alt = (p.image && p.image.alt) ? p.image.alt : (p.name + ' à venda no Crediário União, Pajuçara, Natal/RN')
    var desc = p.shortDescription || ''
    var top = p.featured ? ' data-top="1"' : ''
    var wa = waLink(p.whatsappMessage || p.name)
    var phContent = img
      ? '<img src="' + esc(img) + '" alt="' + esc(alt) + '" loading="lazy" />'
      : PLACEHOLDER

    return '<article class="prod" data-cat="' + esc(catSlug) + '"' + top + ' data-cms="1">' +
      '<div class="ph">' + phContent + '</div>' +
      '<div class="body">' +
      '<span class="chip">' + esc(catName) + '</span>' +
      '<h3>' + esc(p.name) + '</h3>' +
      (desc ? '<p>' + esc(desc) + '</p>' : '') +
      '<div class="prod-actions">' +
      '<button type="button" class="btn btn-ghost btn-sm prod-detail" data-id="cms-' + p.id + '">Detalhes</button>' +
      '<a class="btn btn-wa btn-sm" href="' + esc(wa) + '" target="_blank" rel="noopener noreferrer">' +
      '<svg class="ic" aria-hidden="true"><use href="#ico-wa"></use></svg> Tenho interesse</a>' +
      '</div></div></article>'
  }

  function run() {
    var grid = document.getElementById('store-grid')
    var jsonEl = document.getElementById('produtos-data')
    if (!grid) return

    fetch(API)
      .then(function (r) { return r.ok ? r.json() : null })
      .then(function (res) {
        if (!res || !res.docs || res.docs.length === 0) return

        var html = ''
        var jsonEntries = []

        res.docs.forEach(function (p) {
          html += buildCard(p)

          var cat = (p.category && typeof p.category === 'object') ? p.category : null
          var img = (p.image && typeof p.image === 'object' && p.image.url) ? p.image.url : ''
          var specs = (p.specs || []).map(function (s) { return [s.label, s.value] })
          jsonEntries.push({
            id: 'cms-' + p.id,
            nome: p.name,
            chip: cat ? cat.name : 'Outros',
            img: img,
            longa: p.longDescription || p.shortDescription || '',
            specs: specs,
            wa: waLink(p.whatsappMessage || p.name)
          })
        })

        grid.innerHTML = html

        if (jsonEl) {
          jsonEl.textContent = JSON.stringify(jsonEntries)
        }

        // filtro
        var storeFilter = document.querySelector('.store-filter')
        if (!storeFilter) return
        var prods = Array.prototype.slice.call(grid.querySelectorAll('.prod'))
        var loadMore = document.getElementById('load-more')
        var PROD_STEP = 3
        var currentFilter = 'todos'
        var prodShown = PROD_STEP
        var mqProd = window.matchMedia('(max-width:520px)')

        // adicionar categorias novas ao filtro
        var existingSlugs = {}
        storeFilter.querySelectorAll('.chip-filter').forEach(function (b) {
          existingSlugs[b.getAttribute('data-filter')] = true
        })
        var catsToAdd = {}
        res.docs.forEach(function (p) {
          var cat = (p.category && typeof p.category === 'object') ? p.category : null
          if (!cat) return
          var s = slug(cat.name)
          if (!existingSlugs[s]) { catsToAdd[s] = cat.name; existingSlugs[s] = true }
        })
        Object.keys(catsToAdd).forEach(function (s) {
          var btn = document.createElement('button')
          btn.type = 'button'
          btn.className = 'chip-filter'
          btn.setAttribute('data-filter', s)
          btn.setAttribute('aria-pressed', 'false')
          btn.textContent = catsToAdd[s]
          storeFilter.appendChild(btn)
        })

        var fbtns = storeFilter.querySelectorAll('.chip-filter')

        function prodMatches(p) {
          return currentFilter === 'todos' ||
            (currentFilter === 'mais-procurados' ? p.getAttribute('data-top') === '1' : p.getAttribute('data-cat') === currentFilter)
        }
        function applyProds() {
          var mobile = mqProd.matches
          var seen = 0, totalMatch = 0
          prods.forEach(function (p) {
            if (!prodMatches(p)) { p.setAttribute('hidden', ''); return }
            totalMatch++; seen++
            if (mobile && seen > prodShown) { p.setAttribute('hidden', '') }
            else { p.removeAttribute('hidden') }
          })
          if (loadMore) { loadMore.hidden = !(mobile && prodShown < totalMatch) }
        }

        storeFilter.addEventListener('click', function (ev) {
          var btn = ev.target.closest('.chip-filter')
          if (!btn) return
          currentFilter = btn.getAttribute('data-filter')
          prodShown = PROD_STEP
          fbtns.forEach(function (b) {
            var on = b === btn
            b.classList.toggle('is-on', on)
            b.setAttribute('aria-pressed', on ? 'true' : 'false')
          })
          applyProds()
        })

        if (loadMore) loadMore.addEventListener('click', function () { prodShown += PROD_STEP; applyProds() })
        if (mqProd.addEventListener) mqProd.addEventListener('change', function () { prodShown = PROD_STEP; applyProds() })

        // modal de detalhes
        var pm = document.getElementById('prod-modal')
        if (pm && jsonEl) {
          var DB = {}
          try { JSON.parse(jsonEl.textContent).forEach(function (p) { DB[p.id] = p }) } catch (e) { }
          grid.addEventListener('click', function (e) {
            var btn = e.target.closest('.prod-detail')
            if (!btn) return
            var id = btn.getAttribute('data-id')
            var p = DB[id]
            if (!p) return
            var $ = function (i) { return document.getElementById(i) }
            $('pm-img').src = p.img; $('pm-img').alt = p.nome
            $('pm-chip').textContent = p.chip
            $('pm-nome').textContent = p.nome
            $('pm-desc').textContent = p.longa
            var dl = $('pm-specs'); dl.innerHTML = ''
            ;(p.specs || []).forEach(function (s) {
              var d = document.createElement('div'); d.className = 'spec'
              var dt = document.createElement('dt'); dt.textContent = s[0]
              var dd = document.createElement('dd'); dd.textContent = s[1]
              d.appendChild(dt); d.appendChild(dd); dl.appendChild(d)
            })
            $('pm-wa').href = p.wa
            pm.hidden = false
            document.documentElement.classList.add('pmodal-open')
            var x = pm.querySelector('.pmodal-x'); if (x) x.focus()
          })
        }

        applyProds()
      })
      .catch(function () { })
  }

  // Só busca e injeta os produtos quando a seção se aproxima da tela,
  // para não disputar a thread principal no carregamento inicial.
  function schedule() {
    var sec = document.getElementById('produtos') || document.getElementById('store-grid')
    if (sec && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { io.disconnect(); run() }
      }, { rootMargin: '600px 0px' })
      io.observe(sec)
    } else {
      run()
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', schedule)
  } else {
    schedule()
  }
})()
