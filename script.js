(function () {
  'use strict';

  var WA_NUMBER = '6285117097334';

  var PROJECTS = {
    aeropdf: {
      category: 'Utilitas Browser : Tanpa Unggah',
      title: 'AeroPDF',
      image: 'assets/aeropdf.webp',
      alt: 'Antarmuka aplikasi AeroPDF lokal di peramban',
      summary: 'Alat PDF lokal untuk pekerjaan harian: menggabungkan, memisahkan, mengompres, memutar halaman, mengonversi gambar ke PDF atau sebaliknya, serta pratinjau dokumen langsung di peramban tanpa unggahan ke server.',
      highlights: [
        'Pemrosesan dokumen 100% di perangkat pengguna',
        'Pencarian cepat alat dengan pintasan Ctrl+K',
        'Tanpa login dan nol penyimpanan file di server'
      ],
      stack: ['Next.js', 'Client-Side PDF', 'TypeScript', 'Vercel'],
      liveUrl: 'https://aero-pdf-vert.vercel.app/',
      serviceOption: 'Aplikasi Web Kustom'
    },
    riceguard: {
      category: 'AI & Computer Vision',
      title: 'RiceGuardAI',
      image: 'assets/projek1.webp',
      alt: 'Hasil klasifikasi penyakit tanaman padi pada aplikasi RiceGuardAI',
      summary: 'Aplikasi web deteksi penyakit tanaman padi berbasis citra daun (Leaf Blast, Brown Spot, Bacterial Leaf Blight, dan Leaf Smut) lengkap dengan skor keyakinan model dan rekomendasi penanganan agronomis.',
      highlights: [
        'Klasifikasi citra berbasis MobileNetV2 dan TensorFlow',
        'Panel riwayat prediksi tersimpan terstruktur',
        'Panduan penanganan praktis berbahasa Indonesia'
      ],
      stack: ['Python', 'FastAPI', 'TensorFlow', 'MobileNetV2'],
      liveUrl: '',
      serviceOption: 'Integrasi AI / Sistem Instansi'
    },
    siindah: {
      category: 'Web Instansi : Diskominfo',
      title: 'SiINDAH (Diskominfo)',
      image: 'assets/projek3.webp',
      alt: 'Dashboard Sistem Inventaris Data dan Hardware SiINDAH Diskominfo',
      summary: 'Sistem Inventaris Data dan Hardware untuk mencatat aset perangkat keras, memantau kondisi barang secara visual, serta mengelola transaksi peminjaman, mutasi, dan laporan bulanan instansi.',
      highlights: [
        'Pelacakan kode inventaris unik tiap unit perangkat',
        'Grafik tren bulanan barang masuk dan peminjaman',
        'Filter pencarian cepat berdasarkan kategori, lokasi, dan kondisi'
      ],
      stack: ['Laravel', 'MySQL', 'Chart Visualization', 'Blade UI'],
      liveUrl: '',
      serviceOption: 'Integrasi AI / Sistem Instansi'
    },
    shopnow: {
      category: 'Mobile & Web E-Commerce',
      title: 'ShopNow E-Commerce',
      image: 'assets/projek2.webp',
      alt: 'Tampilan katalog produk elektronik dalam Rupiah pada ShopNow',
      summary: 'Aplikasi katalog dan penjualan perangkat elektronik yang dirancang responsif dengan format harga Rupiah (IDR), kategori gadget terstruktur, pencarian cepat, dan alur checkout terintegrasi.',
      highlights: [
        'Katalog produk responsif dengan status stok langsung',
        'Format harga dan promo transparan dalam Rupiah',
        'Arsitektur siap integrasi payment gateway lokal'
      ],
      stack: ['Flutter', 'Laravel API', 'Midtrans API', 'REST'],
      liveUrl: '',
      serviceOption: 'Aplikasi Mobile Flutter'
    }
  };

  /* ── 1. Mount ScrollCraft Engine ─────────────────────────────────── */
  var sc = null;
  if (window.ScrollCraft && typeof window.ScrollCraft.mount === 'function') {
    sc = window.ScrollCraft.mount(document);
  }

  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointerMQ = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : { matches: false };

  var SPRING_EASING = 'linear(0, 0.354 8.2%, 0.672 17.5%, 0.884 27.2%, 0.996 36.8%, 1.036 46.2%, 1.033 56.4%, 1.015 68.5%, 1.003 83%, 1)';
  var EXIT_EASING = 'cubic-bezier(0.32, 0, 0.67, 0)';

  /* ── 1b. Shared Second-Order Spring Solver (Zero Idle CPU) ───────── */
  var activeSprings = [];
  var springRafId = 0;
  var lastSpringTime = 0;

  function stepSprings(now) {
    var dt = lastSpringTime ? Math.min((now - lastSpringTime) / 1000, 0.032) : 0.016;
    lastSpringTime = now;
    var stillMoving = false;

    for (var i = 0; i < activeSprings.length; i++) {
      var s = activeSprings[i];
      if (s.settled) continue;
      var disp = s.value - s.target;
      var acc = (-s.stiffness * disp) - (s.damping * s.velocity);
      s.velocity += acc * dt;
      s.value += s.velocity * dt;

      if (Math.abs(s.value - s.target) <= s.precision && Math.abs(s.velocity) <= s.precision) {
        s.value = s.target;
        s.velocity = 0;
        s.settled = true;
      } else {
        stillMoving = true;
      }
      s.onUpdate(s.value);
    }

    if (stillMoving) {
      springRafId = window.requestAnimationFrame(stepSprings);
    } else {
      springRafId = 0;
      lastSpringTime = 0;
    }
  }

  function wakeSprings() {
    if (!springRafId && !prefersReducedMotion) {
      lastSpringTime = 0;
      springRafId = window.requestAnimationFrame(stepSprings);
    }
  }

  function createSpring(initial, opts, onUpdate) {
    var s = {
      value: initial,
      target: initial,
      velocity: 0,
      stiffness: (opts && opts.stiffness) || 220,
      damping: (opts && opts.damping) || 24,
      precision: (opts && opts.precision) || 0.001,
      settled: true,
      onUpdate: onUpdate || function () {},
      set: function (nextTarget, immediate) {
        s.target = nextTarget;
        if (immediate || prefersReducedMotion) {
          s.value = nextTarget;
          s.velocity = 0;
          s.settled = true;
          s.onUpdate(s.value);
          return;
        }
        if (Math.abs(s.value - nextTarget) > s.precision || Math.abs(s.velocity) > s.precision) {
          s.settled = false;
          wakeSprings();
        }
      }
    };
    activeSprings.push(s);
    return s;
  }

  /* ── 1c. Architectural 3D Exploded View Controller ───────────────── */
  var heroSection = document.getElementById('hero');
  var heroAssembly = document.getElementById('hero-assembly');
  var assemblyStage = document.getElementById('assembly-stage');
  var explodeToggle = document.getElementById('explode-toggle');
  var explodeToggleLabel = document.getElementById('explode-toggle-label');
  var assemblyReadout = document.getElementById('assembly-readout');
  var layerButtons = Array.prototype.slice.call(document.querySelectorAll('[data-layer-btn]'));
  var assemblyPlanes = Array.prototype.slice.call(document.querySelectorAll('.assembly-plane[data-layer]'));

  var LAYER_COPY = {
    all: 'Tiga lapisan sistem produksi: antarmuka browser lokal, servis inferensi AI, dan basis data terstruktur.',
    ui: 'L3 Antarmuka (AeroPDF): pemrosesan PDF berjalan 100% di memori browser pengguna tanpa unggah file ke server.',
    ai: 'L2 Servis & AI (RiceGuardAI): endpoint FastAPI menjalankan inferensi TensorFlow MobileNetV2 untuk klasifikasi citra daun.',
    data: 'L1 Basis Data (SiINDAH Diskominfo): skema relasional Laravel dan MySQL untuk pelacakan aset, peminjaman, dan audit bulanan.'
  };

  if (heroAssembly) {
    var manualExploded = false;
    var pointerHovering = false;
    var scrollExplodeRatio = 0.16;
    var heroScrollSpan = 340;

    var explodeSpring = createSpring(0.16, { stiffness: 175, damping: 21, precision: 0.0008 }, function (val) {
      heroAssembly.style.setProperty('--explode', val.toFixed(4));
    });

    var tiltXSpring = createSpring(0, { stiffness: 210, damping: 24, precision: 0.01 }, function (val) {
      heroAssembly.style.setProperty('--rx', val.toFixed(2) + 'deg');
    });

    var tiltYSpring = createSpring(0, { stiffness: 210, damping: 24, precision: 0.01 }, function (val) {
      heroAssembly.style.setProperty('--ry', val.toFixed(2) + 'deg');
    });

    var focusUiSpring = createSpring(0, { stiffness: 210, damping: 23, precision: 0.002 }, function (val) {
      heroAssembly.style.setProperty('--focus-ui', val.toFixed(4));
    });

    var focusAiSpring = createSpring(0, { stiffness: 210, damping: 23, precision: 0.002 }, function (val) {
      heroAssembly.style.setProperty('--focus-ai', val.toFixed(4));
    });

    var focusDataSpring = createSpring(0, { stiffness: 210, damping: 23, precision: 0.002 }, function (val) {
      heroAssembly.style.setProperty('--focus-data', val.toFixed(4));
    });

    function measureHeroSpan() {
      if (!heroSection) return;
      heroScrollSpan = Math.max(Math.min(heroSection.offsetHeight * 0.55, 380), 180);
    }

    function syncExplodeTarget() {
      var target = scrollExplodeRatio;
      if (manualExploded) {
        target = 1;
      } else if (pointerHovering && finePointerMQ.matches) {
        target = Math.max(scrollExplodeRatio, 0.48);
      }
      explodeSpring.set(target, false);
    }

    function setManualExploded(nextState) {
      manualExploded = Boolean(nextState);
      heroAssembly.setAttribute('data-exploded', String(manualExploded));
      if (explodeToggle) {
        explodeToggle.setAttribute('aria-pressed', String(manualExploded));
      }
      if (explodeToggleLabel) {
        explodeToggleLabel.textContent = manualExploded ? 'Rakit Kembali' : 'Urai Arsitektur';
      }
      syncExplodeTarget();
      if (sc && typeof sc.layout === 'function' && window.innerWidth <= 768) {
        sc.layout();
      }
    }

    function setFocusLayer(layerKey) {
      var validKey = LAYER_COPY[layerKey] ? layerKey : 'all';
      heroAssembly.setAttribute('data-focus-layer', validKey);
      layerButtons.forEach(function (btn) {
        var active = btn.getAttribute('data-layer-btn') === validKey;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      if (assemblyReadout) {
        assemblyReadout.textContent = LAYER_COPY[validKey];
      }
      focusUiSpring.set(validKey === 'ui' ? 1 : 0, false);
      focusAiSpring.set(validKey === 'ai' ? 1 : 0, false);
      focusDataSpring.set(validKey === 'data' ? 1 : 0, false);
      if (validKey !== 'all' && !manualExploded) {
        setManualExploded(true);
      }
    }

    if (explodeToggle) {
      explodeToggle.addEventListener('click', function () {
        var next = !manualExploded;
        if (!next && heroAssembly.getAttribute('data-focus-layer') !== 'all') {
          setFocusLayer('all');
        }
        setManualExploded(next);
      });
    }

    layerButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-layer-btn') || 'all';
        setFocusLayer(key);
      });
    });

    assemblyPlanes.forEach(function (plane) {
      function togglePlaneFocus() {
        var key = plane.getAttribute('data-layer');
        var current = heroAssembly.getAttribute('data-focus-layer');
        setFocusLayer(current === key ? 'all' : key);
      }
      plane.addEventListener('click', togglePlaneFocus);
      plane.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          togglePlaneFocus();
        }
      });
    });

    if (assemblyStage) {
      assemblyStage.addEventListener('pointerenter', function (event) {
        if (event.pointerType === 'touch' || !finePointerMQ.matches || prefersReducedMotion) return;
        pointerHovering = true;
        syncExplodeTarget();
      });

      assemblyStage.addEventListener('pointermove', function (event) {
        if (event.pointerType === 'touch' || !finePointerMQ.matches || prefersReducedMotion) return;
        var rect = assemblyStage.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var nx = ((event.clientX - rect.left) / rect.width) - 0.5;
        var ny = ((event.clientY - rect.top) / rect.height) - 0.5;
        tiltXSpring.set(nx * 9, false);
        tiltYSpring.set(-ny * 7, false);
      });

      assemblyStage.addEventListener('pointerleave', function () {
        pointerHovering = false;
        tiltXSpring.set(0, false);
        tiltYSpring.set(0, false);
        syncExplodeTarget();
      });
    }

    function updateHeroScrollExplode() {
      var sy = window.scrollY || window.pageYOffset || 0;
      var t = Math.min(Math.max(sy / heroScrollSpan, 0), 1);
      scrollExplodeRatio = 0.16 + (t * 0.84);
      syncExplodeTarget();
    }

    measureHeroSpan();
    updateHeroScrollExplode();
    window.addEventListener('scroll', updateHeroScrollExplode, { passive: true });
    window.addEventListener('resize', function () {
      measureHeroSpan();
      updateHeroScrollExplode();
    }, { passive: true });
  }

  function scrollToSection(el) {
    if (!el) return;
    el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }

  /* ── 2. Accessible Mobile Drawer ─────────────────────────────────── */
  var menuToggle = document.getElementById('menu-toggle');
  var menuClose = document.getElementById('menu-close');
  var mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(open) {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open && menuClose) {
      menuClose.focus();
    } else if (!open) {
      menuToggle.focus();
    }
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', function () {
      setDrawerOpen(mobileDrawer.hidden);
    });
  }

  if (menuClose) {
    menuClose.addEventListener('click', function () {
      setDrawerOpen(false);
    });
  }

  if (mobileDrawer) {
    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileDrawer.hidden = true;
        if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && mobileDrawer && !mobileDrawer.hidden) {
      setDrawerOpen(false);
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 768 && mobileDrawer && !mobileDrawer.hidden) {
      mobileDrawer.hidden = true;
      if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

  /* ── 3. Signature Move: Build Trace Playhead Rail & Spring Nav Pills */
  var mainNav = document.getElementById('main-nav');
  var navPillEl = document.getElementById('nav-pill-indicator');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.main-nav .nav-link'));
  var traceFill = document.getElementById('vc-trace-fill');
  var traceWrap = document.querySelector('.vc-trace-nodes-wrap');
  var tracePillEl = document.getElementById('vc-trace-pill');
  var traceButtons = Array.prototype.slice.call(document.querySelectorAll('.vc-trace-btn'));
  var stageIds = ['hero', 'prinsip', 'karya', 'founder', 'skema', 'kontak'];
  var stageSections = stageIds
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  function createSlidingPill(wrapEl, pillEl, items) {
    if (!wrapEl || !pillEl || !items.length) {
      return { refresh: function () {} };
    }
    wrapEl.classList.add('has-pill');
    var hoveredItem = null;
    var visible = false;

    var xSpring = createSpring(0, { stiffness: 320, damping: 28, precision: 0.2 }, function (x) {
      pillEl.style.transform = 'translate3d(' + x.toFixed(2) + 'px, 0, 0)';
    });
    var wSpring = createSpring(0, { stiffness: 320, damping: 28, precision: 0.2 }, function (w) {
      pillEl.style.width = Math.max(0, w).toFixed(2) + 'px';
    });

    function getActiveItem() {
      for (var i = 0; i < items.length; i++) {
        if (items[i].classList.contains('is-active')) return items[i];
      }
      return null;
    }

    function moveTo(targetEl, immediate) {
      if (!targetEl) {
        visible = false;
        pillEl.style.opacity = '0';
        return;
      }
      var wrapRect = wrapEl.getBoundingClientRect();
      var itemRect = targetEl.getBoundingClientRect();
      if (!wrapRect.width || !itemRect.width) return;

      var nextX = itemRect.left - wrapRect.left;
      var nextY = itemRect.top - wrapRect.top;
      var nextW = itemRect.width;
      pillEl.style.top = nextY.toFixed(1) + 'px';
      pillEl.style.height = itemRect.height.toFixed(1) + 'px';

      var jump = Boolean(immediate) || !visible;
      visible = true;
      pillEl.style.opacity = '1';
      xSpring.set(nextX, jump);
      wSpring.set(nextW, jump);
    }

    function refresh(immediate) {
      moveTo(hoveredItem || getActiveItem(), immediate);
    }

    items.forEach(function (item) {
      item.addEventListener('mouseenter', function () {
        hoveredItem = item;
        refresh(false);
      });
      item.addEventListener('focus', function () {
        hoveredItem = item;
        refresh(false);
      });
      item.addEventListener('blur', function () {
        if (hoveredItem === item) {
          hoveredItem = null;
          refresh(false);
        }
      });
    });

    wrapEl.addEventListener('mouseleave', function () {
      hoveredItem = null;
      refresh(false);
    });

    return { refresh: refresh };
  }

  var headerNavPill = createSlidingPill(mainNav, navPillEl, navLinks);
  var traceNavPill = createSlidingPill(traceWrap, tracePillEl, traceButtons);
  var lastActiveStageIndex = -1;

  function updateTraceAndNav(forcePillMeasure) {
    var scrollY = window.scrollY || window.pageYOffset;
    var maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    var progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);

    if (traceFill) {
      traceFill.style.transform = 'scaleX(' + progress.toFixed(4) + ')';
    }

    var probe = scrollY + Math.round(window.innerHeight * 0.35);
    var activeIndex = 0;
    stageSections.forEach(function (sec, idx) {
      if (probe >= sec.offsetTop) {
        activeIndex = idx;
      }
    });

    var stageChanged = activeIndex !== lastActiveStageIndex;
    lastActiveStageIndex = activeIndex;
    var activeId = stageSections[activeIndex] ? stageSections[activeIndex].id : 'hero';

    if (stageChanged || forcePillMeasure === true) {
      traceButtons.forEach(function (btn, idx) {
        btn.classList.toggle('is-active', idx === activeIndex);
        btn.classList.toggle('is-passed', idx <= activeIndex);
      });

      navLinks.forEach(function (link) {
        link.classList.toggle('is-active', link.getAttribute('href') === '#' + activeId);
      });

      var immediate = forcePillMeasure === true;
      headerNavPill.refresh(immediate);
      traceNavPill.refresh(immediate);
    }
  }

  window.addEventListener('scroll', updateTraceAndNav, { passive: true });
  window.addEventListener('resize', function () { updateTraceAndNav(true); }, { passive: true });
  updateTraceAndNav(true);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { updateTraceAndNav(true); });
  }

  /* ── 4. Prefill Consultation Form from CTAs ──────────────────────── */
  var serviceSelect = document.getElementById('service-select');
  var briefTextarea = document.getElementById('project-brief');
  var contactForm = document.getElementById('contact-form');
  var formConfirmation = document.getElementById('form-confirmation');

  function prefillContact(serviceVal, noteVal) {
    if (formConfirmation && !formConfirmation.hidden && contactForm) {
      formConfirmation.hidden = true;
      contactForm.hidden = false;
      if (sc && typeof sc.layout === 'function') sc.layout();
    }
    if (serviceSelect && serviceVal) {
      serviceSelect.value = serviceVal;
    }
    if (briefTextarea && noteVal && !briefTextarea.value.trim()) {
      briefTextarea.value = noteVal + '. ';
    }
  }

  document.querySelectorAll('[data-prefill-service], [data-prefill-note]').forEach(function (el) {
    el.addEventListener('click', function () {
      var svc = el.getAttribute('data-prefill-service');
      var note = el.getAttribute('data-prefill-note');
      prefillContact(svc, note);
      if (el.tagName === 'BUTTON') {
        scrollToSection(document.getElementById('kontak'));
        if (briefTextarea) briefTextarea.focus({ preventScroll: true });
      }
    });
  });

  /* ── 5. Native Project Detail Dialog ─────────────────────────────── */
  var modal = document.getElementById('project-modal');
  var modalClose = document.getElementById('modal-close');
  var modalCat = document.getElementById('modal-category');
  var modalTitle = document.getElementById('modal-title');
  var modalImage = document.getElementById('modal-image');
  var modalSummary = document.getElementById('modal-summary');
  var modalHighlights = document.getElementById('modal-highlights');
  var modalStack = document.getElementById('modal-stack');
  var modalLiveLink = document.getElementById('modal-live-link');
  var modalSimilarBtn = document.getElementById('modal-similar-btn');
  var activeProject = null;

  var modalAnim = null;
  var isModalClosing = false;

  function renderList(container, items) {
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    items.forEach(function (text, idx) {
      var li = document.createElement('li');
      li.textContent = text;
      container.appendChild(li);
      if (!prefersReducedMotion && typeof li.animate === 'function') {
        li.animate(
          [
            { opacity: 0, transform: 'translate3d(0, 8px, 0)' },
            { opacity: 1, transform: 'translate3d(0, 0, 0)' }
          ],
          {
            duration: 280,
            delay: Math.min(idx * 35, 160),
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            fill: 'both'
          }
        );
      }
    });
  }

  function openProjectModal(key) {
    var data = PROJECTS[key];
    if (!data || !modal) return;
    activeProject = data;
    isModalClosing = false;
    if (modalAnim) {
      modalAnim.cancel();
      modalAnim = null;
    }

    modalCat.textContent = data.category;
    modalTitle.textContent = data.title;
    modalImage.src = data.image;
    modalImage.alt = data.alt;
    modalSummary.textContent = data.summary;
    renderList(modalHighlights, data.highlights);
    renderList(modalStack, data.stack);

    if (data.liveUrl) {
      modalLiveLink.href = data.liveUrl;
      modalLiveLink.hidden = false;
    } else {
      modalLiveLink.hidden = true;
    }

    if (typeof modal.showModal === 'function') {
      if (!modal.open) modal.showModal();
    } else {
      modal.setAttribute('open', 'open');
    }

    if (!prefersReducedMotion && typeof modal.animate === 'function') {
      modalAnim = modal.animate(
        [
          { opacity: 0, transform: 'translate3d(0, 18px, 0) scale(0.95)' },
          { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' }
        ],
        {
          duration: 380,
          easing: SPRING_EASING
        }
      );
      modalAnim.onfinish = function () { modalAnim = null; };
    }
  }

  function finalizeModalClose() {
    isModalClosing = false;
    modalAnim = null;
    if (!modal) return;
    if (typeof modal.close === 'function') {
      if (modal.open) modal.close();
    } else {
      modal.removeAttribute('open');
    }
  }

  function closeProjectModal() {
    if (!modal || isModalClosing) return;
    if (!prefersReducedMotion && typeof modal.animate === 'function' && modal.open) {
      isModalClosing = true;
      if (modalAnim) modalAnim.cancel();
      modalAnim = modal.animate(
        [
          { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
          { opacity: 0, transform: 'translate3d(0, 10px, 0) scale(0.97)' }
        ],
        {
          duration: 180,
          easing: EXIT_EASING
        }
      );
      modalAnim.onfinish = finalizeModalClose;
      modalAnim.oncancel = function () { isModalClosing = false; };
      return;
    }
    finalizeModalClose();
  }

  document.querySelectorAll('[data-project]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openProjectModal(btn.getAttribute('data-project'));
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeProjectModal);
  }

  if (modal) {
    modal.addEventListener('click', function (event) {
      if (event.target === modal) closeProjectModal();
    });
    modal.addEventListener('cancel', function (event) {
      if (!prefersReducedMotion && typeof modal.animate === 'function') {
        event.preventDefault();
        closeProjectModal();
      }
    });
  }

  if (modalSimilarBtn) {
    modalSimilarBtn.addEventListener('click', function () {
      if (activeProject) {
        prefillContact(
          activeProject.serviceOption,
          'Ingin membuat aplikasi serupa ' + activeProject.title
        );
      }
      closeProjectModal();
      scrollToSection(document.getElementById('kontak'));
      if (briefTextarea) briefTextarea.focus({ preventScroll: true });
    });
  }

  /* ── 6. Accessible Spring FAQ Accordion ──────────────────────────── */
  var faqTriggers = document.querySelectorAll('.faq-trigger');

  function closeFaqPanel(panel) {
    if (!panel || panel.hidden) return;
    panel.classList.remove('is-open');
    if (panel.__faqTimer) {
      window.clearTimeout(panel.__faqTimer);
      panel.__faqTimer = 0;
    }
    if (prefersReducedMotion) {
      panel.hidden = true;
      if (sc && typeof sc.layout === 'function') sc.layout();
      return;
    }
    panel.__faqTimer = window.setTimeout(function () {
      panel.__faqTimer = 0;
      if (!panel.classList.contains('is-open')) {
        panel.hidden = true;
        if (sc && typeof sc.layout === 'function') sc.layout();
      }
    }, 390);
  }

  function openFaqPanel(panel) {
    if (!panel) return;
    if (panel.__faqTimer) {
      window.clearTimeout(panel.__faqTimer);
      panel.__faqTimer = 0;
    }
    panel.hidden = false;
    if (prefersReducedMotion) {
      panel.classList.add('is-open');
      if (sc && typeof sc.layout === 'function') sc.layout();
      return;
    }
    void panel.offsetHeight;
    panel.classList.add('is-open');
    window.setTimeout(function () {
      if (sc && typeof sc.layout === 'function') sc.layout();
    }, 400);
  }

  faqTriggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var isOpen = trigger.getAttribute('aria-expanded') === 'true';
      faqTriggers.forEach(function (other) {
        if (other !== trigger && other.getAttribute('aria-expanded') === 'true') {
          other.setAttribute('aria-expanded', 'false');
          closeFaqPanel(document.getElementById(other.getAttribute('aria-controls')));
        }
      });

      var panel = document.getElementById(trigger.getAttribute('aria-controls'));
      if (isOpen) {
        trigger.setAttribute('aria-expanded', 'false');
        closeFaqPanel(panel);
      } else {
        trigger.setAttribute('aria-expanded', 'true');
        openFaqPanel(panel);
      }
    });
  });

  /* ── 7. Validated Consultation Form + WhatsApp Handoff ───────────── */
  var nameInput = document.getElementById('client-name');
  var contactInput = document.getElementById('client-contact');
  var errName = document.getElementById('err-name');
  var errContact = document.getElementById('err-contact');
  var errService = document.getElementById('err-service');
  var errBrief = document.getElementById('err-brief');
  var summaryPreview = document.getElementById('summary-preview');
  var waDirectLink = document.getElementById('wa-direct-link');
  var copySummaryBtn = document.getElementById('copy-summary-btn');
  var resetFormBtn = document.getElementById('reset-form-btn');
  var lastSummaryText = '';

  function setFieldError(input, errEl, message) {
    if (!input || !errEl) return;
    errEl.textContent = message;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.removeAttribute('aria-invalid');
    }
  }

  function validateForm() {
    var valid = true;
    var nameVal = nameInput.value.trim();
    var contactVal = contactInput.value.trim();
    var serviceVal = serviceSelect.value.trim();
    var briefVal = briefTextarea.value.trim();

    if (nameVal.length < 2) {
      setFieldError(nameInput, errName, 'Masukkan nama lengkap minimal 2 karakter.');
      valid = false;
    } else {
      setFieldError(nameInput, errName, '');
    }

    var isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactVal);
    var digits = contactVal.replace(/\D/g, '');
    var isPhone = digits.length >= 9 && digits.length <= 15;
    if (!isEmail && !isPhone) {
      setFieldError(contactInput, errContact, 'Isi nomor WhatsApp aktif atau alamat email yang valid.');
      valid = false;
    } else {
      setFieldError(contactInput, errContact, '');
    }

    if (!serviceVal) {
      setFieldError(serviceSelect, errService, 'Pilih skema atau jenis layanan terlebih dahulu.');
      valid = false;
    } else {
      setFieldError(serviceSelect, errService, '');
    }

    if (briefVal.length < 15) {
      setFieldError(briefTextarea, errBrief, 'Jelaskan kebutuhan aplikasi minimal 15 karakter.');
      valid = false;
    } else {
      setFieldError(briefTextarea, errBrief, '');
    }

    return valid;
  }

  if (contactForm) {
    [nameInput, contactInput, serviceSelect, briefTextarea].forEach(function (el) {
      if (!el) return;
      el.addEventListener('input', function () {
        if (el.getAttribute('aria-invalid') === 'true') validateForm();
      });
    });

    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!validateForm()) {
        var firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      lastSummaryText = [
        'Halo visualcode.id, saya ingin berkonsultasi proyek:',
        '- Nama: ' + nameInput.value.trim(),
        '- Kontak: ' + contactInput.value.trim(),
        '- Skema/Layanan: ' + serviceSelect.value.trim(),
        '- Kebutuhan: ' + briefTextarea.value.trim()
      ].join('\n');

      var waUrl = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lastSummaryText);
      summaryPreview.textContent = lastSummaryText;
      waDirectLink.href = waUrl;
      contactForm.hidden = true;
      formConfirmation.hidden = false;
      if (!prefersReducedMotion && typeof formConfirmation.animate === 'function') {
        formConfirmation.animate(
          [
            { opacity: 0, transform: 'translate3d(0, 12px, 0) scale(0.98)' },
            { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' }
          ],
          { duration: 320, easing: SPRING_EASING }
        );
      }
      if (sc && typeof sc.layout === 'function') sc.layout();

      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (copySummaryBtn) {
    copySummaryBtn.addEventListener('click', function () {
      if (!lastSummaryText) return;
      function markCopied() {
        copySummaryBtn.textContent = 'Ringkasan Disalin';
        window.setTimeout(function () {
          copySummaryBtn.textContent = 'Salin Ringkasan';
        }, 2000);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(lastSummaryText).then(markCopied).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
      function fallbackCopy() {
        var ta = document.createElement('textarea');
        ta.value = lastSummaryText;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          markCopied();
        } finally {
          document.body.removeChild(ta);
        }
      }
    });
  }

  if (resetFormBtn && contactForm && formConfirmation) {
    resetFormBtn.addEventListener('click', function () {
      formConfirmation.hidden = true;
      contactForm.hidden = false;
      if (!prefersReducedMotion && typeof contactForm.animate === 'function') {
        contactForm.animate(
          [
            { opacity: 0, transform: 'translate3d(0, 10px, 0)' },
            { opacity: 1, transform: 'translate3d(0, 0, 0)' }
          ],
          { duration: 260, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
        );
      }
      if (sc && typeof sc.layout === 'function') sc.layout();
      if (nameInput) nameInput.focus();
    });
  }
})();
