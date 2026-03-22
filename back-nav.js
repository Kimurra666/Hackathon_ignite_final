/**
 * Back Navigation Module
 * – smooth page-exit transition
 * – double-click prevention
 * – fallback to Login (index.html) when no history exists
 */
(function () {
    'use strict';

    const FALLBACK_URL = 'index.html';
    const EXIT_DURATION = 280; // ms — matches CSS pageFadeOut

    const btn = document.getElementById('btnBack');
    if (!btn) return;

    btn.addEventListener('click', function () {
        // Prevent double clicks
        if (btn.classList.contains('disabled')) return;
        btn.classList.add('disabled');

        // Play page-exit animation
        document.body.classList.add('page-exit');

        setTimeout(function () {
            // If there is meaningful history, go back; otherwise redirect to login
            if (window.history.length > 1) {
                window.history.back();
            } else {
                window.location.href = FALLBACK_URL;
            }
        }, EXIT_DURATION);
    });
})();
