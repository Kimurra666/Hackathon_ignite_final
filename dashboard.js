// ===== Floating Particles =====
(function createParticles() {
    var container = document.getElementById('particles');
    if (!container) return;
    var count = 18;

    for (var i = 0; i < count; i++) {
        var p = document.createElement('div');
        p.classList.add('particle');
        var size = Math.random() * 4 + 2;
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDuration = (Math.random() * 12 + 10) + 's';
        p.style.animationDelay = (Math.random() * 10) + 's';
        container.appendChild(p);
    }
})();

// ===== Card Tilt Effect on Hover =====
var card = document.getElementById('dashboardCard');

if (card) {
    card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var centerX = rect.width / 2;
        var centerY = rect.height / 2;
        var rotateX = ((y - centerY) / centerY) * -2;
        var rotateY = ((x - centerX) / centerX) * 2;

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

// ===== Role Card Click Handlers =====
var mentorBtn = document.getElementById('roleMentor');
var studentBtn = document.getElementById('roleStudent');

if (mentorBtn) {
    mentorBtn.addEventListener('click', function () {
        var currentUrl = window.location.href;
        var basePath = currentUrl.substring(0, currentUrl.lastIndexOf('/') + 1);
        window.location.assign(basePath + 'mentor-dashboard.html');
    });
}

if (studentBtn) {
    studentBtn.addEventListener('click', function () {
        var currentUrl = window.location.href;
        var basePath = currentUrl.substring(0, currentUrl.lastIndexOf('/') + 1);
        window.location.assign(basePath + 'student-details.html');
    });
}
