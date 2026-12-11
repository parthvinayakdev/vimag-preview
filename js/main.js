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
      image: 'https://images.unsplash.com/photo-1578922426864-d99c48111d19?auto=format&fit=crop&w=900&q=80'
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
      image: 'https://images.unsplash.com/photo-1555919807-c3b672ff8933?auto=format&fit=crop&w=900&q=80'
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
      image: 'https://images.unsplash.com/photo-1507633698035-8e4bd1573e09?auto=format&fit=crop&w=900&q=80'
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
      image: 'https://images.unsplash.com/photo-1587049633312-d628ae50a8ae?auto=format&fit=crop&w=900&q=80'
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
      image: 'https://images.unsplash.com/photo-1587049332298-1c42e83937a7?auto=format&fit=crop&w=900&q=80'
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
      image: 'https://images.unsplash.com/photo-1547332226-395d746d139a?auto=format&fit=crop&w=900&q=80'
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
      image: 'https://images.unsplash.com/photo-1666818398897-381dd5eb9139?auto=format&fit=crop&w=900&q=80'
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
      image: 'https://images.unsplash.com/photo-1611255944156-2c324e4c5a23?auto=format&fit=crop&w=900&q=80'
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
      image: 'https://images.unsplash.com/photo-1574484152510-903878da786c?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'fennel-fenugreek-seed-spices',
      category: 'indian-spices',
      title: 'Fennel, Fenugreek & Seed Spices',
      origin: 'Gujarat & Indian Spice Belts',
      hsCode: 'HS 0909–0910 / 1207',
      highlight: 'Sortex-cleaned Indian seed spices supplied in whole and ground grades for global spice packers & food brands.',
      shortForms: ['Fennel (Saunf)', 'Fenugreek (Methi)', 'Mustard / Ajwain / Sesame'],
      allForms: [
        'Fennel Seeds (Saunf) — Whole & Ground',
        'Fenugreek Seeds (Methi) — Whole & Ground',
        'Mustard Seeds — Whole & Ground',
        'Ajwain (Carom Seeds)',
        'Sesame Seeds — Natural & Hulled'
      ],
      packaging: '25 kg / 50 kg multi-ply kraft or PP bags with food-grade inner liner.',
      image: 'https://images.unsplash.com/photo-1742748912566-b2f1851e6021?auto=format&fit=crop&w=900&q=80'
    },
    {
      id: 'black-pepper-ginger-blends',
      category: 'indian-spices',
      title: 'Black Pepper, Ginger & Custom Blends',
      origin: 'Indian Spice Belts',
      hsCode: 'HS 0904 / 0910',
      highlight: 'Bold black pepper, pungent dry ginger powder, authentic Garam Masala, and buyer-custom commercial spice blends.',
      shortForms: ['Black Pepper (Whole/Crushed)', 'Dry Ginger Powder', 'Garam Masala & Blends'],
      allForms: [
        'Black Pepper (Whole & Crushed)',
        'Dry Ginger Powder',
        'Garam Masala',
        'Buyer-Custom Spice Blends (OEM Spec)'
      ],
      packaging: '20 kg / 25 kg / 50 kg moisture-barrier bags or cartons; private label bulk packing available.',
      image: 'https://images.unsplash.com/photo-1725878606509-65c1ff545b74?auto=format&fit=crop&w=900&q=80'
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
      image: 'https://images.unsplash.com/photo-1696765572714-dc85a2b5792b?auto=format&fit=crop&w=900&q=80'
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
      image: 'https://images.unsplash.com/photo-1587049332298-1c42e83937a7?auto=format&fit=crop&w=900&q=80'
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
      image: 'https://images.unsplash.com/photo-1624668430039-0175a0fbf006?auto=format&fit=crop&w=900&q=80'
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
      image: 'https://images.unsplash.com/photo-1557844352-761f2565b576?auto=format&fit=crop&w=900&q=80'
    }
  ];

  // DOM References
  const siteHeader = document.getElementById('site-header');
  const productGrid = document.getElementById('product-grid');
  const filterContainer = document.getElementById('category-filters');
  const filterPills = Array.from(document.querySelectorAll('.filter-pill'));

  const modal = document.getElementById('product-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalImg = document.getElementById('modal-img');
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

  let activeCategory = 'all';
  let activeModalProduct = null;
  let lastFocusedElement = null;
  let toastTimer = null;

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

    const img = document.createElement('img');
    img.className = 'product-card-img';
    img.src = product.image;
    img.alt = `${product.title} — ${product.origin}`;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.addEventListener('error', () => {
      img.classList.add('is-fallback');
    });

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
    media.append(img, overlay, topBadges);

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

    modalImg.classList.remove('is-fallback');
    modalImg.src = product.image;
    modalImg.alt = `${product.title} — ${product.origin}`;
    modalImg.onerror = () => modalImg.classList.add('is-fallback');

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
