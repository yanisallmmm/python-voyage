from flask import Flask, render_template, request, redirect, url_for, session, flash, jsonify
from werkzeug.security import generate_password_hash, check_password_hash
import sqlite3
import os
from datetime import datetime
from functools import wraps

app = Flask(__name__)
app.secret_key = 'etudex-secret-key-2025'

# Configuration de la base de données
DATABASE = 'etudex.db'

def init_db():
    """Initialise la base de données avec les tables nécessaires"""
    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()
    
    # Table des utilisateurs
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            is_admin BOOLEAN DEFAULT FALSE,
            is_approved BOOLEAN DEFAULT FALSE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Table des messages de contact
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS contact_messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            message TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            is_read BOOLEAN DEFAULT FALSE
        )
    ''')
    
    # Table des destinations
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS destinations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            description TEXT NOT NULL,
            price REAL,
            duration TEXT,
            image_placeholder TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Table des services
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS services (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            description TEXT NOT NULL,
            icon TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Table des témoignages
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS testimonials (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            role TEXT NOT NULL,
            message TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Insérer des données par défaut si les tables sont vides
    cursor.execute('SELECT COUNT(*) FROM users WHERE is_admin = TRUE')
    if cursor.fetchone()[0] == 0:
        admin_password = generate_password_hash('admin123')
        cursor.execute('INSERT INTO users (name, email, password_hash, is_admin, is_approved) VALUES (?, ?, ?, ?, ?)',
                      ('Administrateur', 'admin@etudex.com', admin_password, True, True))
    
    # Données par défaut pour les destinations
    cursor.execute('SELECT COUNT(*) FROM destinations')
    if cursor.fetchone()[0] == 0:
        destinations_data = [
            ('Paris, France', 'Découvrez la ville lumière avec ses monuments emblématiques', 450.0, '5 jours', 'Paris, France'),
            ('Londres, UK', 'Explorez la capitale britannique et son histoire fascinante', 380.0, '4 jours', 'Londres, UK'),
            ('Rome, Italie', 'Plongez dans l\'histoire de l\'Empire romain', 420.0, '6 jours', 'Rome, Italie')
        ]
        cursor.executemany('INSERT INTO destinations (name, description, price, duration, image_placeholder) VALUES (?, ?, ?, ?, ?)', destinations_data)
    
    # Données par défaut pour les services
    cursor.execute('SELECT COUNT(*) FROM services')
    if cursor.fetchone()[0] == 0:
        services_data = [
            ('Réservations', 'Réservez facilement vos voyages en ligne', '📋'),
            ('Voyages organisés', 'Des voyages clés en main pour étudiants', '🌍'),
            ('Séjours étudiants', 'Programmes spéciaux pour étudiants', '🎓'),
            ('Assistance 24/7', 'Support disponible à tout moment', '📞')
        ]
        cursor.executemany('INSERT INTO services (name, description, icon) VALUES (?, ?, ?)', services_data)
    
    # Données par défaut pour les témoignages
    cursor.execute('SELECT COUNT(*) FROM testimonials')
    if cursor.fetchone()[0] == 0:
        testimonials_data = [
            ('Marie Dupont', 'Étudiante en Histoire', 'Un voyage inoubliable à Paris avec Etudex. L\'organisation était parfaite, l\'hébergement confortable et les visites guidées très enrichissantes.'),
            ('Pierre Martin', 'Étudiant en Langues', 'L\'équipe d\'Etudex a organisé parfaitement notre séjour à Londres. Tout était inclus, du transport aux activités.'),
            ('Sophie Leroy', 'Étudiante en Art', 'Des prix étudiants très avantageux et un service de qualité exceptionnelle. Je recommande Etudex à tous mes amis étudiants !')
        ]
        cursor.executemany('INSERT INTO testimonials (name, role, message) VALUES (?, ?, ?)', testimonials_data)
    
    conn.commit()
    conn.close()

def get_db_connection():
    """Établit une connexion à la base de données"""
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn

def login_required(f):
    """Décorateur pour les routes nécessitant une connexion"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            return redirect(url_for('auth'))
        return f(*args, **kwargs)
    return decorated_function

def admin_required(f):
    """Décorateur pour les routes nécessitant des droits admin"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            return redirect(url_for('auth'))
        
        conn = get_db_connection()
        user = conn.execute('SELECT is_admin FROM users WHERE id = ?', (session['user_id'],)).fetchone()
        conn.close()
        
        if not user or not user['is_admin']:
            flash('Accès non autorisé', 'error')
            return redirect(url_for('index'))
        return f(*args, **kwargs)
    return decorated_function

# Routes principales
@app.route('/')
def index():
    """Page d'accueil"""
    conn = get_db_connection()
    destinations = conn.execute('SELECT * FROM destinations LIMIT 3').fetchall()
    services = conn.execute('SELECT * FROM services LIMIT 4').fetchall()
    testimonials = conn.execute('SELECT * FROM testimonials LIMIT 3').fetchall()
    conn.close()
    
    return render_template('index.html', 
                         destinations=destinations, 
                         services=services, 
                         testimonials=testimonials)

@app.route('/destinations')
def destinations():
    """Page des destinations"""
    conn = get_db_connection()
    destinations = conn.execute('SELECT * FROM destinations ORDER BY created_at DESC').fetchall()
    conn.close()
    
    return render_template('destinations.html', destinations=destinations)

@app.route('/services')
def services():
    """Page des services"""
    conn = get_db_connection()
    services = conn.execute('SELECT * FROM services ORDER BY created_at DESC').fetchall()
    conn.close()
    
    return render_template('services.html', services=services)

@app.route('/temoignages')
def temoignages():
    """Page des témoignages"""
    conn = get_db_connection()
    testimonials = conn.execute('SELECT * FROM testimonials ORDER BY created_at DESC').fetchall()
    conn.close()
    
    return render_template('temoignages.html', testimonials=testimonials)

@app.route('/contact', methods=['GET', 'POST'])
def contact():
    """Page de contact avec formulaire"""
    if request.method == 'POST':
        name = request.form['name']
        email = request.form['email']
        message = request.form['message']
        
        if name and email and message:
            conn = get_db_connection()
            conn.execute('INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)',
                        (name, email, message))
            conn.commit()
            conn.close()
            
            flash('Votre message a été envoyé avec succès !', 'success')
            return redirect(url_for('contact'))
        else:
            flash('Veuillez remplir tous les champs', 'error')
    
    return render_template('contact.html')

@app.route('/auth', methods=['GET', 'POST'])
def auth():
    """Page d'authentification (connexion/inscription)"""
    if request.method == 'POST':
        action = request.form.get('action')
        
        if action == 'login':
            email = request.form['email']
            password = request.form['password']
            
            conn = get_db_connection()
            user = conn.execute('SELECT * FROM users WHERE email = ?', (email,)).fetchone()
            conn.close()
            
            if user and check_password_hash(user['password_hash'], password):
                if user['is_approved']:
                    session['user_id'] = user['id']
                    session['user_name'] = user['name']
                    session['is_admin'] = user['is_admin']
                    
                    if user['is_admin']:
                        return redirect(url_for('admin'))
                    else:
                        return redirect(url_for('profil'))
                else:
                    flash('Votre compte est en attente d\'approbation', 'warning')
            else:
                flash('Email ou mot de passe incorrect', 'error')
        
        elif action == 'register':
            name = request.form['name']
            email = request.form['email']
            password = request.form['password']
            
            if name and email and password:
                conn = get_db_connection()
                existing_user = conn.execute('SELECT id FROM users WHERE email = ?', (email,)).fetchone()
                
                if existing_user:
                    flash('Un compte avec cet email existe déjà', 'error')
                else:
                    password_hash = generate_password_hash(password)
                    conn.execute('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
                               (name, email, password_hash))
                    conn.commit()
                    flash('Compte créé avec succès ! En attente d\'approbation.', 'success')
                
                conn.close()
            else:
                flash('Veuillez remplir tous les champs', 'error')
    
    return render_template('auth.html')

@app.route('/profil')
@login_required
def profil():
    """Page de profil utilisateur"""
    conn = get_db_connection()
    user = conn.execute('SELECT * FROM users WHERE id = ?', (session['user_id'],)).fetchone()
    conn.close()
    
    return render_template('profil.html', user=user)

@app.route('/admin')
@admin_required
def admin():
    """Page d'administration"""
    conn = get_db_connection()
    
    # Statistiques
    stats = {
        'total_users': conn.execute('SELECT COUNT(*) as count FROM users').fetchone()['count'],
        'pending_users': conn.execute('SELECT COUNT(*) as count FROM users WHERE is_approved = FALSE').fetchone()['count'],
        'total_messages': conn.execute('SELECT COUNT(*) as count FROM contact_messages').fetchone()['count'],
        'unread_messages': conn.execute('SELECT COUNT(*) as count FROM contact_messages WHERE is_read = FALSE').fetchone()['count']
    }
    
    # Données pour les onglets
    users = conn.execute('SELECT * FROM users ORDER BY created_at DESC').fetchall()
    messages = conn.execute('SELECT * FROM contact_messages ORDER BY created_at DESC').fetchall()
    destinations = conn.execute('SELECT * FROM destinations ORDER BY created_at DESC').fetchall()
    services = conn.execute('SELECT * FROM services ORDER BY created_at DESC').fetchall()
    testimonials = conn.execute('SELECT * FROM testimonials ORDER BY created_at DESC').fetchall()
    
    conn.close()
    
    return render_template('admin.html', 
                         stats=stats, 
                         users=users, 
                         messages=messages,
                         destinations=destinations,
                         services=services,
                         testimonials=testimonials)

@app.route('/logout')
def logout():
    """Déconnexion"""
    session.clear()
    flash('Vous avez été déconnecté', 'info')
    return redirect(url_for('index'))

# Routes API pour l'administration
@app.route('/api/admin/approve_user/<int:user_id>', methods=['POST'])
@admin_required
def approve_user(user_id):
    """Approuver un utilisateur"""
    conn = get_db_connection()
    conn.execute('UPDATE users SET is_approved = TRUE WHERE id = ?', (user_id,))
    conn.commit()
    conn.close()
    
    return jsonify({'success': True})

@app.route('/api/admin/destinations', methods=['POST'])
@admin_required
def add_destination():
    """Ajouter une destination"""
    data = request.get_json()
    
    conn = get_db_connection()
    conn.execute('INSERT INTO destinations (name, description, price, duration, image_placeholder) VALUES (?, ?, ?, ?, ?)',
                (data['name'], data['description'], data['price'], data['duration'], data['image']))
    conn.commit()
    conn.close()
    
    return jsonify({'success': True})

@app.route('/api/admin/destinations/<int:dest_id>', methods=['PUT'])
@admin_required
def update_destination(dest_id):
    """Modifier une destination"""
    data = request.get_json()
    
    conn = get_db_connection()
    conn.execute('UPDATE destinations SET name = ?, description = ?, price = ?, duration = ?, image_placeholder = ? WHERE id = ?',
                (data['name'], data['description'], data['price'], data['duration'], data['image'], dest_id))
    conn.commit()
    conn.close()
    
    return jsonify({'success': True})

@app.route('/api/admin/destinations/<int:dest_id>', methods=['DELETE'])
@admin_required
def delete_destination(dest_id):
    """Supprimer une destination"""
    conn = get_db_connection()
    conn.execute('DELETE FROM destinations WHERE id = ?', (dest_id,))
    conn.commit()
    conn.close()
    
    return jsonify({'success': True})

@app.route('/api/admin/services', methods=['POST'])
@admin_required
def add_service():
    """Ajouter un service"""
    data = request.get_json()
    
    conn = get_db_connection()
    conn.execute('INSERT INTO services (name, description, icon) VALUES (?, ?, ?)',
                (data['name'], data['description'], data['icon']))
    conn.commit()
    conn.close()
    
    return jsonify({'success': True})

@app.route('/api/admin/services/<int:service_id>', methods=['PUT'])
@admin_required
def update_service(service_id):
    """Modifier un service"""
    data = request.get_json()
    
    conn = get_db_connection()
    conn.execute('UPDATE services SET name = ?, description = ?, icon = ? WHERE id = ?',
                (data['name'], data['description'], data['icon'], service_id))
    conn.commit()
    conn.close()
    
    return jsonify({'success': True})

@app.route('/api/admin/services/<int:service_id>', methods=['DELETE'])
@admin_required
def delete_service(service_id):
    """Supprimer un service"""
    conn = get_db_connection()
    conn.execute('DELETE FROM services WHERE id = ?', (service_id,))
    conn.commit()
    conn.close()
    
    return jsonify({'success': True})

@app.route('/api/admin/testimonials', methods=['POST'])
@admin_required
def add_testimonial():
    """Ajouter un témoignage"""
    data = request.get_json()
    
    conn = get_db_connection()
    conn.execute('INSERT INTO testimonials (name, role, message) VALUES (?, ?, ?)',
                (data['name'], data['role'], data['message']))
    conn.commit()
    conn.close()
    
    return jsonify({'success': True})

@app.route('/api/admin/testimonials/<int:testimonial_id>', methods=['PUT'])
@admin_required
def update_testimonial(testimonial_id):
    """Modifier un témoignage"""
    data = request.get_json()
    
    conn = get_db_connection()
    conn.execute('UPDATE testimonials SET name = ?, role = ?, message = ? WHERE id = ?',
                (data['name'], data['role'], data['message'], testimonial_id))
    conn.commit()
    conn.close()
    
    return jsonify({'success': True})

@app.route('/api/admin/testimonials/<int:testimonial_id>', methods=['DELETE'])
@admin_required
def delete_testimonial(testimonial_id):
    """Supprimer un témoignage"""
    conn = get_db_connection()
    conn.execute('DELETE FROM testimonials WHERE id = ?', (testimonial_id,))
    conn.commit()
    conn.close()
    
    return jsonify({'success': True})

if __name__ == '__main__':
    init_db()
    app.run(host='0.0.0.0', port=5000, debug=True)