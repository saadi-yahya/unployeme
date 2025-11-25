// ===== VÉRIFICATION AUTHENTIFICATION À LA CHARGE DE LA PAGE =====
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const currentUser = sessionStorage.getItem('currentUser');
    
    // Si l'utilisateur est sur la page principale (index.html) et n'est pas connecté
    if (currentPage === 'index.html' || currentPage === '') {
        if (!currentUser) {
            // Rediriger vers signin.html
            window.location.href = 'signin.html';
            return;
        } else {
            // Afficher le message de bienvenue
            const user = JSON.parse(currentUser);
            const greeting = document.getElementById('userGreeting');
            if (greeting) {
                greeting.textContent = `👋 Bienvenue, ${user.fullname}!`;
            }
        }
    }
    
    // Gestion de la déconnexion
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            sessionStorage.removeItem('currentUser');
            window.location.href = 'signin.html';
        });
    }
});

// ===== VALIDATION HELPERS =====
const validators = {
    fullname: (value) => {
        if (!value) return 'Le nom complet est requis';
        if (value.length < 3) return 'Le nom doit contenir au moins 3 caractères';
        if (!/^[a-zA-ZÀ-ÿ\s'-]+$/.test(value)) return 'Le nom contient des caractères invalides';
        return null;
    },

    email: (value) => {
        if (!value) return 'L\'email est requis';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Email invalide';
        return null;
    },

    password: (value) => {
        if (!value) return 'Le mot de passe est requis';
        if (value.length < 8) return 'Le mot de passe doit contenir au moins 8 caractères';
        if (!/[A-Z]/.test(value)) return 'Le mot de passe doit contenir au moins 1 majuscule';
        if (!/[0-9]/.test(value)) return 'Le mot de passe doit contenir au moins 1 chiffre';
        return null;
    },

    confirmPassword: (password, confirmPassword) => {
        if (!confirmPassword) return 'Veuillez confirmer votre mot de passe';
        if (password !== confirmPassword) return 'Les mots de passe ne correspondent pas';
        return null;
    }
};

// ===== AFFICHER MESSAGE D'ERREUR =====
function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(`error-${fieldId}`);
    
    if (field) {
        field.classList.add('error');
        field.classList.remove('success');
    }
    
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

// ===== MASQUER MESSAGE D'ERREUR =====
function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(`error-${fieldId}`);
    
    if (field) {
        field.classList.remove('error');
        field.classList.add('success');
    }
    
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }
}

// ===== AFFICHER NOTIFICATION =====
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    if (!notification) return;
    
    notification.textContent = message;
    notification.className = `notification show ${type}`;
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// ===== TOGGLE AFFICHAGE MOT DE PASSE =====
document.querySelectorAll('.toggle-password').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = btn.dataset.target;
        const input = document.getElementById(targetId);
        
        if (input.type === 'password') {
            input.type = 'text';
            btn.textContent = '🙈';
        } else {
            input.type = 'password';
            btn.textContent = '👁️';
        }
    });
});

// ===== GESTION FORMULAIRE SIGN UP =====
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const fullname = document.getElementById('fullname').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const terms = document.getElementById('terms').checked;
        
        let isValid = true;
        
        // Valider fullname
        const fullnameError = validators.fullname(fullname);
        if (fullnameError) {
            showError('fullname', fullnameError);
            isValid = false;
        } else {
            clearError('fullname');
        }
        
        // Valider email
        const emailError = validators.email(email);
        if (emailError) {
            showError('email', emailError);
            isValid = false;
        } else {
            const users = JSON.parse(localStorage.getItem('users')) || [];
            if (users.some(u => u.email === email)) {
                showError('email', 'Cet email est déjà utilisé');
                isValid = false;
            } else {
                clearError('email');
            }
        }
        
        // Valider password
        const passwordError = validators.password(password);
        if (passwordError) {
            showError('password', passwordError);
            isValid = false;
        } else {
            clearError('password');
        }
        
        // Valider confirm password
        const confirmError = validators.confirmPassword(password, confirmPassword);
        if (confirmError) {
            showError('confirm-password', confirmError);
            isValid = false;
        } else {
            clearError('confirm-password');
        }
        
        // Valider terms
        if (!terms) {
            showError('terms', 'Vous devez accepter les conditions d\'utilisation');
            isValid = false;
        } else {
            clearError('terms');
        }
        
        // Si tout est valide
        if (isValid) {
            const users = JSON.parse(localStorage.getItem('users')) || [];
            users.push({
                id: Date.now(),
                fullname,
                email,
                password: btoa(password),
                createdAt: new Date().toISOString()
            });
            localStorage.setItem('users', JSON.stringify(users));
            
            // Sauvegarder la session
            sessionStorage.setItem('currentUser', JSON.stringify({
                id: Date.now(),
                fullname,
                email
            }));
            
            showNotification('Inscription réussie! Redirection...', 'success');
            
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        }
    });
    
    // Validation en temps réel
    document.getElementById('fullname').addEventListener('blur', (e) => {
        const error = validators.fullname(e.target.value);
        if (error) {
            showError('fullname', error);
        } else {
            clearError('fullname');
        }
    });
    
    document.getElementById('email').addEventListener('blur', (e) => {
        const error = validators.email(e.target.value);
        if (error) {
            showError('email', error);
        } else {
            clearError('email');
        }
    });
    
    document.getElementById('password').addEventListener('blur', (e) => {
        const error = validators.password(e.target.value);
        if (error) {
            showError('password', error);
        } else {
            clearError('password');
        }
    });
}

// ===== GESTION FORMULAIRE SIGN IN =====
const signinForm = document.getElementById('signinForm');
if (signinForm) {
    signinForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('signin-email').value.trim();
        const password = document.getElementById('signin-password').value;
        const remember = document.getElementById('remember').checked;
        
        let isValid = true;
        
        // Valider email
        const emailError = validators.email(email);
        if (emailError) {
            showError('signin-email', emailError);
            isValid = false;
        } else {
            clearError('signin-email');
        }
        
        // Valider password
        if (!password) {
            showError('signin-password', 'Le mot de passe est requis');
            isValid = false;
        } else {
            clearError('signin-password');
        }
        
        if (isValid) {
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const user = users.find(u => u.email === email && u.password === btoa(password));
            
            if (user) {
                if (remember) {
                    localStorage.setItem('lastEmail', email);
                }
                
                // Sauvegarder session
                sessionStorage.setItem('currentUser', JSON.stringify({
                    id: user.id,
                    fullname: user.fullname,
                    email: user.email
                }));
                
                showNotification('Connexion réussie! Redirection...', 'success');
                
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            } else {
                showNotification('Email ou mot de passe incorrect', 'error');
            }
        }
    });
    
    const lastEmail = localStorage.getItem('lastEmail');
    if (lastEmail) {
        document.getElementById('signin-email').value = lastEmail;
        document.getElementById('remember').checked = true;
    }
}
