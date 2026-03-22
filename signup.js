// ===== Floating Particles =====
(function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    const count = 18;

    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.classList.add('particle');
        const size = Math.random() * 4 + 2;
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDuration = (Math.random() * 12 + 10) + 's';
        p.style.animationDelay = (Math.random() * 10) + 's';
        container.appendChild(p);
    }
})();

// ===== DOM Elements =====
const signupForm = document.getElementById('signupForm');
const btnSignup = document.getElementById('btnSignup');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');
const successMessage = document.getElementById('successMessage');
const successText = document.getElementById('successText');

const nameInput = document.getElementById('signupName');
const emailInput = document.getElementById('signupEmail');
const enrollmentInput = document.getElementById('signupEnrollment');
const passwordInput = document.getElementById('signupPassword');
const confirmInput = document.getElementById('signupConfirm');

const nameGroup = document.getElementById('nameGroup');
const emailGroup = document.getElementById('emailGroup');
const enrollmentGroup = document.getElementById('enrollmentGroup');
const passwordGroup = document.getElementById('passwordGroup');
const confirmGroup = document.getElementById('confirmGroup');

// ===== Toggle Password Visibility =====
function setupToggle(btnId, inputId) {
    const btn = document.getElementById(btnId);
    const field = document.getElementById(inputId);
    if (btn && field) {
        btn.addEventListener('click', function () {
            const isPassword = field.type === 'password';
            field.type = isPassword ? 'text' : 'password';
            const icon = btn.querySelector('i');
            if (isPassword) {
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            } else {
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            }
        });
    }
}

setupToggle('togglePassword', 'signupPassword');
setupToggle('toggleConfirm', 'signupConfirm');

// ===== Password Strength Meter =====
const strengthMeter = document.getElementById('passwordStrength');

if (passwordInput && strengthMeter) {
    passwordInput.addEventListener('input', function () {
        const val = passwordInput.value;
        strengthMeter.classList.remove('strength-weak', 'strength-medium', 'strength-strong');

        if (val.length === 0) {
            strengthMeter.classList.remove('active');
            return;
        }

        strengthMeter.classList.add('active');

        let score = 0;
        if (val.length >= 6) score++;
        if (val.length >= 10) score++;
        if (/[A-Z]/.test(val)) score++;
        if (/[0-9]/.test(val)) score++;
        if (/[^A-Za-z0-9]/.test(val)) score++;

        if (score <= 2) {
            strengthMeter.classList.add('strength-weak');
        } else if (score <= 3) {
            strengthMeter.classList.add('strength-medium');
        } else {
            strengthMeter.classList.add('strength-strong');
        }
    });
}

// ===== Utility: Show / Hide Error =====
function clearErrors() {
    [nameGroup, emailGroup, enrollmentGroup, passwordGroup, confirmGroup].forEach(function (g) {
        if (g) g.classList.remove('input-error');
    });
    if (errorMessage) errorMessage.classList.remove('visible');
    if (successMessage) successMessage.classList.remove('visible');
}

function showError(msg, group) {
    if (!errorText || !errorMessage) return;
    errorText.textContent = msg;
    errorMessage.classList.add('visible');
    if (successMessage) successMessage.classList.remove('visible');

    if (group) group.classList.add('input-error');

    // Shake the card
    const card = document.getElementById('signupCard');
    if (card) {
        card.classList.add('shake');
        setTimeout(function () { card.classList.remove('shake'); }, 500);
    }

    // Auto-hide after 4s
    setTimeout(function () {
        errorMessage.classList.remove('visible');
    }, 4000);
}

function showSuccess(msg) {
    if (!successText || !successMessage) return;
    successText.textContent = msg;
    successMessage.classList.add('visible');
    if (errorMessage) errorMessage.classList.remove('visible');
}

// ===== Helpers =====
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getRegisteredUsers() {
    try {
        var users = JSON.parse(localStorage.getItem('placement_users') || '[]');
        return Array.isArray(users) ? users : [];
    } catch (e) {
        return [];
    }
}

function saveUser(user) {
    var users = getRegisteredUsers();
    users.push(user);
    localStorage.setItem('placement_users', JSON.stringify(users));
}

// ===== Form Submission =====
if (signupForm) {
    signupForm.addEventListener('submit', function (e) {
        e.preventDefault();
        e.stopPropagation();
        clearErrors();

        var name = nameInput ? nameInput.value.trim() : '';
        var email = emailInput ? emailInput.value.trim() : '';
        var enrollment = enrollmentInput ? enrollmentInput.value.trim() : '';
        var password = passwordInput ? passwordInput.value : '';
        var confirm = confirmInput ? confirmInput.value : '';

        // --- Validations ---
        if (!name) {
            showError('Please enter your full name', nameGroup);
            return;
        }
        if (name.length < 2) {
            showError('Name must be at least 2 characters', nameGroup);
            return;
        }

        if (!email) {
            showError('Please enter your email address', emailGroup);
            return;
        }
        if (!isValidEmail(email)) {
            showError('Please enter a valid email address', emailGroup);
            return;
        }

        if (!enrollment) {
            showError('Please enter your enrollment number', enrollmentGroup);
            return;
        }
        if (enrollment.length < 3) {
            showError('Enrollment number seems too short', enrollmentGroup);
            return;
        }

        // Check uniqueness of enrollment
        var existingUsers = getRegisteredUsers();
        var enrollmentExists = existingUsers.some(function (u) {
            return u.enrollment === enrollment;
        });
        if (enrollmentExists) {
            showError('An account with this enrollment number already exists', enrollmentGroup);
            return;
        }

        // Check email uniqueness too
        var emailExists = existingUsers.some(function (u) {
            return u.email.toLowerCase() === email.toLowerCase();
        });
        if (emailExists) {
            showError('An account with this email already exists', emailGroup);
            return;
        }

        if (!password) {
            showError('Please create a password', passwordGroup);
            return;
        }
        if (password.length < 6) {
            showError('Password must be at least 6 characters', passwordGroup);
            return;
        }

        if (!confirm) {
            showError('Please confirm your password', confirmGroup);
            return;
        }
        if (password !== confirm) {
            showError('Passwords do not match', confirmGroup);
            return;
        }

        // --- All valid: save and redirect ---
        btnSignup.classList.add('loading');
        btnSignup.disabled = true;

        setTimeout(function () {
            // Save user
            saveUser({
                name: name,
                email: email,
                enrollment: enrollment,
                password: password,
                createdAt: new Date().toISOString()
            });

            // Success UI
            btnSignup.classList.remove('loading');
            btnSignup.style.background = 'linear-gradient(135deg, #059669, #10b981)';
            var btnText = btnSignup.querySelector('.btn-text');
            if (btnText) btnText.textContent = '✓ Account Created';
            var btnArrow = btnSignup.querySelector('.btn-arrow');
            if (btnArrow) btnArrow.style.display = 'none';

            showSuccess('Account created successfully. Redirecting to login...');

            // Redirect to login after delay
            setTimeout(function () {
                var currentUrl = window.location.href;
                var basePath = currentUrl.substring(0, currentUrl.lastIndexOf('/') + 1);
                window.location.assign(basePath + 'index.html');
            }, 1800);

        }, 1200);
    });
}

// ===== Card Tilt Effect on Hover =====
const card = document.getElementById('signupCard');

if (card) {
    card.addEventListener('mousemove', function (e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -3;
        const rotateY = ((x - centerX) / centerX) * 3;

        card.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg)';
    });

    card.addEventListener('mouseleave', function () {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        card.style.transition = 'transform 0.5s ease-out';
    });

    card.addEventListener('mouseenter', function () {
        card.style.transition = 'transform 0.1s ease-out';
    });
}

// ===== Input Focus Animations =====
document.querySelectorAll('.input-field').forEach(function (input) {
    input.addEventListener('focus', function () {
        var group = input.closest('.input-group');
        if (group) group.style.transform = 'scale(1.01)';
    });
    input.addEventListener('blur', function () {
        var group = input.closest('.input-group');
        if (group) group.style.transform = 'scale(1)';
    });
});
