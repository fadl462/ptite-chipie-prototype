// P'tite Chipie — prototype interactivity
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Sticky header shrink ---------- */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('.site-nav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      siteNav.classList.toggle('is-open');
    });
  }

  /* ---------- Search overlay ---------- */
  const searchTriggers = document.querySelectorAll('[data-search-open]');
  const searchOverlay = document.querySelector('.search-overlay');
  if (searchOverlay) {
    const input = searchOverlay.querySelector('input');
    const close = () => searchOverlay.classList.remove('is-open');
    searchTriggers.forEach(t => t.addEventListener('click', () => {
      searchOverlay.classList.add('is-open');
      setTimeout(() => input && input.focus(), 250);
    }));
    searchOverlay.addEventListener('click', e => { if (e.target === searchOverlay) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  /* ---------- Toast ---------- */
  const toast = document.querySelector('.toast');
  let toastTimer;
  window.showToast = (msg) => {
    if (!toast) return;
    toast.querySelector('span').textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  };

  /* ---------- Cart / wishlist badges ---------- */
  let cartCount = 0;
  const cartBadge = document.querySelector('[data-cart-badge]');
  const cartIcon = document.querySelector('[data-cart-icon]');
  window.addToCart = (name, qty = 1) => {
    cartCount += qty;
    if (cartBadge) cartBadge.textContent = cartCount;
    if (cartIcon) {
      cartIcon.classList.remove('pulse');
      void cartIcon.offsetWidth;
      cartIcon.classList.add('pulse');
    }
    showToast(`${name} ajouté au panier`);
  };

  document.querySelectorAll('.wishlist-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      btn.classList.toggle('is-active');
      showToast(btn.classList.contains('is-active') ? 'Ajouté aux favoris' : 'Retiré des favoris');
    });
  });

  document.querySelectorAll('[data-quick-add]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      addToCart(btn.dataset.quickAdd);
    });
  });

  const favLink = document.querySelector('.fav-link');
  if (favLink) {
    favLink.addEventListener('click', (e) => {
      e.preventDefault();
      const active = favLink.classList.toggle('is-active');
      favLink.querySelector('svg').style.fill = active ? 'var(--accent-deep)' : 'none';
      showToast(active ? 'Ajouté aux favoris' : 'Retiré des favoris');
    });
  }

  /* ---------- Hero slider ---------- */
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dots button');
  let heroIndex = 0, heroTimer;
  const showSlide = (i) => {
    slides.forEach(s => s.classList.remove('is-active'));
    dots.forEach(d => d.classList.remove('is-active'));
    heroIndex = (i + slides.length) % slides.length;
    slides[heroIndex].classList.add('is-active');
    if (dots[heroIndex]) dots[heroIndex].classList.add('is-active');
  };
  const nextSlide = () => showSlide(heroIndex + 1);
  const prevSlide = () => showSlide(heroIndex - 1);
  const restartAuto = () => { clearInterval(heroTimer); heroTimer = setInterval(nextSlide, 6000); };
  if (slides.length) {
    showSlide(0);
    restartAuto();
    document.querySelector('.hero-arrow.next')?.addEventListener('click', () => { nextSlide(); restartAuto(); });
    document.querySelector('.hero-arrow.prev')?.addEventListener('click', () => { prevSlide(); restartAuto(); });
    dots.forEach((d, i) => d.addEventListener('click', () => { showSlide(i); restartAuto(); }));
  }

  /* ---------- Quantity selector ---------- */
  document.querySelectorAll('.qty-selector').forEach(sel => {
    const display = sel.querySelector('span');
    const dec = sel.querySelector('[data-qty-dec]');
    const inc = sel.querySelector('[data-qty-inc]');
    let qty = 1;
    dec?.addEventListener('click', () => { qty = Math.max(1, qty - 1); display.textContent = qty; });
    inc?.addEventListener('click', () => { qty = Math.min(20, qty + 1); display.textContent = qty; });
    sel.getQty = () => qty;
  });

  /* ---------- Add to cart buttons (product page) with ripple ---------- */
  document.querySelectorAll('[data-add-to-cart]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.left = (e.clientX - rect.left - 10) + 'px';
      ripple.style.top = (e.clientY - rect.top - 10) + 'px';
      ripple.style.width = ripple.style.height = '20px';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
      const qtySel = document.querySelector('.qty-selector');
      const qty = qtySel ? qtySel.getQty() : 1;
      addToCart(btn.dataset.addToCart, qty);
    });
  });

  /* ---------- Product tabs ---------- */
  const tabButtons = document.querySelectorAll('.tab-list button');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('is-active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('is-active'));
      btn.classList.add('is-active');
      document.getElementById(btn.dataset.tab)?.classList.add('is-active');
    });
  });

  /* ---------- Thumbnail gallery ---------- */
  const thumbs = document.querySelectorAll('.thumb');
  const mainImg = document.querySelector('.main-media .photo-fill');
  thumbs.forEach(t => {
    t.addEventListener('click', () => {
      thumbs.forEach(x => x.classList.remove('is-active'));
      t.classList.add('is-active');
      if (mainImg) {
        const pos = t.dataset.pos || 'center';
        const positions = { center: 'center', top: 'top', left: 'left', bottom: 'bottom' };
        mainImg.style.objectPosition = positions[pos] || 'center';
        mainImg.style.transform = pos === 'center' ? 'none' : 'scale(1.4)';
      }
    });
  });

  /* ---------- Sticky mobile add-to-cart reveal ---------- */
  const stickyAtc = document.querySelector('.sticky-atc');
  const buyRow = document.querySelector('.buy-row');
  if (stickyAtc && buyRow) {
    const io = new IntersectionObserver(([entry]) => {
      stickyAtc.classList.toggle('is-visible', !entry.isIntersecting);
    }, { threshold: 0 });
    io.observe(buyRow);
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const ro = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('is-visible'); });
    }, { threshold: 0.15 });
    revealEls.forEach(el => ro.observe(el));
  }

  /* ---------- Newsletter form ---------- */
  document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = form.parentElement.querySelector('.form-note');
      const input = form.querySelector('input');
      if (input && input.value.includes('@')) {
        if (note) note.textContent = 'Merci ! Vérifiez votre boîte mail.';
        input.value = '';
      } else if (note) {
        note.style.color = '#D98686';
        note.textContent = 'Merci de saisir une adresse e-mail valide.';
      }
    });
  });

});
