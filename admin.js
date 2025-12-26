// admin.js - Système de gestion des images pour Mernache Meubles
class AdminGallery {
    constructor() {
        // Configuration admin
        this.ADMIN_PASSWORD = "mernache2026"; // Mot de passe - À changer !
        this.STORAGE_KEY = "mernache_gallery_data";
        
        // État
        this.images = [];
        this.adminLoggedIn = false;
        
        // Initialisation
        this.init();
    }
    
    init() {
        // Vérifier si on est sur la page admin
        if (!window.location.pathname.includes('admin')) {
            // Cacher le lien admin pour les visiteurs normaux
            this.hideAdminLink();
            return;
        }
        
        // Si on est sur la page admin, initialiser
        this.checkAdminSession();
        this.loadImages();
        this.setupEventListeners();
    }
    
    // Vérifier la session admin
    checkAdminSession() {
        const session = localStorage.getItem('mernache_admin_session');
        if (session === this.ADMIN_PASSWORD) {
            this.adminLoggedIn = true;
            this.showAdminPanel();
        } else {
            this.showLoginForm();
        }
    }
    
    // Afficher le formulaire de connexion
    showLoginForm() {
        document.body.innerHTML = `
            <div class="admin-login-page">
                <div class="login-container">
                    <div class="login-header">
                        <h1><i class="fas fa-user-shield"></i> Administration</h1>
                        <p>Mernache Meubles - Gestion des images</p>
                    </div>
                    
                    <div class="login-form-container">
                        <h2>Connexion Administrateur</h2>
                        <p class="login-subtitle">Entrez le mot de passe pour accéder à la gestion des images</p>
                        
                        <form id="adminLoginForm" class="login-form">
                            <div class="form-group">
                                <input type="password" id="adminPassword" placeholder="Mot de passe administrateur" required>
                            </div>
                            
                            <div id="loginError" class="error-message" style="display: none;"></div>
                            
                            <button type="submit" class="login-btn">
                                <i class="fas fa-sign-in-alt"></i> Se connecter
                            </button>
                        </form>
                        
                        <div class="login-footer">
                            <a href="realisation.html" class="back-link">
                                <i class="fas fa-arrow-left"></i> Retour aux réalisations
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        this.setupLoginForm();
    }
    
    setupLoginForm() {
        const form = document.getElementById('adminLoginForm');
        const errorDiv = document.getElementById('loginError');
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const password = document.getElementById('adminPassword').value;
            
            if (password === this.ADMIN_PASSWORD) {
                localStorage.setItem('mernache_admin_session', password);
                this.adminLoggedIn = true;
                this.showAdminPanel();
            } else {
                errorDiv.textContent = "Mot de passe incorrect";
                errorDiv.style.display = 'block';
                
                setTimeout(() => {
                    errorDiv.style.display = 'none';
                }, 3000);
            }
        });
    }
    
    // Afficher le panneau d'administration
    showAdminPanel() {
        document.body.innerHTML = `
            <div class="admin-panel">
                <!-- Header -->
                <header class="admin-header">
                    <div class="admin-header-content">
                        <div class="admin-brand">
                            <h1><i class="fas fa-cogs"></i> Administration - Mernache Meubles</h1>
                            <p>Gestion de la galerie d'images</p>
                        </div>
                        
                        <div class="admin-actions">
                            <button id="logoutBtn" class="logout-btn">
                                <i class="fas fa-sign-out-alt"></i> Déconnexion
                            </button>
                            <a href="realisations.html" class="view-site-btn">
                                <i class="fas fa-eye"></i> Voir le site
                            </a>
                        </div>
                    </div>
                </header>
                
                <!-- Main Content -->
                <main class="admin-main">
                    <div class="admin-container">
                        <!-- Section Upload -->
                        <section class="upload-section">
                            <h2><i class="fas fa-upload"></i> Ajouter une nouvelle image</h2>
                            
                            <form id="uploadForm" class="upload-form" enctype="multipart/form-data">
                                <div class="form-row">
                                    <div class="form-group">
                                        <label for="imageFile">
                                            <i class="fas fa-image"></i> Fichier image
                                        </label>
                                        <input type="file" id="imageFile" accept="image/*" required>
                                        <small>Formats acceptés: JPG, PNG, WebP (max 5MB)</small>
                                    </div>
                                    
                                    <div class="form-group">
                                        <label for="imageCategory">
                                            <i class="fas fa-tag"></i> Catégorie
                                        </label>
                                        <select id="imageCategory" required>
                                            <option value="salon">Salon</option>
                                            <option value="cuisine">Cuisine</option>
                                            <option value="chambre">Chambre</option>
                                            <option value="dressing">Dressing</option>
                                            <option value="bureau">Bureau</option>
                                            <option value="enfant">Chambre enfant</option>
                                            <option value="autre">Autre</option>
                                        </select>
                                    </div>
                                </div>
                                
                                <div class="form-row">
                                    <div class="form-group">
                                        <label for="imageTitle">
                                            <i class="fas fa-heading"></i> Titre
                                        </label>
                                        <input type="text" id="imageTitle" placeholder="ex: Salon moderne avec meuble TV" required>
                                    </div>
                                    
                                    <div class="form-group">
                                        <label for="imageDescription">
                                            <i class="fas fa-align-left"></i> Description
                                        </label>
                                        <textarea id="imageDescription" placeholder="Description détaillée du projet..."></textarea>
                                    </div>
                                </div>
                                
                                <div class="form-row">
                                    <div class="form-group">
                                        <label for="imageLocation">
                                            <i class="fas fa-map-marker-alt"></i> Localisation
                                        </label>
                                        <input type="text" id="imageLocation" placeholder="ex: Béjaïa Centre">
                                    </div>
                                    
                                    <div class="form-group">
                                        <label for="imageYear">
                                            <i class="fas fa-calendar-alt"></i> Année
                                        </label>
                                        <input type="text" id="imageYear" placeholder="ex: 2024" value="${new Date().getFullYear()}">
                                    </div>
                                </div>
                                
                                <div class="preview-container" id="imagePreview" style="display: none;">
                                    <p>Aperçu:</p>
                                    <img id="previewImage" src="#" alt="Aperçu">
                                </div>
                                
                                <button type="submit" class="upload-btn">
                                    <i class="fas fa-cloud-upload-alt"></i> Ajouter l'image
                                </button>
                            </form>
                        </section>
                        
                        <!-- Section Gallery -->
                        <section class="gallery-section">
                            <div class="section-header">
                                <h2><i class="fas fa-images"></i> Galerie actuelle</h2>
                                <div class="gallery-stats">
                                    <span id="imageCount">0 images</span>
                                    <span id="visibleCount">0 visibles</span>
                                </div>
                            </div>
                            
                            <div class="gallery-filters">
                                <div class="filter-buttons">
                                    <button class="filter-btn active" data-filter="all">Toutes</button>
                                    <button class="filter-btn" data-filter="visible">Visibles</button>
                                    <button class="filter-btn" data-filter="hidden">Masquées</button>
                                </div>
                            </div>
                            
                            <div class="gallery-grid" id="galleryGrid">
                                <!-- Les images seront ajoutées ici dynamiquement -->
                            </div>
                        </section>
                    </div>
                </main>
                
                <!-- Footer -->
                <footer class="admin-footer">
                    <p>© ${new Date().getFullYear()} Mernache Meubles - Administration</p>
                    <p class="small">Gestion des images • Tous droits réservés</p>
                </footer>
            </div>
        `;
        
        this.setupAdminPanel();
    }
    
    setupAdminPanel() {
        // Charger les images
        this.loadImages();
        
        // Déconnexion
        document.getElementById('logoutBtn').addEventListener('click', () => {
            localStorage.removeItem('mernache_admin_session');
            location.reload();
        });
        
        // Prévisualisation de l'image
        document.getElementById('imageFile').addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const preview = document.getElementById('previewImage');
                    const previewContainer = document.getElementById('imagePreview');
                    preview.src = e.target.result;
                    previewContainer.style.display = 'block';
                };
                reader.readAsDataURL(file);
            }
        });
        
        // Upload d'image
        document.getElementById('uploadForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addImage();
        });
        
        // Filtres de la galerie
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.getAttribute('data-filter');
                this.filterGallery(filter);
            });
        });
    }
    
    // Charger les images depuis le localStorage
    loadImages() {
        const saved = localStorage.getItem(this.STORAGE_KEY);
        this.images = saved ? JSON.parse(saved) : [];
        
        if (document.getElementById('galleryGrid')) {
            this.renderGallery();
            this.updateStats();
        }
    }
    
    // Sauvegarder les images dans le localStorage
    saveImages() {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.images));
        
        // Mettre à jour la galerie principale
        this.updateMainGallery();
        
        // Mettre à jour les statistiques
        if (document.getElementById('galleryGrid')) {
            this.updateStats();
        }
    }
    
    // Ajouter une nouvelle image
    addImage() {
        const fileInput = document.getElementById('imageFile');
        const file = fileInput.files[0];
        
        if (!file) {
            alert('Veuillez sélectionner une image');
            return;
        }
        
        // Vérifier la taille (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            alert('L\'image est trop volumineuse (max 5MB)');
            return;
        }
        
        // Créer un objet URL pour l'image
        const imageUrl = URL.createObjectURL(file);
        
        // Créer l'objet image
        const newImage = {
            id: Date.now(),
            url: imageUrl,
            filename: file.name,
            category: document.getElementById('imageCategory').value,
            title: document.getElementById('imageTitle').value,
            description: document.getElementById('imageDescription').value,
            location: document.getElementById('imageLocation').value || 'Béjaïa',
            year: document.getElementById('imageYear').value || new Date().getFullYear(),
            visible: true,
            dateAdded: new Date().toISOString()
        };
        
        // Ajouter à la galerie
        this.images.push(newImage);
        
        // Sauvegarder
        this.saveImages();
        
        // Réinitialiser le formulaire
        document.getElementById('uploadForm').reset();
        document.getElementById('imagePreview').style.display = 'none';
        
        // Afficher un message de succès
        this.showMessage('Image ajoutée avec succès !', 'success');
    }
    
    // Supprimer une image
    deleteImage(id) {
        if (confirm('Êtes-vous sûr de vouloir supprimer cette image ?')) {
            this.images = this.images.filter(img => img.id !== id);
            this.saveImages();
            this.showMessage('Image supprimée', 'info');
        }
    }
    
    // Basculer la visibilité d'une image
    toggleVisibility(id) {
        this.images = this.images.map(img => {
            if (img.id === id) {
                return { ...img, visible: !img.visible };
            }
            return img;
        });
        
        this.saveImages();
    }
    
    // Afficher la galerie
    renderGallery() {
        const grid = document.getElementById('galleryGrid');
        if (!grid) return;
        
        grid.innerHTML = '';
        
        this.images.forEach(image => {
            const card = document.createElement('div');
            card.className = `gallery-card ${image.visible ? 'visible' : 'hidden'}`;
            card.innerHTML = `
                <div class="card-image">
                    <img src="${image.url}" alt="${image.title}" loading="lazy">
                    <div class="card-overlay">
                        <button class="toggle-btn ${image.visible ? 'active' : ''}" data-id="${image.id}">
                            <i class="fas fa-eye${image.visible ? '' : '-slash'}"></i>
                        </button>
                        <button class="delete-btn" data-id="${image.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="card-content">
                    <div class="card-category">${image.category}</div>
                    <h3 class="card-title">${image.title}</h3>
                    <p class="card-description">${image.description || 'Pas de description'}</p>
                    <div class="card-meta">
                        <span class="meta-item">
                            <i class="fas fa-map-marker-alt"></i> ${image.location}
                        </span>
                        <span class="meta-item">
                            <i class="fas fa-calendar-alt"></i> ${image.year}
                        </span>
                    </div>
                </div>
            `;
            
            grid.appendChild(card);
        });
        
        // Ajouter les écouteurs d'événements
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(btn.getAttribute('data-id'));
                this.deleteImage(id);
            });
        });
        
        document.querySelectorAll('.toggle-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(btn.getAttribute('data-id'));
                this.toggleVisibility(id);
            });
        });
    }
    
    // Filtrer la galerie
    filterGallery(filter) {
        const cards = document.querySelectorAll('.gallery-card');
        
        cards.forEach(card => {
            switch(filter) {
                case 'all':
                    card.style.display = 'block';
                    break;
                case 'visible':
                    card.style.display = card.classList.contains('visible') ? 'block' : 'none';
                    break;
                case 'hidden':
                    card.style.display = card.classList.contains('hidden') ? 'block' : 'none';
                    break;
            }
        });
    }
    
    // Mettre à jour les statistiques
    updateStats() {
        const total = this.images.length;
        const visible = this.images.filter(img => img.visible).length;
        
        if (document.getElementById('imageCount')) {
            document.getElementById('imageCount').textContent = `${total} images`;
        }
        
        if (document.getElementById('visibleCount')) {
            document.getElementById('visibleCount').textContent = `${visible} visibles`;
        }
    }
    
    // Mettre à jour la galerie principale (sur la page réalisations)
    updateMainGallery() {
        // Cette fonction sera appelée depuis la page réalisations
        // pour mettre à jour l'affichage des images
        if (typeof window.updateRealisationsGallery === 'function') {
            window.updateRealisationsGallery(this.images);
        }
    }
    
    // Afficher un message
    showMessage(text, type) {
        // Créer un toast
        const toast = document.createElement('div');
        toast.className = `admin-toast ${type}`;
        toast.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${text}</span>
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3000);
    }
    
    // Cacher le lien admin pour les visiteurs normaux
    hideAdminLink() {
        const adminLink = document.getElementById('adminAccessLink');
        if (adminLink) {
            adminLink.style.display = 'none';
        }
    }
}

// Initialiser l'admin
document.addEventListener('DOMContentLoaded', () => {
    window.adminGallery = new AdminGallery();
});