// Global variables
let currentUser = null;
let isAdminLoggedIn = false;
let currentTestimonialIndex = 0;
let authToken = null;
let selectedClientId = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Check authentication status
    checkAuthStatus();
    
    // Initialize navigation
    initializeNavigation();
    
    // Initialize page-specific functionality
    const currentPage = getCurrentPage();
    switch(currentPage) {
        case 'index':
            loadHomepageData();
            break;
        case 'destinations':
            loadDestinations();
            break;
        case 'services':
            loadServices();
            break;
        case 'temoignages':
            initializeTestimonialsCarousel();
            loadTestimonials();
            break;
        case 'contact':
            initializeContactForm();
            break;
        case 'auth':
            initializeAuthForms();
            break;
        case 'profil':
            initializeProfilePage();
            break;
        case 'admin':
            initializeAdminPage();
            break;
    }
}

// Utility functions
function getCurrentPage() {
    const path = window.location.pathname;
    const page = path.split('/').pop().split('.')[0];
    return page || 'index';
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function showSuccess(elementId, message) {
    const successElement = document.getElementById(elementId);
    if (successElement) {
        successElement.textContent = message;
        successElement.style.display = 'block';
        successElement.className = 'success-message';
    }
}

function clearMessages() {
    const messageElements = document.querySelectorAll('.error-message, .success-message');
    messageElements.forEach(element => {
        element.textContent = '';
        element.style.display = 'none';
    });
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('fr-FR');
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR'
    }).format(amount);
}

// Authentication functions (simplified for demo)
function checkAuthStatus() {
    currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
    isAdminLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';
    
    updateNavigation();
    
    // Redirect if necessary
    const currentPage = getCurrentPage();
    if (currentPage === 'profil' && !currentUser) {
        window.location.href = 'auth.html';
    }
}

function updateNavigation() {
    const authLink = document.querySelector('a[href="auth.html"]');
    if (authLink) {
        if (currentUser) {
            authLink.href = 'profil.html';
            authLink.textContent = 'Profil';
        } else {
            authLink.href = 'auth.html';
            authLink.textContent = 'Connexion';
        }
    }
}

function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Enhanced Authentication Forms (simplified demo version)
function initializeAuthForms() {
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    // Tab switching
    loginTab?.addEventListener('click', () => {
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
        clearMessages();
    });

    registerTab?.addEventListener('click', () => {
        registerTab.classList.add('active');
        loginTab.classList.remove('active');
        registerForm.classList.add('active');
        loginForm.classList.remove('active');
        clearMessages();
    });

    // Demo login form
    loginForm?.addEventListener('submit', function(e) {
        e.preventDefault();
        clearMessages();
        
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value.trim();
        
        // Simple demo authentication
        if (email === 'demo@etudex.com' && password === 'demo123') {
            currentUser = { name: 'Utilisateur Demo', email: email };
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            showSuccess('loginPasswordError', 'Connexion réussie!');
            setTimeout(() => {
                window.location.href = 'profil.html';
            }, 1000);
        } else {
            showError('loginPasswordError', 'Email ou mot de passe incorrect (demo@etudex.com / demo123)');
        }
    });

    // Demo register form
    registerForm?.addEventListener('submit', function(e) {
        e.preventDefault();
        clearMessages();
        
        const name = document.getElementById('registerName').value.trim();
        const email = document.getElementById('registerEmail').value.trim();
        const password = document.getElementById('registerPassword').value.trim();
        const confirmPassword = document.getElementById('confirmPassword').value.trim();
        
        let isValid = true;
        
        if (!name) {
            showError('registerNameError', 'Nom requis');
            isValid = false;
        }
        
        if (!email) {
            showError('registerEmailError', 'Email requis');
            isValid = false;
        } else if (!validateEmail(email)) {
            showError('registerEmailError', 'Email invalide');
            isValid = false;
        }
        
        if (!password) {
            showError('registerPasswordError', 'Mot de passe requis');
            isValid = false;
        } else if (password.length < 6) {
            showError('registerPasswordError', 'Mot de passe trop court (min 6 caractères)');
            isValid = false;
        }
        
        if (password !== confirmPassword) {
            showError('confirmPasswordError', 'Les mots de passe ne correspondent pas');
            isValid = false;
        }
        
        if (isValid) {
            showSuccess('confirmPasswordError', 'Inscription réussie! Utilisez demo@etudex.com / demo123 pour vous connecter.');
            registerForm.reset();
        }
    });
}

// Profile Page (simplified demo version)
function initializeProfilePage() {
    if (!currentUser) {
        window.location.href = 'auth.html';
        return;
    }

    // Update UI with user data
    const userName = document.getElementById('userName');
    const userEmail = document.getElementById('userEmail');
    const userAvatar = document.getElementById('userAvatar');
    
    if (userName) userName.textContent = currentUser.name;
    if (userEmail) userEmail.textContent = currentUser.email;
    if (userAvatar) userAvatar.textContent = currentUser.name.charAt(0).toUpperCase();

    // Message form
    const messageForm = document.getElementById('clientMessageForm');
    messageForm?.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const subject = document.getElementById('messageSubject').value.trim();
        const content = document.getElementById('messageContent').value.trim();
        
        if (subject && content) {
            alert('Message envoyé avec succès ! (Mode démonstration)');
            messageForm.reset();
        }
    });
    
    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    logoutBtn?.addEventListener('click', function() {
        currentUser = null;
        localStorage.removeItem('currentUser');
        window.location.href = 'auth.html';
    });
}

// Admin functionality (simplified demo version)
function initializeAdminPage() {
    const adminLogin = document.getElementById('adminLogin');
    const adminPanel = document.getElementById('adminPanel');
    const adminLoginForm = document.getElementById('adminLoginForm');
    
    if (isAdminLoggedIn) {
        adminLogin.style.display = 'none';
        adminPanel.style.display = 'block';
        initializeAdminPanel();
    } else {
        adminLogin.style.display = 'block';
        adminPanel.style.display = 'none';
    }
    
    // Admin login
    adminLoginForm?.addEventListener('submit', function(e) {
        e.preventDefault();
        clearMessages();
        
        const email = document.getElementById('adminEmail').value.trim();
        const password = document.getElementById('adminPassword').value.trim();
        
        if (email === 'admin@etudex.com' && password === 'admin123') {
            isAdminLoggedIn = true;
            localStorage.setItem('adminLoggedIn', 'true');
            
            adminLogin.style.display = 'none';
            adminPanel.style.display = 'block';
            initializeAdminPanel();
        } else {
            showError('adminPasswordError', 'Identifiants incorrects');
        }
    });
    
    // Admin logout
    const adminLogout = document.getElementById('adminLogout');
    adminLogout?.addEventListener('click', function() {
        isAdminLoggedIn = false;
        localStorage.removeItem('adminLoggedIn');
        window.location.reload();
    });
}

function initializeAdminPanel() {
    // Initialize tabs
    const tabBtns = document.querySelectorAll('.admin-tab-btn');
    const tabContents = document.querySelectorAll('.admin-tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.dataset.tab;
            
            // Update active tab
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            btn.classList.add('active');
            document.getElementById(tabName + 'Tab').classList.add('active');
            
            // Load content based on tab
            switch(tabName) {
                case 'destinations':
                    loadDestinationsAdmin();
                    break;
                case 'services':
                    loadServicesAdmin();
                    break;
                case 'testimonials':
                    loadTestimonialsAdmin();
                    break;
            }
        });
    });
    
    // Initialize destinations admin by default
    loadDestinationsAdmin();
}

// ==================== DYNAMIC CONTENT LOADING ====================

// Load destinations dynamically
function loadDestinations() {
    const destinations = dataManager.getDestinations();
    const destinationsGrid = document.getElementById('destinationsGrid');
    
    if (!destinationsGrid) return;
    
    // Show loading state
    destinationsGrid.innerHTML = '<div class="loading">Chargement des destinations...</div>';
    
    // Simulate loading delay for better UX
    setTimeout(() => {
        if (destinations.length === 0) {
            destinationsGrid.innerHTML = '<p>Aucune destination disponible pour le moment.</p>';
            return;
        }
        
        destinationsGrid.innerHTML = destinations.map(dest => `
            <div class="destination-card" data-id="${dest.id}">
                <div class="card-image">
                    <div class="placeholder-image">${dest.image}</div>
                </div>
                <div class="card-content">
                    <h3>${dest.name}</h3>
                    <p>${dest.description}</p>
                    ${dest.price ? `<div class="destination-price">${dest.price}</div>` : ''}
                    ${dest.duration ? `<div class="destination-duration">${dest.duration}</div>` : ''}
                    <button class="btn-primary" onclick="showDestinationDetails(${dest.id})">Voir plus</button>
                </div>
            </div>
        `).join('');
    }, 300);
}

// Load services dynamically
function loadServices() {
    const services = dataManager.getServices();
    const servicesDetailed = document.getElementById('servicesDetailed');
    
    if (!servicesDetailed) return;
    
    // Show loading state
    servicesDetailed.innerHTML = '<div class="loading">Chargement des services...</div>';
    
    // Simulate loading delay for better UX
    setTimeout(() => {
        if (services.length === 0) {
            servicesDetailed.innerHTML = '<p>Aucun service disponible pour le moment.</p>';
            return;
        }
        
        servicesDetailed.innerHTML = services.map(service => `
            <div class="service-card" data-id="${service.id}">
                <div class="service-icon">${service.icon}</div>
                <div class="service-content">
                    <h3>${service.name}</h3>
                    <p>${service.description}</p>
                    ${service.features ? `
                        <ul>
                            ${service.features.map(feature => `<li>${feature}</li>`).join('')}
                        </ul>
                    ` : ''}
                </div>
            </div>
        `).join('');
    }, 300);
}

// Load testimonials dynamically
function loadTestimonials() {
    const testimonials = dataManager.getTestimonials();
    const testimonialsCarousel = document.getElementById('testimonialsCarousel');
    
    if (!testimonialsCarousel) return;
    
    if (testimonials.length === 0) {
        testimonialsCarousel.innerHTML = '<p>Aucun témoignage disponible pour le moment.</p>';
        return;
    }
    
    // Build carousel HTML
    testimonialsCarousel.innerHTML = testimonials.map(testimonial => `
        <div class="testimonial-slide">
            <div class="testimonial-content">
                <div class="testimonial-photo">
                    <div class="placeholder-photo">${testimonial.avatar}</div>
                </div>
                <div class="testimonial-text">
                    <p>"${testimonial.text}"</p>
                    <div class="testimonial-author">
                        <h4>${testimonial.name}</h4>
                        <span>${testimonial.role}</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    // Update indicators
    const indicatorsContainer = document.querySelector('.carousel-indicators');
    if (indicatorsContainer) {
        indicatorsContainer.innerHTML = testimonials.map((_, index) => 
            `<span class="indicator ${index === 0 ? 'active' : ''}" data-slide="${index}"></span>`
        ).join('');
    }
    
    // Reinitialize carousel after updating content
    setTimeout(() => {
        initializeTestimonialsCarousel();
    }, 100);
}

// Load homepage data
function loadHomepageData() {
    // Load featured destinations for homepage
    const destinations = dataManager.getDestinations().slice(0, 3); // Get first 3
    const destinationsGrid = document.querySelector('.destinations-preview .destinations-grid');
    
    if (destinationsGrid && destinations.length > 0) {
        destinationsGrid.innerHTML = destinations.map(dest => `
            <div class="destination-card">
                <div class="card-image">
                    <div class="placeholder-image">${dest.image}</div>
                </div>
                <h3>${dest.name.split(',')[0]}</h3>
                <p>${dest.description.substring(0, 80)}...</p>
            </div>
        `).join('');
    }
    
    // Load services for homepage
    const services = dataManager.getServices().slice(0, 4); // Get first 4
    const servicesGrid = document.querySelector('.services-preview .services-grid');
    
    if (servicesGrid && services.length > 0) {
        servicesGrid.innerHTML = services.map(service => `
            <div class="service-item">
                <div class="service-icon">${service.icon}</div>
                <h3>${service.name}</h3>
                <p>${service.description.substring(0, 100)}...</p>
            </div>
        `).join('');
    }
    
    // Load testimonials for homepage
    const testimonials = dataManager.getTestimonials().slice(0, 3); // Get first 3
    const testimonialsGrid = document.querySelector('.testimonials-preview .testimonials-grid');
    
    if (testimonialsGrid && testimonials.length > 0) {
        testimonialsGrid.innerHTML = testimonials.map(testimonial => `
            <div class="testimonial">
                <p>"${testimonial.text.substring(0, 150)}..."</p>
                <div class="testimonial-author">- ${testimonial.name}</div>
            </div>
        `).join('');
    }
}

// ==================== ADMIN CONTENT MANAGEMENT ====================

// Load destinations admin
function loadDestinationsAdmin() {
    const destinations = dataManager.getDestinations();
    const destinationsList = document.getElementById('destinationsList');
    
    if (!destinationsList) return;
    
    destinationsList.innerHTML = `
        <div class="admin-content-header">
            <h3>Gestion des destinations (${destinations.length})</h3>
            <button class="btn-primary" onclick="showAddDestinationModal()">Ajouter une destination</button>
        </div>
        <div class="admin-items-grid">
            ${destinations.map(dest => `
                <div class="admin-item-card">
                    <div class="item-preview">
                        <div class="placeholder-image">${dest.image}</div>
                    </div>
                    <div class="item-info">
                        <h4>${dest.name}</h4>
                        <p>${dest.description.substring(0, 100)}...</p>
                        ${dest.price ? `<span class="item-price">${dest.price}</span>` : ''}
                    </div>
                    <div class="item-actions">
                        <button class="btn-edit" onclick="editDestination(${dest.id})">Modifier</button>
                        <button class="btn-delete" onclick="deleteDestination(${dest.id})">Supprimer</button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    setupDestinationModal();
}

// Load services admin
function loadServicesAdmin() {
    const services = dataManager.getServices();
    const servicesList = document.getElementById('servicesList');
    
    if (!servicesList) return;
    
    servicesList.innerHTML = `
        <div class="admin-content-header">
            <h3>Gestion des services (${services.length})</h3>
            <button class="btn-primary" onclick="showAddServiceModal()">Ajouter un service</button>
        </div>
        <div class="admin-items-grid">
            ${services.map(service => `
                <div class="admin-item-card">
                    <div class="item-icon">${service.icon}</div>
                    <div class="item-info">
                        <h4>${service.name}</h4>
                        <p>${service.description.substring(0, 100)}...</p>
                        <span class="feature-count">${service.features ? service.features.length : 0} fonctionnalités</span>
                    </div>
                    <div class="item-actions">
                        <button class="btn-edit" onclick="editService(${service.id})">Modifier</button>
                        <button class="btn-delete" onclick="deleteService(${service.id})">Supprimer</button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    setupServiceModal();
}

// Load testimonials admin
function loadTestimonialsAdmin() {
    const testimonials = dataManager.getTestimonials();
    const testimonialsList = document.getElementById('testimonialsList');
    
    if (!testimonialsList) return;
    
    testimonialsList.innerHTML = `
        <div class="admin-content-header">
            <h3>Gestion des témoignages (${testimonials.length})</h3>
            <button class="btn-primary" onclick="showAddTestimonialModal()">Ajouter un témoignage</button>
        </div>
        <div class="admin-items-grid">
            ${testimonials.map(testimonial => `
                <div class="admin-item-card">
                    <div class="testimonial-avatar">${testimonial.avatar}</div>
                    <div class="item-info">
                        <h4>${testimonial.name}</h4>
                        <p class="testimonial-role">${testimonial.role}</p>
                        <p>"${testimonial.text.substring(0, 100)}..."</p>
                    </div>
                    <div class="item-actions">
                        <button class="btn-edit" onclick="editTestimonial(${testimonial.id})">Modifier</button>
                        <button class="btn-delete" onclick="deleteTestimonial(${testimonial.id})">Supprimer</button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    setupTestimonialModal();
}

// ==================== MODAL MANAGEMENT ====================

// Destination modal functions
function setupDestinationModal() {
    const modal = document.getElementById('destinationModal');
    const form = document.getElementById('destinationForm');
    const cancelBtn = document.getElementById('cancelDestination');
    
    if (!modal || !form) return;
    
    cancelBtn?.addEventListener('click', () => {
        modal.style.display = 'none';
        form.reset();
    });
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(form);
        const destinationData = {
            name: formData.get('name') || document.getElementById('destName').value,
            description: formData.get('description') || document.getElementById('destDescription').value,
            image: formData.get('image') || document.getElementById('destImage').value,
            price: formData.get('price') || document.getElementById('destPrice')?.value,
            duration: formData.get('duration') || document.getElementById('destDuration')?.value
        };
        
        if (form.dataset.editId) {
            // Update existing
            dataManager.updateDestination(parseInt(form.dataset.editId), destinationData);
            alert('Destination mise à jour avec succès!');
        } else {
            // Add new
            dataManager.addDestination(destinationData);
            alert('Destination ajoutée avec succès!');
        }
        
        modal.style.display = 'none';
        form.reset();
        delete form.dataset.editId;
        loadDestinationsAdmin();
    });
}

function showAddDestinationModal() {
    const modal = document.getElementById('destinationModal');
    const form = document.getElementById('destinationForm');
    const title = document.getElementById('destinationModalTitle');
    
    if (!modal) return;
    
    // Ensure modal content exists or create it
    if (!form) {
        createDestinationModal();
        return;
    }
    
    title.textContent = 'Ajouter une destination';
    form.reset();
    delete form.dataset.editId;
    modal.style.display = 'block';
}

function createDestinationModal() {
    const existingModal = document.getElementById('destinationModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    const modal = document.createElement('div');
    modal.id = 'destinationModal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <h3 id="destinationModalTitle">Ajouter une destination</h3>
            <form id="destinationForm">
                <div class="form-group">
                    <label for="destName">Nom de la destination</label>
                    <input type="text" id="destName" name="name" required>
                </div>
                <div class="form-group">
                    <label for="destDescription">Description</label>
                    <textarea id="destDescription" name="description" rows="3" required></textarea>
                </div>
                <div class="form-group">
                    <label for="destImage">Image (texte descriptif)</label>
                    <input type="text" id="destImage" name="image" required>
                </div>
                <div class="form-group">
                    <label for="destPrice">Prix</label>
                    <input type="text" id="destPrice" name="price" placeholder="À partir de 450€">
                </div>
                <div class="form-group">
                    <label for="destDuration">Durée</label>
                    <input type="text" id="destDuration" name="duration" placeholder="4 jours / 3 nuits">
                </div>
                <div class="modal-actions">
                    <button type="button" class="btn-secondary" id="cancelDestination">Annuler</button>
                    <button type="submit" class="btn-primary">Sauvegarder</button>
                </div>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    setupDestinationModal();
    
    // Show the modal
    modal.style.display = 'block';
}

function editDestination(id) {
    const destination = dataManager.getDestinations().find(d => d.id === id);
    if (!destination) return;
    
    let modal = document.getElementById('destinationModal');
    if (!modal) {
        createDestinationModal();
        modal = document.getElementById('destinationModal');
    }
    
    const form = document.getElementById('destinationForm');
    const title = document.getElementById('destinationModalTitle');
    
    title.textContent = 'Modifier la destination';
    document.getElementById('destName').value = destination.name;
    document.getElementById('destDescription').value = destination.description;
    document.getElementById('destImage').value = destination.image;
    if (document.getElementById('destPrice')) document.getElementById('destPrice').value = destination.price || '';
    if (document.getElementById('destDuration')) document.getElementById('destDuration').value = destination.duration || '';
    
    form.dataset.editId = id;
    modal.style.display = 'block';
}

function deleteDestination(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette destination ?')) {
        dataManager.deleteDestination(id);
        alert('Destination supprimée avec succès!');
        loadDestinationsAdmin();
    }
}

// Service modal functions (similar pattern)
function setupServiceModal() {
    const modal = document.getElementById('serviceModal');
    const form = document.getElementById('serviceForm');
    const cancelBtn = document.getElementById('cancelService');
    
    if (!modal || !form) return;
    
    cancelBtn?.addEventListener('click', () => {
        modal.style.display = 'none';
        form.reset();
    });
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const serviceData = {
            name: document.getElementById('serviceName').value,
            description: document.getElementById('serviceDescription').value,
            icon: document.getElementById('serviceIcon').value,
            features: document.getElementById('serviceFeatures')?.value.split('\n').filter(f => f.trim()) || []
        };
        
        if (form.dataset.editId) {
            dataManager.updateService(parseInt(form.dataset.editId), serviceData);
            alert('Service mis à jour avec succès!');
        } else {
            dataManager.addService(serviceData);
            alert('Service ajouté avec succès!');
        }
        
        modal.style.display = 'none';
        form.reset();
        delete form.dataset.editId;
        loadServicesAdmin();
    });
}

function showAddServiceModal() {
    const modal = document.getElementById('serviceModal');
    if (!modal) {
        createServiceModal();
        return;
    }
    
    const form = document.getElementById('serviceForm');
    const title = document.getElementById('serviceModalTitle');
    
    title.textContent = 'Ajouter un service';
    form.reset();
    delete form.dataset.editId;
    modal.style.display = 'block';
}

function createServiceModal() {
    const existingModal = document.getElementById('serviceModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    const modal = document.createElement('div');
    modal.id = 'serviceModal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <h3 id="serviceModalTitle">Ajouter un service</h3>
            <form id="serviceForm">
                <div class="form-group">
                    <label for="serviceName">Nom du service</label>
                    <input type="text" id="serviceName" required>
                </div>
                <div class="form-group">
                    <label for="serviceDescription">Description</label>
                    <textarea id="serviceDescription" rows="3" required></textarea>
                </div>
                <div class="form-group">
                    <label for="serviceIcon">Icône (emoji)</label>
                    <input type="text" id="serviceIcon" required>
                </div>
                <div class="form-group">
                    <label for="serviceFeatures">Fonctionnalités (une par ligne)</label>
                    <textarea id="serviceFeatures" rows="4" placeholder="Fonctionnalité 1&#10;Fonctionnalité 2&#10;..."></textarea>
                </div>
                <div class="modal-actions">
                    <button type="button" class="btn-secondary" id="cancelService">Annuler</button>
                    <button type="submit" class="btn-primary">Sauvegarder</button>
                </div>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    setupServiceModal();
    modal.style.display = 'block';
}

function editService(id) {
    const service = dataManager.getServices().find(s => s.id === id);
    if (!service) return;
    
    let modal = document.getElementById('serviceModal');
    if (!modal) {
        createServiceModal();
        modal = document.getElementById('serviceModal');
    }
    
    const form = document.getElementById('serviceForm');
    const title = document.getElementById('serviceModalTitle');
    
    title.textContent = 'Modifier le service';
    document.getElementById('serviceName').value = service.name;
    document.getElementById('serviceDescription').value = service.description;
    document.getElementById('serviceIcon').value = service.icon;
    if (document.getElementById('serviceFeatures')) {
        document.getElementById('serviceFeatures').value = service.features ? service.features.join('\n') : '';
    }
    
    form.dataset.editId = id;
    modal.style.display = 'block';
}

function deleteService(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce service ?')) {
        dataManager.deleteService(id);
        alert('Service supprimé avec succès!');
        loadServicesAdmin();
    }
}

// Testimonial modal functions
function setupTestimonialModal() {
    const modal = document.getElementById('testimonialModal');
    const form = document.getElementById('testimonialForm');
    const cancelBtn = document.getElementById('cancelTestimonial');
    
    if (!modal || !form) return;
    
    cancelBtn?.addEventListener('click', () => {
        modal.style.display = 'none';
        form.reset();
    });
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const testimonialData = {
            name: document.getElementById('testimonialName').value,
            role: document.getElementById('testimonialRole').value,
            text: document.getElementById('testimonialText').value
        };
        
        if (form.dataset.editId) {
            dataManager.updateTestimonial(parseInt(form.dataset.editId), testimonialData);
            alert('Témoignage mis à jour avec succès!');
        } else {
            dataManager.addTestimonial(testimonialData);
            alert('Témoignage ajouté avec succès!');
        }
        
        modal.style.display = 'none';
        form.reset();
        delete form.dataset.editId;
        loadTestimonialsAdmin();
    });
}

function showAddTestimonialModal() {
    const modal = document.getElementById('testimonialModal');
    if (!modal) {
        createTestimonialModal();
        return;
    }
    
    const form = document.getElementById('testimonialForm');
    const title = document.getElementById('testimonialModalTitle');
    
    title.textContent = 'Ajouter un témoignage';
    form.reset();
    delete form.dataset.editId;
    modal.style.display = 'block';
}

function createTestimonialModal() {
    const existingModal = document.getElementById('testimonialModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    const modal = document.createElement('div');
    modal.id = 'testimonialModal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <h3 id="testimonialModalTitle">Ajouter un témoignage</h3>
            <form id="testimonialForm">
                <div class="form-group">
                    <label for="testimonialName">Nom du client</label>
                    <input type="text" id="testimonialName" required>
                </div>
                <div class="form-group">
                    <label for="testimonialRole">Rôle/Statut</label>
                    <input type="text" id="testimonialRole" required>
                </div>
                <div class="form-group">
                    <label for="testimonialText">Témoignage</label>
                    <textarea id="testimonialText" rows="4" required></textarea>
                </div>
                <div class="modal-actions">
                    <button type="button" class="btn-secondary" id="cancelTestimonial">Annuler</button>
                    <button type="submit" class="btn-primary">Sauvegarder</button>
                </div>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    setupTestimonialModal();
    modal.style.display = 'block';
}

function editTestimonial(id) {
    const testimonial = dataManager.getTestimonials().find(t => t.id === id);
    if (!testimonial) return;
    
    let modal = document.getElementById('testimonialModal');
    if (!modal) {
        createTestimonialModal();
        modal = document.getElementById('testimonialModal');
    }
    
    const form = document.getElementById('testimonialForm');
    const title = document.getElementById('testimonialModalTitle');
    
    title.textContent = 'Modifier le témoignage';
    document.getElementById('testimonialName').value = testimonial.name;
    document.getElementById('testimonialRole').value = testimonial.role;
    document.getElementById('testimonialText').value = testimonial.text;
    
    form.dataset.editId = id;
    modal.style.display = 'block';
}

function deleteTestimonial(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce témoignage ?')) {
        dataManager.deleteTestimonial(id);
        alert('Témoignage supprimé avec succès!');
        loadTestimonialsAdmin();
    }
}

// ==================== UTILITY FUNCTIONS ====================

// Show destination details
function showDestinationDetails(id) {
    const destination = dataManager.getDestinations().find(d => d.id === id);
    if (!destination) return;
    
    alert(`${destination.name}\n\n${destination.details || destination.description}\n\n${destination.price || ''}\n${destination.duration || ''}`);
}

// Testimonials carousel
function initializeTestimonialsCarousel() {
    const carousel = document.getElementById('testimonialsCarousel');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicators = document.querySelectorAll('.indicator');
    
    if (!carousel) return;
    
    const slides = carousel.querySelectorAll('.testimonial-slide');
    const totalSlides = slides.length;
    
    if (totalSlides === 0) return;
    
    function updateCarousel() {
        const translateX = -currentTestimonialIndex * 100;
        carousel.style.transform = `translateX(${translateX}%)`;
        
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentTestimonialIndex);
        });
    }
    
    function nextSlide() {
        currentTestimonialIndex = (currentTestimonialIndex + 1) % totalSlides;
        updateCarousel();
    }
    
    function prevSlide() {
        currentTestimonialIndex = (currentTestimonialIndex - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }
    
    nextBtn?.addEventListener('click', nextSlide);
    prevBtn?.addEventListener('click', prevSlide);
    
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentTestimonialIndex = index;
            updateCarousel();
        });
    });
    
    // Auto-rotate every 5 seconds
    setInterval(nextSlide, 5000);
}

// Contact form
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    contactForm?.addEventListener('submit', function(e) {
        e.preventDefault();
        clearMessages();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        let isValid = true;
        
        if (!name) {
            showError('nameError', 'Nom requis');
            isValid = false;
        }
        
        if (!email) {
            showError('emailError', 'Email requis');
            isValid = false;
        } else if (!validateEmail(email)) {
            showError('emailError', 'Email invalide');
            isValid = false;
        }
        
        if (!message) {
            showError('messageError', 'Message requis');
            isValid = false;
        }
        
        if (isValid) {
            showSuccess('messageError', 'Message envoyé avec succès ! Nous vous répondrons bientôt.');
            contactForm.reset();
        }
    });
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
    }
});