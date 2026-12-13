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

  /* ── 3. Signature Move: Build Trace Playhead Rail & Nav Sync ─────── */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.main-nav .nav-link'));
  var traceFill = document.getElementById('vc-trace-fill');
  var traceButtons = Array.prototype.slice.call(document.querySelectorAll('.vc-trace-btn'));
  var stageIds = ['hero', 'prinsip', 'karya', 'founder', 'skema', 'kontak'];
  var stageSections = stageIds
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  function updateTraceAndNav() {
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

    var activeId = stageSections[activeIndex] ? stageSections[activeIndex].id : 'hero';

    traceButtons.forEach(function (btn, idx) {
      btn.classList.toggle('is-active', idx === activeIndex);
      btn.classList.toggle('is-passed', idx <= activeIndex);
    });

    navLinks.forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('href') === '#' + activeId);
    });
  }

  window.addEventListener('scroll', updateTraceAndNav, { passive: true });
  window.addEventListener('resize', updateTraceAndNav, { passive: true });
  updateTraceAndNav();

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

  function renderList(container, items) {
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    items.forEach(function (text) {
      var li = document.createElement('li');
      li.textContent = text;
      container.appendChild(li);
    });
  }

  function openProjectModal(key) {
    var data = PROJECTS[key];
    if (!data || !modal) return;
    activeProject = data;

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
      modal.showModal();
    } else {
      modal.setAttribute('open', 'open');
    }
  }

  function closeProjectModal() {
    if (!modal) return;
    if (typeof modal.close === 'function') {
      modal.close();
    } else {
      modal.removeAttribute('open');
    }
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

  /* ── 6. Accessible FAQ Accordion ─────────────────────────────────── */
  var faqTriggers = document.querySelectorAll('.faq-trigger');

  faqTriggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var isOpen = trigger.getAttribute('aria-expanded') === 'true';
      faqTriggers.forEach(function (other) {
        other.setAttribute('aria-expanded', 'false');
        var otherPanel = document.getElementById(other.getAttribute('aria-controls'));
        if (otherPanel) otherPanel.hidden = true;
      });
      if (!isOpen) {
        trigger.setAttribute('aria-expanded', 'true');
        var panel = document.getElementById(trigger.getAttribute('aria-controls'));
        if (panel) panel.hidden = false;
      }
      if (sc && typeof sc.layout === 'function') {
        sc.layout();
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
      if (sc && typeof sc.layout === 'function') sc.layout();
      if (nameInput) nameInput.focus();
    });
  }
})();
