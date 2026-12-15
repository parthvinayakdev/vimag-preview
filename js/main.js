/**
 * ViMag Global Trade — Main Client Script
 * Zero-build Vanilla JS for catalog filtering, quick-spec modal,
 * scroll-reveal animations, mobile drawer, and export inquiry handling.
 */

(function () {
  'use strict';

  const CATEGORY_LABELS = {
    'dehydrated-onion': 'Dehydrated Onion',
    'dehydrated-garlic': 'Dehydrated Garlic',
    'indian-spices': 'Indian Spices',
    'fresh-onion-garlic': 'Fresh Onion & Garlic',
    'vegetables': 'Vegetables'
  };

  // Bump when product photos change so browsers don't show cached copies.
  const ASSET_VERSION = '20261215-1';
  const IMAGES_PER_PRODUCT = 5;

  // Each product has its own folder: assets/products/<product-id>/1.jpg … 5.jpg
  function gallery(productId) {
    return Array.from(
      { length: IMAGES_PER_PRODUCT },
      (_, i) => `assets/products/${productId}/${i + 1}.jpg?v=${ASSET_VERSION}`
    );
  }

  const PRODUCTS = [
    // 1. Dehydrated Onion (Origin: Mahuva, Gujarat | HS 07122000)
    {
      id: 'dehydrated-white-onion',
      category: 'dehydrated-onion',
      title: 'Dehydrated White Onion',
      origin: 'Mahuva, Gujarat, India',
      hsCode: 'HS 07122000',
      highlight: 'Max 5% Moisture, Export A-Grade. 100% Natural, No Preservatives, No Artificial Colors.',
      shortForms: ['Powder (80–100 Mesh)', 'Flakes / Kibbled', 'Chopped & Minced'],
      allForms: [
        'Powder (80–100 Mesh)',
        'Flakes / Kibbled (8–15 mm)',
        'Chopped (3–5 mm)',
        'Minced (1–3 mm)',
        'Granules (40–80 Mesh)'
      ],
      packaging: '20 kg / 25 kg multi-ply kraft paper or PP bags with heat-sealed food-grade LDPE inner liner, or heavy-duty corrugated export cartons.',
      images: gallery('dehydrated-white-onion')
    },
    {
      id: 'dehydrated-pink-onion',
      category: 'dehydrated-onion',
      title: 'Dehydrated Pink Onion',
      origin: 'Mahuva, Gujarat, India',
      hsCode: 'HS 07122000',
      highlight: 'Max 6% Moisture, Rich Pungency. Sortex-cleaned and processed for industrial seasoning & food lines.',
      shortForms: ['Powder (80–100 Mesh)', 'Flakes / Kibbled', 'Granules'],
      allForms: [
        'Powder (80–100 Mesh)',
        'Flakes / Kibbled',
        'Chopped',
        'Minced',
        'Granules'
      ],
      packaging: '20 kg / 25 kg multi-ply kraft paper or PP bags with heat-sealed food-grade LDPE inner liner, or corrugated cartons.',
      images: gallery('dehydrated-pink-onion')
    },
    {
      id: 'dehydrated-red-onion',
      category: 'dehydrated-onion',
      title: 'Dehydrated Red Onion',
      origin: 'Mahuva, Gujarat, India',
      hsCode: 'HS 07122000',
      highlight: 'Natural Aroma & Color, Food-Processor Grade. Consistent texture and low moisture for ready-meal mixes.',
      shortForms: ['Powder', 'Flakes / Kibbled', 'Chopped & Minced'],
      allForms: [
        'Powder',
        'Flakes / Kibbled',
        'Chopped',
        'Minced'
      ],
      packaging: '20 kg / 25 kg multi-ply kraft paper or PP bags with heat-sealed food-grade LDPE inner liner, or corrugated cartons.',
      images: gallery('dehydrated-red-onion')
    },

    {
      id: 'dehydrated-onion-granules',
      category: 'dehydrated-onion',
      title: 'Dehydrated Onion Granules',
      origin: 'Mahuva, Gujarat, India',
      hsCode: 'HS 07122000',
      highlight: 'Free-flowing, Sortex-cleaned onion granules with low moisture and natural pungency for seasonings, snacks and instant food lines.',
      shortForms: ['Granules (40–80 Mesh)', 'Multiple Mesh Grades'],
      allForms: [
        'Granules (8–16 Mesh)',
        'Granules (16–26 Mesh)',
        'Granules (40–80 Mesh)'
      ],
      packaging: '20 kg / 25 kg multi-ply kraft paper or PP bags with heat-sealed food-grade LDPE inner liner, or corrugated cartons.',
      images: gallery('dehydrated-onion-granules')
    },

    // 2. Dehydrated Garlic (Origin: Gujarat Dehydration Belt | HS 07129030 / 07129040)
    {
      id: 'dehydrated-garlic-powder',
      category: 'dehydrated-garlic',
      title: 'Dehydrated Garlic Powder',
      origin: 'Gujarat Dehydration Belt, India',
      hsCode: 'HS 07129030 / 07129040',
      highlight: 'Max 6% Moisture, Strong Natural Allicin Aroma. Free-flowing, export-grade milling with NABL COA.',
      shortForms: ['80–100 Mesh Powder', '100–120 Mesh Fine'],
      allForms: [
        'Fine Powder (80–100 Mesh)',
        'Ultra-Fine Powder (100–120 Mesh)'
      ],
      packaging: '20 kg / 25 kg multi-ply kraft bags or corrugated cartons with double heat-sealed food-grade LDPE liners.',
      images: gallery('dehydrated-garlic-powder')
    },
    {
      id: 'dehydrated-garlic-flakes-kibbled',
      category: 'dehydrated-garlic',
      title: 'Dehydrated Garlic Flakes & Kibbled',
      origin: 'Gujarat Dehydration Belt, India',
      hsCode: 'HS 07129030 / 07129040',
      highlight: 'Sortex-Cleaned, Low Moisture. Uniform sizing for spice blenders, sauces, snacks, and food manufacturers.',
      shortForms: ['Whole Clove Flakes', 'Kibbled & Chopped', 'Granules (8–80 Mesh)'],
      allForms: [
        'Whole Clove Flakes',
        'Kibbled',
        'Chopped',
        'Minced',
        'Granules (8–16 Mesh)',
        'Granules (16–26 Mesh)',
        'Granules (40–80 Mesh)'
      ],
      packaging: '20 kg / 25 kg multi-ply kraft bags or heavy-duty corrugated cartons with moisture-lock LDPE liner.',
      images: gallery('dehydrated-garlic-flakes-kibbled')
    },

    {
      id: 'dehydrated-garlic-granules',
      category: 'dehydrated-garlic',
      title: 'Dehydrated Garlic Granules',
      origin: 'Gujarat Dehydration Belt, India',
      hsCode: 'HS 07129030 / 07129040',
      highlight: 'Uniform, free-flowing garlic granules with strong natural aroma. Sortex-cleaned and low moisture for blenders, sauces and snack seasonings.',
      shortForms: ['Granules (8–16 Mesh)', 'Granules (16–26 Mesh)', 'Granules (40–80 Mesh)'],
      allForms: [
        'Granules (8–16 Mesh)',
        'Granules (16–26 Mesh)',
        'Granules (40–80 Mesh)'
      ],
      packaging: '20 kg / 25 kg multi-ply kraft bags or heavy-duty corrugated cartons with moisture-lock LDPE liner.',
      images: gallery('dehydrated-garlic-granules')
    },

    // 3. Indian Spices (Whole & Ground) (Origin: Gujarat & Indian Spice Belts | HS 0904–0910)
    {
      id: 'red-chilli',
      category: 'indian-spices',
      title: 'Red Chilli',
      origin: 'Gujarat & Indian Spice Belts',
      hsCode: 'HS 0904',
      highlight: 'Sannam (S4/334), Teja (S17), Byadgi & Kashmiri-Style varieties with verified ASTA color & SHU pungency.',
      shortForms: ['Whole (Stem / Stemless)', 'Ground Powder', 'Crushed Flakes'],
      allForms: [
        'Sannam (S4/334)',
        'Teja (S17)',
        'Byadgi',
        'Kashmiri-Style',
        'Whole (Stem / Stemless)',
        'Ground Powder',
        'Crushed Flakes'
      ],
      packaging: '25 kg / 50 kg laminated PP / kraft bags or compressed export cartons with private-label options.',
      images: gallery('red-chilli')
    },
    {
      id: 'turmeric-haldi',
      category: 'indian-spices',
      title: 'Turmeric (Haldi)',
      origin: 'Gujarat & Indian Spice Belts',
      hsCode: 'HS 0910',
      highlight: 'Salem, Rajapuri & Erode origins available in polished/unpolished fingers and high-curcumin ground powder.',
      shortForms: ['Salem / Rajapuri / Erode', 'Polished Fingers', 'High-Curcumin Powder'],
      allForms: [
        'Salem Variety',
        'Rajapuri Variety',
        'Erode Variety',
        'Polished / Unpolished Fingers',
        'High-Curcumin Ground Powder'
      ],
      packaging: '25 kg / 50 kg laminated PP bags, multi-ply kraft sacks, or buyer-specified export bulk packs.',
      images: gallery('turmeric-haldi')
    },
    {
      id: 'cumin-seeds-jeera',
      category: 'indian-spices',
      title: 'Cumin Seeds (Jeera)',
      origin: 'Unjha & Gujarat Spice Belt, India',
      hsCode: 'HS 0909',
      highlight: 'Machine-Clean & Sortex-Clean whole cumin seeds (99% / 99.5% purity) with rich volatile oil content.',
      shortForms: ['Sortex-Clean (99.5%)', 'Machine-Clean (99%)', 'Roasted & Ground Powder'],
      allForms: [
        'Machine-Clean Whole Seeds (99% Purity)',
        'Sortex-Clean Whole Seeds (99.5% Purity)',
        'Roasted & Ground Powder'
      ],
      packaging: '25 kg / 50 kg PP / kraft paper bags with inner moisture liner and batch traceability.',
      images: gallery('cumin-seeds-jeera')
    },
    {
      id: 'coriander-dhania',
      category: 'indian-spices',
      title: 'Coriander (Dhania)',
      origin: 'Gujarat & Indian Spice Belts',
      hsCode: 'HS 0909',
      highlight: 'Export-grade Eagle, Scooter & Badami whole coriander seeds, split dal, and fresh aromatic ground powder.',
      shortForms: ['Eagle / Scooter / Badami', 'Split Dal', 'Ground Powder'],
      allForms: [
        'Whole Eagle Seeds',
        'Whole Scooter Seeds',
        'Whole Badami Seeds',
        'Split Dal',
        'Ground Powder'
      ],
      packaging: '25 kg / 50 kg laminated PP / kraft bags or food-grade export sacks.',
      images: gallery('coriander-dhania')
    },
    {
      id: 'fennel-seeds-saunf',
      category: 'indian-spices',
      title: 'Fennel Seeds (Saunf)',
      origin: 'Gujarat & Indian Spice Belts',
      hsCode: 'HS 0909',
      highlight: 'Sortex-cleaned green fennel seeds with sweet anise aroma, supplied whole and ground for global spice packers & food brands.',
      shortForms: ['Whole Seeds', 'Ground Powder', 'Sortex-Cleaned'],
      allForms: [
        'Fennel Seeds (Saunf) — Whole',
        'Fennel Seeds (Saunf) — Ground Powder'
      ],
      packaging: '25 kg / 50 kg multi-ply kraft or PP bags with food-grade inner liner.',
      images: gallery('fennel-seeds-saunf')
    },
    {
      id: 'fenugreek-seeds-methi',
      category: 'indian-spices',
      title: 'Fenugreek Seeds (Methi)',
      origin: 'Gujarat & Indian Spice Belts',
      hsCode: 'HS 0910',
      highlight: 'Sortex-cleaned Indian fenugreek seeds in whole and ground grades. Mustard, Ajwain (Carom) and Sesame seeds also available on request.',
      shortForms: ['Whole Seeds', 'Ground Powder', 'Sortex-Cleaned'],
      allForms: [
        'Fenugreek Seeds (Methi) — Whole',
        'Fenugreek Seeds (Methi) — Ground Powder',
        'On request: Mustard Seeds — Whole & Ground',
        'On request: Ajwain (Carom Seeds)',
        'On request: Sesame Seeds — Natural & Hulled'
      ],
      packaging: '25 kg / 50 kg multi-ply kraft or PP bags with food-grade inner liner.',
      images: gallery('fenugreek-seeds-methi')
    },
    {
      id: 'black-pepper',
      category: 'indian-spices',
      title: 'Whole & Ground Black Pepper',
      origin: 'Indian Spice Belts',
      hsCode: 'HS 0904',
      highlight: 'Bold, pungent Indian black pepper supplied whole, crushed or finely ground with consistent piperine strength and aroma.',
      shortForms: ['Whole Peppercorns', 'Crushed', 'Ground Powder'],
      allForms: [
        'Black Pepper — Whole',
        'Black Pepper — Crushed',
        'Black Pepper — Ground Powder'
      ],
      packaging: '20 kg / 25 kg / 50 kg moisture-barrier bags or cartons; private label bulk packing available.',
      images: gallery('black-pepper')
    },
    {
      id: 'dry-ginger-sonth',
      category: 'indian-spices',
      title: 'Dry Ginger Whole & Powder (Sonth)',
      origin: 'Indian Spice Belts',
      hsCode: 'HS 0910',
      highlight: 'Pungent dry ginger in whole and ground form. Authentic Garam Masala and buyer-custom commercial spice blends available on request.',
      shortForms: ['Whole Dry Ginger', 'Ground Powder', 'Custom Blends'],
      allForms: [
        'Dry Ginger — Whole',
        'Dry Ginger — Powder',
        'On request: Garam Masala',
        'On request: Buyer-Custom Spice Blends (OEM Spec)'
      ],
      packaging: '20 kg / 25 kg / 50 kg moisture-barrier bags or cartons; private label bulk packing available.',
      images: gallery('dry-ginger-sonth')
    },

    // 4. Fresh Onion & Garlic (Farm-Direct Sourcing | HS 0703)
    {
      id: 'fresh-indian-onions',
      category: 'fresh-onion-garlic',
      title: 'Fresh Indian Onions',
      origin: 'Nashik & Gujarat Farm-Direct',
      hsCode: 'HS 07031010',
      highlight: 'Cured, firm export bulbs graded to 45mm+ and 55mm+ with tight outer skins for long ocean transit.',
      shortForms: ['Red, Pink & White', '45mm+ / 55mm+ Grade', '5–25 kg Mesh Bags'],
      allForms: [
        'Nashik / Gujarat Red Onions',
        'Pink Onions',
        'White Onions',
        'Sizes: 45mm+ Export Grade',
        'Sizes: 55mm+ Export Grade'
      ],
      packaging: '5 kg / 10 kg / 20 kg / 25 kg ventilated leno mesh bags ready for dry or reefer containers.',
      images: gallery('fresh-indian-onions')
    },
    {
      id: 'fresh-indian-garlic',
      category: 'fresh-onion-garlic',
      title: 'Fresh Indian Garlic',
      origin: 'Gujarat & MP Farm-Direct',
      hsCode: 'HS 07032000',
      highlight: 'Bold and medium export bulbs (40mm–55mm+) carefully cured, graded, and packed for international wholesale.',
      shortForms: ['Bold & Medium Bulbs', '40mm–55mm+ Sizing', 'Mesh & Ventilated Cartons'],
      allForms: [
        'Bold Export Bulbs (45mm–55mm+)',
        'Medium Export Bulbs (40mm–45mm)',
        'Clean Trimmed Whole Bulbs'
      ],
      packaging: '5 kg / 10 kg / 20 kg mesh bags or ventilated export corrugated cartons.',
      images: gallery('fresh-indian-garlic')
    },

    // 5. Vegetables (Fresh & Dehydrated)
    {
      id: 'fresh-export-vegetables',
      category: 'vegetables',
      title: 'Fresh Export Vegetables',
      origin: 'Gujarat Farm-Direct',
      hsCode: 'HS 0709 / 0701 / 0805',
      highlight: 'Air-freight and reefer-container ready Indian produce harvested to export maturity and cold-chain packed.',
      shortForms: ['Green Chilli (G4)', 'Drumstick & Okra', 'Fresh Lemon & Potato'],
      allForms: [
        'Green Chilli (G4)',
        'Drumstick',
        'Okra (Bhindi)',
        'Fresh Lemon',
        'Potato & Seasonal Indian Produce'
      ],
      packaging: 'Ventilated export corrugated cartons and mesh sacks; air cargo and reefer container ready.',
      images: gallery('fresh-export-vegetables')
    },
    {
      id: 'dehydrated-vegetables',
      category: 'vegetables',
      title: 'Dehydrated Vegetables',
      origin: 'Gujarat Processing Belt, India',
      hsCode: 'HS 0712',
      highlight: '100% Natural vegetable flakes and powders engineered for instant soups, dry seasonings, and ready-to-eat brands.',
      shortForms: ['Carrot, Cabbage & Spinach', 'Beetroot & Tomato Powder', 'Mixed Veg Flakes'],
      allForms: [
        'Dehydrated Carrot (Flakes / Powder)',
        'Dehydrated Cabbage',
        'Dehydrated Spinach',
        'Dehydrated Beetroot',
        'Tomato Powder (Spray-Dried / Air-Dried)',
        'Mixed Vegetable Flakes'
      ],
      packaging: '20 kg / 25 kg multi-ply kraft bags or corrugated cartons with heat-sealed food-grade LDPE inner liner.',
      images: gallery('dehydrated-vegetables')
    }
  ];

  // DOM References
  const siteHeader = document.getElementById('site-header');
  const productGrid = document.getElementById('product-grid');
  const filterContainer = document.getElementById('category-filters');
  const filterPills = Array.from(document.querySelectorAll('.filter-pill'));

  const modal = document.getElementById('product-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalMedia = document.getElementById('modal-media');
  let modalSlider = null;
  const modalCategory = document.getElementById('modal-category');
  const modalHs = document.getElementById('modal-hs');
  const modalOrigin = document.getElementById('modal-origin');
  const modalTitle = document.getElementById('modal-title');
  const modalHighlight = document.getElementById('modal-highlight');
  const modalForms = document.getElementById('modal-forms');
  const modalPackaging = document.getElementById('modal-packaging');
  const modalRequestBtn = document.getElementById('modal-request-btn');

  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileClose = document.getElementById('mobile-menu-close');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileBackdrop = document.getElementById('mobile-drawer-backdrop');
  const mobileNavLinks = Array.from(document.querySelectorAll('.mobile-nav-link, .mobile-nav-cta'));

  const inquiryForm = document.getElementById('export-inquiry-form');
  const productSelect = document.getElementById('inq-product');
  const formError = document.getElementById('form-error');
  const formConfirmation = document.getElementById('form-confirmation');
  const formConfirmationDetail = document.getElementById('form-confirmation-detail');

  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  const scrollTopBtn = document.getElementById('scroll-top-btn');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let activeCategory = 'all';
  let activeModalProduct = null;
  let lastFocusedElement = null;
  let toastTimer = null;

  /* ========================================================================
     Image Slider (5 images per product: swipe, drag, arrows, dots, keyboard)
     ======================================================================== */
  const ARROW_PREV = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6" /></svg>';
  const ARROW_NEXT = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6" /></svg>';

  /**
   * Builds a scroll-snap image slider.
   * @param {string[]} images
   * @param {string} altBase  Alt text prefix, e.g. "Turmeric — Gujarat"
   * @param {{ variant: 'card' | 'modal' }} options
   *   card  → decorative controls (swipe/drag/hover arrows/dots); the card itself
   *           is the keyboard target, so controls are removed from the tab order.
   *   modal → fully keyboard & screen-reader accessible (arrows, dots, ←/→).
   */
  function createSlider(images, altBase, options) {
    const isModal = options && options.variant === 'modal';
    const total = images.length;
    let current = 0;

    const root = document.createElement('div');
    root.className = `slider slider--${isModal ? 'modal' : 'card'}`;
    if (isModal) {
      root.setAttribute('role', 'group');
      root.setAttribute('aria-roledescription', 'carousel');
      root.setAttribute('aria-label', `${altBase} product photos`);
    }

    const track = document.createElement('div');
    track.className = 'slider-track';
    if (isModal) {
      track.tabIndex = 0;
      track.setAttribute('aria-live', 'polite');
    }

    images.forEach((src, i) => {
      const slide = document.createElement('div');
      slide.className = 'slider-slide';
      if (isModal) {
        slide.setAttribute('role', 'group');
        slide.setAttribute('aria-roledescription', 'slide');
        slide.setAttribute('aria-label', `${i + 1} of ${total}`);
      }

      const img = document.createElement('img');
      img.className = 'slider-img';
      img.src = src;
      img.alt = `${altBase} — photo ${i + 1} of ${total}`;
      img.decoding = 'async';
      img.draggable = false;
      // First slide loads normally in the modal; everything else is lazy.
      img.loading = isModal && i === 0 ? 'eager' : 'lazy';
      img.addEventListener('error', () => img.classList.add('is-fallback'));

      slide.appendChild(img);
      track.appendChild(slide);
    });
    root.appendChild(track);

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'slider-btn slider-btn--prev';
    prevBtn.setAttribute('aria-label', 'Previous photo');
    prevBtn.innerHTML = ARROW_PREV;

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'slider-btn slider-btn--next';
    nextBtn.setAttribute('aria-label', 'Next photo');
    nextBtn.innerHTML = ARROW_NEXT;

    const dots = document.createElement('div');
    dots.className = 'slider-dots';
    const dotButtons = images.map((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'slider-dot';
      dot.setAttribute('aria-label', `Show photo ${i + 1} of ${total}`);
      dot.addEventListener('click', (event) => {
        event.stopPropagation();
        goTo(i);
      });
      dots.appendChild(dot);
      return dot;
    });

    root.append(prevBtn, nextBtn, dots);

    let counter = null;
    if (isModal) {
      counter = document.createElement('span');
      counter.className = 'slider-counter';
      counter.setAttribute('aria-hidden', 'true');
      root.appendChild(counter);
    } else {
      // Card controls are pointer-only; keyboard users open the spec popup instead.
      [prevBtn, nextBtn, ...dotButtons].forEach((btn) => {
        btn.tabIndex = -1;
        btn.setAttribute('aria-hidden', 'true');
      });
    }

    function paint(index) {
      current = index;
      dotButtons.forEach((dot, i) => {
        const on = i === index;
        dot.classList.toggle('is-active', on);
        if (isModal) dot.setAttribute('aria-current', on ? 'true' : 'false');
      });
      if (counter) counter.textContent = `${index + 1} / ${total}`;
    }

    function goTo(index, instant) {
      const target = (index + total) % total; // wrap around
      track.scrollTo({
        left: target * track.clientWidth,
        behavior: instant || prefersReducedMotion ? 'auto' : 'smooth'
      });
      paint(target);
    }

    let scrollFrame = 0;
    track.addEventListener('scroll', () => {
      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        const width = track.clientWidth || 1;
        const index = Math.max(0, Math.min(total - 1, Math.round(track.scrollLeft / width)));
        if (index !== current) paint(index);
      });
    }, { passive: true });

    prevBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      goTo(current - 1);
    });
    nextBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      goTo(current + 1);
    });

    // Don't let slider keys trigger the card's own Enter/Space handler.
    root.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        if (!isModal) return;
        event.preventDefault();
        event.stopPropagation();
        goTo(current + (event.key === 'ArrowRight' ? 1 : -1));
      } else if (event.target !== root && event.target !== track && (event.key === 'Enter' || event.key === ' ')) {
        event.stopPropagation();
      }
    });

    // Mouse click-and-drag (touch / trackpad already swipe natively via scroll-snap).
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startScroll = 0;

    track.addEventListener('pointerdown', (event) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      dragging = true;
      moved = false;
      startX = event.clientX;
      startScroll = track.scrollLeft;
    });

    window.addEventListener('pointermove', (event) => {
      if (!dragging) return;
      const delta = event.clientX - startX;
      if (!moved && Math.abs(delta) > 5) {
        moved = true;
        track.classList.add('is-dragging');
      }
      if (moved) track.scrollLeft = startScroll - delta;
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      track.classList.remove('is-dragging');
      if (moved) {
        const width = track.clientWidth || 1;
        goTo(Math.round(track.scrollLeft / width));
      }
    };
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    // A drag that ends over the card must not count as a click (would open the modal).
    root.addEventListener('click', (event) => {
      if (moved) {
        event.stopPropagation();
        event.preventDefault();
        moved = false;
      }
    }, true);

    paint(0);

    return { element: root, goTo, reset: () => goTo(0, true) };
  }

  /* ========================================================================
     1. Populate Category Counts & Inquiry Product Dropdown
     ======================================================================== */
  function syncCategoryCounts() {
    const counts = { all: PRODUCTS.length };
    PRODUCTS.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });

    Object.keys(counts).forEach((cat) => {
      const badge = document.querySelector(`[data-count-for="${cat}"]`);
      if (badge) {
        badge.textContent = String(counts[cat]);
      }
    });
  }

  function populateProductSelect() {
    if (!productSelect) return;

    const groups = {};
    PRODUCTS.forEach((product) => {
      if (!groups[product.category]) {
        groups[product.category] = [];
      }
      groups[product.category].push(product);
    });

    Object.keys(groups).forEach((catKey) => {
      const optgroup = document.createElement('optgroup');
      optgroup.label = CATEGORY_LABELS[catKey] || catKey;

      groups[catKey].forEach((product) => {
        const option = document.createElement('option');
        option.value = product.title;
        option.textContent = `${product.title} (${product.hsCode})`;
        optgroup.appendChild(option);
      });

      productSelect.appendChild(optgroup);
    });

    const multiOption = document.createElement('option');
    multiOption.value = 'Multiple Products / Custom Container Mix';
    multiOption.textContent = 'Multiple Products / Custom Container Mix';
    productSelect.appendChild(multiOption);
  }

  /* ========================================================================
     2. Render Product Cards & Category Filtering
     ======================================================================== */
  function createProductCard(product, index) {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `View specifications for ${product.title}`);
    card.dataset.productId = product.id;
    card.style.animationDelay = `${Math.min(index * 45, 320)}ms`;

    const media = document.createElement('div');
    media.className = 'product-card-media';

    const slider = createSlider(product.images, `${product.title} — ${product.origin}`, { variant: 'card' });

    const overlay = document.createElement('div');
    overlay.className = 'product-card-overlay';

    const topBadges = document.createElement('div');
    topBadges.className = 'product-card-top-badges';

    const catBadge = document.createElement('span');
    catBadge.className = 'badge badge-gold';
    catBadge.textContent = CATEGORY_LABELS[product.category];

    const hsBadge = document.createElement('span');
    hsBadge.className = 'badge badge-dark';
    hsBadge.textContent = product.hsCode;

    topBadges.append(catBadge, hsBadge);
    media.append(slider.element, overlay, topBadges);

    const body = document.createElement('div');
    body.className = 'product-card-body';

    const origin = document.createElement('span');
    origin.className = 'product-origin';
    origin.textContent = product.origin;

    const title = document.createElement('h3');
    title.className = 'product-title';
    title.textContent = product.title;

    const highlight = document.createElement('p');
    highlight.className = 'product-highlight';
    highlight.textContent = product.highlight;

    const chips = document.createElement('div');
    chips.className = 'product-chips';
    product.shortForms.forEach((form) => {
      const chip = document.createElement('span');
      chip.className = 'chip';
      chip.textContent = form;
      chips.appendChild(chip);
    });

    const footer = document.createElement('div');
    footer.className = 'product-card-footer';

    const quoteNote = document.createElement('span');
    quoteNote.className = 'product-quote-note';
    quoteNote.textContent = 'Price on Request • FOB / CIF';

    const trigger = document.createElement('span');
    trigger.className = 'spec-trigger';
    trigger.innerHTML = 'View Specs <span aria-hidden="true">&rarr;</span>';

    footer.append(quoteNote, trigger);
    body.append(origin, title, highlight, chips, footer);
    card.append(media, body);

    card.addEventListener('click', () => openProductModal(product));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openProductModal(product);
      }
    });

    return card;
  }

  function renderProducts(category) {
    if (!productGrid) return;
    activeCategory = category;

    const filtered =
      category === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((product) => product.category === category);

    productGrid.innerHTML = '';
    const fragment = document.createDocumentFragment();
    filtered.forEach((product, idx) => {
      fragment.appendChild(createProductCard(product, idx));
    });
    productGrid.appendChild(fragment);
  }

  if (filterContainer) {
    filterContainer.addEventListener('click', (event) => {
      const button = event.target.closest('.filter-pill');
      if (!button) return;

      const selectedCategory = button.dataset.category;
      if (!selectedCategory || selectedCategory === activeCategory) return;

      filterPills.forEach((pill) => {
        const isCurrent = pill === button;
        pill.classList.toggle('is-active', isCurrent);
        pill.setAttribute('aria-selected', String(isCurrent));
      });

      renderProducts(selectedCategory);
    });
  }

  /* ========================================================================
     3. Quick-Spec Product Modal
     ======================================================================== */
  function openProductModal(product) {
    if (!modal || !product) return;

    activeModalProduct = product;
    lastFocusedElement = document.activeElement;

    if (modalSlider) modalSlider.element.remove();
    modalSlider = createSlider(product.images, `${product.title} — ${product.origin}`, { variant: 'modal' });
    modalMedia.prepend(modalSlider.element);

    modalCategory.textContent = CATEGORY_LABELS[product.category];
    modalHs.textContent = product.hsCode;
    modalOrigin.textContent = `ORIGIN: ${product.origin}`;
    modalTitle.textContent = product.title;
    modalHighlight.textContent = product.highlight;
    modalPackaging.textContent = product.packaging;

    modalForms.innerHTML = '';
    product.allForms.forEach((form) => {
      const chip = document.createElement('span');
      chip.className = 'chip';
      chip.textContent = form;
      modalForms.appendChild(chip);
    });

    modal.hidden = false;
    document.body.classList.add('modal-open');

    requestAnimationFrame(() => {
      modal.classList.add('is-open');
      modalCloseBtn.focus();
    });
  }

  function closeProductModal() {
    if (!modal || modal.hidden) return;

    modal.classList.remove('is-open');
    document.body.classList.remove('modal-open');

    window.setTimeout(() => {
      modal.hidden = true;
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    }, 240);
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProductModal);
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeProductModal();
      }
    });
  }

  if (modalRequestBtn) {
    modalRequestBtn.addEventListener('click', () => {
      const chosenProduct = activeModalProduct;
      closeProductModal();

      if (chosenProduct && productSelect) {
        productSelect.value = chosenProduct.title;
      }

      const contactSection = document.getElementById('contact');
      if (contactSection) {
        window.setTimeout(() => {
          contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (productSelect) {
            productSelect.focus({ preventScroll: true });
          }
          if (chosenProduct) {
            showToast(`Pre-selected "${chosenProduct.title}" in the export inquiry form.`);
          }
        }, 250);
      }
    });
  }

  /* ========================================================================
     4. Mobile Navigation Drawer
     ======================================================================== */
  function openDrawer() {
    if (!mobileDrawer || !mobileBackdrop) return;
    mobileBackdrop.hidden = false;
    document.body.classList.add('drawer-open');
    mobileToggle.setAttribute('aria-expanded', 'true');
    mobileDrawer.setAttribute('aria-hidden', 'false');

    requestAnimationFrame(() => {
      mobileBackdrop.classList.add('is-open');
      mobileDrawer.classList.add('is-open');
      mobileClose.focus();
    });
  }

  function closeDrawer() {
    if (!mobileDrawer || !mobileBackdrop) return;
    mobileBackdrop.classList.remove('is-open');
    mobileDrawer.classList.remove('is-open');
    document.body.classList.remove('drawer-open');
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.setAttribute('aria-hidden', 'true');

    window.setTimeout(() => {
      mobileBackdrop.hidden = true;
    }, 280);
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', openDrawer);
  }

  if (mobileClose) {
    mobileClose.addEventListener('click', closeDrawer);
  }

  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', closeDrawer);
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (modal && !modal.hidden) {
        closeProductModal();
      } else if (mobileDrawer && mobileDrawer.classList.contains('is-open')) {
        closeDrawer();
      }
    }
  });

  /* ========================================================================
     5. Inquiry Form Validation & Toast Confirmation
     ======================================================================== */
  function showToast(message) {
    if (!toast || !toastMessage) return;

    window.clearTimeout(toastTimer);
    toastMessage.textContent = message;
    toast.hidden = false;

    requestAnimationFrame(() => {
      toast.classList.add('is-visible');
    });

    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
      window.setTimeout(() => {
        toast.hidden = true;
      }, 300);
    }, 4500);
  }

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (event) => {
      event.preventDefault();
      formError.hidden = true;
      formConfirmation.hidden = true;

      const formData = new FormData(inquiryForm);
      const name = String(formData.get('name') || '').trim();
      const company = String(formData.get('company') || '').trim();
      const country = String(formData.get('country') || '').trim();
      const email = String(formData.get('email') || '').trim();
      const product = String(formData.get('product') || '').trim();
      const container = String(formData.get('container') || '').trim();

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !company || !country || !email || !product || !container) {
        formError.textContent = 'Please complete all required fields (Name, Company, Destination, Email, Product, and Container Load).';
        formError.hidden = false;
        return;
      }

      if (!emailValid) {
        formError.textContent = 'Please enter a valid business email address.';
        formError.hidden = false;
        return;
      }

      formConfirmationDetail.textContent = `Request logged for ${product} (${container}) to ${country}. Our Gujarat export desk will prepare your spec sheet and FOB/CIF quote.`;
      formConfirmation.hidden = false;
      showToast(`Export inquiry submitted for ${product}.`);
      inquiryForm.reset();
    });
  }

  /* ========================================================================
     6. Scroll Animations, Sticky Header & Scroll-to-Top
     ======================================================================== */
  function initScrollReveal() {
    const revealEls = Array.from(document.querySelectorAll('.reveal'));
    if (!revealEls.length) return;

    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.dataset.delay || 0);
          window.setTimeout(() => {
            entry.target.classList.add('is-revealed');
          }, delay);
          obs.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -32px 0px'
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function handleScrollUI() {
    const y = window.scrollY || window.pageYOffset;

    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', y > 18);
    }

    if (scrollTopBtn) {
      if (y > 420) {
        scrollTopBtn.hidden = false;
        requestAnimationFrame(() => scrollTopBtn.classList.add('is-visible'));
      } else {
        scrollTopBtn.classList.remove('is-visible');
        window.setTimeout(() => {
          if ((window.scrollY || window.pageYOffset) <= 420) {
            scrollTopBtn.hidden = true;
          }
        }, 200);
      }
    }
  }

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  window.addEventListener('scroll', handleScrollUI, { passive: true });

  /* ========================================================================
     Initialize
     ======================================================================== */
  syncCategoryCounts();
  populateProductSelect();
  renderProducts('all');
  initScrollReveal();
  handleScrollUI();
})();
