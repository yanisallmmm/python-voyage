// Système de données locales pour Etudex
// Ce fichier contient toutes les données dynamiques du site

// Initialisation des données par défaut
const defaultData = {
    destinations: [
        {
            id: 1,
            name: "Paris, France",
            description: "Découvrez la ville lumière avec ses monuments emblématiques, ses musées mondialement reconnus et sa gastronomie exceptionnelle.",
            image: "Paris, France",
            details: "Un voyage inoubliable dans la capitale française. Visitez la Tour Eiffel, le Louvre, Notre-Dame et bien plus.",
            price: "À partir de 450€",
            duration: "4 jours / 3 nuits"
        },
        {
            id: 2,
            name: "Londres, Royaume-Uni",
            description: "Explorez l'histoire et la culture britannique dans cette métropole cosmopolite aux traditions millénaires.",
            image: "Londres, UK",
            details: "Découvrez Big Ben, le palais de Buckingham, la Tamise et l'atmosphère unique de Londres.",
            price: "À partir de 380€",
            duration: "3 jours / 2 nuits"
        },
        {
            id: 3,
            name: "Rome, Italie",
            description: "Plongez dans l'histoire de l'Empire romain et découvrez les merveilles architecturales de la ville éternelle.",
            image: "Rome, Italie",
            details: "Visitez le Colisée, le Vatican, la fontaine de Trevi et savourez l'authentique cuisine italienne.",
            price: "À partir de 420€",
            duration: "5 jours / 4 nuits"
        },
        {
            id: 4,
            name: "Berlin, Allemagne",
            description: "Une ville moderne chargée d'histoire, entre patrimoine culturel et innovation contemporaine.",
            image: "Berlin, Allemagne",
            details: "Explorez l'histoire du mur de Berlin, les musées et la vie nocturne berlinoise.",
            price: "À partir de 350€",
            duration: "4 jours / 3 nuits"
        },
        {
            id: 5,
            name: "Amsterdam, Pays-Bas",
            description: "Naviguez entre les canaux de cette ville artistique et découvrez son patrimoine unique.",
            image: "Amsterdam, Pays-Bas",
            details: "Croisières sur les canaux, musées d'art et découverte de la culture néerlandaise.",
            price: "À partir de 400€",
            duration: "3 jours / 2 nuits"
        },
        {
            id: 6,
            name: "Barcelone, Espagne",
            description: "Architecture moderniste, plages méditerranéennes et ambiance catalane vous attendent.",
            image: "Barcelone, Espagne",
            details: "Admirez la Sagrada Familia, le parc Güell et profitez des plages catalanes.",
            price: "À partir de 390€",
            duration: "4 jours / 3 nuits"
        }
    ],
    
    services: [
        {
            id: 1,
            name: "Réservations",
            description: "Notre plateforme de réservation en ligne vous permet de réserver facilement vos voyages. Interface intuitive, paiement sécurisé et confirmation immédiate. Gérez vos réservations en temps réel et recevez toutes les informations nécessaires par email.",
            icon: "📋",
            features: [
                "Réservation en ligne 24h/24",
                "Paiement sécurisé",
                "Confirmation immédiate",
                "Gestion de vos réservations"
            ]
        },
        {
            id: 2,
            name: "Voyages organisés",
            description: "Des voyages clés en main spécialement conçus pour les étudiants. Nous nous occupons de tout : transport, hébergement, activités et visites guidées. Profitez de votre voyage sans vous soucier de l'organisation.",
            icon: "🌍",
            features: [
                "Transport inclus",
                "Hébergement de qualité",
                "Activités programmées",
                "Guide accompagnateur"
            ]
        },
        {
            id: 3,
            name: "Séjours étudiants",
            description: "Des programmes spécialement adaptés aux budgets et besoins des étudiants. Tarifs préférentiels, hébergements en auberges de jeunesse, activités culturelles et éducatives. Parfait pour découvrir le monde sans se ruiner.",
            icon: "🎓",
            features: [
                "Tarifs étudiants avantageux",
                "Hébergements adaptés",
                "Activités culturelles",
                "Groupes d'étudiants"
            ]
        },
        {
            id: 4,
            name: "Assistance 24/7",
            description: "Notre équipe d'assistance est disponible 24 heures sur 24 et 7 jours sur 7 pour vous aider en cas de problème pendant votre voyage. Support multilingue et intervention rapide où que vous soyez dans le monde.",
            icon: "📞",
            features: [
                "Disponible 24h/24, 7j/7",
                "Support multilingue",
                "Intervention rapide",
                "Assistance worldwide"
            ]
        }
    ],
    
    testimonials: [
        {
            id: 1,
            name: "Marie Dupont",
            role: "Étudiante en Histoire",
            text: "Un voyage inoubliable à Paris avec Etudex. L'organisation était parfaite, l'hébergement confortable et les visites guidées très enrichissantes. Je recommande vivement cette agence pour tous les étudiants qui souhaitent voyager sans se ruiner.",
            avatar: "MD"
        },
        {
            id: 2,
            name: "Pierre Martin",
            role: "Étudiant en Langues",
            text: "L'équipe d'Etudex a organisé parfaitement notre séjour à Londres. Tout était inclus, du transport aux activités, en passant par un guide exceptionnel. Une expérience formidable qui nous a permis de découvrir la culture britannique de manière authentique.",
            avatar: "PM"
        },
        {
            id: 3,
            name: "Sophie Leroy",
            role: "Étudiante en Art",
            text: "Des prix étudiants très avantageux et un service de qualité exceptionnelle. L'assistance 24/7 m'a été très utile pendant mon voyage à Rome. Je recommande Etudex à tous mes amis étudiants !",
            avatar: "SL"
        },
        {
            id: 4,
            name: "Thomas Dubois",
            role: "Étudiant en Architecture",
            text: "Berlin était incroyable ! L'organisation d'Etudex nous a permis de voir tous les sites historiques importants. Les hébergements étaient parfaits pour notre budget étudiant.",
            avatar: "TD"
        },
        {
            id: 5,
            name: "Emma Rousseau",
            role: "Étudiante en Littérature",
            text: "Amsterdam avec Etudex, c'était parfait ! Les croisières sur les canaux, les musées et l'ambiance de la ville. Tout était organisé à la perfection.",
            avatar: "ER"
        }
    ]
};

// Gestionnaire de données locales
class DataManager {
    constructor() {
        this.storageKey = 'etudex_data';
        this.initializeData();
    }

    // Initialiser les données si elles n'existent pas
    initializeData() {
        const existingData = localStorage.getItem(this.storageKey);
        if (!existingData) {
            this.saveData(defaultData);
        }
    }

    // Récupérer toutes les données
    getData() {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : defaultData;
    }

    // Sauvegarder toutes les données
    saveData(data) {
        localStorage.setItem(this.storageKey, JSON.stringify(data));
    }

    // Récupérer les destinations
    getDestinations() {
        return this.getData().destinations || [];
    }

    // Ajouter une destination
    addDestination(destination) {
        const data = this.getData();
        const newId = Math.max(...data.destinations.map(d => d.id), 0) + 1;
        destination.id = newId;
        data.destinations.push(destination);
        this.saveData(data);
        return destination;
    }

    // Mettre à jour une destination
    updateDestination(id, updatedDestination) {
        const data = this.getData();
        const index = data.destinations.findIndex(d => d.id === id);
        if (index !== -1) {
            data.destinations[index] = { ...data.destinations[index], ...updatedDestination };
            this.saveData(data);
            return data.destinations[index];
        }
        return null;
    }

    // Supprimer une destination
    deleteDestination(id) {
        const data = this.getData();
        data.destinations = data.destinations.filter(d => d.id !== id);
        this.saveData(data);
    }

    // Récupérer les services
    getServices() {
        return this.getData().services || [];
    }

    // Ajouter un service
    addService(service) {
        const data = this.getData();
        const newId = Math.max(...data.services.map(s => s.id), 0) + 1;
        service.id = newId;
        data.services.push(service);
        this.saveData(data);
        return service;
    }

    // Mettre à jour un service
    updateService(id, updatedService) {
        const data = this.getData();
        const index = data.services.findIndex(s => s.id === id);
        if (index !== -1) {
            data.services[index] = { ...data.services[index], ...updatedService };
            this.saveData(data);
            return data.services[index];
        }
        return null;
    }

    // Supprimer un service
    deleteService(id) {
        const data = this.getData();
        data.services = data.services.filter(s => s.id !== id);
        this.saveData(data);
    }

    // Récupérer les témoignages
    getTestimonials() {
        return this.getData().testimonials || [];
    }

    // Ajouter un témoignage
    addTestimonial(testimonial) {
        const data = this.getData();
        const newId = Math.max(...data.testimonials.map(t => t.id), 0) + 1;
        testimonial.id = newId;
        // Générer l'avatar automatiquement
        testimonial.avatar = testimonial.name.split(' ').map(n => n.charAt(0)).join('').toUpperCase();
        data.testimonials.push(testimonial);
        this.saveData(data);
        return testimonial;
    }

    // Mettre à jour un témoignage
    updateTestimonial(id, updatedTestimonial) {
        const data = this.getData();
        const index = data.testimonials.findIndex(t => t.id === id);
        if (index !== -1) {
            data.testimonials[index] = { ...data.testimonials[index], ...updatedTestimonial };
            // Mettre à jour l'avatar si le nom a changé
            if (updatedTestimonial.name) {
                data.testimonials[index].avatar = updatedTestimonial.name.split(' ').map(n => n.charAt(0)).join('').toUpperCase();
            }
            this.saveData(data);
            return data.testimonials[index];
        }
        return null;
    }

    // Supprimer un témoignage
    deleteTestimonial(id) {
        const data = this.getData();
        data.testimonials = data.testimonials.filter(t => t.id !== id);
        this.saveData(data);
    }

    // Réinitialiser aux données par défaut
    resetToDefault() {
        this.saveData(defaultData);
    }
}

// Instance globale du gestionnaire de données
const dataManager = new DataManager();