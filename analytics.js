/* =========================================================
   analytics.js
   Placement Analytics Page — handles:
   • Page slide-in entrance animation
   • All 88 students parsed from txt.md
   • Dynamic stats cards (students placed, avg pkg, companies, rate)
   • Mini insight tiles (highest, lowest, top company, most active branch)
   • Search + multi-filter (year, company, branch, package range)
   • Sortable columns (ctc, name, branch, company)
   • Pagination (20 rows per page)
   • Navbar active state, hamburger menu, header compact-on-scroll, particles
   ========================================================= */

'use strict';

// ── Page Entrance Animation ────────────────────────────────────────────────────

(function triggerPageEntrance() {
    var overlay = document.getElementById('pageSlideOverlay');
    if (!overlay) return;
    // Force the overlay to be visible initially (CSS sets it up)
    overlay.classList.add('slide-entering');
    requestAnimationFrame(function () {
        requestAnimationFrame(function () {
            overlay.classList.add('slide-done');
            setTimeout(function () {
                overlay.style.display = 'none';
            }, 500);
        });
    });

    // Also animate the main content in
    var main = document.getElementById('homeMain');
    if (main) {
        main.classList.add('analytics-content-enter');
        setTimeout(function () {
            main.classList.add('analytics-content-visible');
        }, 80);
    }
})();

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
        p.style.animationDelay    = (Math.random() * 10) + 's';
        container.appendChild(p);
    }
})();

// ── User session ──────────────────────────────────────────────────────────────

var userName = sessionStorage.getItem('user_fullname') || 'Student';

var profileNameEl = document.getElementById('profileName');
if (profileNameEl) profileNameEl.textContent = userName.split(' ')[0];

var profileAvatarEl = document.getElementById('profileAvatar');
if (profileAvatarEl) {
    var initials = userName.split(' ').map(function (n) { return n.charAt(0).toUpperCase(); }).join('');
    if (initials.length > 2) initials = initials.substring(0, 2);
    profileAvatarEl.innerHTML = '<span>' + initials + '</span>';
}

// ══════════════════════════════════════════════════════════════════════════════
// ██  ALL PLACEMENT DATA — 88 students, 10 branches, year 2024             ██
// ══════════════════════════════════════════════════════════════════════════════

var ALL_DATA = [
    // BIOMEDICAL
    { name: 'Manthan Ajit Godeshwar', branch: 'BIO',   company: 'Amazon',              ctc: 15,    year: 2024 },

    // CHEMICAL
    { name: 'Aishwary Kumar Singh',  branch: 'CH',    company: 'Tata Elxsi',           ctc: 10,    year: 2024 },
    { name: 'Amitabh Shukla',        branch: 'CH',    company: 'Tata Elxsi',           ctc: 10,    year: 2024 },
    { name: 'Arshi Khan',            branch: 'CH',    company: 'Tata Steel',            ctc: 12.17, year: 2024 },
    { name: 'Ayush Dubey',           branch: 'CH',    company: 'Tata Elxsi',           ctc: 10,    year: 2024 },
    { name: 'Medha Kumari',          branch: 'CH',    company: 'Tata Steel',            ctc: 12.17, year: 2024 },

    // CIVIL
    { name: 'Nikhil Gupta',          branch: 'CE',    company: 'Amazon',               ctc: 15.12, year: 2024 },

    // CSE
    { name: 'Aayush Mahobia',               branch: 'CSE', company: 'PocketFM',     ctc: 24.69, year: 2024 },
    { name: 'Adarsh Kumar Jha',             branch: 'CSE', company: 'E2Open',       ctc: 16,    year: 2024 },
    { name: 'Akash Gupta',                  branch: 'CSE', company: 'PocketFM',     ctc: 24.69, year: 2024 },
    { name: 'Anurag Singh Thakur',          branch: 'CSE', company: 'Optum',        ctc: 20.78, year: 2024 },
    { name: 'Arya Srivastava',              branch: 'CSE', company: 'DBOI',         ctc: 20.2,  year: 2024 },
    { name: 'Divyansh Saxena',              branch: 'CSE', company: 'PocketFM',     ctc: 24.69, year: 2024 },
    { name: 'Divyansh Pandey',              branch: 'CSE', company: 'Google',       ctc: 58,    year: 2024 },
    { name: 'Harshal Wasnik',               branch: 'CSE', company: 'Optum',        ctc: 20.78, year: 2024 },
    { name: 'Kakumani Sai Prem',            branch: 'CSE', company: 'VISA',         ctc: 31,    year: 2024 },
    { name: 'Kurama Yaswanth Sai Vamsi',   branch: 'CSE', company: 'DBOI',         ctc: 20.2,  year: 2024 },
    { name: 'Neel Sharma',                  branch: 'CSE', company: 'DBOI',         ctc: 20.2,  year: 2024 },
    { name: 'Neha Kariya',                  branch: 'CSE', company: 'DBOI',         ctc: 20.2,  year: 2024 },
    { name: 'Potta Srihitha',               branch: 'CSE', company: 'Fanatics',     ctc: 18,    year: 2024 },
    { name: 'Pragya Dave',                  branch: 'CSE', company: 'Salesforce',   ctc: 40,    year: 2024 },
    { name: 'Ravirala Priyanka',            branch: 'CSE', company: 'E2Open',       ctc: 16,    year: 2024 },
    { name: 'S. Devi Suma',                 branch: 'CSE', company: 'VISA',         ctc: 31,    year: 2024 },
    { name: 'Sahil Mahajan',                branch: 'CSE', company: 'Soroco India', ctc: 19,    year: 2024 },
    { name: 'Sakshi Sahare',                branch: 'CSE', company: 'PhonePe',      ctc: 16,    year: 2024 },
    { name: 'Shubham Yadav',                branch: 'CSE', company: 'Oracle',       ctc: 35.97, year: 2024 },
    { name: 'Survi Akhil',                  branch: 'CSE', company: 'Optum',        ctc: 20.78, year: 2024 },
    { name: 'Utkarsh Alshi',                branch: 'CSE', company: 'DBOI',         ctc: 20.2,  year: 2024 },
    { name: 'Vibhuti Chandrakar',           branch: 'CSE', company: 'DBOI',         ctc: 20.2,  year: 2024 },

    // ELECTRICAL
    { name: 'Anushka Ranjan',       branch: 'EE', company: 'Optum',          ctc: 19,    year: 2024 },
    { name: 'Chinmaya Kumar Das',   branch: 'EE', company: 'Optum',          ctc: 19,    year: 2024 },
    { name: 'Kumar Utsav',          branch: 'EE', company: 'Western Digital', ctc: 19.15, year: 2024 },
    { name: 'S. Devi Suma',         branch: 'EE', company: 'Western Digital', ctc: 19.15, year: 2024 },
    { name: 'Sourav Kumar',         branch: 'EE', company: 'Optum',          ctc: 19,    year: 2024 },
    { name: 'Sweta Kumari',         branch: 'EE', company: 'Western Digital', ctc: 19.15, year: 2024 },
    { name: 'Tulika Dutta',         branch: 'EE', company: 'Western Digital', ctc: 19.15, year: 2024 },
    { name: 'Uday Sharma',          branch: 'EE', company: 'ServiceNow',     ctc: 42,    year: 2024 },

    // ECE
    { name: 'Anadi Agarwal',              branch: 'ECE', company: 'PhonePe',            ctc: 16,    year: 2024 },
    { name: 'Ankita Soni',                branch: 'ECE', company: 'Optum',              ctc: 19,    year: 2024 },
    { name: 'Khusi Bansal',               branch: 'ECE', company: 'Salesforce',         ctc: 46,    year: 2024 },
    { name: 'Mounika Seepana',            branch: 'ECE', company: 'Optum',              ctc: 19,    year: 2024 },
    { name: 'Palagani Gowri Shankar',     branch: 'ECE', company: 'Texas Instruments',  ctc: 34,    year: 2024 },
    { name: 'Piyush Kumar',               branch: 'ECE', company: 'Cisco',              ctc: 24.15, year: 2024 },
    { name: 'Pranjal Naman',              branch: 'ECE', company: 'Cisco',              ctc: 28.38, year: 2024 },
    { name: 'Prince Tripathi',            branch: 'ECE', company: 'Cisco',              ctc: 28.38, year: 2024 },
    { name: 'Saransh Sharma',             branch: 'ECE', company: 'Oracle India',       ctc: 35.97, year: 2024 },
    { name: 'Shruti Chauhan',             branch: 'ECE', company: 'PhonePe',            ctc: 16,    year: 2024 },
    { name: 'Virat Raj',                  branch: 'ECE', company: 'Oracle India',       ctc: 35.97, year: 2024 },

    // IT
    { name: 'Abhishek Mahato',         branch: 'IT', company: 'Cisco',                  ctc: 24.15, year: 2024 },
    { name: 'Aman Singh',              branch: 'IT', company: 'Oracle',                 ctc: 35.97, year: 2024 },
    { name: 'Arine Lakshmi Kumar',     branch: 'IT', company: 'Fanatics',               ctc: 18,    year: 2024 },
    { name: 'Avyukt R Kumar',          branch: 'IT', company: 'PocketFM',               ctc: 24,    year: 2024 },
    { name: 'Chitransh Jaware',        branch: 'IT', company: 'Western Digital',         ctc: 19,    year: 2024 },
    { name: 'Dheeraj Barman',          branch: 'IT', company: 'Optum',                  ctc: 20.78, year: 2024 },
    { name: 'Falguni Srivastava',      branch: 'IT', company: 'Optum',                  ctc: 20.78, year: 2024 },
    { name: 'Harsh Khilaji',           branch: 'IT', company: 'Western Digital',         ctc: 19,    year: 2024 },
    { name: 'Harsh Nahar',             branch: 'IT', company: 'Western Digital',         ctc: 19,    year: 2024 },
    { name: 'Mansi Agarwal',           branch: 'IT', company: 'Cisco',                  ctc: 24.15, year: 2024 },
    { name: 'Mohit Mishra',            branch: 'IT', company: 'Cisco',                  ctc: 24.15, year: 2024 },
    { name: 'Neeraj Yahu',             branch: 'IT', company: 'JP Morgan Chase & Co.',  ctc: 19.75, year: 2024 },
    { name: 'Paras Singh Parihar',     branch: 'IT', company: 'Fanatics',               ctc: 18,    year: 2024 },
    { name: 'Piyush Gaur',             branch: 'IT', company: 'Oracle',                 ctc: 35.97, year: 2024 },
    { name: 'Prerna Singh',            branch: 'IT', company: 'Soroco India',            ctc: 19,    year: 2024 },
    { name: 'Rohit Kumar',             branch: 'IT', company: 'Oracle',                 ctc: 35.97, year: 2024 },
    { name: 'Saaraanash Mishra',       branch: 'IT', company: 'HPCL',                   ctc: 17.41, year: 2024 },
    { name: 'Sajal Dadsena',           branch: 'IT', company: 'DE Shaw',                ctc: 52,    year: 2024 },
    { name: 'Sakshi Jha',              branch: 'IT', company: 'Cisco',                  ctc: 24.15, year: 2024 },
    { name: 'Sambhav Joshi',           branch: 'IT', company: 'Visa',                   ctc: 32,    year: 2024 },
    { name: 'Samitha Reddy',           branch: 'IT', company: 'DBOI',                   ctc: 20.2,  year: 2024 },
    { name: 'Samruddhi Thakare',       branch: 'IT', company: 'Fanatics',               ctc: 18,    year: 2024 },
    { name: 'Shreya Pandey',           branch: 'IT', company: 'DBOI',                   ctc: 20.2,  year: 2024 },
    { name: 'Suvveda Tejash Kumar',    branch: 'IT', company: 'Fanatics',               ctc: 18,    year: 2024 },
    { name: 'Tenzin',                  branch: 'IT', company: 'HPCL',                   ctc: 17.41, year: 2024 },
    { name: 'Tripti Rao',              branch: 'IT', company: 'Service Now',             ctc: 42,    year: 2024 },
    { name: 'Vibhor Singh',            branch: 'IT', company: 'DE Shaw',                ctc: 52,    year: 2024 },
    { name: 'Viraj Chandra',           branch: 'IT', company: 'Google',                 ctc: 58,    year: 2024 },
    { name: 'Amisha Tayal',            branch: 'IT', company: 'Fanatics',               ctc: 18,    year: 2024 },

    // MCA
    { name: 'Anushkha Gupta',  branch: 'MCA', company: 'Optum', ctc: 18, year: 2024 },
    { name: 'Manya Mittal',    branch: 'MCA', company: 'Optum', ctc: 18, year: 2024 },
    { name: 'Shivani Gour',    branch: 'MCA', company: 'Optum', ctc: 18, year: 2024 },
    { name: 'Tanya',           branch: 'MCA', company: 'Optum', ctc: 18, year: 2024 },

    // MECHANICAL
    { name: 'Apurv Luka',                           branch: 'ME', company: 'Amazon',     ctc: 15.16, year: 2024 },
    { name: 'Arikathota Karthik',                   branch: 'ME', company: 'PhonePe',    ctc: 16,    year: 2024 },
    { name: 'Ayush Singh',                          branch: 'ME', company: 'PhonePe',    ctc: 16,    year: 2024 },
    { name: 'Harsha Lal',                           branch: 'ME', company: 'TVS Motors', ctc: 8,     year: 2024 },
    { name: 'Pokuri Venkata Gayathri Chowdary',     branch: 'ME', company: 'TVS Motors', ctc: 8,     year: 2024 },

    // MINING
    { name: 'Chitwan Raj',   branch: 'Mining', company: 'PhonePe', ctc: 16,    year: 2024 },
    { name: 'Deepak Tiwari', branch: 'Mining', company: 'Amazon',  ctc: 15.12, year: 2024 }
];

// Branch full names
var BRANCH_NAMES = {
    'BIO':   'Biomedical',
    'CH':    'Chemical',
    'CE':    'Civil',
    'CSE':   'CSE',
    'EE':    'Electrical',
    'ECE':   'ECE',
    'IT':    'IT',
    'MCA':   'MCA',
    'ME':    'Mechanical',
    'Mining':'Mining'
};

// ── Populate Company Dropdown ─────────────────────────────────────────────────

(function populateCompanyDropdown() {
    var companies = [];
    ALL_DATA.forEach(function (s) {
        if (companies.indexOf(s.company) === -1) companies.push(s.company);
    });
    companies.sort();
    var sel = document.getElementById('filterCompany');
    if (!sel) return;
    companies.forEach(function (c) {
        var opt = document.createElement('option');
        opt.value = c;
        opt.textContent = c;
        sel.appendChild(opt);
    });
})();

// ══════════════════════════════════════════════════════════════════════════════
// ██  FILTER + SORT STATE                                                    ██
// ══════════════════════════════════════════════════════════════════════════════

var state = {
    search:    '',
    year:      '',
    company:   '',
    branch:    '',
    pkgMin:    '',
    pkgMax:    '',
    sortKey:   'ctc',
    sortDir:   'desc',
    page:      1,
    perPage:   20
};

var filteredData = ALL_DATA.slice();

// ══════════════════════════════════════════════════════════════════════════════
// ██  FILTER LOGIC                                                           ██
// ══════════════════════════════════════════════════════════════════════════════

function applyFilters() {
    var q       = state.search.toLowerCase().trim();
    var yr      = state.year;
    var co      = state.company;
    var br      = state.branch;
    var pkgMin  = state.pkgMin !== '' ? parseFloat(state.pkgMin) : null;
    var pkgMax  = state.pkgMax !== '' ? parseFloat(state.pkgMax) : null;

    filteredData = ALL_DATA.filter(function (s) {
        if (q && s.company.toLowerCase().indexOf(q) === -1 && s.name.toLowerCase().indexOf(q) === -1) return false;
        if (yr && String(s.year) !== yr) return false;
        if (co && s.company !== co) return false;
        if (br && s.branch !== br) return false;
        if (pkgMin !== null && s.ctc < pkgMin) return false;
        if (pkgMax !== null && s.ctc > pkgMax) return false;
        return true;
    });

    applySort();
    state.page = 1;
    render();
}

// ══════════════════════════════════════════════════════════════════════════════
// ██  SORT LOGIC                                                             ██
// ══════════════════════════════════════════════════════════════════════════════

function applySort() {
    var key = state.sortKey;
    var dir = state.sortDir === 'asc' ? 1 : -1;

    filteredData.sort(function (a, b) {
        var av = a[key], bv = b[key];
        if (typeof av === 'string') av = av.toLowerCase();
        if (typeof bv === 'string') bv = bv.toLowerCase();
        if (av < bv) return -1 * dir;
        if (av > bv) return 1  * dir;
        return 0;
    });
}

// ══════════════════════════════════════════════════════════════════════════════
// ██  RENDER — TABLE, STATS, TILES                                           ██
// ══════════════════════════════════════════════════════════════════════════════

function render() {
    renderStats();
    renderTiles();
    renderTable();
    renderPagination();
}

// ── Stats Cards ───────────────────────────────────────────────────────────────

function renderStats() {
    var data = filteredData;

    // Students placed
    var placedEl = document.getElementById('dynStatPlaced');
    if (placedEl) placedEl.textContent = data.length;

    // Average package
    var avgEl = document.getElementById('dynStatAvg');
    if (avgEl) {
        if (data.length === 0) {
            avgEl.innerHTML = '—<small class="stat-unit">LPA</small>';
        } else {
            var total = data.reduce(function (s, r) { return s + r.ctc; }, 0);
            var avg = (total / data.length).toFixed(1);
            avgEl.innerHTML = avg + '<small class="stat-unit">LPA</small>';
        }
    }

    // Companies
    var coEl = document.getElementById('dynStatCompanies');
    if (coEl) {
        var uniqueCo = [];
        data.forEach(function (r) {
            if (uniqueCo.indexOf(r.company) === -1) uniqueCo.push(r.company);
        });
        coEl.textContent = uniqueCo.length || '—';
    }
}

// ── Mini Tiles ────────────────────────────────────────────────────────────────

function renderTiles() {
    var data = filteredData;

    var highestEl   = document.getElementById('tileHighest');
    var lowestEl    = document.getElementById('tileLowest');
    var topCoEl     = document.getElementById('tileTopCompany');
    var mostBrEl    = document.getElementById('tileMostBranch');

    if (data.length === 0) {
        if (highestEl)  highestEl.textContent  = '— LPA';
        if (lowestEl)   lowestEl.textContent   = '— LPA';
        if (topCoEl)    topCoEl.textContent    = '—';
        if (mostBrEl)   mostBrEl.textContent   = '—';
        return;
    }

    var ctcs = data.map(function (r) { return r.ctc; });
    var maxCTC = Math.max.apply(null, ctcs);
    var minCTC = Math.min.apply(null, ctcs);

    if (highestEl) highestEl.textContent = maxCTC + ' LPA';
    if (lowestEl)  lowestEl.textContent  = minCTC + ' LPA';

    // Top hiring company (most appearances)
    var coCounts = {};
    data.forEach(function (r) {
        coCounts[r.company] = (coCounts[r.company] || 0) + 1;
    });
    var topCo = Object.keys(coCounts).reduce(function (a, b) {
        return coCounts[a] >= coCounts[b] ? a : b;
    });
    if (topCoEl) topCoEl.textContent = topCo + ' (' + coCounts[topCo] + ')';

    // Most active branch
    var brCounts = {};
    data.forEach(function (r) {
        brCounts[r.branch] = (brCounts[r.branch] || 0) + 1;
    });
    var topBr = Object.keys(brCounts).reduce(function (a, b) {
        return brCounts[a] >= brCounts[b] ? a : b;
    });
    if (mostBrEl) mostBrEl.textContent = (BRANCH_NAMES[topBr] || topBr) + ' (' + brCounts[topBr] + ')';
}

// ── Table ──────────────────────────────────────────────────────────────────────

function renderTable() {
    var tbody       = document.getElementById('analyticsBody');
    var tableWrap   = document.getElementById('analyticsTableWrap');
    var emptyState  = document.getElementById('analyticsEmptyState');
    var countText   = document.getElementById('analyticsCountText');
    var badge       = document.getElementById('analyticsRecordsBadge');

    if (!tbody) return;

    var total  = filteredData.length;
    var start  = (state.page - 1) * state.perPage;
    var end    = Math.min(start + state.perPage, total);
    var page   = filteredData.slice(start, end);

    // Badge
    if (badge) {
        var brLabel = state.branch ? (BRANCH_NAMES[state.branch] || state.branch) : 'All Branches';
        badge.textContent = brLabel;
    }

    // Count text
    if (countText) {
        if (total === 0) {
            countText.textContent = 'No records found';
        } else {
            countText.textContent = 'Showing ' + (start + 1) + '–' + end + ' of ' + total + ' students';
        }
    }

    if (total === 0) {
        tbody.innerHTML = '';
        if (tableWrap) tableWrap.style.display = 'none';
        if (emptyState) emptyState.style.display = 'flex';
        return;
    }

    if (tableWrap) tableWrap.style.display = '';
    if (emptyState) emptyState.style.display = 'none';

    // CTC badge colour helper
    function ctcClass(ctc) {
        if (ctc >= 40) return 'ctc-elite';
        if (ctc >= 25) return 'ctc-high';
        if (ctc >= 15) return 'ctc-mid';
        return 'ctc-base';
    }

    var html = '';
    page.forEach(function (s, idx) {
        var rowNum = start + idx + 1;
        var delay  = idx * 30;
        var brLabel = BRANCH_NAMES[s.branch] || s.branch;
        html += '<tr class="records-row" style="animation-delay:' + delay + 'ms;">'
            +     '<td class="td-sno">' + rowNum + '</td>'
            +     '<td class="td-name">'
            +       '<div class="rec-name-cell">'
            +         '<div class="rec-name-avatar">' + s.name.charAt(0).toUpperCase() + '</div>'
            +         '<span>' + s.name + '</span>'
            +       '</div>'
            +     '</td>'
            +     '<td class="td-branch">'
            +       '<span class="branch-pill">' + s.branch + '</span>'
            +     '</td>'
            +     '<td class="td-company">'
            +       '<div class="rec-company-cell">'
            +         '<i class="fas fa-building"></i>'
            +         '<span>' + s.company + '</span>'
            +       '</div>'
            +     '</td>'
            +     '<td class="td-ctc">'
            +       '<span class="rec-ctc-badge ' + ctcClass(s.ctc) + '">₹ ' + s.ctc + ' LPA</span>'
            +     '</td>'
            +     '<td class="td-year">' + s.year + '</td>'
            +   '</tr>';
    });
    tbody.innerHTML = html;
}

// ── Pagination ────────────────────────────────────────────────────────────────

function renderPagination() {
    var total     = filteredData.length;
    var totalPages = Math.max(1, Math.ceil(total / state.perPage));
    var pageInfo   = document.getElementById('pageInfo');
    var prevBtn    = document.getElementById('pagePrev');
    var nextBtn    = document.getElementById('pageNext');

    if (pageInfo) pageInfo.textContent = 'Page ' + state.page + ' of ' + totalPages;
    if (prevBtn)  prevBtn.disabled = state.page <= 1;
    if (nextBtn)  nextBtn.disabled = state.page >= totalPages;
}

// ── Initial render ────────────────────────────────────────────────────────────

applyFilters();

// ══════════════════════════════════════════════════════════════════════════════
// ██  EVENT LISTENERS                                                        ██
// ══════════════════════════════════════════════════════════════════════════════

// Live search
var searchEl = document.getElementById('analyticsSearch');
if (searchEl) {
    searchEl.addEventListener('input', function () {
        state.search = searchEl.value;
        applyFilters();
    });
}

// Apply filters button
var applyBtn = document.getElementById('applyFiltersBtn');
if (applyBtn) {
    applyBtn.addEventListener('click', function () {
        state.year    = document.getElementById('filterYear').value;
        state.company = document.getElementById('filterCompany').value;
        state.branch  = document.getElementById('filterBranch').value;
        state.pkgMin  = document.getElementById('filterPkgMin').value;
        state.pkgMax  = document.getElementById('filterPkgMax').value;
        applyFilters();
    });
}

// Company Insights button — enable only when a company is selected
var insightsBtn = document.getElementById('companyInsightsBtn');
var filterCompanyEl = document.getElementById('filterCompany');

function syncInsightsBtn() {
    if (!insightsBtn || !filterCompanyEl) return;
    var val = filterCompanyEl.value;
    insightsBtn.disabled = !val;
    insightsBtn.style.opacity = val ? '1' : '0.45';
}

if (filterCompanyEl) {
    filterCompanyEl.addEventListener('change', syncInsightsBtn);
}
syncInsightsBtn();

if (insightsBtn) {
    insightsBtn.addEventListener('click', function () {
        var company = filterCompanyEl ? filterCompanyEl.value : '';
        if (!company) return;
        // Store in sessionStorage as fallback — npx serve may strip query params on redirect
        sessionStorage.setItem('ci_selected_company', company);
        document.body.classList.add('page-exit');
        setTimeout(function () {
            window.location.assign(getBasePath() + 'company-insights.html?company=' + encodeURIComponent(company));
        }, 280);
    });
}

// Reset button
var resetBtn = document.getElementById('resetFiltersBtn');
if (resetBtn) {
    resetBtn.addEventListener('click', function () {
        document.getElementById('filterYear').value    = '';
        document.getElementById('filterCompany').value = '';
        document.getElementById('filterBranch').value  = '';
        document.getElementById('filterPkgMin').value  = '';
        document.getElementById('filterPkgMax').value  = '';
        if (searchEl) searchEl.value = '';
        state.search = '';
        state.year   = '';
        state.company= '';
        state.branch = '';
        state.pkgMin = '';
        state.pkgMax = '';
        syncInsightsBtn();
        applyFilters();
    });
}

// Sort buttons
var sortBtns = document.querySelectorAll('.sort-btn');
sortBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-sort');
        if (state.sortKey === key) {
            state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
        } else {
            state.sortKey = key;
            state.sortDir = key === 'ctc' ? 'desc' : 'asc';
        }
        // Update active style
        sortBtns.forEach(function (b) { b.classList.remove('active-sort'); });
        btn.classList.add('active-sort');
        // Update sort icon
        var icon = document.getElementById('sortDirIcon');
        if (icon) {
            icon.className = state.sortDir === 'asc'
                ? 'fas fa-sort-up sort-dir-icon'
                : 'fas fa-sort-down sort-dir-icon';
        }
        applySort();
        renderTable();
        renderPagination();
    });
});

// Pagination
var prevBtn2 = document.getElementById('pagePrev');
var nextBtn2 = document.getElementById('pageNext');
if (prevBtn2) {
    prevBtn2.addEventListener('click', function () {
        if (state.page > 1) { state.page--; renderTable(); renderPagination(); }
    });
}
if (nextBtn2) {
    nextBtn2.addEventListener('click', function () {
        var totalPages = Math.ceil(filteredData.length / state.perPage);
        if (state.page < totalPages) { state.page++; renderTable(); renderPagination(); }
    });
}

// ══════════════════════════════════════════════════════════════════════════════
// ██  HEADER / UI INTERACTIONS                                               ██
// ══════════════════════════════════════════════════════════════════════════════

// Header compact on scroll
var header = document.getElementById('homeHeader');
window.addEventListener('scroll', function () {
    if (!header) return;
    header.classList.toggle('header-compact', window.scrollY > 40);
});

// Hamburger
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

// Intersection observer for reveal
var revealEls = document.querySelectorAll('.home-section, .home-stats-section, .analytics-page-header, .analytics-filters-section, .analytics-tiles-section');
var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add('revealed');
    });
}, { threshold: 0.04 });
revealEls.forEach(function (el) { observer.observe(el); });

// Also immediately reveal stats section since it is above the fold
(function immediateReveal() {
    var statsSection = document.getElementById('statsSection');
    if (statsSection) statsSection.classList.add('revealed');
})();

