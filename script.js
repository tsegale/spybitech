/* ============================================================
   SPYBITECH  -  site behaviour
   Navigation, hero slider, product catalogue, quote list,
   domain search, counters and scroll motion.
   ============================================================ */
(function () {
  'use strict';

  var WA_NUMBER = '264853522714';
  var SALES_EMAIL = 'sales@spybitech.com.na';
  var EMAILJS_SERVICE = 'service_dlw3fhb';
  var EMAILJS_TEMPLATE = 'template_kgtxcv5';
  var PROMO = window.SPY_PROMO || { ends: '2026-11-30T23:59:59+02:00' };
  var PROMO_ENDS = PROMO.ends ? new Date(PROMO.ends) : new Date(8.64e15);

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PRODUCTS = window.SPY_PRODUCTS || [];
  var CATS = window.SPY_CATEGORIES || {};

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(id, cls) {
    return '<svg class="' + (cls || '') + '" aria-hidden="true"><use href="#' + id + '" xlink:href="#' + id + '"/></svg>';
  }
  function byId(id) { for (var i = 0; i < PRODUCTS.length; i++) { if (PRODUCTS[i].id === id) return PRODUCTS[i]; } return null; }
  function waLink(text) { return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text); }
  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(key) || 'null');
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { return null; }
  }

  /* ============================================================
     NAVIGATION (desktop dropdowns, mobile drawer)
     ============================================================ */
  function initNav() {
    var header = $('.site-header');
    var mobileNav = $('#mobileNav'), openBtn = $('#mobileOpen'), closeBtn = $('#mobileClose');
    var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    /* ---------- mobile drawer ---------- */
    function openMobile() {
      if (!mobileNav) return;
      mobileNav.classList.add('is-open'); mobileNav.setAttribute('aria-hidden', 'false');
      if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden'; document.body.classList.add('nav-open');
      setTimeout(function () { if (closeBtn) closeBtn.focus(); }, 60);
    }
    function closeMobile() {
      if (!mobileNav || !mobileNav.classList.contains('is-open')) return;
      mobileNav.classList.remove('is-open'); mobileNav.setAttribute('aria-hidden', 'true');
      if (openBtn) { openBtn.setAttribute('aria-expanded', 'false'); }
      document.body.style.overflow = ''; document.body.classList.remove('nav-open');
    }
    if (mobileNav) {
      if (openBtn) openBtn.addEventListener('click', openMobile);
      if (closeBtn) closeBtn.addEventListener('click', closeMobile);
      $$('.mobile-nav-body a', mobileNav).forEach(function (a) { a.addEventListener('click', closeMobile); });
      $$('.m-group-toggle, .m-group-link[data-toggle]', mobileNav).forEach(function (t) {
        t.addEventListener('click', function () {
          var g = t.closest('.m-group'), wasOpen = g.classList.contains('is-open');
          $$('.m-group.is-open', mobileNav).forEach(function (x) { x.classList.remove('is-open'); $('.m-group-toggle', x).setAttribute('aria-expanded', 'false'); });
          if (!wasOpen) { g.classList.add('is-open'); $('.m-group-toggle', g).setAttribute('aria-expanded', 'true'); }
        });
      });
    }

    /* ---------- mega menus ---------- */
    var items = $$('.mn-item.has-mega'), openT = null, closeT = null;
    function setOpen(item) {
      items.forEach(function (it) {
        var on = it === item;
        it.classList.toggle('is-open', on);
        var trig = $('.mn-link', it); if (trig) trig.setAttribute('aria-expanded', on ? 'true' : 'false');
      });
      if (header) header.classList.toggle('mega-on', !!item && !$('.mn-drop', item));
      if (item) closeSearch();
    }
    function closeMenus() { clearTimeout(openT); setOpen(null); }
    items.forEach(function (it) {
      var trig = $('.mn-link', it);
      if (fine) {
        it.addEventListener('mouseenter', function () {
          clearTimeout(closeT); clearTimeout(openT);
          var already = items.some(function (x) { return x.classList.contains('is-open'); });
          openT = setTimeout(function () { setOpen(it); }, already ? 0 : 90);
        });
        it.addEventListener('mouseleave', function () { clearTimeout(openT); closeT = setTimeout(closeMenus, 200); });
      }
      trig.addEventListener('click', function (e) {
        /* buttons always toggle; links open the panel on the first tap on touch screens */
        if (trig.tagName === 'BUTTON' || (!fine && !it.classList.contains('is-open'))) {
          e.preventDefault();
          setOpen(it.classList.contains('is-open') ? null : it);
        }
      });
      trig.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || ((e.key === 'Enter' || e.key === ' ') && trig.tagName === 'BUTTON')) {
          e.preventDefault(); setOpen(it);
          var first = $('.mega a, .mn-drop a', it); if (first) first.focus();
        }
      });
      it.addEventListener('focusout', function (e) { if (!it.contains(e.relatedTarget)) it.classList.remove('is-open'); });
      $$('.mega a, .mn-drop a', it).forEach(function (a) { a.addEventListener('click', function () { closeMenus(); }); });
    });

    /* services panel: photo follows the hovered service */
    $$('#mega-services').forEach(function (m) {
      var img = $('.mg-photo img', m), cur = img && img.getAttribute('src');
      $$('.mg-svc', m).forEach(function (svc) {
        var pre = new Image(); pre.src = svc.getAttribute('data-img');
        svc.addEventListener('mouseenter', function () {
          var src = svc.getAttribute('data-img');
          if (!img || src === cur) return;
          cur = src; img.classList.add('is-swapping');
          setTimeout(function () { img.src = src; img.onload = function () { img.classList.remove('is-swapping'); }; }, 160);
        });
      });
    });

    /* live product counts per category */
    $$('[data-cat-count]').forEach(function (el) {
      var k = el.getAttribute('data-cat-count');
      var n = PRODUCTS.filter(function (p) { return p.cat === k; }).length;
      el.textContent = n ? n : '';
    });

    /* ---------- product search ---------- */
    var sBtn = $('[data-open-search]'), sPanel = $('#hdSearch'), sInput = $('#hsInput'), sOut = $('#hsResults');
    function openSearch() {
      if (!sPanel) return;
      closeMenus(); sPanel.hidden = false; sBtn.setAttribute('aria-expanded', 'true');
      setTimeout(function () { sInput.focus(); }, 30);
    }
    function closeSearch() {
      if (!sPanel || sPanel.hidden) return;
      sPanel.hidden = true; sBtn.setAttribute('aria-expanded', 'false');
    }
    function mark(text, words) {
      var out = esc(text);
      words.forEach(function (w) { if (w.length > 1) out = out.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); });
      return out;
    }
    function runSearch() {
      var q = sInput.value.trim().toLowerCase();
      if (!q) { sOut.innerHTML = ''; return; }
      var words = q.split(/\s+/);
      var hits = PRODUCTS.filter(function (p) {
        var hay = (p.brand + ' ' + p.name + ' ' + p.sku + ' ' + (p.tags || []).join(' ') + ' ' + ((CATS[p.cat] || {}).label || '')).toLowerCase();
        return words.every(function (w) { return hay.indexOf(w) > -1; });
      });
      sOut.innerHTML = hits.length
        ? hits.slice(0, 6).map(function (p) {
            return '<button type="button" class="hs-item" data-view="' + p.id + '"><img src="' + esc(p.img) + '" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.visibility=\'hidden\'"><span><small>' + esc(p.brand) + ' &middot; ' + esc((CATS[p.cat] || {}).short || '') + '</small>' + mark(p.name, words) + '</span></button>';
          }).join('') +
          '<div class="hs-foot"><span>' + hits.length + (hits.length === 1 ? ' product' : ' products') + ' found</span><a class="mg-all" href="products?q=' + encodeURIComponent(sInput.value.trim()) + '">See all results ' + icon('ic-arrow') + '</a></div>'
        : '<p class="hs-empty">No products match &ldquo;' + esc(sInput.value.trim()) + '&rdquo;. <a class="text-link" href="contact">Ask us</a>, we supply far more than we list.</p>';
    }
    if (sBtn && sPanel) {
      sBtn.addEventListener('click', function () { if (sPanel.hidden) openSearch(); else closeSearch(); });
      $('[data-close-search]', sPanel).addEventListener('click', closeSearch);
      var st; sInput.addEventListener('input', function () { clearTimeout(st); st = setTimeout(runSearch, 90); });
      sOut.addEventListener('click', function (e) { if (e.target.closest('[data-view]')) closeSearch(); });
    }

    /* ---------- global close ---------- */
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.mn-item')) closeMenus();
      if (sPanel && !sPanel.hidden && !e.target.closest('#hdSearch, [data-open-search]')) closeSearch();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var openItem = items.filter(function (x) { return x.classList.contains('is-open'); })[0];
        closeMenus(); closeSearch(); closeMobile(); closeModal(); closeDrawer();
        if (openItem) $('.mn-link', openItem).focus();
      }
      if (e.key === '/' && sPanel && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) { e.preventDefault(); openSearch(); }
    });

    /* ---------- sticky header: shadow, compact state, --hdr ---------- */
    if (header) {
      var ticking = false;
      var onScroll = function () {
        ticking = false;
        var y = window.scrollY;
        header.classList.toggle('is-scrolled', y > 10);
        var max = document.documentElement.scrollHeight - window.innerHeight;
        header.style.setProperty('--p', max > 0 ? Math.min(1, y / max).toFixed(4) : 0);
        if (y > 120) header.classList.add('is-compact');
        else if (y < 60) header.classList.remove('is-compact');
      };
      window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
      onScroll();
      var row = $('.hd-main', header);
      var setHdr = function () {
        var b = row ? row.getBoundingClientRect().bottom - header.getBoundingClientRect().top : header.offsetHeight;
        document.documentElement.style.setProperty('--hdr', Math.round(b) + 'px');
      };
      setHdr();
      if (row) row.addEventListener('transitionend', function (e) { if (e.target === row) setHdr(); });
      if ('ResizeObserver' in window && row) new ResizeObserver(setHdr).observe(row);
      window.addEventListener('resize', setHdr);
    }
  }

  /* ============================================================
     HEADER CHARACTER: gliding menu marker, ticker, staggered items
     ============================================================ */
  function initHeaderFx() {
    var main = $('.hd-row'), glider = $('.mn-glider'), items = $$('.mn-item');
    if (main && glider && items.length) {
      var current = $('.mn-item.is-current'), hovered = null;
      var place = function (it) {
        var target = it || current;
        items.forEach(function (x) { x.classList.toggle('is-lit', x === target); });
        if (!target || window.innerWidth <= 1180) { glider.classList.remove('is-on'); return; }
        var r = $('.mn-link', target).getBoundingClientRect(), m = main.getBoundingClientRect();
        glider.style.width = r.width + 'px';
        glider.style.top = (r.top - m.top) + 'px';
        glider.style.transform = 'translateX(' + (r.left - m.left) + 'px)';
        glider.classList.add('is-on');
      };
      items.forEach(function (it) {
        it.addEventListener('mouseenter', function () { hovered = it; place(it); });
        $('.mn-link', it).addEventListener('focus', function () { hovered = it; place(it); });
      });
      var list = $('.mn-list');
      list.addEventListener('mouseleave', function () {
        setTimeout(function () { if (!$('.mn-item.is-open')) { hovered = null; place(null); } }, 220);
      });
      document.addEventListener('click', function (e) { if (!e.target.closest('.mn-item')) { hovered = null; setTimeout(function () { place(null); }, 10); } });
      /* follow the menu when a mega panel closes, the header shrinks or the window resizes */
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { hovered = null; place(null); } });
      list.addEventListener('focusout', function (e) { if (!list.contains(e.relatedTarget)) { hovered = null; place(null); } });
      $('.hd-main').addEventListener('transitionend', function () { place(hovered); });
      window.addEventListener('resize', function () { place(hovered); });
      glider.style.transition = 'none'; place(null); void glider.offsetWidth; glider.style.transition = '';
    }

    /* announcement ticker */
    var tick = $('[data-ticker]');
    if (tick) {
      var msgs = $$('.ps-msg', tick), k = 0, timer = null;
      var mark = function () {
        msgs.forEach(function (m, n) {
          var on = n === k;
          m.setAttribute('aria-hidden', on ? 'false' : 'true');
          $$('a', m).forEach(function (a) { a.tabIndex = on ? 0 : -1; });
        });
      };
      var next = function () {
        var cur = msgs[k];
        cur.classList.add('is-leaving'); cur.classList.remove('is-active');
        setTimeout(function () { cur.classList.remove('is-leaving'); }, 600);
        k = (k + 1) % msgs.length; msgs[k].classList.add('is-active'); mark();
      };
      var play = function () { clearInterval(timer); if (!reduceMotion && msgs.length > 1) timer = setInterval(next, 4800); };
      tick.addEventListener('mouseenter', function () { clearInterval(timer); });
      tick.addEventListener('mouseleave', play);
      tick.addEventListener('focusin', function () { clearInterval(timer); });
      tick.addEventListener('focusout', play);
      document.addEventListener('visibilitychange', function () { if (document.hidden) clearInterval(timer); else play(); });
      mark(); play();
    }

    /* stagger order for dropdown items and the mobile drawer */
    $$('.mega, .mn-drop').forEach(function (m) {
      $$('.mg-cat, .mg-svc, .mg-plan, .mg-tlds li, .mg-side > *, .mg-col > .mg-k, .mg-dom, .mn-drop > a', m).forEach(function (el, n) { el.style.setProperty('--i', n); });
    });
    $$('.mobile-nav-body > *').forEach(function (el, n) { el.style.setProperty('--i', Math.min(n, 12)); });
  }

  /* ============================================================
     PROMOTION (refer and win): countdown and auto expiry
     ============================================================ */
  function endsOf(el) {
    var v = el.getAttribute('data-expires') || el.getAttribute('data-countdown');
    if (!v) { var up = el.closest('[data-expires]'); v = up && up.getAttribute('data-expires'); }
    return v ? new Date(v) : PROMO_ENDS;
  }
  function initPromo() {
    var now = new Date();
    $$('[data-expires]').forEach(function (el) { if (now > endsOf(el)) el.remove(); });
    $$('[data-after-expiry]').forEach(function (el) { if (now > new Date(el.getAttribute('data-after-expiry'))) el.hidden = false; });
    var strip = $('.promo-strip');
    var closedKey = 'spy_promo_closed_' + (strip ? strip.getAttribute('data-key') || '' : '');
    if (strip && store(closedKey) === true) strip.classList.add('is-hidden');
    var close = $('.ps-close');
    if (close) close.addEventListener('click', function () { strip.classList.add('is-hidden'); store(closedKey, true); });

    var timers = $$('[data-countdown]');
    if (!timers.length) return;
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function tick() {
      timers.forEach(function (el) {
        var ms = endsOf(el) - new Date();
        if (ms <= 0) { var gone = el.closest('[data-expires]'); if (gone) gone.remove(); return; }
        var parts = { d: Math.floor(ms / 864e5), h: pad(Math.floor(ms / 36e5) % 24), m: pad(Math.floor(ms / 6e4) % 60), s: pad(Math.floor(ms / 1e3) % 60) };
        $$('[data-u]', el).forEach(function (u) { u.textContent = parts[u.getAttribute('data-u')]; });
      });
    }
    tick();
    setInterval(tick, 1000);
  }

  /* ============================================================
     SHARED UI: modal, drawer, toast, floating buttons
     (injected once so every page gets them)
     ============================================================ */
  function injectShell() {
    var html =
      '<div class="modal" id="pModal" aria-hidden="true">' +
        '<div class="modal-scrim" data-close></div>' +
        '<div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="pModalTitle">' +
          '<button class="modal-close" data-close aria-label="Close">' + icon('ic-close') + '</button>' +
          '<div class="modal-media"></div>' +
          '<div class="modal-body"></div>' +
        '</div>' +
      '</div>' +
      '<div class="drawer" id="qDrawer" aria-hidden="true">' +
        '<div class="modal-scrim" data-qclose></div>' +
        '<aside class="drawer-panel" role="dialog" aria-modal="true" aria-labelledby="qTitle">' +
          '<div class="drawer-head"><div><h3 id="qTitle">Your quote list</h3><p>We reply with pricing and availability, usually within one business day.</p></div>' +
          '<button class="modal-close" style="position:static" data-qclose aria-label="Close quote list">' + icon('ic-close') + '</button></div>' +
          '<div class="drawer-body" id="qItems"></div>' +
          '<form class="q-form" id="qForm" novalidate>' +
            '<div class="row"><input name="user_name" placeholder="Full name" required autocomplete="name"><input name="phone" placeholder="Phone or WhatsApp" autocomplete="tel"></div>' +
            '<input name="user_email" type="email" placeholder="Email address" required autocomplete="email">' +
            '<input name="company" placeholder="Company (optional)" autocomplete="organization">' +
            '<textarea name="notes" placeholder="Site location, number of points or cameras, anything we should know"></textarea>' +
            '<div class="q-status" id="qStatus" role="status"></div>' +
            '<div class="btns"><button type="submit" class="btn btn-primary">' + icon('ic-mail') + ' Send request</button>' +
            '<a class="btn btn-wa" id="qWa" href="#" target="_blank" rel="noopener">' + icon('ic-whatsapp') + ' WhatsApp</a></div>' +
          '</form>' +
        '</aside>' +
      '</div>' +
      '<a class="fab-wa" href="https://wa.me/' + WA_NUMBER + '" target="_blank" rel="noopener" aria-label="Chat with Spybitech on WhatsApp">' + icon('ic-whatsapp') + '<span class="tip">Chat with us on WhatsApp</span></a>' +
      '<div class="quote-bar" id="qBar"><span><strong id="qBarN">0</strong> items in your quote list</span><button class="btn btn-primary btn-sm" data-open-quote>Review and send</button></div>' +
      '<div class="toast" id="toast" role="status">' + icon('ic-check') + '<span></span></div>';
    var wrap = document.createElement('div');
    wrap.innerHTML = html;
    while (wrap.firstChild) document.body.appendChild(wrap.firstChild);

    $$('[data-close]', $('#pModal')).forEach(function (b) { b.addEventListener('click', closeModal); });
    $$('[data-qclose]').forEach(function (b) { b.addEventListener('click', closeDrawer); });
    document.addEventListener('click', function (e) {
      var o = e.target.closest('[data-open-quote]');
      if (o) { e.preventDefault(); openDrawer(); }
    });
  }

  var toastTimer;
  function toast(msg) {
    var t = $('#toast'); if (!t) return;
    $('span', t).textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2400);
  }

  /* ============================================================
     QUOTE LIST (stored in the visitor's browser)
     ============================================================ */
  function getQuote() { var q = store('spy_quote'); return Array.isArray(q) ? q : []; }
  function setQuote(q) { store('spy_quote', q); renderQuote(); }

  function addToQuote(item) {
    var q = getQuote();
    var found = null;
    q.forEach(function (x) { if (x.id === item.id) found = x; });
    if (found) found.qty += 1;
    else q.push({ id: item.id, name: item.name, sku: item.sku || '', img: item.img || '', qty: 1 });
    setQuote(q);
    $$('.quote-count').forEach(function (c) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); });
    toast(item.name + ' added to your quote list');
  }

  function renderQuote() {
    var q = getQuote();
    var n = q.reduce(function (a, x) { return a + x.qty; }, 0);
    $$('.quote-count').forEach(function (c) { c.textContent = n; c.classList.toggle('has', n > 0); });
    var bar = $('#qBar');
    if (bar) { $('#qBarN').textContent = n; bar.classList.toggle('show', n > 0 && !$('#qDrawer').classList.contains('is-open') && !$('#pModal').classList.contains('is-open')); }

    $$('[data-add]').forEach(function (b) {
      var inList = q.some(function (x) { return x.id === b.getAttribute('data-add'); });
      b.classList.toggle('is-added', inList);
      var lbl = $('.lbl', b);
      if (lbl) lbl.textContent = inList ? 'Added to quote' : 'Add to quote';
    });

    var box = $('#qItems');
    if (!box) return;
    if (!q.length) {
      box.innerHTML = '<div class="q-empty">' + icon('ic-list') + '<p><strong>Your quote list is empty.</strong><br>Add products, a package or a domain, then send the list to our team in one go.</p><a class="btn btn-outline btn-sm" href="products">Browse products</a></div>';
    } else {
      box.innerHTML = q.map(function (x) {
        var thumb = x.img ? '<img src="' + esc(x.img) + '" alt="" referrerpolicy="no-referrer" loading="lazy">' : '<span class="q-thumb">' + icon('ic-list') + '</span>';
        return '<div class="q-item" data-id="' + esc(x.id) + '">' + thumb +
          '<div><div class="q-name">' + esc(x.name) + '</div><div class="q-sku">' + esc(x.sku) + '</div>' +
          '<button class="q-remove" data-qrm>Remove</button></div>' +
          '<div class="q-qty"><button data-qdec aria-label="Decrease quantity">' + icon('ic-minus') + '</button><span>' + x.qty + '</span><button data-qinc aria-label="Increase quantity">' + icon('ic-plus') + '</button></div></div>';
      }).join('');
    }
    var wa = $('#qWa');
    if (wa) wa.href = waLink(quoteText());
  }

  function quoteText(extra) {
    var q = getQuote();
    var lines = ['Hello Spybitech, please quote me for:'];
    q.forEach(function (x) { lines.push('- ' + x.qty + ' x ' + x.name + (x.sku ? ' (' + x.sku + ')' : '')); });
    if (extra) lines.push('', extra);
    return lines.join('\n');
  }

  function initQuote() {
    var box = $('#qItems');
    box.addEventListener('click', function (e) {
      var row = e.target.closest('.q-item'); if (!row) return;
      var id = row.getAttribute('data-id');
      var q = getQuote();
      q.forEach(function (x) {
        if (x.id !== id) return;
        if (e.target.closest('[data-qinc]')) x.qty += 1;
        if (e.target.closest('[data-qdec]')) x.qty = Math.max(1, x.qty - 1);
      });
      if (e.target.closest('[data-qrm]')) q = q.filter(function (x) { return x.id !== id; });
      setQuote(q);
    });

    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-add]');
      if (b) {
        e.preventDefault();
        var p = byId(b.getAttribute('data-add'));
        if (p) addToQuote({ id: p.id, name: p.brand + ' ' + p.name, sku: onPromo(p) ? p.sku + ', ' + p.price + ' ' + vatLbl(p) : p.sku, img: p.img });
        return;
      }
      var c = e.target.closest('[data-add-custom]');
      if (c) {
        e.preventDefault();
        addToQuote({ id: c.getAttribute('data-add-custom'), name: c.getAttribute('data-name'), sku: c.getAttribute('data-sku') || '', img: c.getAttribute('data-img') || '' });
        if (c.closest('.dom-row')) { c.classList.add('is-added'); c.innerHTML = icon('ic-check') + ' Added'; }
        if (c.hasAttribute('data-open')) openDrawer();
      }
    });

    var form = $('#qForm');
    var status = $('#qStatus');
    var wa = $('#qWa');
    wa.addEventListener('click', function (e) {
      if (!getQuote().length) { e.preventDefault(); showStatus('err', 'Add at least one item to your quote list first.'); return; }
      var f = new FormData(form);
      var who = [f.get('user_name'), f.get('company')].filter(Boolean).join(', ');
      wa.href = waLink(quoteText(who ? 'From: ' + who : ''));
    });

    function showStatus(kind, msg) { status.className = 'q-status ' + kind; status.textContent = msg; }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = getQuote();
      var f = new FormData(form);
      if (!q.length) { showStatus('err', 'Add at least one item to your quote list first.'); return; }
      if (!f.get('user_name') || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.get('user_email') || '')) {
        showStatus('err', 'Enter your name and a valid email address so we can send the quote.');
        return;
      }
      var msg = [
        'QUOTE REQUEST (website quote list)',
        '',
        q.map(function (x) { return x.qty + ' x ' + x.name + (x.sku ? ' [' + x.sku + ']' : ''); }).join('\n'),
        '',
        'Phone: ' + (f.get('phone') || 'not given'),
        'Company: ' + (f.get('company') || 'not given'),
        'Notes: ' + (f.get('notes') || 'none')
      ].join('\n');
      var btn = $('button[type=submit]', form);
      btn.disabled = true;
      showStatus('ok', 'Sending your request...');
      var done = function () {
        btn.disabled = false;
        showStatus('ok', 'Request sent. Our team will reply to ' + f.get('user_email') + ' with pricing.');
        setQuote([]); form.reset();
      };
      var fail = function () {
        btn.disabled = false;
        showStatus('err', 'The request could not be sent. Use the WhatsApp button, or email ' + SALES_EMAIL + '.');
      };
      if (window.emailjs && emailjs.send) {
        emailjs.send(EMAILJS_SERVICE, EMAILJS_TEMPLATE, { user_name: f.get('user_name'), user_email: f.get('user_email'), message: msg }).then(done, fail);
      } else { fail(); }
    });

    renderQuote();
  }

  function openDrawer() {
    var d = $('#qDrawer'); if (!d) return;
    closeModal();
    d.classList.add('is-open'); d.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('#qBar').classList.remove('show');
    setTimeout(function () { var f = $('#qForm input'); if (f && window.innerWidth > 760) f.focus(); }, 350);
  }
  function closeDrawer() {
    var d = $('#qDrawer'); if (!d || !d.classList.contains('is-open')) return;
    d.classList.remove('is-open'); d.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    renderQuote();
  }

  /* ============================================================
     PRODUCT CARDS
     ============================================================ */
  function onPromo(p) { return !!(p && p.price && (!p.promoEnds || new Date() <= new Date(p.promoEnds))); }
  function vatLbl(p) { return p.vat === 'incl' ? 'incl. VAT' : 'excl. VAT'; }
  function priceHtml(p, cls) {
    if (!onPromo(p)) return '';
    return '<div class="' + (cls || 'p-price') + '"><span class="amt">' + esc(p.price) + '</span><span class="vat">' + vatLbl(p) + '</span>' +
      (p.stock ? '<span class="stock">' + icon('ic-check') + esc(p.stock) + '</span>' : '') +
      (p.offerNote ? '<span class="stock">' + icon('ic-check') + esc(p.offerNote) + '</span>' : '') + '</div>';
  }
  function askText(p) {
    return onPromo(p)
      ? 'Hello Spybitech, I would like to order the ' + p.brand + ' ' + p.name + ' at the ' + (p.badge || PROMO.name || 'promotion').toLowerCase() + ' price of ' + p.price + ' ' + vatLbl(p) + '.'
      : 'Hello Spybitech, I would like a price for the ' + p.brand + ' ' + p.name + ' (' + p.sku + ').';
  }
  function imgTag(src, fit, cls, alt, zoom) {
    var z = zoom ? ' style="--z:' + zoom + '"' : '';
    return '<img class="' + (cls || '') + ' fit-' + (fit || 'contain') + '"' + z + ' src="' + esc(src) + '" alt="' + esc(alt || '') + '" loading="lazy" decoding="async" referrerpolicy="no-referrer">';
  }

  function card(p, n) {
    var cat = CATS[p.cat] || {};
    var sale = onPromo(p);
    var label = p.promo && !sale ? '' : p.badge;
    var badge = label ? '<span class="p-badge' + (sale ? ' sale' : /package|power/i.test(label) ? ' red' : '') + '">' + (sale ? icon('ic-tag') : '') + esc(label) + '</span>' : '';
    var kit = p.kit ? imgTag(p.kit, 'contain', 'kit-img', '') : '';
    return '<article class="p-card enter' + (sale ? ' is-sale' : '') + '" style="--n:' + (n || 0) + '" data-id="' + p.id + '" data-icon="' + (cat.icon || 'ic-server') + '">' +
      badge +
      '<button class="p-quick" data-view="' + p.id + '">Quick view</button>' +
      '<button class="p-media" data-view="' + p.id + '" aria-label="View ' + esc(p.brand + ' ' + p.name) + '">' + imgTag(p.img, p.fit, 'p-img', p.brand + ' ' + p.name, p.zoom) + kit + '</button>' +
      '<div class="p-body"><span class="p-brand">' + esc(p.brand) + ' &middot; ' + esc(cat.short || '') + '</span>' +
      '<h3 class="p-name">' + esc(p.name) + '</h3><span class="p-sku">' + esc(p.sku) + '</span>' + priceHtml(p) + '</div>' +
      '<div class="p-foot"><button class="btn p-add" data-add="' + p.id + '">' + icon('ic-plus') + '<span class="lbl">Add to quote</span></button>' +
      '<a class="p-wa" href="' + waLink(askText(p)) + '" target="_blank" rel="noopener" aria-label="Ask about this product on WhatsApp">' + icon('ic-whatsapp') + '</a></div>' +
      '</article>';
  }

  function wireImages(root) {
    $$('img.p-img, img.kit-img, .modal-media img', root).forEach(function (img) {
      if (img.dataset.wired) return;
      img.dataset.wired = '1';
      var ok = function () { img.classList.add('loaded'); };
      var bad = function () {
        var media = img.closest('.p-media, .modal-media');
        var c = img.closest('[data-icon]');
        img.remove();
        if (media && !media.querySelector('.fb-icon')) media.insertAdjacentHTML('afterbegin', icon(c ? c.getAttribute('data-icon') : 'ic-server', 'fb-icon'));
      };
      if (img.complete && img.naturalWidth) ok();
      else if (img.complete && !img.naturalWidth && img.src) bad();
      else { img.addEventListener('load', ok); img.addEventListener('error', bad); }
    });
    $$('.p-card.enter', root).forEach(function (c) {
      c.addEventListener('animationend', function () { c.classList.remove('enter'); }, { once: true });
    });
  }

  function renderInto(el, list) {
    el.innerHTML = list.map(card).join('');
    wireImages(el);
    renderQuote();
  }

  function matches(p, filter) {
    if (!filter || filter === 'all') return true;
    var parts = filter.split(',');
    return parts.some(function (f) { f = f.trim(); return p.cat === f || (p.tags || []).indexOf(f) > -1; });
  }

  /* ---------- quick view modal ---------- */
  var lastFocus;
  function openModal(id) {
    var p = byId(id); if (!p) return;
    var m = $('#pModal');
    var cat = CATS[p.cat] || {};
    lastFocus = document.activeElement;
    $('.modal-card', m).setAttribute('data-icon', cat.icon || 'ic-server');
    $('.modal-media', m).innerHTML = imgTag(p.img, p.fit, '', p.brand + ' ' + p.name, p.zoom) +
      (p.gallery && p.gallery.length > 1 ? '<div class="m-thumbs">' + p.gallery.map(function (g, n) {
        return '<button class="m-thumb' + (n ? '' : ' is-active') + '" data-msrc="' + esc(g) + '" aria-label="Photo ' + (n + 1) + '"><img src="' + esc(g) + '" alt=""></button>';
      }).join('') + '</div>' : '');
    $$('.m-thumb', m).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('.m-thumb', m).forEach(function (x) { x.classList.toggle('is-active', x === b); });
        $('.modal-media > img', m).src = b.getAttribute('data-msrc');
      });
    });
    $('.modal-body', m).innerHTML =
      '<span class="p-brand">' + esc(p.brand) + ' &middot; ' + esc(cat.label || '') + '</span>' +
      '<h3 id="pModalTitle">' + esc(p.name) + '</h3>' +
      '<span class="p-sku">Model: ' + esc(p.sku) + '</span>' +
      priceHtml(p, 'p-price m-price') +
      '<p class="m-blurb">' + esc(p.blurb) + '</p>' +
      '<ul class="m-specs">' + (p.specs || []).map(function (s) { return '<li>' + icon('ic-check') + '<span>' + esc(s) + '</span></li>'; }).join('') + '</ul>' +
      '<div class="m-actions"><button class="btn btn-primary p-add" data-add="' + p.id + '">' + icon('ic-plus') + '<span class="lbl">Add to quote</span></button>' +
      '<a class="btn btn-outline" href="' + waLink(askText(p)) + '" target="_blank" rel="noopener">' + icon('ic-whatsapp') + (onPromo(p) ? ' Order on WhatsApp' : ' Ask on WhatsApp') + '</a></div>' +
      (onPromo(p)
        ? '<p class="m-note">' + esc(p.badge || PROMO.name || 'Promotion') + ' price, valid ' + (p.promoEnds ? 'until ' + new Date(p.promoEnds).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) + ' or ' : '') + 'while stock lasts.' + (p.poster ? ' <a class="text-link" href="promotions#' + p.id + '">See the deal</a>' : '') + '</p>'
        : '<p class="m-note">Pricing depends on quantity and installation. Supply only or supplied and installed by our technicians.</p>');
    $('.modal-media > img', m).classList.add('loaded');
    wireImages(m);
    renderQuote();
    m.classList.add('is-open'); m.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('#qBar').classList.remove('show');
    setTimeout(function () { $('.modal-close', m).focus(); }, 50);
  }
  function closeModal() {
    var m = $('#pModal'); if (!m || !m.classList.contains('is-open')) return;
    m.classList.remove('is-open'); m.setAttribute('aria-hidden', 'true');
    if (!$('#qDrawer').classList.contains('is-open')) document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    renderQuote();
  }

  function initProducts() {
    document.addEventListener('click', function (e) {
      var v = e.target.closest('[data-view]');
      if (v) { e.preventDefault(); openModal(v.getAttribute('data-view')); }
    });

    /* product rails: <div class="p-rail" data-filter="cameras,kits" data-limit="8"> */
    $$('.p-rail[data-filter]').forEach(function (rail) {
      var list = PRODUCTS.filter(function (p) { return matches(p, rail.getAttribute('data-filter')); });
      var lim = parseInt(rail.getAttribute('data-limit') || '12', 10);
      renderInto(rail, list.slice(0, lim));
    });

    /* rail arrows */
    $$('[data-rail-prev], [data-rail-next]').forEach(function (b) {
      b.addEventListener('click', function () {
        var rail = document.getElementById(b.getAttribute('data-rail-prev') || b.getAttribute('data-rail-next'));
        if (!rail) return;
        var step = rail.clientWidth * 0.8 * (b.hasAttribute('data-rail-prev') ? -1 : 1);
        rail.scrollBy({ left: step, behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    });

    /* tabbed rail on the home page */
    $$('[data-rail-tabs]').forEach(function (tabs) {
      var rail = document.getElementById(tabs.getAttribute('data-rail-tabs'));
      tabs.addEventListener('click', function (e) {
        var t = e.target.closest('.cat-tab'); if (!t) return;
        $$('.cat-tab', tabs).forEach(function (x) { x.classList.remove('is-active'); x.setAttribute('aria-pressed', 'false'); });
        t.classList.add('is-active'); t.setAttribute('aria-pressed', 'true');
        rail.setAttribute('data-filter', t.getAttribute('data-filter'));
        var list = PRODUCTS.filter(function (p) { return matches(p, t.getAttribute('data-filter')); });
        renderInto(rail, list.slice(0, 12));
        rail.scrollLeft = 0;
      });
    });

    /* full catalogue page */
    var grid = $('#shopGrid');
    if (grid) {
      var tabs = $('#shopTabs'), search = $('#shopSearch'), count = $('#shopCount'), empty = $('#shopEmpty');
      var state = { cat: 'all', q: '' };
      var all = '<button class="cat-tab is-active" data-cat="all" aria-pressed="true">All products <span class="n">' + PRODUCTS.length + '</span></button>';
      tabs.innerHTML = all + Object.keys(CATS).map(function (k) {
        var n = PRODUCTS.filter(function (p) { return p.cat === k; }).length;
        return n ? '<button class="cat-tab" data-cat="' + k + '" aria-pressed="false">' + icon(CATS[k].icon) + esc(CATS[k].label) + ' <span class="n">' + n + '</span></button>' : '';
      }).join('');

      var draw = function () {
        var q = state.q.toLowerCase();
        var list = PRODUCTS.filter(function (p) {
          var inCat = state.cat === 'all' || p.cat === state.cat;
          var hay = (p.brand + ' ' + p.name + ' ' + p.sku + ' ' + (p.tags || []).join(' ') + ' ' + p.blurb).toLowerCase();
          return inCat && (!q || q.split(/\s+/).every(function (w) { return hay.indexOf(w) > -1; }));
        });
        renderInto(grid, list);
        count.innerHTML = '<strong>' + list.length + '</strong> ' + (list.length === 1 ? 'product' : 'products') + (state.cat !== 'all' ? ' in ' + esc(CATS[state.cat].label) : '') + (q ? ' matching &ldquo;' + esc(state.q) + '&rdquo;' : '');
        empty.classList.toggle('show', !list.length);
      };
      var setCat = function (c, push) {
        if (c !== 'all' && !CATS[c]) c = 'all';
        state.cat = c;
        $$('.cat-tab', tabs).forEach(function (t) {
          var on = t.getAttribute('data-cat') === c;
          t.classList.toggle('is-active', on); t.setAttribute('aria-pressed', on ? 'true' : 'false');
          if (on && t.scrollIntoView && push) t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
        });
        if (push) history.replaceState(null, '', c === 'all' ? location.pathname : '#' + c);
        draw();
      };
      tabs.addEventListener('click', function (e) { var t = e.target.closest('.cat-tab'); if (t) setCat(t.getAttribute('data-cat'), true); });
      var deb;
      search.addEventListener('input', function () {
        clearTimeout(deb);
        deb = setTimeout(function () {
          state.q = search.value.trim();
          if (state.q && state.cat !== 'all') setCat('all', true); else draw();
        }, 120);
      });
      var reset = $('#shopReset');
      if (reset) reset.addEventListener('click', function () { search.value = ''; state.q = ''; setCat('all', true); });
      window.addEventListener('hashchange', function () { setCat(location.hash.slice(1) || 'all', false); });
      var preQ = new URLSearchParams(location.search).get('q');
      if (preQ) { search.value = preQ; state.q = preQ.trim(); }
      setCat(location.hash.slice(1) || 'all', false);
    }

    /* package thumbnails pulled from catalogue */
    $$('[data-thumb]').forEach(function (img) {
      var p = byId(img.getAttribute('data-thumb'));
      if (p) { img.src = p.img; img.referrerPolicy = 'no-referrer'; img.alt = p.brand + ' ' + p.name; }
    });

    /* live product counter */
    $$('[data-product-total]').forEach(function (el) { el.setAttribute('data-count', PRODUCTS.length); });
  }

  /* ============================================================
     HOME HERO SLIDER
     ============================================================ */
  function initHero() {
    var hero = $('.hx'); if (!hero) return;
    var slides = $$('.hx-slide', hero), tabs = $$('.hx-tab', hero);
    if (!slides.length) return;
    var i = Math.max(0, slides.indexOf($('.hx-slide.is-active', hero))), timer = null, DUR = 7000;
    if (!$('.hx-slide.is-active', hero)) { slides[0].classList.add('is-active'); slides[0].setAttribute('aria-hidden', 'false'); tabs[0].classList.add('is-active'); tabs[0].setAttribute('aria-selected', 'true'); }
    hero.style.setProperty('--dur', DUR + 'ms');

    function go(n) {
      slides[i].classList.remove('is-active'); tabs[i].classList.remove('is-active'); tabs[i].setAttribute('aria-selected', 'false');
      slides[i].setAttribute('aria-hidden', 'true');
      i = (n + slides.length) % slides.length;
      slides[i].classList.add('is-active'); tabs[i].classList.add('is-active'); tabs[i].setAttribute('aria-selected', 'true');
      slides[i].setAttribute('aria-hidden', 'false');
      var bar = $('.bar i', tabs[i]); if (bar) { bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; }
      schedule();
    }
    function schedule() {
      clearTimeout(timer);
      if (reduceMotion || hero.classList.contains('paused')) return;
      timer = setTimeout(function () { go(i + 1); }, DUR);
    }
    tabs.forEach(function (t, n) { t.addEventListener('click', function () { go(n); }); });
    hero.addEventListener('mouseenter', function () { hero.classList.add('paused'); clearTimeout(timer); });
    hero.addEventListener('mouseleave', function () { hero.classList.remove('paused'); go(i); });
    hero.addEventListener('focusin', function () { hero.classList.add('paused'); clearTimeout(timer); });
    hero.addEventListener('focusout', function () { hero.classList.remove('paused'); schedule(); });
    document.addEventListener('visibilitychange', function () { if (document.hidden) clearTimeout(timer); else schedule(); });

    var x0 = null;
    hero.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
      x0 = null;
    });
    if (reduceMotion) hero.classList.add('paused');
    schedule();
  }

  /* ============================================================
     DOMAIN SEARCH  (prices from the current Spybitech advert)
     ============================================================ */
  var TLDS = [
    { tld: '.com.na', price: 1410.85 },
    { tld: '.co.na', price: 1608.00 },
    { tld: '.com', price: 550.00 },
    { tld: '.africa', price: 750.00 },
    { tld: '.net', price: 550.00 },
    { tld: '.org', price: 550.00 },
    { tld: '.edu.na', price: 1700.00 },
    { tld: '.na', price: 6909.90 }
  ];
  function money(n) { return 'N$ ' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  function initDomains() {
    $$('[data-price-table]').forEach(function (el) {
      var sorted = TLDS.slice().sort(function (a, b) { return a.price - b.price; });
      el.innerHTML = sorted.map(function (t) {
        return '<div class="pt-row"><span class="tld">' + t.tld + '</span><span class="amt">' + money(t.price) + ' <small>/ year</small></span></div>';
      }).join('');
    });

    var form = $('#domForm'); if (!form) return;
    var input = $('input', form), out = $('#domResults');

    var samples = ['yourbusiness', 'windhoekmotors', 'namibtours', 'yourshop', 'erongolodge'];
    var si = 0, ci = 0, typing;
    function typePh() {
      if (document.activeElement === input || input.value) return;
      var w = samples[si];
      ci++;
      input.setAttribute('placeholder', w.slice(0, ci));
      if (ci > w.length + 12) { ci = 0; si = (si + 1) % samples.length; }
      typing = setTimeout(typePh, ci > w.length ? 120 : 90);
    }
    if (!reduceMotion) typePh(); else input.setAttribute('placeholder', 'yourbusiness');
    input.addEventListener('focus', function () { clearTimeout(typing); input.setAttribute('placeholder', 'yourbusiness'); });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var raw = input.value.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/.*$/, '');
      if (!raw) { input.focus(); return; }
      var chosen = null;
      TLDS.slice().sort(function (a, b) { return b.tld.length - a.tld.length; }).forEach(function (t) {
        if (!chosen && raw.slice(-t.tld.length) === t.tld) chosen = t.tld;
      });
      var name = chosen ? raw.slice(0, -chosen.length) : raw.split('.')[0];
      name = name.replace(/[^a-z0-9-]/g, '').replace(/^-+|-+$/g, '');
      if (name.length < 2) {
        out.innerHTML = '<div class="dom-row"><span class="nm">Enter at least two letters or numbers.</span></div>';
        return;
      }
      var list = TLDS.slice();
      if (chosen) list.sort(function (a, b) { return (a.tld === chosen ? -1 : 0) - (b.tld === chosen ? -1 : 0); });
      out.innerHTML = list.map(function (t, n) {
        var d = name + t.tld;
        return '<div class="dom-row" style="--n:' + n + '"><span class="nm">' + esc(name) + '<span>' + t.tld + '</span></span>' +
          '<span class="pr"><b>' + money(t.price) + '</b> / year</span>' +
          '<button class="btn btn-outline" data-add-custom="dom:' + esc(d) + '" data-name="Domain registration: ' + esc(d) + '" data-sku="' + t.tld + ', 1 year">' + icon('ic-plus') + ' Add to quote</button></div>';
      }).join('');
    });
    var preD = new URLSearchParams(location.search).get('d');
    if (preD) {
      input.value = preD;
      form.dispatchEvent(new Event('submit', { cancelable: true }));
      setTimeout(function () { form.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' }); }, 300);
    }
  }

  /* ============================================================
     COUNTERS AND SCROLL MOTION
     ============================================================ */
  function countUp(el) {
    var target = parseFloat(el.getAttribute('data-count')) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    var numEl = el;
    if (reduceMotion) { numEl.innerHTML = target + (suffix ? '<small>' + suffix + '</small>' : ''); return; }
    var t0 = null, dur = 1400;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      numEl.innerHTML = Math.round(target * e) + (suffix ? '<small>' + suffix + '</small>' : '');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function initMotion() {
    var targets = $$('.reveal, .pkg, .step, .mail-offer, .ap-card, [data-count]');
    if (!('IntersectionObserver' in window) || reduceMotion) {
      targets.forEach(function (t) { t.classList.add('in'); if (t.hasAttribute('data-count')) countUp(t); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        if (en.target.hasAttribute('data-count')) countUp(en.target);
        io.unobserve(en.target);
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (t) { io.observe(t); });
  }

  /* ============================================================
     CONTACT PAGE FORM (kept on EmailJS)
     ============================================================ */
  function initInquiry() {
    var form = $('#inquiry-form'); if (!form) return;
    var note = $('.form-note', form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = $('button[type=submit]', form);
      var say = function (msg, ok) { if (note) { note.textContent = msg; note.style.color = ok ? '#14663F' : '#9B1C21'; } };
      if (!window.emailjs) { say('Unable to send right now. Please contact us on WhatsApp or by email.', false); return; }
      btn.disabled = true; say('Sending...', true);
      emailjs.sendForm(EMAILJS_SERVICE, EMAILJS_TEMPLATE, form).then(function () {
        btn.disabled = false; form.reset(); say('Message sent. We will be in touch shortly.', true);
      }, function () {
        btn.disabled = false; say('The message could not be sent. Please try again or reach us on WhatsApp.', false);
      });
    });
  }


  /* ============================================================
     CLIENT WEBSITES SHOWCASE (home)
     ============================================================ */
  function initShowcase() {
    var root = $('[data-showcase]'); if (!root) return;
    var tabs = $$('.sc-tab', root), shots = $$('.sc-shot', root);
    var hostEl = $('[data-sc-host]', root), link = $('[data-sc-link]', root);
    var cur = 0, timer = null, DUR = 6000, visible = false;
    root.style.setProperty('--sc-dur', DUR + 'ms');
    function show(i) {
      cur = (i + tabs.length) % tabs.length;
      tabs.forEach(function (t, n) {
        var on = n === cur;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        if (on) { var bar = $('.sc-prog i', t); if (bar) { bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; } }
      });
      shots.forEach(function (s, n) { s.classList.toggle('is-active', n === cur); });
      if (hostEl) hostEl.textContent = tabs[cur].getAttribute('data-host');
      if (link) link.href = tabs[cur].getAttribute('data-url');
    }
    function play() { stop(); if (reduceMotion || !visible) return; timer = setInterval(function () { show(cur + 1); }, DUR); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    tabs.forEach(function (t, n) { t.addEventListener('click', function () { show(n); play(); }); });
    root.addEventListener('mouseenter', function () { root.classList.add('is-paused'); stop(); });
    root.addEventListener('mouseleave', function () { root.classList.remove('is-paused'); show(cur); play(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) { show(cur); play(); } else stop(); }, { threshold: 0.25 }).observe(root);
    } else { visible = true; play(); }
    if (reduceMotion) root.classList.add('is-paused');
  }

  /* ============================================================
     PROJECTS FILTER
     ============================================================ */
  function initWorkFilter() {
    var bar = $('.wp-filter'), grid = $('#wpGrid'); if (!bar || !grid) return;
    var cards = $$('.wp-card', grid);
    $$('[data-filter]', bar).forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-filter');
        $$('[data-filter]', bar).forEach(function (x) { x.classList.toggle('is-active', x === b); });
        cards.forEach(function (c, n) {
          var show = f === 'all' || c.getAttribute('data-sector') === f;
          c.classList.toggle('is-hidden', !show);
          c.classList.remove('is-entering');
          if (show && !reduceMotion) { void c.offsetWidth; c.style.animationDelay = (n % 3) * 60 + 'ms'; c.classList.add('is-entering'); }
          if (show) c.classList.add('in');
        });
      });
    });
  }

  /* ============================================================
     WEBSITE PACKAGES: pay once / payment plan
     ============================================================ */
  function initPayToggle() {
    $$('.pay-toggle').forEach(function (tg) {
      var sec = tg.closest('section'), grid = sec && $('.wpk-grid', sec); if (!grid) return;
      $$('[data-pay-set]', tg).forEach(function (b) {
        b.addEventListener('click', function () {
          $$('[data-pay-set]', tg).forEach(function (x) { var on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
          grid.setAttribute('data-pay-mode', b.getAttribute('data-pay-set'));
        });
      });
    });
  }


  /* ============================================================
     HOME: WHAT WE DO accordion
     ============================================================ */
  function initWhatWeDo() {
    var panels = $$('[data-wwd]'); if (!panels.length) return;
    var wide = window.matchMedia('(min-width: 901px)');
    function open(p) { panels.forEach(function (x) { x.classList.toggle('is-open', x === p); }); }
    panels.forEach(function (p) {
      p.addEventListener('mouseenter', function () { if (wide.matches) open(p); });
      p.addEventListener('focus', function () { open(p); });
      // on touch screens the first tap opens the panel, the second follows the link
      p.addEventListener('click', function (e) { if (wide.matches && !p.classList.contains('is-open')) { e.preventDefault(); open(p); } });
    });
  }


  /* ============================================================
     PROMOTIONS PAGE: poster stack, product galleries, lightbox
     ============================================================ */
  function initPromotions() {
    var stack = $('[data-poster-stack]');
    if (stack) {
      var cards = $$('.pst', stack), k = 0, t = null;
      function order() { cards.forEach(function (c, n) { c.style.setProperty('--o', (n - k + cards.length) % cards.length); }); }
      function next() { k = (k + 1) % cards.length; order(); }
      order();
      function play() { clearInterval(t); if (!reduceMotion) t = setInterval(next, 3200); }
      stack.addEventListener('mouseenter', function () { clearInterval(t); stack.classList.add('is-fanned'); });
      stack.addEventListener('mouseleave', function () { stack.classList.remove('is-fanned'); play(); });
      cards.forEach(function (c, n) { c.addEventListener('click', function () { openLightbox(n); }); });
      play();
    }
    $$('[data-gallery]').forEach(function (g) {
      var main = $('.dl-main img', g);
      $$('[data-src]', g).forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.hasAttribute('data-poster')) { openLightbox(parseInt(b.getAttribute('data-poster'), 10)); return; }
          $$('[data-src]', g).forEach(function (x) { x.classList.toggle('is-active', x === b); });
          main.classList.remove('loaded'); main.src = b.getAttribute('data-src');
          main.onload = function () { main.classList.add('loaded'); };
        });
      });
    });
    $$('[data-lightbox]').forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); openLightbox(parseInt(a.getAttribute('data-lightbox'), 10)); });
    });
  }
  var LB_IMGS = null, lbAt = 0;
  function openLightbox(n) {
    LB_IMGS = LB_IMGS || $$('[data-poster-src]').map(function (x) { return { src: x.getAttribute('data-poster-src'), alt: x.getAttribute('data-poster-alt') || '' }; });
    if (!LB_IMGS.length) return;
    var lb = $('#posterLb');
    if (!lb) {
      document.body.insertAdjacentHTML('beforeend', '<div class="lb" id="posterLb" role="dialog" aria-modal="true" aria-label="Promotion advert"><button class="lb-close" aria-label="Close">' + icon('ic-close') + '</button><button class="lb-nav prev" aria-label="Previous advert">' + icon('ic-chevron') + '</button><figure><img alt=""><figcaption></figcaption></figure><button class="lb-nav next" aria-label="Next advert">' + icon('ic-chevron') + '</button></div>');
      lb = $('#posterLb');
      lb.addEventListener('click', function (e) {
        if (e.target === lb || e.target.closest('.lb-close')) closeLightbox();
        else if (e.target.closest('.lb-nav.prev')) showLb(lbAt - 1);
        else if (e.target.closest('.lb-nav.next')) showLb(lbAt + 1);
      });
      document.addEventListener('keydown', function (e) {
        if (!lb.classList.contains('is-open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showLb(lbAt + 1);
        if (e.key === 'ArrowLeft') showLb(lbAt - 1);
      });
    }
    showLb(n);
    lb.classList.add('is-open'); document.body.style.overflow = 'hidden';
    setTimeout(function () { $('.lb-close', lb).focus(); }, 30);
  }
  function showLb(n) {
    var lb = $('#posterLb'); lbAt = (n + LB_IMGS.length) % LB_IMGS.length;
    var img = $('img', lb); img.src = LB_IMGS[lbAt].src; img.alt = LB_IMGS[lbAt].alt;
    $('figcaption', lb).textContent = (lbAt + 1) + ' / ' + LB_IMGS.length + '  ' + LB_IMGS[lbAt].alt;
  }
  function closeLightbox() { var lb = $('#posterLb'); if (lb) lb.classList.remove('is-open'); document.body.style.overflow = ''; }

  /* ============================================================ */
  document.addEventListener('DOMContentLoaded', function () {
    injectShell();
    initNav();
    initHeaderFx();
    initPromo();
    initQuote();
    initProducts();
    initHero();
    initDomains();
    initInquiry();
    initShowcase();
    initPromotions();
    initWhatWeDo();
    initWorkFilter();
    initPayToggle();
    initMotion();
  });
})();
