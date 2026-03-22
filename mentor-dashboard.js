// ===== Floating Particles =====
(function createParticles() {
    var container = document.getElementById('particles');
    if (!container) return;
    var count = 14;

    for (var i = 0; i < count; i++) {
        var p = document.createElement('div');
        p.classList.add('particle');
        var size = Math.random() * 3 + 1.5;
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDuration = (Math.random() * 14 + 12) + 's';
        p.style.animationDelay = (Math.random() * 10) + 's';
        container.appendChild(p);
    }
})();

// ===== Placement Card Hover Tilt =====
document.querySelectorAll('.placement-card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var centerX = rect.width / 2;
        var centerY = rect.height / 2;
        var rotateX = ((y - centerY) / centerY) * -3;
        var rotateY = ((x - centerX) / centerX) * 3;
        card.style.transform = 'perspective(800px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-4px)';
    });

    card.addEventListener('mouseleave', function () {
        card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)';
        card.style.transition = 'transform 0.5s ease-out';
    });

    card.addEventListener('mouseenter', function () {
        card.style.transition = 'transform 0.1s ease-out';
    });
});

// ===== Resume File Upload =====
var resumeInput = document.getElementById('resumeInput');
var resumeName = document.getElementById('resumeName');
var resumeUploadBtn = document.getElementById('resumeUploadBtn');
var resumeCard = document.getElementById('resumeCard');

if (resumeUploadBtn && resumeInput) {
    resumeUploadBtn.addEventListener('click', function () {
        resumeInput.click();
    });
}

if (resumeCard && resumeInput) {
    resumeCard.addEventListener('click', function (e) {
        if (e.target.closest('.resume-upload-btn')) return;
        resumeInput.click();
    });
}

if (resumeInput && resumeName) {
    resumeInput.addEventListener('change', function () {
        if (resumeInput.files && resumeInput.files.length > 0) {
            var fileName = resumeInput.files[0].name;
            resumeName.textContent = fileName;
            resumeName.classList.add('file-selected');
        } else {
            resumeName.textContent = 'No file chosen';
            resumeName.classList.remove('file-selected');
        }
    });
}

// ===== Input Focus Effects =====
document.querySelectorAll('.placement-input').forEach(function (input) {
    input.addEventListener('focus', function () {
        var card = input.closest('.placement-card');
        if (card) card.classList.add('input-focused');
    });
    input.addEventListener('blur', function () {
        var card = input.closest('.placement-card');
        if (card) card.classList.remove('input-focused');
    });
});

// ===== Submit Button — Transition to Approval State =====
var submitBtn = document.getElementById('btnSubmit');
if (submitBtn) {
    submitBtn.addEventListener('click', function () {
        var companyEl = document.getElementById('companyInput');
        var ctcEl = document.getElementById('ctcInput');
        var phoneEl = document.getElementById('phoneInput');

        var company = companyEl ? companyEl.value.trim() : '';
        var ctc = ctcEl ? ctcEl.value.trim() : '';
        var phone = phoneEl ? phoneEl.value.trim() : '';
        var hasResume = resumeInput && resumeInput.files && resumeInput.files.length > 0;

        if (!company || !ctc || !phone || !hasResume) {
            alert('Please fill in all fields and upload a resume.');
            return;
        }

        // --- Transition to submitted state ---

        // 1. Make all text inputs read-only and style them
        document.querySelectorAll('.placement-input').forEach(function (input) {
            input.readOnly = true;
            input.classList.add('input-submitted');
            var card = input.closest('.placement-card');
            if (card) card.classList.add('card-submitted');
        });

        // 2. Lock resume card
        if (resumeCard) {
            resumeCard.classList.add('card-submitted');
            resumeCard.style.cursor = 'default';
            // Remove click listener by cloning
            var newResumeCard = resumeCard.cloneNode(true);
            resumeCard.parentNode.replaceChild(newResumeCard, resumeCard);
            resumeCard = newResumeCard;
        }
        // Hide upload button
        var uploadBtn = document.querySelector('.resume-upload-btn');
        if (uploadBtn) uploadBtn.style.display = 'none';

        // 3. Update subtitle
        var subtitle = document.querySelector('.mentor-subtitle');
        if (subtitle) subtitle.textContent = 'Your placement details have been submitted';

        // 4. Replace Submit button with approval strap
        var actionsDiv = document.querySelector('.mentor-actions');
        if (actionsDiv) {
            actionsDiv.innerHTML = '' +
                '<div class="approval-strap">' +
                '   <div class="approval-pulse"></div>' +
                '   <i class="fas fa-clock"></i>' +
                '   <span>Waiting for Admin\'s Approval</span>' +
                '</div>';
            // Trigger animation
            setTimeout(function () {
                var strap = actionsDiv.querySelector('.approval-strap');
                if (strap) strap.classList.add('visible');
            }, 50);
        }

        // 5. Update card badges to show submitted checkmarks
        document.querySelectorAll('.card-submitted .placement-badge i').forEach(function (icon) {
            icon.className = 'fas fa-check-circle';
            icon.closest('.placement-badge').classList.add('badge-submitted');
        });
    });
}

// ===== Logout Button =====
var logoutBtn = document.getElementById('btnLogout');
if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
        var currentUrl = window.location.href;
        var basePath = currentUrl.substring(0, currentUrl.lastIndexOf('/') + 1);
        window.location.assign(basePath + 'index.html');
    });
}
