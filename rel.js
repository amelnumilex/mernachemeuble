// Configuration admin (mot de passe simple - à changer pour la production)
const ADMIN_CONFIG = {
  password: "Mernache2024", // Mot de passe simple pour le gérant
  sessionKey: "admin_logged_in_mernache"
};

// Données des projets (simulées - normalement viendraient d'une base de données)
const ALL_PROJECTS = [
  // Projets initiaux (déjà visibles)
  {
    id: 1,
    title: "Salon Moderne",
    category: "salon",
    description: "Salon contemporain avec meuble TV intégré",
    excerpt: "Meuble TV intégré avec rangements optimisés et finition laquée.",
    image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?q=80&w=1200&auto=format&fit=crop",
    location: "Béjaïa Centre",
    year: "2024"
  },
  {
    id: 2,
    title: "Cuisine Intégrée",
    category: "cuisine",
    description: "Cuisine sur-mesure avec plan quartz",
    excerpt: "Plan de travail en quartz et rangements intelligents.",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop",
    location: "Sidi Aïch",
    year: "2023"
  },
  {
    id: 3,
    title: "Dressing Optimisé",
    category: "dressing",
    description: "Dressing sur-mesure avec portes coulissantes",
    excerpt: "Exploitation maximale de l'espace avec portes coulissantes.",
    image: "im4.jpg",
    location: "El Kseur",
    year: "2024"
  },
  {
    id: 4,
    title: "Meuble TV Design",
    category: "salon",
    description: "Meuble TV sur-mesure design",
    excerpt: "Design minimaliste avec éclairage LED intégré.",
    image: "im3.jpg",
    location: "Béjaïa",
    year: "2023"
  },
  {
    id: 5,
    title: "Chambre Complète",
    category: "chambre",
    description: "Chambre parentale avec rangements intégrés",
    excerpt: "Tête de lit sur-mesure et rangements intégrés.",
    image: "im.jpg",
    location: "Béjaïa",
    year: "2024"
  },
  {
    id: 6,
    title: "Bureau Professionnel",
    category: "bureau",
    description: "Bureau sur-mesure ergonomique",
    excerpt: "Espace de travail organisé avec rangements intégrés.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1200&auto=format&fit=crop",
    location: "Béjaïa",
    year: "2023"
  },
  {
    id: 7,
    title: "Chambre Ludique",
    category: "enfant",
    description: "Chambre d'enfant avec lit superposé",
    excerpt: "Lit superposé avec bureau intégré et rangements colorés.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1200&auto=format&fit=crop",
    location: "Béjaïa",
    year: "2024"
  },
  {
    id: 8,
    title: "Cuisine Moderne",
    category: "cuisine",
    description: "Cuisine avec îlot central",
    excerpt: "Îlot central avec espace repas et rangements optimisés.",
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=1200&auto=format&fit=crop",
    location: "Béjaïa",
    year: "2024"
  },
  // Projets supplémentaires (seulement chargés par le gérant)
  {
    id: 9,
    title: "Dressing Elégant",
    category: "dressing",
    description: "Dressing sur-mesure en bois massif",
    excerpt: "Dressing en chêne massif avec miroirs intégrés et éclairage LED.",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop",
    location: "Béjaïa",
    year: "2024"
  },
  {
    id: 10,
    title: "Bibliothèque Murale",
    category: "salon",
    description: "Bibliothèque intégrée du sol au plafond",
    excerpt: "Bibliothèque sur-mesure avec échelles coulissantes et éclairage.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1200&auto=format&fit=crop",
    location: "Sidi Aïch",
    year: "2023"
  },
  {
    id: 11,
    title: "Cuisine Professionnelle",
    category: "cuisine",
    description: "Cuisine de chef avec rangements spécifiques",
    excerpt: "Cuisine équipée pour professionnel avec espaces de rangement spécialisés.",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=1200&auto=format&fit=crop",
    location: "Béjaïa Centre",
    year: "2024"
  },
  {
    id: 12,
    title: "Bureau Directeur",
    category: "bureau",
    description: "Bureau de direction sur-mesure",
    excerpt: "Bureau imposant en bois massif avec rangements sécurisés.",
    image: "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?q=80&w=1200&auto=format&fit=crop",
    location: "El Kseur",
    year: "2023"
  },
  {
    id: 13,
    title: "Chambre d'Ado",
    category: "enfant",
    description: "Chambre adolescent avec espace étude",
    excerpt: "Chambre modulable avec bureau, rangements et espace détente.",
    image: "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?q=80&w=1200&auto=format&fit=crop",
    location: "Béjaïa",
    year: "2024"
  },
  {
    id: 14,
    title: "Salle de Bain",
    category: "autre",
    description: "Meuble vasque sur-mesure",
    excerpt: "Meuble de salle de bain avec vasque intégrée et rangements étanches.",
    image: "https://images.unsplash.com/photo-1584622781564-5a19f9c1271b?q=80&w=1200&auto=format&fit=crop",
    location: "Béjaïa",
    year: "2024"
  },
  {
    id: 15,
    title: "Entrée Optimisée",
    category: "autre",
    description: "Meuble d'entrée sur-mesure",
    excerpt: "Meuble d'entrée avec porte-manteaux, rangement chaussures et miroir.",
    image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?q=80&w=1200&auto=format&fit=crop",
    location: "Sidi Aïch",
    year: "2023"
  },
  {
    id: 16,
    title: "Bar sur-mesure",
    category: "autre",
    description: "Bar intégré pour salon",
    excerpt: "Bar avec éclairage LED, réfrigérateur intégré et rangements verres.",
    image: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?q=80&w=1200&auto=format&fit=crop",
    location: "Béjaïa Centre",
    year: "2024"
  }
];

// État de l'application
let currentProjects = ALL_PROJECTS.slice(0, 8); // 8 premiers projets initialement
let adminLoggedIn = false;

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
  // Initialiser les animations des statistiques
  initStatsCounter();
  
  // Initialiser les filtres
  initFilters();
  
  // Charger les projets initiaux
  loadProjects();
  
  // Initialiser le système admin
  initAdminSystem();
  
  // Initialiser le modal des projets
  initProjectModal();
  
  // Navigation mobile
  initMobileNav();
  
  // Header scroll effect
  initHeaderScroll();
  
  // Animation des éléments au scroll
  initScrollAnimations();
  
  // Mise à jour de l'année dans le footer
  document.getElementById('currentYear').textContent = new Date().getFullYear();
  
  // Création des cernes d'arbres
  createTreeRings();
});

// ============================================
// FONCTIONS ADMIN
// ============================================

function initAdminSystem() {
  // Vérifier si l'admin est déjà connecté
  const savedSession = localStorage.getItem(ADMIN_CONFIG.sessionKey);
  if (savedSession === ADMIN_CONFIG.password) {
    adminLoggedIn = true;
    showAdminZone();
  }
  
  // Gérer le clic sur le lien d'accès admin
  const adminLink = document.getElementById('showAdminAccess');
  if (adminLink) {
    adminLink.addEventListener('click', function(e) {
      e.preventDefault();
      showAdminLoginModal();
    });
  }
  
  // Gérer la déconnexion admin
  const logoutBtn = document.getElementById('logoutAdmin');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
      logoutAdmin();
    });
  }
}

function showAdminLoginModal() {
  // Créer la modale de connexion si elle n'existe pas
  if (!document.getElementById('adminLoginModal')) {
    const modalHTML = `
      <div id="adminLoginModal" class="admin-login-modal">
        <div class="admin-login-box">
          <button class="close-admin-modal" aria-label="Fermer">✕</button>
          <h3>Accès Administrateur</h3>
          <p>Entrez le mot de passe pour accéder aux fonctionnalités avancées</p>
          <form id="adminLoginForm" class="admin-login-form">
            <input type="password" id="adminPasswordInput" placeholder="Mot de passe administrateur" required>
            <button type="submit">
              <i class="fas fa-sign-in-alt"></i>
              Se connecter
            </button>
          </form>
          <div id="adminError" class="admin-error"></div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Ajouter les écouteurs d'événements
    const modal = document.getElementById('adminLoginModal');
    const form = document.getElementById('adminLoginForm');
    const closeBtn = modal.querySelector('.close-admin-modal');
    const passwordInput = document.getElementById('adminPasswordInput');
    
    // Fermer la modale
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });
    
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
    
    // Gérer la soumission du formulaire
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const password = passwordInput.value;
      
      if (password === ADMIN_CONFIG.password) {
        // Connexion réussie
        adminLoggedIn = true;
        localStorage.setItem(ADMIN_CONFIG.sessionKey, password);
        modal.classList.remove('active');
        showAdminZone();
        showToast('Accès administrateur activé', 'success');
      } else {
        // Mot de passe incorrect
        const errorDiv = document.getElementById('adminError');
        errorDiv.textContent = 'Mot de passe incorrect';
        errorDiv.classList.add('show');
        passwordInput.style.borderColor = '#dc3545';
        
        setTimeout(() => {
          errorDiv.classList.remove('show');
          passwordInput.style.borderColor = '';
        }, 3000);
      }
    });
  }
  
  // Afficher la modale
  const modal = document.getElementById('adminLoginModal');
  modal.classList.add('active');
}

function showAdminZone() {
  const adminZone = document.getElementById('adminZone');
  const adminAccessLink = document.getElementById('adminAccessLink');
  
  if (adminZone) {
    adminZone.style.display = 'block';
    
    // Initialiser le bouton "Charger plus"
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener('click', loadMoreProjects);
    }
  }
  
  if (adminAccessLink) {
    adminAccessLink.style.display = 'none';
  }
}

function hideAdminZone() {
  const adminZone = document.getElementById('adminZone');
  const adminAccessLink = document.getElementById('adminAccessLink');
  
  if (adminZone) {
    adminZone.style.display = 'none';
  }
  
  if (adminAccessLink) {
    adminAccessLink.style.display = 'block';
  }
}

function logoutAdmin() {
  adminLoggedIn = false;
  localStorage.removeItem(ADMIN_CONFIG.sessionKey);
  hideAdminZone();
  showToast('Déconnexion admin réussie', 'info');
}

function loadMoreProjects() {
  if (!adminLoggedIn) return;
  
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const grid = document.getElementById('projectsGrid');
  
  // Simuler un chargement
  loadMoreBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Chargement...';
  loadMoreBtn.disabled = true;
  
  setTimeout(() => {
    // Ajouter les 4 projets suivants
    const startIndex = currentProjects.length;
    const nextProjects = ALL_PROJECTS.slice(startIndex, startIndex + 4);
    
    if (nextProjects.length === 0) {
      loadMoreBtn.innerHTML = '<i class="fas fa-check"></i> Tous les projets chargés';
      loadMoreBtn.disabled = true;
      return;
    }
    
    // Ajouter les nouveaux projets à l'affichage
    nextProjects.forEach((project, index) => {
      const delay = 0.1 * index;
      const cardHTML = createProjectCard(project, delay);
      grid.insertAdjacentHTML('beforeend', cardHTML);
      currentProjects.push(project);
    });
    
    // Réinitialiser le bouton
    loadMoreBtn.innerHTML = '<i class="fas fa-plus-circle"></i> Charger plus de projets';
    loadMoreBtn.disabled = false;
    
    // Réappliquer les filtres si nécessaire
    applyCurrentFilter();
    
    // Réinitialiser les écouteurs d'événements
    initProjectCards();
    
    showToast(`${nextProjects.length} nouveaux projets chargés`, 'success');
    
    // Si tous les projets sont chargés, désactiver le bouton
    if (currentProjects.length >= ALL_PROJECTS.length) {
      loadMoreBtn.innerHTML = '<i class="fas fa-check-circle"></i> Tous les projets affichés';
      loadMoreBtn.disabled = true;
    }
  }, 1500);
}

// ============================================
// FONCTIONS DE PROJETS
// ============================================

function createProjectCard(project, delay = 0) {
  const categoryIcons = {
    'salon': 'fas fa-couch',
    'cuisine': 'fas fa-utensils',
    'chambre': 'fas fa-bed',
    'dressing': 'fas fa-tshirt',
    'bureau': 'fas fa-desktop',
    'enfant': 'fas fa-child',
    'autre': 'fas fa-th-large'
  };
  
  const icon = categoryIcons[project.category] || 'fas fa-th-large';
  
  return `
    <article class="project-card animate-scale-in ${project.category} loaded-project" data-delay="${delay}">
      <div class="project-image">
        <img src="${project.image}" 
             alt="${project.title}" 
             loading="lazy"
             onerror="this.src='https://images.unsplash.com/photo-1540574163026-643ea20ade25?q=80&w=800&auto=format&fit=crop'">
        <div class="project-overlay">
          <div class="overlay-content">
            <h3 class="project-title">${project.title}</h3>
            <p class="project-desc">${project.location} • ${project.year}</p>
            <button class="view-project-btn" data-project="${project.id}">
              <i class="fas fa-expand"></i> Voir détails
            </button>
          </div>
        </div>
      </div>
      <div class="project-info">
        <span class="project-category">
          <i class="${icon}"></i> 
          ${project.category.charAt(0).toUpperCase() + project.category.slice(1)}
        </span>
        <h3 class="project-title">${project.title}</h3>
        <p class="project-excerpt">${project.excerpt}</p>
      </div>
    </article>
  `;
}

function loadProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  
  grid.innerHTML = '';
  
  currentProjects.forEach((project, index) => {
    const delay = (index * 0.1) % 0.8;
    const cardHTML = createProjectCard(project, delay);
    grid.insertAdjacentHTML('beforeend', cardHTML);
  });
  
  // Initialiser les cartes de projet
  initProjectCards();
}

function initProjectCards() {
  const projectCards = document.querySelectorAll('.project-card');
  
  projectCards.forEach(card => {
    card.classList.add('visible');
  });
}

// ============================================
// FONCTIONS DE FILTRAGE
// ============================================

function initFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  
  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      // Retirer la classe active de tous les boutons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      // Ajouter la classe active au bouton cliqué
      this.classList.add('active');
      
      const filter = this.getAttribute('data-filter');
      applyFilter(filter);
    });
  });
}

function applyFilter(filter) {
  const projectCards = document.querySelectorAll('.project-card');
  
  projectCards.forEach(card => {
    if (filter === 'all' || card.classList.contains(filter)) {
      card.style.display = 'block';
      setTimeout(() => {
        card.classList.add('visible');
      }, 100);
    } else {
      card.classList.remove('visible');
      setTimeout(() => {
        card.style.display = 'none';
      }, 300);
    }
  });
}

function applyCurrentFilter() {
  const activeFilter = document.querySelector('.filter-btn.active');
  if (activeFilter) {
    const filter = activeFilter.getAttribute('data-filter');
    applyFilter(filter);
  }
}

// ============================================
// MODAL DES PROJETS
// ============================================
// rel.js - Modifiez la fonction de chargement des images :

// Charger les images depuis le localStorage
function loadGalleryImages() {
    try {
        // Charger depuis le localStorage admin
        const saved = localStorage.getItem('mernache_gallery_data');
        const images = saved ? JSON.parse(saved) : [];
        
        // Filtrer seulement les images visibles
        const visibleImages = images.filter(img => img.visible);
        
        const grid = document.getElementById('projectsGrid');
        if (!grid) return;
        
        grid.innerHTML = '';
        
        // Catégories avec icônes
        const categoryIcons = {
            'salon': 'fas fa-couch',
            'cuisine': 'fas fa-utensils',
            'chambre': 'fas fa-bed',
            'dressing': 'fas fa-tshirt',
            'bureau': 'fas fa-desktop',
            'enfant': 'fas fa-child',
            'autre': 'fas fa-th-large'
        };
        
        // Afficher toutes les images visibles
        visibleImages.forEach((image, index) => {
            const delay = (index * 0.1) % 0.8;
            const card = document.createElement('article');
            card.className = `project-card animate-scale-in ${image.category}`;
            card.style.animationDelay = `${delay}s`;
            card.innerHTML = `
                <div class="project-image">
                    <img src="${image.url}" 
                         alt="${image.title}" 
                         loading="lazy"
                         onerror="this.src='https://images.unsplash.com/photo-1540574163026-643ea20ade25?q=80&w=800&auto=format&fit=crop'">
                    <div class="project-overlay">
                        <div class="overlay-content">
                            <h3 class="project-title">${image.title}</h3>
                            <p class="project-desc">${image.location} • ${image.year}</p>
                            <button class="view-project-btn" data-project="${image.id}">
                                <i class="fas fa-expand"></i> Voir détails
                            </button>
                        </div>
                    </div>
                </div>
                <div class="project-info">
                    <span class="project-category">
                        <i class="${categoryIcons[image.category] || 'fas fa-th-large'}"></i> 
                        ${image.category.charAt(0).toUpperCase() + image.category.slice(1)}
                    </span>
                    <h3 class="project-title">${image.title}</h3>
                    <p class="project-excerpt">${image.description}</p>
                </div>
            `;
            grid.appendChild(card);
        });
        
        // Si aucune image n'existe, charger les images par défaut
        if (visibleImages.length === 0) {
            loadDefaultImages();
        }
        
        // Réinitialiser les écouteurs d'événements
        setTimeout(initProjectCards, 500);
        
    } catch (error) {
        console.error('Erreur chargement images:', error);
        // Fallback vers les images statiques
        loadDefaultImages();
    }
}

// Fonction pour mettre à jour la galerie (appelée par admin.js)
window.updateRealisationsGallery = function(images) {
    // Filtrer seulement les images visibles
    const visibleImages = images.filter(img => img.visible);
    
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    // Afficher les images visibles
    visibleImages.forEach((image, index) => {
        const delay = (index * 0.1) % 0.8;
        const card = document.createElement('article');
        card.className = `project-card animate-scale-in ${image.category}`;
        card.style.animationDelay = `${delay}s`;
        card.innerHTML = `
            <div class="project-image">
                <img src="${image.url}" 
                     alt="${image.title}" 
                     loading="lazy"
                     onerror="this.src='https://images.unsplash.com/photo-1540574163026-643ea20ade25?q=80&w=800&auto=format&fit=crop'">
                <div class="project-overlay">
                    <div class="overlay-content">
                        <h3 class="project-title">${image.title}</h3>
                        <p class="project-desc">${image.location} • ${image.year}</p>
                        <button class="view-project-btn" data-project="${image.id}">
                            <i class="fas fa-expand"></i> Voir détails
                        </button>
                    </div>
                </div>
            </div>
            <div class="project-info">
                <span class="project-category">
                    <i class="fas fa-${image.category}"></i> 
                    ${image.category.charAt(0).toUpperCase() + image.category.slice(1)}
                </span>
                <h3 class="project-title">${image.title}</h3>
                <p class="project-excerpt">${image.description}</p>
            </div>
        `;
        grid.appendChild(card);
    });
    
    // Réinitialiser les écouteurs d'événements
    setTimeout(initProjectCards, 500);
};
function initProjectModal() {
  const modal = document.getElementById('projectModal');
  const closeModal = document.getElementById('closeModal');
  
  if (closeModal) {
    closeModal.addEventListener('click', () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    });
  }
  
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }
  
  // Gérer l'ouverture des modales des projets
  document.addEventListener('click', function(e) {
    if (e.target.closest('.view-project-btn')) {
      const btn = e.target.closest('.view-project-btn');
      const projectId = btn.getAttribute('data-project');
      const project = ALL_PROJECTS.find(p => p.id == projectId);
      
      if (project) {
        showProjectModal(project);
      }
    }
  });
}

function showProjectModal(project) {
  const modal = document.getElementById('projectModal');
  const modalContent = document.getElementById('modalContent');
  
  if (!modal || !modalContent) return;
  
  const modalHTML = `
    <div class="project-detail">
      <div class="detail-image">
        <img src="${project.image}" alt="${project.title}" loading="lazy">
      </div>
      <div class="detail-content">
        <span class="detail-category">${project.category.charAt(0).toUpperCase() + project.category.slice(1)}</span>
        <h2 class="detail-title">${project.title}</h2>
        <p class="detail-description">${project.description}</p>
        <div class="detail-meta">
          <div class="meta-item">
            <i class="fas fa-map-marker-alt"></i>
            <span>${project.location}</span>
          </div>
          <div class="meta-item">
            <i class="fas fa-calendar-alt"></i>
            <span>${project.year}</span>
          </div>
        </div>
        <p class="detail-full">${project.excerpt}</p>
        <div class="detail-actions">
          <a href="index.html#contact" class="cta cta-primary">
            <i class="fas fa-calendar-check"></i> Demander un projet similaire
          </a>
        </div>
      </div>
    </div>
  `;
  
  modalContent.innerHTML = modalHTML;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

// ============================================
// ANIMATIONS ET UTILITAIRES
// ============================================

function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  
  statNumbers.forEach(stat => {
    const target = parseInt(stat.getAttribute('data-count'));
    const increment = target / 100;
    let current = 0;
    
    const updateNumber = () => {
      current += increment;
      if (current < target) {
        stat.textContent = Math.floor(current);
        requestAnimationFrame(updateNumber);
      } else {
        stat.textContent = target;
      }
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(updateNumber, 500);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    observer.observe(stat);
  });
}

function initMobileNav() {
  const hamburger = document.getElementById('hamb');
  const mainNav = document.getElementById('mainNav');
  
  if (hamburger && mainNav) {
    hamburger.addEventListener('click', () => {
      mainNav.classList.toggle('show');
      hamburger.classList.toggle('open');
    });
  }
  
  // Fermer le menu mobile en cliquant sur un lien
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (mainNav) mainNav.classList.remove('show');
      if (hamburger) hamburger.classList.remove('open');
    });
  });
}

function initHeaderScroll() {
  const header = document.getElementById('siteHeader');
  let lastScroll = 0;
  
  if (!header) return;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
      header.classList.add('scrolled');
      
      if (currentScroll > lastScroll && currentScroll > 200) {
        header.classList.add('hidden');
      } else {
        header.classList.remove('hidden');
      }
    } else {
      header.classList.remove('scrolled');
      header.classList.remove('hidden');
    }
    
    lastScroll = currentScroll;
  });
}

function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.animate-slide-up, .animate-slide-right, .animate-slide-left, .animate-fade-in, .animate-scale-in, .animate-pop');
  
  const revealOnScroll = () => {
    revealElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      
      if (elementTop < windowHeight - 100) {
        const delay = element.getAttribute('data-delay') || 0;
        setTimeout(() => {
          element.style.animationDelay = delay + 's';
        }, delay * 1000);
      }
    });
  };
  
  window.addEventListener('scroll', revealOnScroll);
  window.addEventListener('load', revealOnScroll);
}

function createTreeRings() {
  const treeRingsContainer = document.querySelector('.tree-rings-container');
  if (treeRingsContainer) {
    for (let i = 0; i < 8; i++) {
      const ring = document.createElement('div');
      ring.className = 'tree-ring';
      const size = 200 + (i * 100);
      ring.style.width = `${size}px`;
      ring.style.height = `${size}px`;
      ring.style.opacity = 0.05 + (i * 0.01);
      ring.style.animationDelay = `${i * 2}s`;
      treeRingsContainer.appendChild(ring);
    }
  }
}

// Fonction pour afficher les toasts
window.showToast = function(message, type = 'success') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  
  toast.textContent = message;
  toast.className = `toast ${type}`;
  toast.classList.add('active');
  
  setTimeout(() => {
    toast.classList.remove('active');
  }, 3000);
};

// CSS additionnel pour le modal des projets
const style = document.createElement('style');
style.textContent = `
  .project-detail {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
  }
  
  .detail-image {
    border-radius: var(--border-radius-lg);
    overflow: hidden;
  }
  
  .detail-image img {
    width: 100%;
    height: 400px;
    object-fit: cover;
    display: block;
  }
  
  .detail-content {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
  
  .detail-category {
    display: inline-block;
    background: var(--light-gray);
    color: var(--brand-teal);
    padding: 0.5rem 1rem;
    border-radius: 50px;
    font-size: 0.875rem;
    font-weight: 600;
  }
  
  .detail-title {
    font-size: 2rem;
    color: var(--brand-teal-dark);
  }
  
  .detail-description {
    font-size: 1.125rem;
    line-height: 1.7;
    color: var(--text-light);
  }
  
  .detail-meta {
    display: flex;
    gap: 1.5rem;
    margin-top: 1rem;
  }
  
  .meta-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--text-muted);
  }
  
  .meta-item i {
    color: var(--brand-teal);
  }
  
  .detail-full {
    font-size: 1rem;
    line-height: 1.6;
    color: var(--text-dark);
  }
  
  .detail-actions {
    margin-top: 1rem;
  }
  
  @media (max-width: 768px) {
    .project-detail {
      grid-template-columns: 1fr;
    }
    
    .detail-image img {
      height: 300px;
    }
    
    .detail-title {
      font-size: 1.75rem;
    }
  }
`;
document.head.appendChild(style);