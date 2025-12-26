// historique.js - Version optimisée pour la performance

document.addEventListener('DOMContentLoaded', function() {
  console.time('Page Load Time');
  
  // Initialisations prioritaires (visible immédiatement)
  initMobileNav();
  initHeaderScroll();
  initBackToTop();
  updateCurrentYear();
  
  // Attendre que la page soit stable avant les animations
  if (document.readyState === 'complete') {
    loadNonCriticalContent();
  } else {
    window.addEventListener('load', loadNonCriticalContent);
  }
  
  // Optimiser le scroll pour les mobiles
  optimizeScrollPerformance();
});

// ============================================
// FONCTIONS PRIORITAIRES (visibles immédiatement)
// ============================================

// Navigation mobile
function initMobileNav() {
  const hamburger = document.getElementById('hamb');
  const mainNav = document.getElementById('mainNav');
  
  if (!hamburger || !mainNav) return;
  
  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    mainNav.classList.toggle('show');
    hamburger.classList.toggle('open');
    document.body.classList.toggle('menu-open');
  });
  
  // Fermer le menu en cliquant sur un lien
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('show');
      hamburger.classList.remove('open');
      document.body.classList.remove('menu-open');
    });
  });
  
  // Fermer le menu en cliquant à l'extérieur
  document.addEventListener('click', (e) => {
    if (!mainNav.contains(e.target) && !hamburger.contains(e.target)) {
      mainNav.classList.remove('show');
      hamburger.classList.remove('open');
      document.body.classList.remove('menu-open');
    }
  });
}

// Effet de scroll sur le header
function initHeaderScroll() {
  const header = document.getElementById('siteHeader');
  if (!header) return;
  
  let ticking = false;
  let lastScroll = 0;
  
  const updateHeader = () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
      header.classList.add('scrolled');
      
      // Cacher le header uniquement en scroll vers le bas
      if (currentScroll > lastScroll && currentScroll > 100) {
        header.classList.add('header-hidden');
      } else {
        header.classList.remove('header-hidden');
      }
    } else {
      header.classList.remove('scrolled', 'header-hidden');
    }
    
    lastScroll = currentScroll;
    ticking = false;
  };
  
  // Utiliser requestAnimationFrame pour des performances optimales
  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(updateHeader);
      ticking = true;
    }
  };
  
  window.addEventListener('scroll', onScroll, { passive: true });
}

// Bouton retour en haut
function initBackToTop() {
  const backToTop = document.querySelector('.back-to-top');
  if (!backToTop) return;
  
  const checkScroll = () => {
    if (window.pageYOffset > 300) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  };
  
  window.addEventListener('scroll', checkScroll, { passive: true });
  checkScroll(); // Vérifier immédiatement
  
  backToTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Mettre à jour l'année dans le footer
function updateCurrentYear() {
  const yearElement = document.getElementById('currentYear');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

// ============================================
// CONTENU NON-CRITIQUE (chargé après le visible)
// ============================================

function loadNonCriticalContent() {
  console.timeEnd('Page Load Time');
  
  // Initialiser les animations de scroll
  initScrollAnimations();
  
  // Créer les cernes d'arbres (léger, donc on peut le faire tôt)
  createTreeRings();
  
  // Lazy load des images et attendre qu'elles soient chargées
  lazyLoadImages().then(() => {
    // Animer les éléments seulement après que les images soient chargées
    animateTimelineYears();
    animateStats();
    initParallax();
  }).catch(error => {
    console.log('Erreur de chargement des images:', error);
    // Continuer même si certaines images échouent
    animateTimelineYears();
    animateStats();
    initParallax();
  });
}

// ============================================
// ANIMATIONS ET EFFETS
// ============================================

// Animation au scroll avec Intersection Observer
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;
  
  const observerOptions = {
    root: null,
    rootMargin: '50px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const element = entry.target;
        const delay = parseInt(element.getAttribute('data-reveal-delay') || 0);
        
        setTimeout(() => {
          element.classList.add('reveal-visible');
          // Arrêter d'observer une fois révélé pour économiser des ressources
          observer.unobserve(element);
        }, delay);
      }
    });
  }, observerOptions);
  
  revealElements.forEach(element => {
    observer.observe(element);
  });
}

// Création des cernes d'arbres (optimisé)
function createTreeRings() {
  const treeRingsContainer = document.querySelector('.tree-rings-container');
  if (!treeRingsContainer) return;
  
  // Ne créer les cernes que sur les grands écrans
  if (window.innerWidth < 768) return;
  
  // Créer moins de cernes pour les performances
  const ringCount = window.innerWidth < 1024 ? 4 : 6;
  
  // Utiliser DocumentFragment pour minimiser les reflows
  const fragment = document.createDocumentFragment();
  
  for (let i = 0; i < ringCount; i++) {
    const ring = document.createElement('div');
    ring.className = 'tree-ring';
    const size = 100 + (i * 120);
    const opacity = 0.02 + (i * 0.02);
    const delay = i * 4;
    
    ring.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      opacity: ${opacity};
      animation-delay: ${delay}s;
    `;
    
    fragment.appendChild(ring);
  }
  
  treeRingsContainer.appendChild(fragment);
}

// Animation des années de la timeline
function animateTimelineYears() {
  const timelineYears = document.querySelectorAll('.timeline-year');
  if (!timelineYears.length) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        const year = entry.target;
        
        // Animer avec un délai basé sur l'index
        setTimeout(() => {
          year.style.transition = 'transform 0.4s ease';
          year.style.transform = 'scale(1.3)';
          
          setTimeout(() => {
            year.style.transform = 'scale(1)';
          }, 400);
          
          observer.unobserve(year);
        }, index * 200);
      }
    });
  }, { threshold: 0.5 });
  
  timelineYears.forEach(year => observer.observe(year));
}

// Animation des statistiques avec compteur
function animateStats() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const stat = entry.target;
        const originalText = stat.textContent;
        const hasPlus = originalText.includes('+');
        const hasPercent = originalText.includes('%');
        const target = parseInt(originalText.replace('+', '').replace('%', ''));
        
        animateCounter(stat, target, hasPlus, hasPercent);
        observer.unobserve(stat);
      }
    });
  }, { threshold: 0.5, rootMargin: '0px 0px 50px 0px' });
  
  statNumbers.forEach(stat => observer.observe(stat));
}

// Fonction utilitaire pour animer un compteur
function animateCounter(element, target, hasPlus, hasPercent) {
  const duration = 1500; // 1.5 secondes
  const steps = 60; // 60 étapes pour ~60fps
  const stepValue = target / steps;
  const stepTime = duration / steps;
  let current = 0;
  let step = 0;
  
  const timer = setInterval(() => {
    step++;
    current = Math.min(target, step * stepValue);
    
    if (hasPlus) {
      element.textContent = Math.floor(current) + '+';
    } else if (hasPercent) {
      element.textContent = Math.floor(current) + '%';
    } else {
      element.textContent = Math.floor(current);
    }
    
    if (step >= steps) {
      clearInterval(timer);
    }
  }, stepTime);
}

// Effet parallaxe léger
function initParallax() {
  const heroDecoration = document.querySelector('.hero-decoration');
  if (!heroDecoration || window.innerWidth < 768) return;
  
  let ticking = false;
  let animationId = null;
  
  const updateParallax = () => {
    const scrolled = window.pageYOffset;
    // Effet très léger pour la performance
    const rate = scrolled * 0.15;
    
    // Utiliser transform3d pour l'accélération GPU
    heroDecoration.style.transform = `translate3d(0, ${rate}px, 0)`;
    ticking = false;
  };
  
  const onScroll = () => {
    if (!ticking) {
      // Utiliser requestAnimationFrame pour des animations fluides
      animationId = requestAnimationFrame(updateParallax);
      ticking = true;
    }
  };
  
  window.addEventListener('scroll', onScroll, { passive: true });
  
  // Nettoyer l'animation frame quand on n'en a plus besoin
  window.addEventListener('beforeunload', () => {
    if (animationId) {
      cancelAnimationFrame(animationId);
    }
  });
}

// ============================================
// OPTIMISATIONS DE PERFORMANCE
// ============================================

// Lazy loading des images
function lazyLoadImages() {
  return new Promise((resolve) => {
    const images = document.querySelectorAll('img[loading="lazy"]');
    if (!images.length) {
      resolve();
      return;
    }
    
    let loadedCount = 0;
    const totalImages = images.length;
    
    // Vérifier si les images sont déjà chargées
    images.forEach(img => {
      if (img.complete) {
        loadedCount++;
        checkComplete();
      } else {
        img.addEventListener('load', () => {
          loadedCount++;
          checkComplete();
        });
        img.addEventListener('error', () => {
          loadedCount++;
          checkComplete();
        });
      }
    });
    
    function checkComplete() {
      if (loadedCount >= totalImages) {
        resolve();
      }
    }
    
    // Timeout de sécurité
    setTimeout(resolve, 3000);
  });
}

// Optimiser la performance du scroll
function optimizeScrollPerformance() {
  // Désactiver les animations si l'utilisateur préfère les réduire
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('reduce-motion');
  }
  
  // Optimiser les événements de scroll
  let lastKnownScrollPosition = 0;
  let ticking = false;
  
  const doSomething = () => {
    // Code optionnel pour les effets de scroll avancés
    ticking = false;
  };
  
  window.addEventListener('scroll', () => {
    lastKnownScrollPosition = window.scrollY;
    
    if (!ticking) {
      window.requestAnimationFrame(() => {
        doSomething();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

// ============================================
// GESTION DES RESSOURCES
// ============================================

// Nettoyage des event listeners
window.addEventListener('beforeunload', () => {
  // Cleanup si nécessaire
  const observers = [];
  // Supprimer tous les IntersectionObservers créés
  // (dans un vrai projet, vous garderiez une référence)
});

// Recalcul des éléments sur le resize
let resizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    // Recréer les cernes si nécessaire
    const treeRingsContainer = document.querySelector('.tree-rings-container');
    if (treeRingsContainer && treeRingsContainer.children.length === 0 && window.innerWidth >= 768) {
      createTreeRings();
    }
  }, 250);
});

// ============================================
// FALLBACKS ET POLYFILLS
// ============================================

// Polyfill pour requestAnimationFrame
(function() {
  let lastTime = 0;
  const vendors = ['ms', 'moz', 'webkit', 'o'];
  
  for (let x = 0; x < vendors.length && !window.requestAnimationFrame; ++x) {
    window.requestAnimationFrame = window[vendors[x] + 'RequestAnimationFrame'];
    window.cancelAnimationFrame = window[vendors[x] + 'CancelAnimationFrame'] || 
                                  window[vendors[x] + 'CancelRequestAnimationFrame'];
  }
  
  if (!window.requestAnimationFrame) {
    window.requestAnimationFrame = function(callback) {
      const currTime = new Date().getTime();
      const timeToCall = Math.max(0, 16 - (currTime - lastTime));
      const id = window.setTimeout(() => {
        callback(currTime + timeToCall);
      }, timeToCall);
      lastTime = currTime + timeToCall;
      return id;
    };
  }
  
  if (!window.cancelAnimationFrame) {
    window.cancelAnimationFrame = function(id) {
      clearTimeout(id);
    };
  }
})();

// Initialisation finale
setTimeout(() => {
  // Vérifier que tout est chargé
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      console.log('Polices chargées');
    });
  }
}, 1000);

// Export pour les tests (optionnel)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    initMobileNav,
    initHeaderScroll,
    initBackToTop,
    updateCurrentYear,
    initScrollAnimations,
    createTreeRings,
    animateTimelineYears,
    animateStats,
    initParallax,
    lazyLoadImages,
    optimizeScrollPerformance
  };
}