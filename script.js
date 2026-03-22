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

// ===== Toggle Password Visibility =====
const toggleBtn = document.getElementById('togglePassword');
const passwordField = document.getElementById('password');

if (toggleBtn && passwordField) {
    toggleBtn.addEventListener('click', function () {
        const isPassword = passwordField.type === 'password';
        passwordField.type = isPassword ? 'text' : 'password';
        const icon = toggleBtn.querySelector('i');
        if (isPassword) {
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        } else {
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        }
    });
}

// ===== Login Credential Validation =====
const loginForm = document.getElementById('loginForm');
const btnLogin = document.getElementById('btnLogin');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');

// Hardcoded fallback credentials (original)
const VALID_CREDENTIALS = {
    enrollment: '25111074',
    fullname: 'Harsh Shukla',
    email: 'harshshukla2005@gmail.com',
    password: '@harsh1234'
};

// ===== Helper: Get registered users from localStorage =====
function getRegisteredUsers() {
    try {
        var users = JSON.parse(localStorage.getItem('placement_users') || '[]');
        return Array.isArray(users) ? users : [];
    } catch (e) {
        return [];
    }
}

// ===== Validate against registered users =====
function findRegisteredUser(enrollment, fullname, email, password) {
    var users = getRegisteredUsers();
    return users.find(function (u) {
        return u.enrollment === enrollment &&
               u.name === fullname &&
               u.email.toLowerCase() === email.toLowerCase() &&
               u.password === password;
    });
}

function showError(msg) {
    if (!errorText || !errorMessage) return;
    errorText.textContent = msg;
    errorMessage.classList.add('visible');
    // Shake the card
    const card = document.getElementById('loginCard');
    if (card) {
        card.classList.add('shake');
        setTimeout(function () { card.classList.remove('shake'); }, 500);
    }
    // Auto-hide error after 4 seconds
    setTimeout(function () {
        errorMessage.classList.remove('visible');
    }, 4000);
}

function goToDashboard() {
    // Build the dashboard URL relative to the current page location
    var currentUrl = window.location.href;
    var basePath = currentUrl.substring(0, currentUrl.lastIndexOf('/') + 1);
    var dashboardUrl = basePath + 'dashboard.html';
    window.location.assign(dashboardUrl);
}

if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        e.stopPropagation();

        var enrollmentEl = document.getElementById('enrollment');
        var fullnameEl = document.getElementById('fullname');
        var emailEl = document.getElementById('email');
        var passwordEl = document.getElementById('password');

        var enrollment = enrollmentEl ? enrollmentEl.value.trim() : '';
        var fullname = fullnameEl ? fullnameEl.value.trim() : '';
        var email = emailEl ? emailEl.value.trim() : '';
        var password = passwordEl ? passwordEl.value : '';

        // Check empty fields
        if (!enrollment || !fullname || !email || !password) {
            showError('Please fill all fields');
            return;
        }

        // Show loading state
        btnLogin.classList.add('loading');
        btnLogin.disabled = true;
        if (errorMessage) errorMessage.classList.remove('visible');

        // Simulate brief network delay for polish
        setTimeout(function () {
            // Check hardcoded credentials first
            var isHardcoded = (
                enrollment === VALID_CREDENTIALS.enrollment &&
                fullname === VALID_CREDENTIALS.fullname &&
                email === VALID_CREDENTIALS.email &&
                password === VALID_CREDENTIALS.password
            );

            // Check registered users from localStorage
            var registeredUser = findRegisteredUser(enrollment, fullname, email, password);

            if (isHardcoded || registeredUser) {
                // Save user name to session for the home dashboard
                sessionStorage.setItem('user_fullname', fullname);
                sessionStorage.setItem('user_email', email);
                sessionStorage.setItem('user_enrollment', enrollment);

                // Success — green flash then redirect
                btnLogin.classList.remove('loading');
                btnLogin.style.background = 'linear-gradient(135deg, #059669, #10b981)';
                var btnText = btnLogin.querySelector('.btn-text');
                if (btnText) btnText.textContent = '✓ Success';
                var btnArrow = btnLogin.querySelector('.btn-arrow');
                if (btnArrow) btnArrow.style.display = 'none';

                setTimeout(function () {
                    goToDashboard();
                }, 600);
            } else {
                // Failure
                btnLogin.classList.remove('loading');
                btnLogin.disabled = false;
                showError('Invalid login credentials. Please check your details or create an account.');
            }
        }, 1000);
    });
}

// ===== Create Account Button → Navigate to Sign Up =====
const btnCreate = document.getElementById('btnCreate');
if (btnCreate) {
    btnCreate.addEventListener('click', function () {
        var currentUrl = window.location.href;
        var basePath = currentUrl.substring(0, currentUrl.lastIndexOf('/') + 1);
        // Smooth page-out transition
        document.body.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        document.body.style.opacity = '0';
        document.body.style.transform = 'translateY(-12px)';
        setTimeout(function () {
            window.location.assign(basePath + 'signup.html');
        }, 400);
    });
}

// ===== Card Tilt Effect on Hover =====
const card = document.getElementById('loginCard');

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
