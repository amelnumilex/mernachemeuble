// Configuration globale
const CONFIG = {
    debounceDelay: 15,
    scrollThreshold: 0.15,
    animationDelays: {
        reveal: 50,
        stagger: 120
    },
    api: {
        simulateDelay: 900,
        timeout: 5000
    }
};

// État de l'application
const APP_STATE = {
    isModalOpen: false,
    currentImageIndex: 0,
    galleryImages: [],
    scrollPosition: 0
};

// Initialisation au chargement
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialisation principale de l'application
function initializeApp() {
    // Préchargement de l'image du header (mettre en premier)
    preloadHeaderImage();

    // Current year in footer
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
    
    // Initialize all components
    initHeaderScroll();
    initMobileMenu();
    initGalleryModal();
    initContactForm();
    initRevealAnimations();
    initLazyLoading();
    createAdvancedTreeRings();
    initSmoothScrolling();
    initPerformanceObservers();
    initMapButton();

    
    // Chargement progressif des images
    setTimeout(loadHeavyImages, 1000);
    
    console.log('🚀 Mernache Meubles - Application initialisée');
}

// ---------- Header scroll effect (version unique, propre) ----------
// Cette version n'applique AUCUNE transformation sur .logo-box : logo statique
function initHeaderScroll() {
  const header = document.getElementById('siteHeader');
  if (!header) return;
  
  let lastScrollY = window.scrollY;
  let ticking = false;
  
  const updateHeader = () => {
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;
    
    // Réduire la hauteur du header quand on scroll (classe uniquement)
    if (scrollY > windowHeight * 0.3) {
      header.classList.add('scrolled');
      if (scrollY > lastScrollY && scrollY > windowHeight * 0.5) {
        header.classList.add('hidden');
      } else {
        header.classList.remove('hidden');
      }
    } else {
      header.classList.remove('scrolled', 'hidden');
    }
    
    // Effet de parallaxe sur l'image de fond (header) — n'affecte pas le logo
    if (scrollY > 0) {
      const parallax = scrollY * 0.5;
      header.style.backgroundPosition = `center ${-parallax}px`;
    } else {
      header.style.backgroundPosition = 'center 0%';
    }
    
    // IMPORTANT : Ne pas modifier logoBox.style.transform ici.
    // Le logo reste totalement statique au scroll.
    
    lastScrollY = scrollY;
    ticking = false;
  };
  
  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(updateHeader);
      ticking = true;
    }
  };
  
  window.addEventListener('scroll', onScroll, { passive: true });
  
  // Initial state
  updateHeader();
}

// Préchargement amélioré de l'image de fond du header
function preloadHeaderImage() {
  const header = document.getElementById('siteHeader');
  if (!header) return;
  
  const img = new Image();
  img.src = 'mer.jpg';
  
  img.onload = () => {
    console.log('✅ Image de fond du header chargée en haute qualité');
    header.style.backgroundImage = `
      linear-gradient(rgba(14, 91, 87, 0.75), rgba(14, 91, 87, 0.85)),
      url('${img.src}')
    `;
    header.style.opacity = '1';
    header.classList.add('header-image-loaded');
  };
  
  img.onerror = () => {
    console.warn('❌ Image de fond du header non trouvée, utilisation de fond de secours');
    header.style.background = 'linear-gradient(135deg, var(--brand-teal), var(--brand-teal-light))';
    header.style.opacity = '1';
  };
}

// ---------- Mobile menu functionality améliorée ----------
function initMobileMenu() {
    const hamb = document.getElementById('hamb');
    const mainNav = document.getElementById('mainNav');
    
    if (!hamb || !mainNav) return;
    
    const toggleMenu = (show) => {
        const isShowing = show !== undefined ? show : !mainNav.classList.contains('show');
        
        if (isShowing) {
            mainNav.classList.add('show');
            hamb.classList.add('open');
            hamb.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
            animateMenuItems(mainNav);
        } else {
            mainNav.classList.remove('show');
            hamb.classList.remove('open');
            hamb.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    };
    
    hamb.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMenu();
    });
    
    // Close menu when clicking on links
    mainNav.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
            if (window.innerWidth < 980) {
                toggleMenu(false);
            }
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamb.contains(e.target) && !mainNav.contains(e.target)) {
            toggleMenu(false);
        }
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mainNav.classList.contains('show')) {
            toggleMenu(false);
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', debounce(() => {
        if (window.innerWidth >= 980) {
            toggleMenu(false);
        }
    }, 250));
}

// Animation des éléments du menu
function animateMenuItems(nav) {
    const items = nav.querySelectorAll('li');
    items.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 80);
    });
}

// ---------- Atelier Parallax (section spécifique) ----------
function initAtelierParallax() {
  const atelierSection = document.querySelector('.atelier-section');
  const imageWrapper = document.querySelector('.atelier-image-wrapper');
  
  if (!atelierSection || !imageWrapper) return;
  
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.3;
    
    if (atelierSection.getBoundingClientRect().top < window.innerHeight && 
        atelierSection.getBoundingClientRect().bottom > 0) {
      imageWrapper.style.transform = `translateY(${rate}px)`;
    }
  });
}

// Appel séparé si nécessaire (déjà appelé dans initializeApp())
// document.addEventListener('DOMContentLoaded', function() {
//   initAtelierParallax();
// });

// ---------- Gallery modal functionality avancée ----------
function initGalleryModal() {
    const modal = document.getElementById('modal');
    const modalContent = document.getElementById('modalContent');
    const closeModalBtn = document.getElementById('closeModal');
    
    if (!modal || !modalContent) return;
    
    // Préparer les données de la galerie
    APP_STATE.galleryImages = Array.from(document.querySelectorAll('.card')).map(card => ({
        src: card.dataset.src || (card.querySelector('img') ? card.querySelector('img').src : ''),
        alt: card.querySelector('img') ? card.querySelector('img').alt : 'Image Mernache Meubles',
        title: card.querySelector('.meta')?.textContent || ''
    }));
    
    // Open modal on card click
    document.querySelectorAll('.card').forEach((card, index) => {
        card.addEventListener('click', (e) => {
            openModal(index);
        });
        
        // Navigation au clavier sur les cartes
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(index);
            }
        });
        
        // Amélioration de l'accessibilité
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        const img = card.querySelector('img');
        if (img) card.setAttribute('aria-label', `Voir ${img.alt} en grand`);
    });
    
    // Open modal function
    function openModal(index) {
        APP_STATE.currentImageIndex = index;
        APP_STATE.isModalOpen = true;
        APP_STATE.scrollPosition = window.scrollY;
        
        const image = APP_STATE.galleryImages[index] || { src: '', alt: '', title: '' };
        modalContent.innerHTML = `
            <div class="modal-image-container">
                <img src="${image.src}" alt="${image.alt}" class="modal-image">
                <div class="modal-caption">${image.title}</div>
            </div>
            <div class="modal-nav">
                <button class="modal-prev" aria-label="Image précédente">‹</button>
                <span class="modal-counter">${index + 1} / ${APP_STATE.galleryImages.length}</span>
                <button class="modal-next" aria-label="Image suivante">›</button>
            </div>
        `;
        
        // Afficher la modale
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        document.body.style.paddingRight = `${getScrollbarWidth()}px`;
        
        // Focus management
        if (closeModalBtn) closeModalBtn.focus();
        
        // Initialiser la navigation
        initModalNavigation();
        
        // Précharger les images adjacentes
        preloadAdjacentImages(index);
    }
    
    // Close modal function
    function closeModal() {
        APP_STATE.isModalOpen = false;
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        
        setTimeout(() => {
            modalContent.innerHTML = '';
            document.body.style.overflow = '';
            document.body.style.paddingRight = '';
            window.scrollTo(0, APP_STATE.scrollPosition);
        }, 300);
    }
    
    // Initialize modal navigation
    function initModalNavigation() {
        const prevBtn = modalContent.querySelector('.modal-prev');
        const nextBtn = modalContent.querySelector('.modal-next');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', showPrevImage);
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', showNextImage);
        }
        
        // Touch gestures for mobile
        let touchStartX = 0;
        modalContent.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        modalContent.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            
            if (Math.abs(diff) > 50) { // Seuil de swipe
                if (diff > 0) {
                    showNextImage();
                } else {
                    showPrevImage();
                }
            }
        });
    }
    
    function showNextImage() {
        APP_STATE.currentImageIndex = (APP_STATE.currentImageIndex + 1) % APP_STATE.galleryImages.length;
        openModal(APP_STATE.currentImageIndex);
    }
    
    function showPrevImage() {
        APP_STATE.currentImageIndex = (APP_STATE.currentImageIndex - 1 + APP_STATE.galleryImages.length) % APP_STATE.galleryImages.length;
        openModal(APP_STATE.currentImageIndex);
    }
    
    function preloadAdjacentImages(currentIndex) {
        const preloadIndices = [
            (currentIndex - 1 + APP_STATE.galleryImages.length) % APP_STATE.galleryImages.length,
            (currentIndex + 1) % APP_STATE.galleryImages.length
        ];
        
        preloadIndices.forEach(i => {
            const img = new Image();
            img.src = APP_STATE.galleryImages[i].src;
        });
    }
    
    // Close modal events
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!APP_STATE.isModalOpen) return;
        
        switch(e.key) {
            case 'Escape':
                closeModal();
                break;
            case 'ArrowLeft':
                showPrevImage();
                break;
            case 'ArrowRight':
                showNextImage();
                break;
        }
    });
}

// Get scrollbar width pour éviter le saut de contenu
function getScrollbarWidth() {
    return window.innerWidth - document.documentElement.clientWidth;
}

// ---------- Toast notification system amélioré ----------
function showToast(msg, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    
    const types = {
        success: { bg: 'var(--brand-teal)', icon: '✅' },
        error: { bg: '#dc3545', icon: '❌' },
        warning: { bg: '#ffc107', icon: '⚠️' },
        info: { bg: '#17a2b8', icon: 'ℹ️' }
    };
    
    const config = types[type] || types.success;
    
    toast.innerHTML = `
        <span class="toast-icon">${config.icon}</span>
        <span class="toast-message">${msg}</span>
    `;
    
    toast.style.background = config.bg;
    toast.classList.add('active');
    
    // Auto-remove after delay
    setTimeout(() => {
        toast.classList.remove('active');
    }, 4000);
}

// ---------- Contact form handling avancé ----------
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    // Validation en temps réel
    const inputs = contactForm.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
    });
    
    // Soumission du formulaire
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        if (!validateForm()) {
            showToast('Veuillez corriger les erreurs dans le formulaire.', 'error');
            return;
        }
        
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        const btn = this.querySelector('button[type="submit"]');
        const originalText = btn ? btn.innerHTML : 'Envoyer';
        
        if (btn) {
            btn.disabled = true;
            btn.innerHTML = `
                <span class="loading-spinner"></span>
                Envoi en cours...
            `;
        }
        
        try {
            const result = await Promise.race([
                submitFormData(data),
                new Promise((_, reject) => 
                    setTimeout(() => reject(new Error('Timeout')), CONFIG.api.timeout)
                )
            ]);
            
            showToast('Merci ! Votre demande a été envoyée. Nous vous contacterons sous 48h.');
            this.reset();
            trackFormSubmission('success');
            
        } catch (err) {
            console.error('Form submission error:', err);
            const errorMsg = err.message === 'Timeout' 
                ? 'Délai dépassé. Vérifiez votre connexion.'
                : 'Erreur lors de l\'envoi. Réessayez ou contactez-nous directement.';
            
            showToast(errorMsg, 'error');
            trackFormSubmission('error');
            
        } finally {
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = originalText;
            }
        }
    });
}

// Validation des champs
function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    const fieldName = field.name;
    
    clearFieldError(field);
    
    let isValid = true;
    let errorMessage = '';
    
    
    
    if (!isValid) {
        showFieldError(field, errorMessage);
    }
    
    return isValid;
}

function validateForm() {
    const form = document.getElementById('contactForm');
    if (!form) return true;
    const fields = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;
    
    fields.forEach(field => {
        if (!validateField({ target: field })) {
            isValid = false;
        }
    });
    
    return isValid;
}

function showFieldError(field, message) {
    field.classList.add('error');
    
    let errorElement = field.parentNode.querySelector('.field-error');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        field.parentNode.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
}

function clearFieldError(e) {
    const field = e.target || e;
    field.classList.remove('error');
    
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Simulation d'envoi de formulaire
async function submitFormData(data) {
    // Simuler un appel API
    await new Promise(resolve => setTimeout(resolve, CONFIG.api.simulateDelay));
    console.log('Form data submitted:', data);
    return { success: true, message: 'Message envoyé avec succès' };
}

// ---------- Scroll reveal animations avancées ----------
function initRevealAnimations() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.querySelectorAll('.reveal').forEach(el => {
            el.classList.add('reveal-visible');
        });
        return;
    }
    
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const delay = parseInt(el.getAttribute('data-reveal-delay') || 0, 10);
                
                setTimeout(() => {
                    el.classList.add('reveal-visible');
                    
                    if (el.classList.contains('process-step')) {
                        animateProcessStep(el);
                    }
                    if (el.classList.contains('testi-card')) {
                        animateTestimonial(el);
                    }
                }, delay);
                
                obs.unobserve(el);
            }
        });
    }, { 
        threshold: CONFIG.scrollThreshold,
        rootMargin: '0px 0px -50px 0px'
    });
    
    reveals.forEach(reveal => observer.observe(reveal));
}

function animateProcessStep(step) {
    const badge = step.querySelector('.step-badge');
    if (badge) {
        badge.style.transform = 'scale(0)';
        setTimeout(() => {
            badge.style.transition = 'transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            badge.style.transform = 'scale(1)';
        }, 100);
    }
}

function animateTestimonial(card) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px) rotateX(10deg)';
    
    setTimeout(() => {
        card.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) rotateX(0)';
    }, 200);
}

// ---------- Lazy loading avancé pour les images ----------
function initLazyLoading() {
    if ('loading' in HTMLImageElement.prototype) {
        document.querySelectorAll('img[loading="lazy"]').forEach(img => {
            img.loading = 'lazy';
        });
    } else {
        initLazyLoadFallback();
    }
}

function initLazyLoadFallback() {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => {
        img.dataset.src = img.src;
        img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjZmNmY1Ii8+PC9zdmc+';
        imageObserver.observe(img);
    });
}

// Map modal open/close
(function(){
  const openBtns = document.querySelectorAll('[data-open-map], [data-map-zoom-trigger]');
  const modal = document.getElementById('mapModal');
  const closeBtn = document.getElementById('mapModalClose');
  const iframe = document.getElementById('mapIframe');

  function openModal() {
    if (!modal) return;
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    // focus management
    (closeBtn || modal).focus();
    // lazy load iframe src if blank (so maps not loaded immediately)
    if (iframe && !iframe.dataset.loaded) {
      const src = iframe.getAttribute('src');
      if (src && src.includes('google')) {
        // already set — mark loaded
        iframe.dataset.loaded = '1';
      } else {
        // if src is data-src, swap it
        const dataSrc = iframe.dataset.src;
        if (dataSrc) { iframe.src = dataSrc; iframe.dataset.loaded = '1'; }
      }
    }
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    // return focus to the first open button
    if (openBtns && openBtns[0]) openBtns[0].focus();
  }

  openBtns.forEach(btn => btn.addEventListener('click', (e) => { e.preventDefault(); openModal(); }));
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  // close on backdrop click
  if (modal) modal.addEventListener('click', (e)=> { if (e.target === modal) closeModal(); });
  // close on ESC
  document.addEventListener('keydown', (e)=> { if (e.key === 'Escape' && modal.classList.contains('active')) closeModal(); });
})();

// ---------- Arrière-plan bois avancé ----------
function createAdvancedTreeRings() {
    const container = document.querySelector('.tree-rings-container');
    if (!container) return;
    
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    container.innerHTML = '';
    
    const ringCount = 6;
    const baseColors = [
        'rgba(139, 69, 19, 0.12)',
        'rgba(160, 82, 45, 0.09)',
        'rgba(205, 133, 63, 0.07)',
        'rgba(222, 184, 135, 0.05)',
        'rgba(210, 180, 140, 0.03)',
        'rgba(188, 143, 143, 0.02)'
    ];
    
    for (let i = 0; i < ringCount; i++) {
        const ring = document.createElement('div');
        const size = 15 + (i * 17);
        ring.className = 'tree-ring';
        ring.style.width = `${size}%`;
        ring.style.height = `${size}%`;
        ring.style.borderColor = baseColors[i];
        ring.style.boxShadow = `0 0 0 1px ${baseColors[i]}`;
        
        if (!prefersReducedMotion) {
            const duration = 8 + (i * 1.5);
            const delay = i * 0.8;
            ring.style.animation = `
                gentlePulse ${duration}s ease-in-out infinite alternate,
                gentleRotate ${duration * 3}s linear infinite
            `;
            ring.style.animationDelay = `${delay}s`;
        }
        
        container.appendChild(ring);
    }
    
    if (!prefersReducedMotion) {
        createFloatingParticles();
    }
}

function createFloatingParticles() {
    const background = document.getElementById('wood-background');
    if (!background) return;
    
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        const left = Math.random() * 100;
        const size = 2 + Math.random() * 4;
        const delay = Math.random() * 8;
        const duration = 15 + Math.random() * 10;
        
        particle.style.left = `${left}%`;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.opacity = (0.1 + Math.random() * 0.2).toString();
        
        background.appendChild(particle);
    }
}

// ---------- Smooth scrolling amélioré ----------
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerEl = document.getElementById('siteHeader');
                const headerHeight = headerEl ? headerEl.offsetHeight : 0;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                smoothScrollTo(targetPosition, 800);
            }
        });
    });
}

function smoothScrollTo(targetPosition, duration) {
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;
    
    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
    }
    
    function easeInOutQuad(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }
    
    requestAnimationFrame(animation);
}

// ---------- Observateurs de performance ----------
function initPerformanceObservers() {
    const activityEvents = ['mousemove', 'keydown', 'click', 'scroll'];
    let activityTimeout;
    
    const resetActivityTimer = () => {
        clearTimeout(activityTimeout);
        document.body.classList.remove('inactive');
        
        activityTimeout = setTimeout(() => {
            document.body.classList.add('inactive');
        }, 30000);
    };
    
    activityEvents.forEach(event => {
        document.addEventListener(event, resetActivityTimer, { passive: true });
    });
    
    resetActivityTimer();
}

// ---------- Chargement progressif des images lourdes ----------
function loadHeavyImages() {
    const heavyImages = document.querySelectorAll('img[data-src]');
    heavyImages.forEach(img => {
        const src = img.getAttribute('data-src');
        if (src) {
            const image = new Image();
            image.onload = () => {
                img.src = src;
                img.classList.add('loaded');
            };
            image.src = src;
        }
    });
}

// ---------- Utilitaires de débogage et analytics ----------
function trackFormSubmission(status) {
    console.log(`Form submission: ${status}`);
}

function logPerformance() {
    if ('performance' in window) {
        const navTiming = performance.getEntriesByType('navigation')[0];
        if (navTiming) {
            console.log('Performance:', {
                loadTime: navTiming.loadEventEnd - navTiming.navigationStart,
                domReady: navTiming.domContentLoadedEventEnd - navTiming.navigationStart
            });
        }
    }
}

// ---------- Debounce amélioré ----------
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            timeout = null;
            if (!immediate) func(...args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func(...args);
    };
}

// ---------- Gestion des erreurs globales ----------
window.addEventListener('error', (e) => {
    console.error('Erreur globale:', e.error);
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('Promesse rejetée non gérée:', e.reason);
});

// ---------- Service Worker registration (commenté pour l'instant) ----------
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered'))
        //     .catch(err => console.log('SW registration failed'));
    });
}

// ---------- Export pour usage externe si nécessaire ----------
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        showToast,
        validateForm,
        smoothScrollTo
    };
}

// Function to initialize the "View Larger Map" button
function initMapButton() {
    // Find the button on the page. It uses the data attribute from your HTML.
    const mapButton = document.querySelector('[data-map-zoom-trigger]');

    // Define your Google Maps URL here (use the one you created in Step 1).
    // Important: Paste your complete, URL-encoded address here.
    const mapsUrl = 'https://www.google.com/maps/place/Mernache+Meubles/@36.7424,5.0442968,15.91z/data=!4m14!1m7!3m6!1s0x128d338afd5d0f19:0x3a330f3999f785ff!2sMernache+Meubles!8m2!3d36.742767!4d5.0469143!16s%2Fg%2F11tmwbyvdy!3m5!1s0x128d338afd5d0f19:0x3a330f3999f785ff!8m2!3d36.742767!4d5.0469143!16s%2Fg%2F11tmwbyvdy?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D';

    if (mapButton) {
        mapButton.addEventListener('click', function() {
            // Opens the Google Maps URL in a new tab
            window.open(mapsUrl, '_blank', 'noopener,noreferrer');
        });
    }
}

// Don't forget to call this function when the page loads.
// Add it to your existing DOMContentLoaded event listener.
// Example:
// document.addEventListener('DOMContentLoaded', function() {
//     initMapButton();
//     // ... your other init functions
// });
