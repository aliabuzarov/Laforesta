document.addEventListener('DOMContentLoaded', () => {
  // =========================================================
  // 1. SILKY-SMOOTH PRELOADER SEQUENCE (60/120 FPS RAF DRIVER)
  // =========================================================
  const preloader = document.getElementById('preloader');
  const preloaderCounter = document.getElementById('preloaderCounter');
  const preloaderProgress = document.getElementById('preloaderProgress');

  let startTime = null;
  const duration = 1400; // 1.4s silky smooth counter duration

  function animateLoader(timestamp) {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Easing curve: smooth easeOutCubic (t => 1 - Math.pow(1 - t, 3))
    const easeOutVal = 1 - Math.pow(1 - progress, 3);
    const countValue = Math.min(Math.floor(easeOutVal * 100), 100);

    if (preloaderCounter) preloaderCounter.textContent = countValue;
    if (preloaderProgress) preloaderProgress.style.width = `${(easeOutVal * 100).toFixed(1)}%`;

    if (progress < 1) {
      requestAnimationFrame(animateLoader);
    } else {
      if (preloaderCounter) preloaderCounter.textContent = '100';
      if (preloaderProgress) preloaderProgress.style.width = '100%';

      // Smooth curtain upward reveal
      setTimeout(() => {
        if (preloader) {
          preloader.classList.add('loaded');
          setTimeout(() => {
            preloader.style.display = 'none';
          }, 1100);
        }
        triggerHeroRevealSequence();
      }, 200);
    }
  }

  // Kick off frame-accurate counter
  requestAnimationFrame(animateLoader);

  function triggerHeroRevealSequence() {
    if (typeof gsap !== 'undefined') {
      gsap.from('.hero-brand-headline', {
        y: 45,
        opacity: 0,
        duration: 1.1,
        ease: 'power4.out',
        delay: 0.1
      });

      gsap.from('.hero-brand-subheadline, .hero-tagline-text', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.25
      });

      gsap.from('.hero-pills-row, .hero-cta-buttons', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.4
      });
    }
  }

  // =========================================================
  // 2. SMOOTH INERTIAL SCROLL (LENIS) + GSAP SCROLLTRIGGER
  // =========================================================
  let lenis = null;
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.1,
      touchMultiplier: 1.2,
      syncTouch: true,
      syncTouchLerp: 0.1
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }
  }

  // =========================================================
  // 3. GSAP PARALLAX & IMAGE REVEAL SEQUENCES
  // =========================================================
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    // Asymmetric Parallax for visual banners only (not ribbon features)
    gsap.utils.toArray('.promo-img-wrapper, .cinema-img-frame').forEach((el, index) => {
      gsap.to(el, {
        y: index % 2 === 0 ? -25 : -40,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5
        }
      });
    });

    // Image Scale Reveal on Viewport Entry
    gsap.utils.toArray('.menu-item-thumb img, .breakfast-img-wrap img').forEach((img) => {
      gsap.from(img, {
        scale: 1.2,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: img,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      });
    });
  }

  // --- Sticky Header on Scroll ---
  const siteHeader = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  });

  // --- Mobile Navigation Menu ---
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navMenu.classList.toggle('open');
    });
  }

  // --- Smooth Scroll Navigation for Anchor Links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();

        // Close mobile nav menu if open
        if (mobileToggle && navMenu) {
          mobileToggle.classList.remove('active');
          navMenu.classList.remove('open');
        }

        if (lenis) {
          lenis.scrollTo(targetEl, {
            offset: -75,
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
          });
        } else {
          const headerOffset = 75;
          const elementPosition = targetEl.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // =========================================================
  // AUTHENTIC LA FORESTA MENU DATABASE
  // =========================================================
  const menuDatabase = [
    // --- KOFELƏR ---
    {
      id: 'kof-1',
      category: 'kofeler',
      badge: 'Klassik',
      name: 'Karamel Machiato',
      desc: 'Vanil siropu, süd köpüyü, espresso və karamel sousu',
      price: 7.20,
      image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'kof-2',
      category: 'kofeler',
      badge: 'Popular',
      name: 'Cappuccino',
      desc: 'Təzə çəkilmiş espresso, ipək kimi südlü köpük',
      price: 6.50,
      image: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'kof-3',
      category: 'kofeler',
      badge: 'Seçilmiş',
      name: 'Spanish Latte',
      desc: 'Qatılaşdırılmış süd və zəngin espresso harmoniyası',
      price: 8.20,
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'kof-4',
      category: 'kofeler',
      badge: 'Xüsusi',
      name: 'Raf Coffee',
      desc: 'Krem, vanil və xüsusi dəm espresso qarışımı',
      price: 7.20,
      image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'kof-5',
      category: 'kofeler',
      badge: 'Klassik',
      name: 'Latte',
      desc: 'Yüngül espresso və bol qaynar buxarlanmış süd',
      price: 6.50,
      image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'kof-6',
      category: 'kofeler',
      badge: 'Tünd',
      name: 'Americano',
      desc: 'İkiqat espresso və isti su ilə təmiz dad',
      price: 5.50,
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'kof-7',
      category: 'kofeler',
      badge: 'Şokoladlı',
      name: 'Mocha / White Mocha',
      desc: 'Belçika şokoladı, espresso və südlü ləzzət',
      price: 7.20,
      image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'kof-8',
      category: 'kofeler',
      badge: 'Ənənəvi',
      name: 'Türk Qəhvəsi',
      desc: 'Xüsusi cezvedə dəm almış ənənəvi incə üyüdülmüş qəhvə',
      price: 5.50,
      image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80'
    },

    // --- BUZLU KOFELƏR ---
    {
      id: 'ice-1',
      category: 'buzlu-kofeler',
      badge: 'Sərin',
      name: 'Frappe (Frappuccino)',
      desc: 'Buzlu qəhvə, südlü krem və karamel toxunuşu',
      price: 9.50,
      image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'ice-2',
      category: 'buzlu-kofeler',
      badge: 'Desert',
      name: 'Affogato',
      desc: 'Qaymaqlı vanilli dondurma üzərinə qaynar espresso tökülməsi',
      price: 8.80,
      image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'ice-3',
      category: 'buzlu-kofeler',
      badge: 'Hit',
      name: 'İce Spanish Latte',
      desc: 'Buz, qatılaşdırılmış süd və təzə espresso',
      price: 8.50,
      image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'ice-4',
      category: 'buzlu-kofeler',
      badge: 'Matcha',
      name: 'İce Matcha Latte',
      desc: 'Yapon matcha tozu, buz və təbii süd',
      price: 8.50,
      image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80'
    },

    // --- DONDURMA & MILKSHAKE ---
    {
      id: 'ms-1',
      category: 'dondurma-milkshake',
      badge: 'Nutella',
      name: 'Nutella Milkshake',
      desc: 'Bol Nutella, qaymaqlı dondurma və xüsusi krem',
      price: 9.50,
      image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'ms-2',
      category: 'dondurma-milkshake',
      badge: 'Oreo',
      name: 'Oreo Milkshake',
      desc: 'Xırdalanmış xırtıldayan Oreo peçenyeləri və vanilli dondurma',
      price: 9.50,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'ms-3',
      category: 'dondurma-milkshake',
      badge: 'Meyvəli',
      name: 'Çiyələkli Milkshake',
      desc: 'Təbii çiyələk püresi və dondurma ilə sərin ləzzət',
      price: 8.90,
      image: 'https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'ms-4',
      category: 'dondurma-milkshake',
      badge: 'Top Dondurma',
      name: 'Vanilli / Çiyələkli Dondurma (top)',
      desc: 'İtalyan resepti ilə hazırlanmış təbii qaymaqlı dondurma',
      price: 4.90,
      image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80'
    },

    // --- SƏRİNLƏŞDİRİCİ & ŞİRƏLƏR ---
    {
      id: 'ser-1',
      category: 'serinlesdirici',
      badge: 'Təravət',
      name: 'Mojito (Klassik / Energy)',
      desc: 'Təzə nanə yarpaqları, laym şirəsi və qazlı su',
      price: 8.00,
      image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'ser-2',
      category: 'serinlesdirici',
      badge: '100% Təbii',
      name: 'Portağal Şirəsi (Təzə Sıxım)',
      desc: 'Sifariş anında sıxılan təbii C vitamini deposu portağal',
      price: 9.50,
      image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'ser-3',
      category: 'serinlesdirici',
      badge: 'Berry',
      name: 'Cool Berry / Berry Lime',
      desc: 'Meşə giləmeyvələri və təravətləndirici laym şirəsi',
      price: 8.80,
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'ser-4',
      category: 'serinlesdirici',
      badge: 'Mix',
      name: 'Qarışıq Meyvə Şirəsi',
      desc: 'Alma, portağal, ananas və qreyfrut qarışığı',
      price: 10.50,
      image: 'https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?auto=format&fit=crop&w=600&q=80'
    },

    // --- KOKTEYLLƏR ---
    {
      id: 'kok-1',
      category: 'kokteyller',
      badge: 'Xüsusi',
      name: 'LaForesta Cocktail',
      desc: 'Vodka, Vanil siropu, Limon şirəsi, Yaban mersini püresi, Sprite',
      price: 13.00,
      image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'kok-2',
      category: 'kokteyller',
      badge: 'Klassik',
      name: 'Blue Lagoon',
      desc: 'Vodka, Blue Curaçao, Limon şirəsi, Sprite',
      price: 13.00,
      image: 'https://images.unsplash.com/photo-1560512823-829485b8bf24?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'kok-3',
      category: 'kokteyller',
      badge: 'Rom',
      name: 'Strawberry Rum Lemonade',
      desc: 'Ağ rom, Çiyələk püresi, Limon şirəsi, Sadə sirop, Sprite',
      price: 15.00,
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'kok-4',
      category: 'kokteyller',
      badge: 'Klassik',
      name: 'Cuba Libre',
      desc: 'Ağ rom, təzə Laym, buz və Cola',
      price: 15.00,
      image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80'
    },

    // --- ÇAYLAR ---
    {
      id: 'cay-1',
      category: 'caylar',
      badge: 'Ətirli',
      name: 'Jasmine Çayı (Çaydan)',
      desc: 'Təbii jasmin çiçəkləri və zərif yaşıl çay yarpaqları',
      price: 11.50,
      image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'cay-2',
      category: 'caylar',
      badge: 'Meyvəli',
      name: 'Meyvəli Çay (Çaydan)',
      desc: 'Qurudulmuş giləmeyvələr, alma və xüsusi dəm',
      price: 12.50,
      image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'cay-3',
      category: 'caylar',
      badge: 'Ənənəvi',
      name: 'Lənkəran Qara Çayı (Çaydan)',
      desc: 'Keyfiyyətli dəm, kəklikotu və mixək ilə xidmət edilir',
      price: 9.00,
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80'
    },

    // --- İSTİ İÇKİLƏR ---
    {
      id: 'alt-1',
      category: 'isti-alternativ',
      badge: 'Qış İsti',
      name: 'Sahlep',
      desc: 'Qaynar süd, xüsusi səhləb tozu və darçın çiləməsi',
      price: 7.20,
      image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'alt-2',
      category: 'isti-alternativ',
      badge: 'Şokolad',
      name: 'İsti Şokolad',
      desc: 'Qatı əridilmiş şokolad, südlü krem və marshmallow',
      price: 8.00,
      image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'alt-3',
      category: 'isti-alternativ',
      badge: 'Baharatlı',
      name: 'Chai Tea Latte',
      desc: 'Qara çay, zəncəfil, mixək, hil və köpüklü süd',
      price: 7.20,
      image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80'
    },

    // --- YEMƏKLƏR & PASTA ---
    {
      id: 'food-1',
      category: 'yemekler',
      badge: 'İtalyan',
      name: 'Fettuccine Alfredo',
      desc: 'Qaymaqlı krem sousu, sürtgəcdən keçirilmiş parmezan və fettuccine',
      price: 11.50,
      image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'food-2',
      category: 'yemekler',
      badge: 'Pesto',
      name: 'Pesto Souslu Penne Kon Pollo',
      desc: 'Təzə pesto sous, qızardılmış toyuq filesi, penne makaron',
      price: 11.20,
      image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'food-3',
      category: 'yemekler',
      badge: 'Sendviç',
      name: 'Club Sandwich (Toyuqlu)',
      desc: 'Toyuq filesi, yumurta, kahı, pomidor, bekon, pendir və xüsusi sous',
      price: 10.50,
      image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'food-4',
      category: 'yemekler',
      badge: 'Roll',
      name: 'Sezar Roll / Chicken Roll',
      desc: 'Xırtıldayan toyuq, Sezar sousu, təzə kahı və parmezan',
      price: 9.20,
      image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'food-5',
      category: 'yemekler',
      badge: 'Şorba',
      name: 'Göbələk / Tomat Şorbası',
      desc: 'Təzə tərəvəzlərdən günlük hazırlanan isti və sağlam şorba',
      price: 4.90,
      image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'food-6',
      category: 'yemekler',
      badge: 'Qəlyanaltı',
      name: 'Pendir Çubuqları & Kartof Fri',
      desc: 'Qızılı xırtıldayan mozarella çubuqları və təzə fri',
      price: 8.00,
      image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80'
    }
  ];

  // =========================================================
  // RENDER MAIN PAGE HIGHLIGHTS (ALWAYS TOP 4 CARDS ONLY)
  // =========================================================
  const menuGrid = document.getElementById('menuGrid');
  const categoryTabs = document.querySelectorAll('.cat-tab');
  const toggleAllMenuBtn = document.getElementById('toggleAllMenuBtn');

  let currentCategory = 'all';

  function renderMenu() {
    if (!menuGrid) return;

    const filtered = currentCategory === 'all' 
      ? menuDatabase 
      : menuDatabase.filter(item => item.category === currentCategory);

    // Keep always top 4 items on the main page for clean, fast scrolling
    const itemsToDisplay = filtered.slice(0, 4);

    menuGrid.innerHTML = itemsToDisplay.map(item => `
      <div class="menu-item-card" data-id="${item.id}" data-name="${item.name}" data-price="${item.price.toFixed(2)}">
        <div class="menu-item-thumb">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
          <span class="menu-item-badge">${item.badge}</span>
        </div>
        <div class="menu-item-body">
          <h3 class="menu-item-title">${item.name}</h3>
          <p class="menu-item-desc">${item.desc}</p>
          <div class="menu-item-footer">
            <span class="menu-item-price">${item.price.toFixed(2)} ₼</span>
            <button class="btn btn-dark-pill add-to-cart-btn" data-id="${item.id}" data-name="${item.name}" data-price="${item.price.toFixed(2)}">
              SƏBƏTƏ AT
            </button>
          </div>
        </div>
      </div>
    `).join('');

    attachAddToCartListeners();
  }

  // Category Tab Click Handlers on main page
  categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      categoryTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCategory = tab.dataset.filter;
      renderMenu();
    });
  });

  // Initial render (shows only top 4)
  renderMenu();

  // =========================================================
  // FULL MENU LIST MODAL LOGIC (CATEGORIZED RESTAURANT LIST)
  // =========================================================
  const fullMenuModal = document.getElementById('fullMenuModal');
  const closeFullMenuBtn = document.getElementById('closeFullMenuBtn');
  const fullMenuBody = document.getElementById('fullMenuBody');
  const modalCatChips = document.querySelectorAll('.modal-cat-chip');
  const menuListSearchInput = document.getElementById('menuListSearchInput');
  const viewCartFromMenuBtn = document.getElementById('viewCartFromMenuBtn');
  const menuModalCartCount = document.getElementById('menuModalCartCount');

  // Complete category definitions with names
  const categoryHeaders = {
    'kofeler': '☕ Kofelər (İsti Qəhvələr)',
    'buzlu-kofeler': '🧊 Buzlu Kofelər (Iced Coffee)',
    'dondurma-milkshake': '🍦 Dondurma & Milkshake',
    'serinlesdirici': '🍋 Sərinləşdirici İçkilər & Təbii Şirələr',
    'kokteyller': '🍸 Kokteyllər',
    'caylar': '🫖 Çaylar (Stəkan & Çaydan)',
    'isti-alternativ': '🍵 İsti Alternativ İçkilər',
    'yemekler': '🍝 Yeməklər, Pastalar & Rollar',
    'seher-setleri': '🍳 Səhər Setləri',
    'elaveler': '➕ Əlavələr (Add-ons)'
  };

  // Additional full list items (e.g. Səhər setləri and Əlavələr for the list sheet)
  const fullListExtras = [
    { id: 'ext-1', category: 'seher-setleri', name: 'Səhər Seti (2 nəfərlik)', desc: '25+ növ məhsul, qaymaq, pendirlər, yumurtalar, çörəklər və çay', price: 30.00 },
    { id: 'ext-2', category: 'seher-setleri', name: 'Səhər Seti (4 nəfərlik)', desc: 'Ailəvi və dostlar üçün 4 nəfərlik bol çeşidli böyük səhər süfrəsi', price: 55.00 },
    { id: 'ext-3', category: 'elaveler', name: 'Laktozsuz Süd', desc: 'Süd alternativləri', price: 2.50 },
    { id: 'ext-4', category: 'elaveler', name: 'Kokos Südü', desc: 'Bitki mənşəli ləzzətli kokos südü', price: 3.30 },
    { id: 'ext-5', category: 'elaveler', name: 'Dondurma (əlavə top)', desc: 'İstənilən içki və ya desert üçün əlavə top', price: 1.70 },
    { id: 'ext-6', category: 'elaveler', name: 'Krem (Whipped Cream)', desc: 'Qaymaqlı şirin krem', price: 1.60 },
    { id: 'ext-7', category: 'elaveler', name: 'Marshmallow', desc: 'İsti şokolad və qəhvə üçün', price: 1.50 },
    { id: 'ext-8', category: 'elaveler', name: 'Şərbət (Syrup)', desc: 'Vanil, karamel, fındıq və s.', price: 1.50 },
    { id: 'ext-9', category: 'elaveler', name: 'Əlavə Espresso Shot', desc: 'Ekstra enerji və qəhvə dadı', price: 1.90 }
  ];

  const fullCombinedDatabase = [...menuDatabase, ...fullListExtras];

  function renderFullMenuList(catFilter = 'all', searchQuery = '') {
    if (!fullMenuBody) return;

    let items = fullCombinedDatabase;

    if (catFilter !== 'all') {
      items = items.filter(i => i.category === catFilter);
    }

    if (searchQuery) {
      items = items.filter(i => i.name.toLowerCase().includes(searchQuery) || (i.desc && i.desc.toLowerCase().includes(searchQuery)));
    }

    if (items.length === 0) {
      fullMenuBody.innerHTML = '<div class="text-center" style="padding: 3rem; color: #736961;">Axtarışa uyğun məhsul tapılmadı.</div>';
      return;
    }

    // Group by category
    const categoriesPresent = [...new Set(items.map(i => i.category))];

    fullMenuBody.innerHTML = categoriesPresent.map(catKey => {
      const catItems = items.filter(i => i.category === catKey);
      const catTitle = categoryHeaders[catKey] || catKey.toUpperCase();

      return `
        <div class="menu-list-category-block">
          <h3 class="menu-list-cat-title">
            ${catTitle}
            <span>(${catItems.length} çeşid)</span>
          </h3>
          <div class="menu-list-items-grid">
            ${catItems.map(item => `
              <div class="menu-list-row">
                <div class="menu-list-info">
                  <div class="menu-list-name-row">
                    <span class="menu-list-name">${item.name}</span>
                    ${item.size ? `<span class="menu-list-size">${item.size}</span>` : ''}
                  </div>
                  <div class="menu-list-desc">${item.desc || ''}</div>
                </div>
                <div class="menu-list-price-action">
                  <span class="menu-list-price">${item.price.toFixed(2)} ₼</span>
                  <button class="quick-add-btn" data-id="${item.id}" data-name="${item.name}" data-price="${item.price.toFixed(2)}" title="Səbətə əlavə et" aria-label="Səbətə əlavə et">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                      <line x1="12" y1="5" x2="12" y2="19"></line>
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');

    // Attach quick add listeners inside modal
    fullMenuBody.querySelectorAll('.quick-add-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const name = btn.dataset.name;
        const price = parseFloat(btn.dataset.price);
        const image = 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80';

        const existing = cart.find(item => item.id === id);
        if (existing) {
          existing.qty += 1;
        } else {
          cart.push({ id, name, price, image, qty: 1 });
        }

        updateCartUI();
        if (menuModalCartCount) menuModalCartCount.textContent = cart.reduce((sum, i) => sum + i.qty, 0);
        showToast(`«${name}» əlavə edildi!`);
      });
    });
  }

  function openFullMenuModal(initialCat = 'all') {
    fullMenuModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();
    
    // Select chip
    modalCatChips.forEach(chip => {
      if (chip.dataset.cat === initialCat) chip.classList.add('active');
      else chip.classList.remove('active');
    });

    if (menuListSearchInput) menuListSearchInput.value = '';
    renderFullMenuList(initialCat, '');
    if (menuModalCartCount) menuModalCartCount.textContent = cart.reduce((sum, i) => sum + i.qty, 0);
  }

  function closeFullMenuModal() {
    fullMenuModal.classList.remove('open');
    document.body.style.overflow = '';
    if (lenis) lenis.start();
  }

  if (toggleAllMenuBtn) {
    toggleAllMenuBtn.addEventListener('click', () => {
      openFullMenuModal(currentCategory);
    });
  }

  if (closeFullMenuBtn) closeFullMenuBtn.addEventListener('click', closeFullMenuModal);
  if (fullMenuModal) {
    fullMenuModal.addEventListener('click', (e) => {
      if (e.target === fullMenuModal) closeFullMenuModal();
    });
  }

  // Modal Category Chip Filters
  modalCatChips.forEach(chip => {
    chip.addEventListener('click', () => {
      modalCatChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const cat = chip.dataset.cat;
      const search = menuListSearchInput ? menuListSearchInput.value.toLowerCase().trim() : '';
      renderFullMenuList(cat, search);
    });
  });

  // Modal Search Input
  if (menuListSearchInput) {
    menuListSearchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      const activeChip = document.querySelector('.modal-cat-chip.active');
      const cat = activeChip ? activeChip.dataset.cat : 'all';
      renderFullMenuList(cat, q);
    });
  }

  // View Cart from Menu Modal
  if (viewCartFromMenuBtn) {
    viewCartFromMenuBtn.addEventListener('click', () => {
      closeFullMenuModal();
      openCart();
    });
  }

  // =========================================================
  // CART STATE & MANAGEMENT
  // =========================================================
  let cart = [];

  const cartBtn = document.getElementById('cartBtn');
  const cartDrawer = document.getElementById('cartDrawer');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const backdropOverlay = document.getElementById('backdropOverlay');
  const cartBadge = document.getElementById('cartBadge');
  const cartDrawerCount = document.getElementById('cartDrawerCount');
  const cartItemsList = document.getElementById('cartItemsList');
  const cartDrawerFooter = document.getElementById('cartDrawerFooter');
  const cartTotalPrice = document.getElementById('cartTotalPrice');
  const emptyState = document.querySelector('.cart-empty-state');

  function openCart() {
    if (cartDrawer && backdropOverlay) {
      cartDrawer.classList.add('open');
      backdropOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      if (lenis) lenis.stop();
    }
  }

  function closeCart() {
    if (cartDrawer && backdropOverlay) {
      cartDrawer.classList.remove('open');
      backdropOverlay.classList.remove('open');
      document.body.style.overflow = '';
      if (lenis) lenis.start();
    }
  }

  if (cartBtn) cartBtn.addEventListener('click', openCart);
  if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
  if (backdropOverlay) backdropOverlay.addEventListener('click', () => {
    closeCart();
    closeSearch();
  });

  document.querySelectorAll('.close-cart-link').forEach(btn => {
    btn.addEventListener('click', closeCart);
  });

  function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    cartBadge.textContent = totalItems;
    cartDrawerCount.textContent = `${totalItems} Məhsul`;
    cartTotalPrice.textContent = `${totalPrice.toFixed(2)} ₼`;

    if (cart.length === 0) {
      emptyState.style.display = 'flex';
      cartItemsList.innerHTML = '';
      cartDrawerFooter.style.display = 'none';
    } else {
      emptyState.style.display = 'none';
      cartDrawerFooter.style.display = 'block';

      cartItemsList.innerHTML = cart.map(item => `
        <div class="cart-item-row" data-id="${item.id}">
          <img src="${item.image}" alt="${item.name}" class="cart-item-img">
          <div class="cart-item-info">
            <h4 class="cart-item-name">${item.name}</h4>
            <div class="cart-item-price">${(item.price * item.qty).toFixed(2)} ₼</div>
          </div>
          <div class="cart-qty-control">
            <button class="qty-btn dec-qty" data-id="${item.id}">-</button>
            <span class="item-qty">${item.qty}</span>
            <button class="qty-btn inc-qty" data-id="${item.id}">+</button>
          </div>
          <button class="remove-item-btn" data-id="${item.id}" title="Sil">✕</button>
        </div>
      `).join('');

      // Attach controls
      cartItemsList.querySelectorAll('.dec-qty').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const id = e.target.dataset.id;
          const item = cart.find(i => i.id === id);
          if (item) {
            if (item.qty > 1) {
              item.qty -= 1;
            } else {
              cart = cart.filter(i => i.id !== id);
            }
            updateCartUI();
          }
        });
      });

      cartItemsList.querySelectorAll('.inc-qty').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const id = e.target.dataset.id;
          const item = cart.find(i => i.id === id);
          if (item) {
            item.qty += 1;
            updateCartUI();
          }
        });
      });

      cartItemsList.querySelectorAll('.remove-item-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const id = e.target.dataset.id;
          cart = cart.filter(i => i.id !== id);
          updateCartUI();
        });
      });
    }
  }

  function attachAddToCartListeners() {
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
      button.onclick = (e) => {
        const id = button.dataset.id;
        const name = button.dataset.name;
        const price = parseFloat(button.dataset.price);
        
        let image = 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80';
        const card = button.closest('.menu-item-card, .breakfast-card');
        if (card && card.querySelector('img')) {
          image = card.querySelector('img').src;
        }

        const existing = cart.find(item => item.id === id);
        if (existing) {
          existing.qty += 1;
        } else {
          cart.push({ id, name, price, image, qty: 1 });
        }

        updateCartUI();
        showToast(`«${name}» səbətə əlavə edildi!`);
      };
    });
  }

  // Attach to static elements (like Breakfast sets)
  attachAddToCartListeners();

  // WhatsApp Checkout direct link builder
  const checkoutBtn = document.getElementById('checkoutBtn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) return;

      const orderList = cart.map(item => `• ${item.name} (${item.qty} ədəd) - ${(item.price * item.qty).toFixed(2)} AZN`).join('%0A');
      const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0).toFixed(2);
      
      const message = `Salam, La Foresta! Mən sayt üzərindən aşağıdakı sifarişi vermək istəyirəm:%0A%0A${orderList}%0A%0A*Cəmi məbləğ:* ${total} AZN%0A%0AZəhmət olmasa təsdiqləyin.`;
      
      window.open(`https://wa.me/994771017667?text=${message}`, '_blank');
      showToast('Sifarişiniz WhatsApp-a yönləndirilir...');
    });
  }

  // =========================================================
  // SEARCH MODAL
  // =========================================================
  const searchBtn = document.getElementById('searchBtn');
  const searchModal = document.getElementById('searchModal');
  const closeSearchBtn = document.getElementById('closeSearchBtn');
  const searchInput = document.getElementById('searchInput');
  const searchResultsBox = document.getElementById('searchResultsBox');

  function openSearch() {
    searchModal.classList.add('open');
    searchInput.value = '';
    searchInput.focus();
    searchResultsBox.innerHTML = '<p class="search-hint">Axtarmaq üçün yuxarıya ad yazın (məs: Latte, Mojito, Roll, Şorba)...</p>';
  }

  function closeSearch() {
    searchModal.classList.remove('open');
  }

  if (searchBtn) searchBtn.addEventListener('click', openSearch);
  if (closeSearchBtn) closeSearchBtn.addEventListener('click', closeSearch);

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      if (!q) {
        searchResultsBox.innerHTML = '<p class="search-hint">Axtarmaq üçün yuxarıya ad yazın...</p>';
        return;
      }

      const matches = menuDatabase.filter(p => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
      if (matches.length === 0) {
        searchResultsBox.innerHTML = '<p class="search-hint">Uyğun məhsul tapılmadı.</p>';
      } else {
        searchResultsBox.innerHTML = matches.map(m => `
          <div class="search-result-item">
            <div>
              <strong>${m.name}</strong>
              <div style="font-size: 0.8rem; color: #5c685f;">${m.desc}</div>
            </div>
            <div style="font-weight: 700; color: #c59b27;">${m.price.toFixed(2)} ₼</div>
          </div>
        `).join('');
      }
    });
  }

  // =========================================================
  // TOAST NOTIFICATIONS
  // =========================================================
  function showToast(message) {
    const toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#c59b27" stroke-width="2">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <span>${message}</span>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px)';
      toast.style.transition = 'all 0.35s ease';
      setTimeout(() => toast.remove(), 350);
    }, 3200);
  }
});
