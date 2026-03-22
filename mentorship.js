'use strict';

/* =========================================================
   mentorship.js  ·  Mentorship Discovery Page
   Parses real data from txt.md, filters, sorts, recommends
   ========================================================= */

// ── Particles ─────────────────────────────────────────────
(function () {
    var c = document.getElementById('particles');
    if (!c) return;
    for (var i = 0; i < 16; i++) {
        var p = document.createElement('div');
        p.className = 'particle';
        var s = Math.random() * 4 + 2;
        p.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (Math.random() * 100) + '%;animation-duration:' + (Math.random() * 14 + 10) + 's;animation-delay:' + (Math.random() * 10) + 's';
        c.appendChild(p);
    }
})();

// ── User session ───────────────────────────────────────────
var userName   = sessionStorage.getItem('user_fullname') || 'Harsh Shukla';
var userBranch = (sessionStorage.getItem('user_branch') || 'CSE').trim().toUpperCase();

var profileNameEl   = document.getElementById('profileName');
var profileAvatarEl = document.getElementById('profileAvatar');
if (profileNameEl) profileNameEl.textContent = userName.split(' ')[0];
if (profileAvatarEl) {
    var initials = userName.split(' ').map(function (n) { return n.charAt(0).toUpperCase(); }).join('').substring(0, 2);
    profileAvatarEl.innerHTML = '<span>' + initials + '</span>';
}

// ── Navigation ─────────────────────────────────────────────
function navigateTo(url) {
    document.body.classList.add('page-exit');
    setTimeout(function () { window.location.assign(url); }, 280);
}
var backBtn = document.getElementById('mtBackBtn');
if (backBtn) backBtn.addEventListener('click', function () { navigateTo('student-dashboard.html'); });

var mtHeader = document.getElementById('mtHeader');
window.addEventListener('scroll', function () {
    if (mtHeader) mtHeader.classList.toggle('header-compact', window.scrollY > 40);
});

/* =========================================================
   ██  RAW DATA — Parsed from txt.md
   ========================================================= */

var RAW_DATA = [
    // BIOMEDICAL
    { name: 'Manthan Ajit Godeshwar', branch: 'Biomedical', company: 'Amazon',     ctc: 15,    year: 2024 },
    // CHEMICAL
    { name: 'Aishwary Kumar Singh',   branch: 'Chemical',   company: 'Tata Elxsi', ctc: 10,    year: 2024 },
    { name: 'Amitabh Shukla',         branch: 'Chemical',   company: 'Tata Elxsi', ctc: 10,    year: 2024 },
    { name: 'Arshi Khan',             branch: 'Chemical',   company: 'Tata Steel',  ctc: 12.17, year: 2023 },
    { name: 'Ayush Dubey',            branch: 'Chemical',   company: 'Tata Elxsi', ctc: 10,    year: 2024 },
    { name: 'Medha Kumari',           branch: 'Chemical',   company: 'Tata Steel',  ctc: 12.17, year: 2023 },
    // CIVIL
    { name: 'Nikhil Gupta',           branch: 'Civil',      company: 'Amazon',     ctc: 15.12, year: 2024 },
    // CSE
    { name: 'Aayush Mahobia',         branch: 'CSE',        company: 'PocketFM',   ctc: 24.69, year: 2024 },
    { name: 'Adarsh Kumar Jha',       branch: 'CSE',        company: 'E2Open',     ctc: 16,    year: 2024 },
    { name: 'Akash Gupta',            branch: 'CSE',        company: 'PocketFM',   ctc: 24.69, year: 2024 },
    { name: 'Anurag Singh Thakur',    branch: 'CSE',        company: 'Optum',      ctc: 20.78, year: 2024 },
    { name: 'Arya Srivastava',        branch: 'CSE',        company: 'DBOI',       ctc: 20.2,  year: 2023 },
    { name: 'Divyansh Saxena',        branch: 'CSE',        company: 'PocketFM',   ctc: 24.69, year: 2024 },
    { name: 'Divyansh Pandey',        branch: 'CSE',        company: 'Google',     ctc: 58,    year: 2023 },
    { name: 'Harshal Wasnik',         branch: 'CSE',        company: 'Optum',      ctc: 20.78, year: 2024 },
    { name: 'Kakumani Sai Prem',      branch: 'CSE',        company: 'VISA',       ctc: 31,    year: 2024 },
    { name: 'Kurama Yaswanth Sai Vamsi', branch: 'CSE',    company: 'DBOI',       ctc: 20.2,  year: 2023 },
    { name: 'Neel Sharma',            branch: 'CSE',        company: 'DBOI',       ctc: 20.2,  year: 2024 },
    { name: 'Neha Kariya',            branch: 'CSE',        company: 'DBOI',       ctc: 20.2,  year: 2024 },
    { name: 'Potta Srihitha',         branch: 'CSE',        company: 'Fanatics',   ctc: 18,    year: 2022 },
    { name: 'Pragya Dave',            branch: 'CSE',        company: 'Salesforce', ctc: 40,    year: 2023 },
    { name: 'Ravirala Priyanka',      branch: 'CSE',        company: 'E2Open',     ctc: 16,    year: 2024 },
    { name: 'S. Devi Suma',           branch: 'CSE',        company: 'VISA',       ctc: 31,    year: 2024 },
    { name: 'Sahil Mahajan',          branch: 'CSE',        company: 'Soroco India', ctc: 19,  year: 2023 },
    { name: 'Sakshi Sahare',          branch: 'CSE',        company: 'PhonePe',    ctc: 16,    year: 2024 },
    { name: 'Shubham Yadav',          branch: 'CSE',        company: 'Oracle',     ctc: 35.97, year: 2023 },
    { name: 'Survi Akhil',            branch: 'CSE',        company: 'Optum',      ctc: 20.78, year: 2024 },
    { name: 'Utkarsh Alshi',          branch: 'CSE',        company: 'DBOI',       ctc: 20.2,  year: 2024 },
    { name: 'Vibhuti Chandrakar',     branch: 'CSE',        company: 'DBOI',       ctc: 20.2,  year: 2024 },
    // ELECTRICAL
    { name: 'Anushka Ranjan',         branch: 'Electrical', company: 'Optum',           ctc: 19,    year: 2024 },
    { name: 'Chinmaya Kumar Das',     branch: 'Electrical', company: 'Optum',           ctc: 19,    year: 2024 },
    { name: 'Kumar Utsav',            branch: 'Electrical', company: 'Western Digital', ctc: 19.15, year: 2023 },
    { name: 'Sourav Kumar',           branch: 'Electrical', company: 'Optum',           ctc: 19,    year: 2024 },
    { name: 'Sweta Kumari',           branch: 'Electrical', company: 'Western Digital', ctc: 19.15, year: 2024 },
    { name: 'Tulika Dutta',           branch: 'Electrical', company: 'Western Digital', ctc: 19.15, year: 2024 },
    { name: 'Uday Sharma',            branch: 'Electrical', company: 'ServiceNow',      ctc: 42,    year: 2022 },
    // ECE
    { name: 'Anadi Agarwal',          branch: 'ECE',        company: 'PhonePe',           ctc: 16,    year: 2024 },
    { name: 'Ankita Soni',            branch: 'ECE',        company: 'Optum',             ctc: 19,    year: 2024 },
    { name: 'Khusi Bansal',           branch: 'ECE',        company: 'Salesforce',        ctc: 46,    year: 2023 },
    { name: 'Mounika Seepana',        branch: 'ECE',        company: 'Optum',             ctc: 19,    year: 2024 },
    { name: 'Palagani Gowri Shankar', branch: 'ECE',        company: 'Texas Instruments', ctc: 34,    year: 2023 },
    { name: 'Piyush Kumar',           branch: 'ECE',        company: 'Cisco',             ctc: 24.15, year: 2024 },
    { name: 'Pranjal Naman',          branch: 'ECE',        company: 'Cisco',             ctc: 28.38, year: 2024 },
    { name: 'Prince Tripathi',        branch: 'ECE',        company: 'Cisco',             ctc: 28.38, year: 2024 },
    { name: 'Saransh Sharma',         branch: 'ECE',        company: 'Oracle India',      ctc: 35.97, year: 2022 },
    { name: 'Shruti Chauhan',         branch: 'ECE',        company: 'PhonePe',           ctc: 16,    year: 2024 },
    { name: 'Virat Raj',              branch: 'ECE',        company: 'Oracle India',      ctc: 35.97, year: 2023 },
    // IT
    { name: 'Abhishek Mahato',        branch: 'IT',         company: 'Cisco',            ctc: 24.15, year: 2024 },
    { name: 'Aman Singh',             branch: 'IT',         company: 'Oracle',           ctc: 35.97, year: 2023 },
    { name: 'Arine Lakshmi Kumar',    branch: 'IT',         company: 'Fanatics',         ctc: 18,    year: 2024 },
    { name: 'Avyukt R Kumar',         branch: 'IT',         company: 'PocketFM',         ctc: 24,    year: 2024 },
    { name: 'Chitransh Jaware',       branch: 'IT',         company: 'Western Digital',  ctc: 19,    year: 2024 },
    { name: 'Dheeraj Barman',         branch: 'IT',         company: 'Optum',            ctc: 20.78, year: 2024 },
    { name: 'Falguni Srivastava',     branch: 'IT',         company: 'Optum',            ctc: 20.78, year: 2024 },
    { name: 'Harsh Khilaji',          branch: 'IT',         company: 'Western Digital',  ctc: 19,    year: 2023 },
    { name: 'Harsh Nahar',            branch: 'IT',         company: 'Western Digital',  ctc: 19,    year: 2023 },
    { name: 'Mansi Agarwal',          branch: 'IT',         company: 'Cisco',            ctc: 24.15, year: 2024 },
    { name: 'Mohit Mishra',           branch: 'IT',         company: 'Cisco',            ctc: 24.15, year: 2024 },
    { name: 'Neeraj Yahu',            branch: 'IT',         company: 'JP Morgan Chase & Co.', ctc: 19.75, year: 2023 },
    { name: 'Paras Singh Parihar',    branch: 'IT',         company: 'Fanatics',         ctc: 18,    year: 2024 },
    { name: 'Piyush Gaur',            branch: 'IT',         company: 'Oracle',           ctc: 35.97, year: 2023 },
    { name: 'Prerna Singh',           branch: 'IT',         company: 'Soroco India',     ctc: 19,    year: 2024 },
    { name: 'Rohit Kumar',            branch: 'IT',         company: 'Oracle',           ctc: 35.97, year: 2022 },
    { name: 'Saaraanash Mishra',      branch: 'IT',         company: 'HPCL',             ctc: 17.41, year: 2024 },
    { name: 'Sajal Dadsena',          branch: 'IT',         company: 'DE Shaw',          ctc: 52,    year: 2023 },
    { name: 'Sakshi Jha',             branch: 'IT',         company: 'Cisco',            ctc: 24.15, year: 2024 },
    { name: 'Sambhav Joshi',          branch: 'IT',         company: 'Visa',             ctc: 32,    year: 2023 },
    { name: 'Samitha Reddy',          branch: 'IT',         company: 'DBOI',             ctc: 20.2,  year: 2024 },
    { name: 'Samruddhi Thakare',      branch: 'IT',         company: 'Fanatics',         ctc: 18,    year: 2024 },
    { name: 'Shreya Pandey',          branch: 'IT',         company: 'DBOI',             ctc: 20.2,  year: 2024 },
    { name: 'Suvveda Tejash Kumar',   branch: 'IT',         company: 'Fanatics',         ctc: 18,    year: 2024 },
    { name: 'Tenzin',                 branch: 'IT',         company: 'HPCL',             ctc: 17.41, year: 2024 },
    { name: 'Tripti Rao',             branch: 'IT',         company: 'Service Now',      ctc: 42,    year: 2022 },
    { name: 'Vibhor Singh',           branch: 'IT',         company: 'DE Shaw',          ctc: 52,    year: 2023 },
    { name: 'Viraj Chandra',          branch: 'IT',         company: 'Google',           ctc: 58,    year: 2022 },
    { name: 'Amisha Tayal',           branch: 'IT',         company: 'Fanatics',         ctc: 18,    year: 2024 },
    // MCA
    { name: 'Anushkha Gupta',         branch: 'MCA',        company: 'Optum', ctc: 18, year: 2024 },
    { name: 'Manya Mittal',           branch: 'MCA',        company: 'Optum', ctc: 18, year: 2024 },
    { name: 'Shivani Gour',           branch: 'MCA',        company: 'Optum', ctc: 18, year: 2023 },
    { name: 'Tanya',                  branch: 'MCA',        company: 'Optum', ctc: 18, year: 2024 },
    // MECHANICAL
    { name: 'Apurv Luka',             branch: 'Mechanical', company: 'Amazon',     ctc: 15.16, year: 2024 },
    { name: 'Arikathota Karthik',     branch: 'Mechanical', company: 'PhonePe',    ctc: 16,    year: 2024 },
    { name: 'Ayush Singh',            branch: 'Mechanical', company: 'PhonePe',    ctc: 16,    year: 2023 },
    { name: 'Harsha Lal',             branch: 'Mechanical', company: 'TVS Motors', ctc: 8,     year: 2024 },
    { name: 'Pokuri Venkata Gayathri Chowdary', branch: 'Mechanical', company: 'TVS Motors', ctc: 8, year: 2024 },
    // MINING
    { name: 'Chitwan Raj',            branch: 'Mining',     company: 'PhonePe',  ctc: 16,    year: 2024 },
    { name: 'Deepak Tiwari',          branch: 'Mining',     company: 'Amazon',   ctc: 15.12, year: 2023 }
];

// ── Branch normalizer (for matching user branch from session) ──
var BRANCH_MAP = {
    'computer science & engineering': 'CSE',
    'computer science': 'CSE',
    'cse': 'CSE',
    'information technology': 'IT',
    'it': 'IT',
    'electronics & communication': 'ECE',
    'electronics and communication': 'ECE',
    'ece': 'ECE',
    'electrical': 'Electrical',
    'electrical engineering': 'Electrical',
    'mechanical': 'Mechanical',
    'mechanical engineering': 'Mechanical',
    'civil': 'Civil',
    'civil engineering': 'Civil',
    'chemical': 'Chemical',
    'chemical engineering': 'Chemical',
    'mca': 'MCA',
    'mining': 'Mining',
    'biomedical': 'Biomedical'
};

function normalizeUserBranch(raw) {
    var key = raw.toLowerCase().trim();
    return BRANCH_MAP[key] || raw;
}

var userBranchNorm = normalizeUserBranch(userBranch);

/* =========================================================
   ██  STATE
   ========================================================= */
var allMentors     = RAW_DATA.slice();
var filteredList   = [];
var searchQuery    = '';
var filterBranch   = '';
var filterCompany  = '';
var filterCtcMin   = 0;
var filterYear     = '';
var sortMode       = 'recommended';
var pendingMentor  = null;

/* =========================================================
   ██  BUILD COMPANY DROPDOWN
   ========================================================= */
(function buildCompanySelect() {
    var uniqueCompanies = [];
    allMentors.forEach(function (m) {
        if (uniqueCompanies.indexOf(m.company) === -1) uniqueCompanies.push(m.company);
    });
    uniqueCompanies.sort();
    var sel = document.getElementById('filterCompany');
    if (!sel) return;
    uniqueCompanies.forEach(function (c) {
        var opt = document.createElement('option');
        opt.value = c; opt.textContent = c;
        sel.appendChild(opt);
    });
})();

/* =========================================================
   ██  FILTER + SORT
   ========================================================= */
function applyFilters() {
    filteredList = allMentors.filter(function (m) {
        var nameMatch    = !searchQuery || m.name.toLowerCase().indexOf(searchQuery.toLowerCase()) !== -1;
        var branchMatch  = !filterBranch || m.branch === filterBranch;
        var companyMatch = !filterCompany || m.company === filterCompany;
        var ctcMatch     = m.ctc >= filterCtcMin;
        var yearMatch    = !filterYear || String(m.year) === filterYear;
        return nameMatch && branchMatch && companyMatch && ctcMatch && yearMatch;
    });

    // Sort
    if (sortMode === 'recommended') {
        filteredList.sort(function (a, b) {
            var aRec = (a.branch === userBranchNorm) ? 1 : 0;
            var bRec = (b.branch === userBranchNorm) ? 1 : 0;
            if (bRec !== aRec) return bRec - aRec;
            return b.ctc - a.ctc;
        });
    } else if (sortMode === 'ctc-desc') {
        filteredList.sort(function (a, b) { return b.ctc - a.ctc; });
    } else if (sortMode === 'ctc-asc') {
        filteredList.sort(function (a, b) { return a.ctc - b.ctc; });
    } else if (sortMode === 'name') {
        filteredList.sort(function (a, b) { return a.name.localeCompare(b.name); });
    }

    renderResults();
}

/* =========================================================
   ██  COMPANY ACCENT COLOR
   ========================================================= */
var COMPANY_COLORS = {
    'Google':       { bg: 'rgba(66,133,244,0.15)',  border: 'rgba(66,133,244,0.35)',  text: '#4285f4' },
    'Amazon':       { bg: 'rgba(255,153,0,0.12)',   border: 'rgba(255,153,0,0.35)',   text: '#ff9900' },
    'Microsoft':    { bg: 'rgba(0,164,239,0.12)',   border: 'rgba(0,164,239,0.35)',   text: '#00a4ef' },
    'Salesforce':   { bg: 'rgba(0,161,224,0.12)',   border: 'rgba(0,161,224,0.35)',   text: '#00a1e0' },
    'Cisco':        { bg: 'rgba(0,120,215,0.12)',   border: 'rgba(0,120,215,0.35)',   text: '#0078d7' },
    'Oracle':       { bg: 'rgba(248,0,0,0.1)',      border: 'rgba(248,0,0,0.3)',      text: '#f80000' },
    'Oracle India': { bg: 'rgba(248,0,0,0.1)',      border: 'rgba(248,0,0,0.3)',      text: '#f80000' },
    'PhonePe':      { bg: 'rgba(95,0,155,0.12)',    border: 'rgba(95,0,155,0.35)',    text: '#5f009b' },
    'DE Shaw':      { bg: 'rgba(20,80,160,0.14)',   border: 'rgba(20,80,160,0.35)',   text: '#1450a0' },
    'VISA':         { bg: 'rgba(0,89,161,0.12)',    border: 'rgba(0,89,161,0.35)',    text: '#0059a1' },
    'Visa':         { bg: 'rgba(0,89,161,0.12)',    border: 'rgba(0,89,161,0.35)',    text: '#0059a1' },
    'ServiceNow':   { bg: 'rgba(129,200,41,0.12)',  border: 'rgba(129,200,41,0.35)',  text: '#81c829' },
    'Service Now':  { bg: 'rgba(129,200,41,0.12)',  border: 'rgba(129,200,41,0.35)',  text: '#81c829' },
    'Default':      { bg: 'rgba(37,99,235,0.12)',   border: 'rgba(96,165,250,0.28)', text: '#60a5fa' }
};

function getCompanyStyle(company) {
    return COMPANY_COLORS[company] || COMPANY_COLORS['Default'];
}

/* =========================================================
   ██  AVATAR INITIALS + COLOR
   ========================================================= */
var AVATAR_GRADIENTS = [
    'linear-gradient(135deg,#667eea,#764ba2)',
    'linear-gradient(135deg,#f093fb,#f5576c)',
    'linear-gradient(135deg,#4facfe,#00f2fe)',
    'linear-gradient(135deg,#43e97b,#38f9d7)',
    'linear-gradient(135deg,#fa709a,#fee140)',
    'linear-gradient(135deg,#a18cd1,#fbc2eb)',
    'linear-gradient(135deg,#ffecd2,#fcb69f)',
    'linear-gradient(135deg,#a1c4fd,#c2e9fb)',
    'linear-gradient(135deg,#fd7043,#ffb74d)',
    'linear-gradient(135deg,#26c6da,#00acc1)'
];

function getAvatarGradient(name) {
    var hash = 0;
    for (var i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
    return AVATAR_GRADIENTS[Math.abs(hash) % AVATAR_GRADIENTS.length];
}

function getInitials(name) {
    var parts = name.trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return parts[0].substring(0, 2).toUpperCase();
}

function ctcBadgeColor(ctc) {
    if (ctc >= 40) return 'mt-ctc-gold';
    if (ctc >= 20) return 'mt-ctc-green';
    if (ctc >= 15) return 'mt-ctc-blue';
    return 'mt-ctc-muted';
}

/* =========================================================
   ██  CARD BUILDER
   ========================================================= */
function buildCard(mentor, isRecommended) {
    var cs     = getCompanyStyle(mentor.company);
    var grad   = getAvatarGradient(mentor.name);
    var inits  = getInitials(mentor.name);
    var ctcCls = ctcBadgeColor(mentor.ctc);
    var isSameBranch = mentor.branch === userBranchNorm;
    var yearLabel = mentor.year ? 'Batch \''.concat(String(mentor.year).slice(2)) : '';

    var card = document.createElement('div');
    card.className = 'mt-card' + (isRecommended ? ' mt-card-recommended' : '') + (isSameBranch && !isRecommended ? ' mt-card-same-branch' : '');
    card.setAttribute('data-name', mentor.name);

    card.innerHTML =
        '<div class="mt-card-glow" style="background:' + cs.bg.replace('0.12','0.06') + '"></div>' +

        // Top badge
        (isRecommended ? '<div class="mt-card-rec-badge"><i class="fas fa-star"></i> Recommended</div>' : '') +
        (isSameBranch && !isRecommended ? '<div class="mt-card-branch-badge"><i class="fas fa-code-branch"></i> Same Branch</div>' : '') +

        // Year tag (top-left)
        (mentor.year ? '<div class="mt-card-year-tag"><i class="fas fa-calendar-alt"></i>' + yearLabel + '</div>' : '') +

        // Avatar
        '<div class="mt-card-avatar" style="background:' + grad + '">' +
            '<span>' + inits + '</span>' +
        '</div>' +

        // Name + branch
        '<div class="mt-card-name">' + escHtml(mentor.name) + '</div>' +
        '<div class="mt-card-branch"><i class="fas fa-graduation-cap"></i>' + escHtml(mentor.branch) + '</div>' +

        // Divider
        '<div class="mt-card-divider"></div>' +

        // Company
        '<div class="mt-card-company" style="background:' + cs.bg + ';border-color:' + cs.border + ';color:' + cs.text + '">' +
            '<i class="fas fa-building"></i>' + escHtml(mentor.company) +
        '</div>' +

        // CTC
        '<div class="mt-card-ctc ' + ctcCls + '">' +
            '<span class="mt-ctc-num">' + mentor.ctc + '</span>' +
            '<span class="mt-ctc-label">LPA</span>' +
        '</div>' +

        // Passout year pill
        (mentor.year ?
            '<div class="mt-card-year-pill"><i class="fas fa-calendar-check"></i> Placed ' + mentor.year + '</div>' : '') +

        // CTA
        '<button class="mt-card-btn" data-name="' + escHtml(mentor.name) + '" data-company="' + escHtml(mentor.company) + '" data-branch="' + escHtml(mentor.branch) + '" data-ctc="' + mentor.ctc + '">' +
            '<i class="fas fa-handshake"></i> Request Mentorship' +
        '</button>';

    // Button click → open modal
    var btn = card.querySelector('.mt-card-btn');
    btn.addEventListener('click', function (e) {
        e.stopPropagation();
        openRequestModal({ name: mentor.name, company: mentor.company, branch: mentor.branch, ctc: mentor.ctc, year: mentor.year });
    });

    return card;
}

function escHtml(str) {
    return (str + '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

/* =========================================================
   ██  RENDER RESULTS
   ========================================================= */
function renderResults() {
    var recommendedGrid = document.getElementById('recommendedGrid');
    var allGrid         = document.getElementById('allGrid');
    var recSection      = document.getElementById('recommendedSection');
    var recBadge        = document.getElementById('recommendedBadge');
    var emptyState      = document.getElementById('mtEmptyState');
    var resultsCount    = document.getElementById('mtResultsCount');
    var recCountEl      = document.getElementById('recommendedCount');

    if (!allGrid) return;

    recommendedGrid.innerHTML = '';
    allGrid.innerHTML = '';

    // Split into recommended vs rest
    var recommended = [];
    var rest = [];
    filteredList.forEach(function (m) {
        if (m.branch === userBranchNorm && sortMode === 'recommended' && !filterBranch && !searchQuery) {
            recommended.push(m);
        } else {
            rest.push(m);
        }
    });

    // If filtering/searching, treat all as "rest"
    if (filterBranch || searchQuery || filterCompany || filterCtcMin > 0 || filterYear || sortMode !== 'recommended') {
        rest = filteredList.slice();
        recommended = [];
    }

    // Recommended section
    if (recommended.length > 0) {
        recSection.style.display = 'block';
        if (recBadge) recBadge.textContent = userBranchNorm + ' · Same Branch';
        if (recCountEl) recCountEl.textContent = recommended.length;
        recommended.forEach(function (m) {
            recommendedGrid.appendChild(buildCard(m, true));
        });
    } else {
        recSection.style.display = 'none';
        if (recCountEl) recCountEl.textContent = 0;
    }

    // All / rest section
    if (rest.length > 0) {
        emptyState.style.display = 'none';
        rest.forEach(function (m) {
            allGrid.appendChild(buildCard(m, false));
        });
    } else if (recommended.length === 0) {
        emptyState.style.display = 'flex';
        allGrid.innerHTML = '';
    } else {
        emptyState.style.display = 'none';
    }

    // Update all section header
    var allHeader = document.getElementById('allSectionHeader');
    if (allHeader) {
        if (recommended.length > 0 && rest.length > 0) {
            allHeader.style.display = 'flex';
        } else if (recommended.length > 0 && rest.length === 0) {
            allHeader.style.display = 'none';
        } else {
            allHeader.style.display = 'flex';
        }
    }

    // Results count
    var total = filteredList.length;
    if (resultsCount) {
        if (total === allMentors.length) {
            resultsCount.textContent = 'Showing all ' + total + ' mentors';
        } else {
            resultsCount.textContent = 'Showing ' + total + ' of ' + allMentors.length + ' mentors';
        }
    }

    // Header stats
    var totalEl = document.getElementById('totalMentors');
    if (totalEl) totalEl.textContent = allMentors.length;
}

/* =========================================================
   ██  LISTENERS
   ========================================================= */
// Search
var searchInput = document.getElementById('mtSearch');
var clearBtn    = document.getElementById('mtSearchClear');
if (searchInput) {
    searchInput.addEventListener('input', function () {
        searchQuery = searchInput.value.trim();
        if (clearBtn) clearBtn.style.display = searchQuery ? 'flex' : 'none';
        applyFilters();
    });
}
if (clearBtn) {
    clearBtn.addEventListener('click', function () {
        if (searchInput) searchInput.value = '';
        searchQuery = '';
        clearBtn.style.display = 'none';
        applyFilters();
    });
}

// Branch filter
var branchSel = document.getElementById('filterBranch');
if (branchSel) {
    branchSel.addEventListener('change', function () {
        filterBranch = branchSel.value;
        applyFilters();
    });
}

// Company filter
var companySel = document.getElementById('filterCompany');
if (companySel) {
    companySel.addEventListener('change', function () {
        filterCompany = companySel.value;
        applyFilters();
    });
}

// CTC filter
var ctcSel = document.getElementById('filterCtc');
if (ctcSel) {
    ctcSel.addEventListener('change', function () {
        filterCtcMin = parseFloat(ctcSel.value) || 0;
        applyFilters();
    });
}

// Year filter
var yearSel = document.getElementById('filterYear');
if (yearSel) {
    yearSel.addEventListener('change', function () {
        filterYear = yearSel.value;
        applyFilters();
    });
}

// Sort
var sortSel = document.getElementById('mtSort');
if (sortSel) {
    sortSel.addEventListener('change', function () {
        sortMode = sortSel.value;
        applyFilters();
    });
}

// Reset
function resetAllFilters() {
    searchQuery = ''; filterBranch = ''; filterCompany = ''; filterCtcMin = 0; filterYear = ''; sortMode = 'recommended';
    if (searchInput) searchInput.value = '';
    if (branchSel)   branchSel.value = '';
    if (companySel)  companySel.value = '';
    if (ctcSel)      ctcSel.value = '';
    if (yearSel)     yearSel.value = '';
    if (sortSel)     sortSel.value = 'recommended';
    if (clearBtn)    clearBtn.style.display = 'none';
    applyFilters();
}
var resetBtn = document.getElementById('mtResetBtn');
if (resetBtn) resetBtn.addEventListener('click', resetAllFilters);
var emptyReset = document.getElementById('mtEmptyReset');
if (emptyReset) emptyReset.addEventListener('click', resetAllFilters);

/* =========================================================
   ██  MODAL
   ========================================================= */
function openRequestModal(mentor) {
    pendingMentor = mentor;
    var nameEl  = document.getElementById('modalMentorName');
    var infoEl  = document.getElementById('modalMentorInfo');
    var cs      = getCompanyStyle(mentor.company);
    var grad    = getAvatarGradient(mentor.name);

    if (nameEl) nameEl.textContent = mentor.name;
    if (infoEl) {
        infoEl.innerHTML =
            '<div class="mt-modal-avatar" style="background:' + grad + '">' + getInitials(mentor.name) + '</div>' +
            '<div class="mt-modal-mentor-details">' +
                '<div class="mt-modal-detail"><i class="fas fa-graduation-cap"></i>' + escHtml(mentor.branch) + '</div>' +
                '<div class="mt-modal-detail" style="color:' + cs.text + '"><i class="fas fa-building"></i>' + escHtml(mentor.company) + '</div>' +
                '<div class="mt-modal-detail mt-modal-ctc"><i class="fas fa-indian-rupee-sign"></i>' + mentor.ctc + ' LPA</div>' +
                (mentor.year ? '<div class="mt-modal-detail"><i class="fas fa-calendar-check"></i>Placed ' + mentor.year + '</div>' : '') +
            '</div>';
    }

    var msgBox = document.getElementById('mtModalMsg');
    if (msgBox) { msgBox.value = ''; updateCharCount(); }

    var backdrop = document.getElementById('mtModalBackdrop');
    if (backdrop) {
        backdrop.classList.add('mt-modal-open');
        setTimeout(function () { if (msgBox) msgBox.focus(); }, 100);
    }
}

function closeModal() {
    var backdrop = document.getElementById('mtModalBackdrop');
    if (backdrop) backdrop.classList.remove('mt-modal-open');
    pendingMentor = null;
}

function updateCharCount() {
    var msg = document.getElementById('mtModalMsg');
    var cc  = document.getElementById('charCount');
    if (msg && cc) cc.textContent = msg.value.length;
}

var modalClose   = document.getElementById('mtModalClose');
var modalCancel  = document.getElementById('mtModalCancel');
var modalConfirm = document.getElementById('mtModalConfirm');
var modalMsg     = document.getElementById('mtModalMsg');
var modalBackdrop = document.getElementById('mtModalBackdrop');

if (modalClose)   modalClose.addEventListener('click', closeModal);
if (modalCancel)  modalCancel.addEventListener('click', closeModal);
if (modalMsg)     modalMsg.addEventListener('input', updateCharCount);
if (modalBackdrop) {
    modalBackdrop.addEventListener('click', function (e) {
        if (e.target === modalBackdrop) closeModal();
    });
}
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
});

if (modalConfirm) {
    modalConfirm.addEventListener('click', function () {
        if (!pendingMentor) return;

        // Button loading state
        modalConfirm.disabled = true;
        modalConfirm.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';

        setTimeout(function () {
            closeModal();
            modalConfirm.disabled = false;
            modalConfirm.innerHTML = '<i class="fas fa-paper-plane"></i> Send Request';

            // Show toast
            var toastTitle = document.getElementById('mtToastTitle');
            var toastSub   = document.getElementById('mtToastSub');
            if (toastTitle) toastTitle.textContent = 'Request Sent!';
            if (toastSub)   toastSub.textContent = 'Your mentorship request to ' + pendingMentor.name + ' has been sent successfully.';

            var toast = document.getElementById('mtToast');
            if (toast) {
                toast.classList.add('mt-toast-show');
                setTimeout(function () { toast.classList.remove('mt-toast-show'); }, 4000);
            }

            // Mark that card's button as sent
            var allBtns = document.querySelectorAll('.mt-card-btn[data-name="' + (pendingMentor.name) + '"]');
            allBtns.forEach(function (b) {
                b.textContent = '✓ Request Sent';
                b.disabled = true;
                b.classList.add('mt-card-btn-sent');
            });

            pendingMentor = null;
        }, 1200);
    });
}

/* =========================================================
   ██  INITIAL RENDER
   ========================================================= */
applyFilters();

// Page enter animation
document.body.classList.add('page-enter');
