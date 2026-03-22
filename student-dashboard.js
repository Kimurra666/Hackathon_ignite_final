/* =========================================================
   student-dashboard.js
   Placement Records Page — handles:
   • Reading user data (name, branch, semester) from sessionStorage
   • Strict branch-based filtering of real NIT Raipur placement data
   • Rendering filtered records in a clean HTML table
   • Search within filtered records
   • Header scroll behaviour, hamburger menu, particles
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
    var count = 22;
    for (var i = 0; i < count; i++) {
        var p = document.createElement('div');
        p.classList.add('particle');
        var size = Math.random() * 4 + 2;
        p.style.width  = size + 'px';
        p.style.height = size + 'px';
        p.style.left   = Math.random() * 100 + '%';
        p.style.animationDuration = (Math.random() * 14 + 10) + 's';
        p.style.animationDelay   = (Math.random() * 10) + 's';
        container.appendChild(p);
    }
})();

// ── Read User Data from sessionStorage ────────────────────────────────────────

var userName     = sessionStorage.getItem('user_fullname') || 'Harsh Shukla';
var userBranch   = sessionStorage.getItem('sd_branch')     || 'CSE';
var userSemester = sessionStorage.getItem('sd_semester')   || '8';
var batchYear    = 2025;

// ── Populate Welcome Section ──────────────────────────────────────────────────

var welcomeNameEl = document.getElementById('welcomeName');
if (welcomeNameEl) welcomeNameEl.textContent = userName + '!';

var branchTextEl = document.getElementById('branchText');
if (branchTextEl) branchTextEl.textContent = userBranch;

var batchTextEl = document.getElementById('batchText');
if (batchTextEl) batchTextEl.textContent = 'Batch ' + batchYear;

var semesterTextEl = document.getElementById('semesterText');
if (semesterTextEl) semesterTextEl.textContent = 'Sem ' + userSemester;

var profileNameEl = document.getElementById('profileName');
if (profileNameEl) profileNameEl.textContent = userName.split(' ')[0];

var profileAvatarEl = document.getElementById('profileAvatar');
if (profileAvatarEl) {
    var initials = userName.split(' ').map(function(n){ return n.charAt(0).toUpperCase(); }).join('');
    if (initials.length > 2) initials = initials.substring(0, 2);
    profileAvatarEl.innerHTML = '<span>' + initials + '</span>';
}

// ── Branch Full-Name Mapping (for display in badges) ──────────────────────────

var branchFullNames = {
    'CSE': 'Computer Science & Engineering',
    'IT':  'Information Technology',
    'ECE': 'Electronics & Communication',
    'EE':  'Electrical Engineering',
    'ME':  'Mechanical Engineering',
    'CE':  'Civil Engineering',
    'CH':  'Chemical Engineering',
    'MME': 'Metallurgical & Materials Engineering',
    'BIO': 'Biomedical Engineering',
    'MCA': 'MCA',
    'MBA': 'MBA'
};

// Update branch badge
var recordsBadge = document.getElementById('recordsBranchBadge');
if (recordsBadge) {
    recordsBadge.textContent = 'Branch: ' + (branchFullNames[userBranch] || userBranch);
}

// ══════════════════════════════════════════════════════════════════════════════
// ██  REAL PLACEMENT DATA — Parsed from txt.md (88 students, 10 branches)  ██
// ══════════════════════════════════════════════════════════════════════════════

var allPlacementData = [

    // ── BIOMEDICAL (BIO) — 1 Student ──
    { name: 'Manthan Ajit Godeshwar', branch: 'BIO', company: 'Amazon', ctc: 15 },

    // ── CHEMICAL (CH) — 5 Students ──
    { name: 'Aishwary Kumar Singh', branch: 'CH', company: 'Tata Elxsi', ctc: 10 },
    { name: 'Amitabh Shukla',       branch: 'CH', company: 'Tata Elxsi', ctc: 10 },
    { name: 'Arshi Khan',           branch: 'CH', company: 'Tata Steel',  ctc: 12.17 },
    { name: 'Ayush Dubey',          branch: 'CH', company: 'Tata Elxsi', ctc: 10 },
    { name: 'Medha Kumari',         branch: 'CH', company: 'Tata Steel',  ctc: 12.17 },

    // ── CIVIL (CE) — 1 Student ──
    { name: 'Nikhil Gupta', branch: 'CE', company: 'Amazon', ctc: 15.12 },

    // ── COMPUTER SCIENCE & ENGINEERING (CSE) — 22 Students ──
    { name: 'Aayush Mahobia',               branch: 'CSE', company: 'PocketFM',     ctc: 24.69 },
    { name: 'Adarsh Kumar Jha',             branch: 'CSE', company: 'E2Open',       ctc: 16 },
    { name: 'Akash Gupta',                  branch: 'CSE', company: 'PocketFM',     ctc: 24.69 },
    { name: 'Anurag Singh Thakur',          branch: 'CSE', company: 'Optum',        ctc: 20.78 },
    { name: 'Arya Srivastava',              branch: 'CSE', company: 'DBOI',         ctc: 20.2 },
    { name: 'Divyansh Saxena',              branch: 'CSE', company: 'PocketFM',     ctc: 24.69 },
    { name: 'Divyansh Pandey',              branch: 'CSE', company: 'Google',       ctc: 58 },
    { name: 'Harshal Wasnik',               branch: 'CSE', company: 'Optum',        ctc: 20.78 },
    { name: 'Kakumani Sai Prem',            branch: 'CSE', company: 'VISA',         ctc: 31 },
    { name: 'Kurama Yaswanth Sai Vamsi',    branch: 'CSE', company: 'DBOI',         ctc: 20.2 },
    { name: 'Neel Sharma',                  branch: 'CSE', company: 'DBOI',         ctc: 20.2 },
    { name: 'Neha Kariya',                  branch: 'CSE', company: 'DBOI',         ctc: 20.2 },
    { name: 'Potta Srihitha',               branch: 'CSE', company: 'Fanatics',     ctc: 18 },
    { name: 'Pragya Dave',                  branch: 'CSE', company: 'Salesforce',   ctc: 40 },
    { name: 'Ravirala Priyanka',            branch: 'CSE', company: 'E2Open',       ctc: 16 },
    { name: 'S. Devi Suma',                 branch: 'CSE', company: 'VISA',         ctc: 31 },
    { name: 'Sahil Mahajan',                branch: 'CSE', company: 'Soroco India', ctc: 19 },
    { name: 'Sakshi Sahare',                branch: 'CSE', company: 'PhonePe',      ctc: 16 },
    { name: 'Shubham Yadav',                branch: 'CSE', company: 'Oracle',       ctc: 35.97 },
    { name: 'Survi Akhil',                  branch: 'CSE', company: 'Optum',        ctc: 20.78 },
    { name: 'Utkarsh Alshi',                branch: 'CSE', company: 'DBOI',         ctc: 20.2 },
    { name: 'Vibhuti Chandrakar',           branch: 'CSE', company: 'DBOI',         ctc: 20.2 },

    // ── ELECTRICAL (EE) — 8 Students ──
    { name: 'Anushka Ranjan',       branch: 'EE', company: 'Optum',          ctc: 19 },
    { name: 'Chinmaya Kumar Das',   branch: 'EE', company: 'Optum',          ctc: 19 },
    { name: 'Kumar Utsav',          branch: 'EE', company: 'Western Digital', ctc: 19.15 },
    { name: 'S. Devi Suma',         branch: 'EE', company: 'Western Digital', ctc: 19.15 },
    { name: 'Sourav Kumar',         branch: 'EE', company: 'Optum',          ctc: 19 },
    { name: 'Sweta Kumari',         branch: 'EE', company: 'Western Digital', ctc: 19.15 },
    { name: 'Tulika Dutta',         branch: 'EE', company: 'Western Digital', ctc: 19.15 },
    { name: 'Uday Sharma',          branch: 'EE', company: 'ServiceNow',     ctc: 42 },

    // ── ELECTRONICS & COMMUNICATION (ECE) — 11 Students ──
    { name: 'Anadi Agarwal',              branch: 'ECE', company: 'PhonePe',            ctc: 16 },
    { name: 'Ankita Soni',                branch: 'ECE', company: 'Optum',              ctc: 19 },
    { name: 'Khusi Bansal',               branch: 'ECE', company: 'Salesforce',         ctc: 46 },
    { name: 'Mounika Seepana',            branch: 'ECE', company: 'Optum',              ctc: 19 },
    { name: 'Palagani Gowri Shankar',     branch: 'ECE', company: 'Texas Instruments',  ctc: 34 },
    { name: 'Piyush Kumar',               branch: 'ECE', company: 'Cisco',              ctc: 24.15 },
    { name: 'Pranjal Naman',              branch: 'ECE', company: 'Cisco',              ctc: 28.38 },
    { name: 'Prince Tripathi',            branch: 'ECE', company: 'Cisco',              ctc: 28.38 },
    { name: 'Saransh Sharma',             branch: 'ECE', company: 'Oracle India',       ctc: 35.97 },
    { name: 'Shruti Chauhan',             branch: 'ECE', company: 'PhonePe',            ctc: 16 },
    { name: 'Virat Raj',                  branch: 'ECE', company: 'Oracle India',       ctc: 35.97 },

    // ── INFORMATION TECHNOLOGY (IT) — 29 Students ──
    { name: 'Abhishek Mahato',         branch: 'IT', company: 'Cisco',                    ctc: 24.15 },
    { name: 'Aman Singh',              branch: 'IT', company: 'Oracle',                   ctc: 35.97 },
    { name: 'Arine Lakshmi Kumar',     branch: 'IT', company: 'Fanatics',                 ctc: 18 },
    { name: 'Avyukt R Kumar',          branch: 'IT', company: 'PocketFM',                 ctc: 24 },
    { name: 'Chitransh Jaware',        branch: 'IT', company: 'Western Digital',           ctc: 19 },
    { name: 'Dheeraj Barman',          branch: 'IT', company: 'Optum',                    ctc: 20.78 },
    { name: 'Falguni Srivastava',      branch: 'IT', company: 'Optum',                    ctc: 20.78 },
    { name: 'Harsh Khilaji',           branch: 'IT', company: 'Western Digital',           ctc: 19 },
    { name: 'Harsh Nahar',             branch: 'IT', company: 'Western Digital',           ctc: 19 },
    { name: 'Mansi Agarwal',           branch: 'IT', company: 'Cisco',                    ctc: 24.15 },
    { name: 'Mohit Mishra',            branch: 'IT', company: 'Cisco',                    ctc: 24.15 },
    { name: 'Neeraj Yahu',             branch: 'IT', company: 'JP Morgan Chase & Co.',    ctc: 19.75 },
    { name: 'Paras Singh Parihar',     branch: 'IT', company: 'Fanatics',                 ctc: 18 },
    { name: 'Piyush Gaur',             branch: 'IT', company: 'Oracle',                   ctc: 35.97 },
    { name: 'Prerna Singh',            branch: 'IT', company: 'Soroco India',              ctc: 19 },
    { name: 'Rohit Kumar',             branch: 'IT', company: 'Oracle',                   ctc: 35.97 },
    { name: 'Saaraanash Mishra',       branch: 'IT', company: 'HPCL',                     ctc: 17.41 },
    { name: 'Sajal Dadsena',           branch: 'IT', company: 'DE Shaw',                  ctc: 52 },
    { name: 'Sakshi Jha',              branch: 'IT', company: 'Cisco',                    ctc: 24.15 },
    { name: 'Sambhav Joshi',           branch: 'IT', company: 'Visa',                     ctc: 32 },
    { name: 'Samitha Reddy',           branch: 'IT', company: 'DBOI',                     ctc: 20.2 },
    { name: 'Samruddhi Thakare',       branch: 'IT', company: 'Fanatics',                 ctc: 18 },
    { name: 'Shreya Pandey',           branch: 'IT', company: 'DBOI',                     ctc: 20.2 },
    { name: 'Suvveda Tejash Kumar',    branch: 'IT', company: 'Fanatics',                 ctc: 18 },
    { name: 'Tenzin',                  branch: 'IT', company: 'HPCL',                     ctc: 17.41 },
    { name: 'Tripti Rao',              branch: 'IT', company: 'Service Now',               ctc: 42 },
    { name: 'Vibhor Singh',            branch: 'IT', company: 'DE Shaw',                  ctc: 52 },
    { name: 'Viraj Chandra',           branch: 'IT', company: 'Google',                   ctc: 58 },
    { name: 'Amisha Tayal',            branch: 'IT', company: 'Fanatics',                 ctc: 18 },

    // ── MCA — 4 Students ──
    { name: 'Anushkha Gupta',  branch: 'MCA', company: 'Optum', ctc: 18 },
    { name: 'Manya Mittal',    branch: 'MCA', company: 'Optum', ctc: 18 },
    { name: 'Shivani Gour',    branch: 'MCA', company: 'Optum', ctc: 18 },
    { name: 'Tanya',           branch: 'MCA', company: 'Optum', ctc: 18 },

    // ── MECHANICAL (ME) — 5 Students ──
    { name: 'Apurv Luka',                           branch: 'ME', company: 'Amazon',     ctc: 15.16 },
    { name: 'Arikathota Karthik',                   branch: 'ME', company: 'PhonePe',    ctc: 16 },
    { name: 'Ayush Singh',                          branch: 'ME', company: 'PhonePe',    ctc: 16 },
    { name: 'Harsha Lal',                            branch: 'ME', company: 'TVS Motors', ctc: 8 },
    { name: 'Pokuri Venkata Gayathri Chowdary',     branch: 'ME', company: 'TVS Motors', ctc: 8 },

    // ── MINING — 2 Students ──
    { name: 'Chitwan Raj',   branch: 'Mining', company: 'PhonePe', ctc: 16 },
    { name: 'Deepak Tiwari', branch: 'Mining', company: 'Amazon',  ctc: 15.12 }
];

// ══════════════════════════════════════════════════════════════════════════════
// ██  STRICT BRANCH FILTERING                                                ██
// ══════════════════════════════════════════════════════════════════════════════

function getFilteredData() {
    // Strict exact-match filter — case-insensitive safety
    var branchUpper = userBranch.toUpperCase();
    return allPlacementData.filter(function (student) {
        return student.branch.toUpperCase() === branchUpper;
    });
}

// Sort by CTC descending (highest package first)
function sortByCTC(data) {
    return data.slice().sort(function (a, b) {
        return b.ctc - a.ctc;
    });
}

// ══════════════════════════════════════════════════════════════════════════════
// ██  TABLE RENDERING                                                        ██
// ══════════════════════════════════════════════════════════════════════════════

var tbody       = document.getElementById('recordsBody');
var countText   = document.getElementById('recordsCountText');
var emptyState  = document.getElementById('emptyState');
var emptyText   = document.getElementById('emptyText');
var tableWrap   = document.getElementById('tableWrap');

function renderTable(data) {
    if (!tbody) return;

    // Handle empty / no data
    if (!data || data.length === 0) {
        tbody.innerHTML = '';
        if (tableWrap) tableWrap.style.display = 'none';
        if (emptyState) emptyState.style.display = 'flex';
        if (emptyText)  emptyText.textContent = 'No placement records available for ' + (branchFullNames[userBranch] || userBranch) + ' yet.';
        if (countText)  countText.textContent = 'No records found';
        return;
    }

    // Show table, hide empty state
    if (tableWrap) tableWrap.style.display = '';
    if (emptyState) emptyState.style.display = 'none';
    if (countText) countText.textContent = 'Showing ' + data.length + ' student' + (data.length !== 1 ? 's' : '') + ' — ' + (branchFullNames[userBranch] || userBranch);

    // Build table rows
    var html = '';
    data.forEach(function (student, idx) {
        var delay = idx * 40; // staggered animation
        html += '<tr class="records-row" style="animation-delay:' + delay + 'ms;">'
            +     '<td class="td-sno">' + (idx + 1) + '</td>'
            +     '<td class="td-name">'
            +       '<div class="rec-name-cell">'
            +         '<div class="rec-name-avatar">' + student.name.charAt(0).toUpperCase() + '</div>'
            +         '<span>' + student.name + '</span>'
            +       '</div>'
            +     '</td>'
            +     '<td class="td-company">'
            +       '<div class="rec-company-cell">'
            +         '<i class="fas fa-building"></i>'
            +         '<span>' + student.company + '</span>'
            +       '</div>'
            +     '</td>'
            +     '<td class="td-ctc">'
            +       '<span class="rec-ctc-badge">₹ ' + student.ctc + ' LPA</span>'
            +     '</td>'
            +   '</tr>';
    });

    tbody.innerHTML = html;
}

// ── Initial Render ────────────────────────────────────────────────────────────

var branchData = sortByCTC(getFilteredData());
renderTable(branchData);

// ══════════════════════════════════════════════════════════════════════════════
// ██  SEARCH WITHIN BRANCH (filters table rows, not cross-branch)           ██
// ══════════════════════════════════════════════════════════════════════════════

var searchInput = document.getElementById('globalSearch');
if (searchInput) {
    searchInput.addEventListener('input', function () {
        var query = searchInput.value.toLowerCase().trim();
        var rows  = document.querySelectorAll('.records-row');
        var visibleCount = 0;

        rows.forEach(function (row) {
            var name    = row.querySelector('.td-name');
            var company = row.querySelector('.td-company');
            var text = ((name ? name.textContent : '') + ' ' + (company ? company.textContent : '')).toLowerCase();

            if (!query || text.indexOf(query) !== -1) {
                row.style.display = '';
                visibleCount++;
            } else {
                row.style.display = 'none';
            }
        });

        if (countText) {
            if (query) {
                countText.textContent = visibleCount + ' result' + (visibleCount !== 1 ? 's' : '') + ' for "' + searchInput.value.trim() + '"';
            } else {
                countText.textContent = 'Showing ' + branchData.length + ' student' + (branchData.length !== 1 ? 's' : '') + ' — ' + (branchFullNames[userBranch] || userBranch);
            }
        }

        // Show empty state if search has no results
        if (visibleCount === 0 && query) {
            if (emptyState) {
                emptyState.style.display = 'flex';
                if (emptyText) emptyText.textContent = 'No records match "' + searchInput.value.trim() + '" in ' + userBranch + '.';
            }
        } else {
            if (emptyState) emptyState.style.display = 'none';
        }
    });
}

// ── Keyboard Shortcut for Search (Ctrl+K / ⌘K) ───────────────────────────────

document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (searchInput) searchInput.focus();
    }
});

// ══════════════════════════════════════════════════════════════════════════════
// ██  HEADER / UI INTERACTIONS                                               ██
// ══════════════════════════════════════════════════════════════════════════════

// ── Header Shrink on Scroll ───────────────────────────────────────────────────

var header = document.getElementById('homeHeader');
window.addEventListener('scroll', function () {
    if (!header) return;
    if (window.scrollY > 40) {
        header.classList.add('header-compact');
    } else {
        header.classList.remove('header-compact');
    }
});

// ── Hamburger Mobile Menu ─────────────────────────────────────────────────────

var hamburger = document.getElementById('hamburgerBtn');
var nav       = document.getElementById('homeNav');

if (hamburger && nav) {
    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('active');
        nav.classList.toggle('nav-open');
    });

    nav.querySelectorAll('.home-nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            nav.classList.remove('nav-open');
        });
    });
}

// ── Intersection Observer for Reveal Animations ───────────────────────────────

var revealEls = document.querySelectorAll('.home-section, .home-welcome-card');
var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, { threshold: 0.08 });

revealEls.forEach(function (el) {
    observer.observe(el);
});
