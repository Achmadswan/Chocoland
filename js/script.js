/* script.js — interaksi ChocoLand (vanilla JS, production-ready) */
(() => {
  'use strict';

  // Kumpulan selector agar lebih rapi dan mudah dirawat
  const SELECTORS = {
    navToggle: '.nav-toggle',
    nav: '.nav',
    navLinks: '.nav-link',
    yearIds: ['year-home','year-history','year-types','year-process','year-facts','year-about'],
    factText: '#fact-text',
    btnNewFact: '#btn-new-fact',
    btnShareFact: '#btn-share-fact',
    texturedEls: '.textured'
  };

  /* ========== Data ========== */
  // List fakta coklat yang akan ditampilkan secara acak
  const FACTS = [
    'Coklat pertama kali digunakan sebagai minuman upacara oleh suku Maya dan Aztec.',
    'Biji kakao pernah berfungsi sebagai alat tukar (mata uang) di beberapa komunitas Mesoamerika.',
    'Proses fermentasi biji kakao sangat menentukan profil rasa akhir coklat.',
    '“Conching” ditemukan oleh Rodolphe Lindt pada akhir abad ke-19 untuk menghasilkan tekstur lembut.',
    'White chocolate tidak mengandung padatan kakao (cocoa solids), melainkan cocoa butter.',
    'Ruby chocolate dipasarkan sejak 2017 sebagai varian berwarna pink alami.'
  ];

  /* ========== Utilities ========== */
  // Fungsi shortcut untuk memilih elemen tunggal
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  // Fungsi shortcut untuk memilih banyak elemen
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* set current year for any placeholder */
  // Mengisi elemen-elemen tahun otomatis dengan tahun saat ini
  const setYears = () => {
    const y = new Date().getFullYear();
    SELECTORS.yearIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = y;
    });
  };

  /* Mobile nav toggle */
  // Mengatur tombol toggle menu navigasi untuk mobile
  const initNavToggle = () => {
    const btn = $(SELECTORS.navToggle);
    const nav = $(SELECTORS.nav);
    if (!btn || !nav) return;

    // Membuka/menutup navigasi ketika tombol ditekan
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });

    // Menutup menu otomatis setelah salah satu link diklik
    $$(SELECTORS.navLinks).forEach(a => {
      a.addEventListener('click', () => {
        if (nav.classList.contains('open')) {
          nav.classList.remove('open');
          btn.setAttribute('aria-expanded', 'false');
        }
      });
    });
  };

  /* Smooth scroll for internal anchors */
  // Mengaktifkan efek scroll halus pada anchor internal (#target)
  const initSmoothScroll = () => {
    $$('a[href^="#"]').forEach(a => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(a.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  };

  /* Simple scroll reveal (lightweight) */
  // Menggunakan IntersectionObserver untuk animasi reveal saat elemen masuk viewport
  const initScrollReveal = () => {
    const items = $$('[data-reveal]');
    if (!('IntersectionObserver' in window) || !items.length) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    items.forEach(i => io.observe(i));
  };

  /* Facts: randomize and copy */
  // Fitur untuk menampilkan fakta acak dan menyalinnya ke clipboard
  const initFacts = () => {
    const factEl = $(SELECTORS.factText);
    const btn = $(SELECTORS.btnNewFact);
    const btnCopy = $(SELECTORS.btnShareFact);
    if (!factEl || !btn) return;

    // Mengambil fakta acak dari array FACTS
    const randomFact = () => FACTS[Math.floor(Math.random() * FACTS.length)];

    // Menampilkan fakta baru ketika tombol ditekan
    btn.addEventListener('click', () => {
      factEl.textContent = randomFact();
      btn.blur(); // menghilangkan fokus visual
    });

    // Menyalin fakta ke clipboard (jika tombol ada)
    if (btnCopy) {
      btnCopy.addEventListener('click', async () => {
        const txt = factEl.textContent;
        try {
          await navigator.clipboard.writeText(txt);
          btnCopy.textContent = 'Tersalin!';
          setTimeout(() => btnCopy.textContent = 'Salin Fakta', 1400);
        } catch (err) {
          alert('Salin ke clipboard gagal — silakan salin manual.');
        }
      });
    }
  };

  /* Enhance textured elements for accessibility (reduce motion) */
  // Memperbaiki efek background untuk pengguna yang mengaktifkan "reduced motion"
  const initTextureEnhance = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      $$(SELECTORS.texturedEls).forEach(el => el.style.backgroundAttachment = 'scroll');
    }
  };

  /* Basic active nav highlight based on URL */
  // Menandai link navigasi yang sedang aktif berdasarkan URL halaman
  const highlightActiveNav = () => {
    const links = $$(SELECTORS.navLinks);
    const path = location.pathname.split('/').pop() || 'index.html';
    links.forEach(l => {
      const href = l.getAttribute('href');
      if (href && href.includes(path)) {
        l.classList.add('active');
      }
    });
  };

  /* Lazy-load images: fallback untuk browser lama */
  // Mengaktifkan lazy-load manual jika browser tidak mendukung atribut loading="lazy"
  const ensureLazyImages = () => {
    $$('img[loading="lazy"]').forEach(img => {
      if (!('loading' in HTMLImageElement.prototype)) {
        const obs = new IntersectionObserver(entries => {
          entries.forEach(en => {
            if (en.isIntersecting) {
              const i = en.target;
              i.src = i.dataset.src || i.src;
              obs.unobserve(i);
            }
          });
        });
        obs.observe(img);
      }
    });
  };

  /* Init on DOM ready */
  // Menjalankan seluruh inisialisasi setelah DOM siap
  document.addEventListener('DOMContentLoaded', () => {
    setYears();             // update tahun
    initNavToggle();        // toggling navbar
    initSmoothScroll();     // smooth scrolling
    initFacts();            // fungsi fakta
    initTextureEnhance();   // accessibility
    highlightActiveNav();   // highlight nav aktif
    ensureLazyImages();     // lazyload fallback

    // Menambahkan animasi awal untuk elemen card dan section-title
    $$('body .card, body .section-title').forEach((el, idx) => {
      el.style.opacity = 0;
      setTimeout(() => {
        el.style.transition = 'opacity .6s ease, transform .6s ease';
        el.style.opacity = 1;
        el.style.transform = 'translateY(0)';
      }, 120 * idx + 120);
    });
  });

})();
