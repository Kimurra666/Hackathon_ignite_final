/* =========================================================
   student-details.js
   Handles:
   - Floating particles
   - Card tilt-on-hover
   - Select placeholder colour
   - Form validation
   - Back navigation (smooth exit)
   - Continue → student-dashboard (placeholder)
   ========================================================= */

'use strict';

// ── Helpers ──────────────────────────────────────────────────────────────────

function getBasePath() {
    var href = window.location.href;
    return href.substring(0, href.lastIndexOf('/') + 1);
}

function navigateTo(page) {
    document.body.classList.add('page-exit');
    setTimeout(function () {
        window.location.assign(getBasePath() + page);
    }, 280);
}

// ── Floating Particles ────────────────────────────────────────────────────────

(function createParticles() {
    var container = document.getElementById('particles');
    if (!container) return;
    var count = 18;
    for (var i = 0; i < count; i++) {
        var p = document.createElement('div');
        p.classList.add('particle');
        var size = Math.random() * 4 + 2;
        p.style.width  = size + 'px';
        p.style.height = size + 'px';
        p.style.left   = Math.random() * 100 + '%';
        p.style.animationDuration = (Math.random() * 12 + 10) + 's';
        p.style.animationDelay   = (Math.random() * 10) + 's';
        container.appendChild(p);
    }
})();

// ── Card Tilt on Hover ────────────────────────────────────────────────────────

var card = document.getElementById('studentDetailsCard');
if (card) {
    card.addEventListener('mousemove', function (e) {
        var rect    = card.getBoundingClientRect();
        var x       = e.clientX - rect.left;
        var y       = e.clientY - rect.top;
        var rotateX = ((y - rect.height / 2) / rect.height) * -2;
        var rotateY = ((x - rect.width  / 2) / rect.width)  *  2;
        card.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg)';
    });
    card.addEventListener('mouseenter', function () {
        card.style.transition = 'transform 0.1s ease-out';
    });
    card.addEventListener('mouseleave', function () {
        card.style.transition = 'transform 0.5s ease-out';
        card.style.transform  = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });
}

// ── Select Placeholder Colour ─────────────────────────────────────────────────

var branchSel   = document.getElementById('branch');
var semesterSel = document.getElementById('semester');

function syncSelectStyle(sel) {
    if (!sel) return;
    sel.addEventListener('change', function () {
        if (sel.value) {
            sel.classList.remove('placeholder-active');
        } else {
            sel.classList.add('placeholder-active');
        }
    });
}
syncSelectStyle(branchSel);
syncSelectStyle(semesterSel);

// ── Error Handling ────────────────────────────────────────────────────────────

var errorBox  = document.getElementById('errorMessage');
var errorText = document.getElementById('errorText');

function showError(msg) {
    errorText.textContent = msg;
    errorBox.classList.add('visible');
}

function hideError() {
    errorBox.classList.remove('visible');
}

function setGroupError(groupId, hasError) {
    var g = document.getElementById(groupId);
    if (!g) return;
    if (hasError) {
        g.classList.add('input-error');
    } else {
        g.classList.remove('input-error');
    }
}

// Clear per-field errors on interaction
document.getElementById('rollNumber').addEventListener('input', function () {
    setGroupError('rollGroup', false);
    hideError();
});
[branchSel, semesterSel].forEach(function (sel) {
    if (!sel) return;
    sel.addEventListener('change', function () {
        setGroupError(sel.id === 'branch' ? 'branchGroup' : 'semesterGroup', false);
        hideError();
    });
});

// ── Form Validation & Submit ──────────────────────────────────────────────────

var form      = document.getElementById('studentDetailsForm');
var btnCont   = document.getElementById('btnContinue');
var btnLoader = document.getElementById('btnLoader');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    var rollVal     = document.getElementById('rollNumber').value.trim();
    var branchVal   = branchSel ? branchSel.value   : '';
    var semesterVal = semesterSel ? semesterSel.value : '';

    // Reset error states
    setGroupError('rollGroup',     false);
    setGroupError('branchGroup',   false);
    setGroupError('semesterGroup', false);
    hideError();

    // Validate
    var errors = [];
    if (!rollVal)     { errors.push('rollGroup');     }
    if (!branchVal)   { errors.push('branchGroup');   }
    if (!semesterVal) { errors.push('semesterGroup'); }

    if (errors.length > 0) {
        errors.forEach(function (id) { setGroupError(id, true); });

        // Shake the card
        card.classList.remove('shake');
        void card.offsetWidth; // reflow to restart animation
        card.classList.add('shake');
        card.addEventListener('animationend', function () {
            card.classList.remove('shake');
        }, { once: true });

        showError('Please fill all details before continuing.');
        return;
    }

    // Save to sessionStorage so future pages can read it
    sessionStorage.setItem('sd_roll',     rollVal);
    sessionStorage.setItem('sd_branch',   branchVal);
    sessionStorage.setItem('sd_semester', semesterVal);

    // Loading state
    btnCont.classList.add('loading');
    btnCont.disabled = true;

    // Simulate async handoff (replace with real navigation target)
    setTimeout(function () {
        navigateTo('student-dashboard.html');
    }, 800);
});

// ── Back Navigation ───────────────────────────────────────────────────────────

var btnBack = document.getElementById('btnBack');
if (btnBack) {
    btnBack.addEventListener('click', function () {
        if (btnBack.classList.contains('disabled')) return;
        btnBack.classList.add('disabled');
        navigateTo('dashboard.html');
    });
}
