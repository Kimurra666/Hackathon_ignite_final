'use strict';

/* =========================================================
   resume-analysis.js  ·  Full Feature Build
   ========================================================= */

// ── PDF.js worker ─────────────────────────────────────────
if (window.pdfjsLib) {
    pdfjsLib.GlobalWorkerOptions.workerSrc =
        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}

// ── Particles ─────────────────────────────────────────────
(function createParticles() {
    var container = document.getElementById('particles');
    if (!container) return;
    for (var i = 0; i < 18; i++) {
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

// ── User Data ─────────────────────────────────────────────
var userName = sessionStorage.getItem('user_fullname') || 'Harsh Shukla';
var profileNameEl   = document.getElementById('profileName');
var profileAvatarEl = document.getElementById('profileAvatar');
if (profileNameEl)   profileNameEl.textContent = userName.split(' ')[0];
if (profileAvatarEl) {
    var initials = userName.split(' ').map(function (n) { return n.charAt(0).toUpperCase(); }).join('').substring(0, 2);
    profileAvatarEl.innerHTML = '<span>' + initials + '</span>';
}

// ── Navigation ────────────────────────────────────────────
function navigateTo(url) {
    document.body.classList.add('page-exit');
    setTimeout(function () { window.location.assign(url); }, 280);
}
var backBtn = document.getElementById('raBackBtn');
if (backBtn) backBtn.addEventListener('click', function () { navigateTo('student-dashboard.html'); });

// ── Header compact on scroll ──────────────────────────────
var raHeader = document.getElementById('raHeader');
window.addEventListener('scroll', function () {
    if (!raHeader) return;
    raHeader.classList.toggle('header-compact', window.scrollY > 40);
});

/* =========================================================
   ██  DATA CONFIG
   ========================================================= */

var ROLE_COMPANIES = {
    SDE:   ['Amazon', 'Microsoft', 'Google', 'Flipkart', 'Adobe', 'Walmart'],
    Core:  ['Infosys', 'TCS', 'Wipro', 'L&T', 'BHEL', 'ONGC'],
    Data:  ['Microsoft', 'Google', 'Mu Sigma', 'Fractal', 'Tiger Analytics', 'Amazon'],
    Other: ['Deloitte', 'EY', 'PwC', 'Accenture', 'Capgemini', 'KPMG']
};

var COMPANY_TAGS = {
    Amazon:    ['SDE', 'Data', 'Ops'],
    Google:    ['SDE', 'GCP', 'Data'],
    Microsoft: ['SDE', 'Azure', 'Data'],
    Infosys:   ['Core', 'Service', 'BPO'],
    TCS:       ['Core', 'Service', 'IT'],
    Adobe:     ['SDE', 'Creative', 'Cloud'],
    Deloitte:  ['Consulting', 'Analytics', 'Finance'],
    Flipkart:  ['SDE', 'Ops', 'Data'],
    Wipro:     ['Core', 'Service', 'Cloud'],
    Others:    ['Any']
};

var ALL_COMPANIES = ['Amazon', 'Google', 'Microsoft', 'Infosys', 'Adobe', 'Others'];

/* Placed seniors dataset (simulated) */
var PLACED_SENIORS = {
    SDE: {
        Amazon:    { skills: 90, projects: 4, internships: 2, ats: 'High',   cgpa: 8.5 },
        Microsoft: { skills: 88, projects: 3, internships: 2, ats: 'High',   cgpa: 8.2 },
        Google:    { skills: 95, projects: 5, internships: 3, ats: 'High',   cgpa: 9.0 },
        Default:   { skills: 82, projects: 3, internships: 1, ats: 'Medium', cgpa: 8.0 }
    },
    Data: {
        Microsoft: { skills: 85, projects: 3, internships: 2, ats: 'High',   cgpa: 8.4 },
        Google:    { skills: 92, projects: 4, internships: 2, ats: 'High',   cgpa: 8.8 },
        Default:   { skills: 78, projects: 2, internships: 1, ats: 'Medium', cgpa: 7.9 }
    },
    Core: {
        Infosys:   { skills: 75, projects: 2, internships: 1, ats: 'Medium', cgpa: 7.5 },
        TCS:       { skills: 70, projects: 2, internships: 1, ats: 'Medium', cgpa: 7.2 },
        Default:   { skills: 72, projects: 2, internships: 1, ats: 'Medium', cgpa: 7.4 }
    },
    Other: {
        Deloitte:  { skills: 68, projects: 2, internships: 1, ats: 'Medium', cgpa: 7.6 },
        Default:   { skills: 65, projects: 2, internships: 1, ats: 'Low',    cgpa: 7.0 }
    }
};

/* =========================================================
   ██  STATE
   ========================================================= */
var selectedFile    = null;
var selectedRoles   = [];    // e.g. ['SDE', 'Data']
var selectedCompanies = [];  // e.g. ['Amazon', 'Google']
var lastAnalysis    = null;

/* =========================================================
   ██  SECTION 2 – ROLE PILLS
   ========================================================= */
var rolePillBtns = document.querySelectorAll('.ra-pill[data-role]');

function updateRoleDetails() {
    var container = document.getElementById('raRoleDetails');
    if (!container) return;

    if (selectedRoles.length === 0) {
        container.innerHTML = '';
        return;
    }

    var html = '<div class="ra-role-detail-grid">';
    selectedRoles.forEach(function (role) {
        var companies = ROLE_COMPANIES[role] || [];
        html += '<div class="ra-role-detail-item">' +
            '<div class="ra-role-detail-header">' +
            '<span class="ra-role-detail-name">' + role + '</span>' +
            '<div class="ra-role-companies">';
        companies.forEach(function (c) {
            var isSelected = selectedCompanies.indexOf(c) !== -1;
            html += '<button class="ra-mini-pill' + (isSelected ? ' ra-mini-pill-on' : '') + '" ' +
                'data-company="' + c + '" onclick="toggleCompanyFromRole(this)">' + c + '</button>';
        });
        html += '</div></div>';

        // Progress bar (based on companies selected for this role)
        var roleSelected = companies.filter(function (c) { return selectedCompanies.indexOf(c) !== -1; });
        var pct = companies.length ? Math.round((roleSelected.length / companies.length) * 100) : 0;
        html += '<div class="ra-role-progress-wrap">' +
            '<span class="ra-role-progress-label">' + roleSelected.length + '/' + companies.length + ' companies selected</span>' +
            '<div class="ra-role-progress-bg"><div class="ra-role-progress-fill" style="width:' + pct + '%"></div></div>' +
            '</div>' +
            '</div>';
    });
    html += '</div>';
    container.innerHTML = html;
}

window.toggleCompanyFromRole = function (btn) {
    var company = btn.getAttribute('data-company');
    var idx = selectedCompanies.indexOf(company);
    if (idx === -1) {
        selectedCompanies.push(company);
        btn.classList.add('ra-mini-pill-on');
    } else {
        selectedCompanies.splice(idx, 1);
        btn.classList.remove('ra-mini-pill-on');
    }
    // Sync main company grid
    syncCompanyGrid();
    updateRoleDetails();
    checkSubmitReady();
};

rolePillBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
        var role = btn.getAttribute('data-role');
        var idx = selectedRoles.indexOf(role);
        if (idx === -1) {
            selectedRoles.push(role);
            btn.classList.add('ra-pill-on');
        } else {
            selectedRoles.splice(idx, 1);
            btn.classList.remove('ra-pill-on');
        }
        updateRoleDetails();
        checkSubmitReady();
    });
});

/* =========================================================
   ██  SECTION 3 – COMPANY GRID
   ========================================================= */
function buildCompanyGrid() {
    var grid = document.getElementById('raCompanyGrid');
    if (!grid) return;
    grid.innerHTML = ALL_COMPANIES.map(function (c) {
        var tags = COMPANY_TAGS[c] || [];
        return '<label class="ra-company-item" for="cmp-' + c + '">' +
            '<input type="checkbox" id="cmp-' + c + '" class="ra-company-cb" data-company="' + c + '">' +
            '<div class="ra-company-box">' +
            '<span class="ra-company-name">' + c + '</span>' +
            '<div class="ra-company-tags">' + tags.map(function (t) { return '<span class="ra-tag">' + t + '</span>'; }).join('') + '</div>' +
            '</div></label>';
    }).join('');

    // Listen for changes
    grid.querySelectorAll('.ra-company-cb').forEach(function (cb) {
        cb.addEventListener('change', function () {
            var company = cb.getAttribute('data-company');
            var idx = selectedCompanies.indexOf(company);
            if (cb.checked && idx === -1) {
                selectedCompanies.push(company);
            } else if (!cb.checked && idx !== -1) {
                selectedCompanies.splice(idx, 1);
            }
            updateRoleDetails();
            checkSubmitReady();
        });
    });
}

buildCompanyGrid();

function syncCompanyGrid() {
    var grid = document.getElementById('raCompanyGrid');
    if (!grid) return;
    grid.querySelectorAll('.ra-company-cb').forEach(function (cb) {
        var company = cb.getAttribute('data-company');
        cb.checked = selectedCompanies.indexOf(company) !== -1;
        var item = cb.closest('.ra-company-item');
        if (item) item.classList.toggle('ra-company-selected', cb.checked);
    });
}

// "Open to Any" toggle
var openAnyToggle = document.getElementById('raOpenAny');
if (openAnyToggle) {
    openAnyToggle.addEventListener('change', function () {
        var grid = document.getElementById('raCompanyGrid');
        if (!grid) return;
        grid.querySelectorAll('.ra-company-cb').forEach(function (cb) {
            cb.disabled = openAnyToggle.checked;
            var item = cb.closest('.ra-company-item');
            if (item) item.classList.toggle('ra-company-disabled', openAnyToggle.checked);
        });
        if (openAnyToggle.checked) {
            selectedCompanies = ['Any Company'];
        } else {
            selectedCompanies = [];
            syncCompanyGrid();
            updateRoleDetails();
        }
        checkSubmitReady();
    });
}

// Add custom company
var addCompanyBtn = document.getElementById('raAddCompanyBtn');
var customCompanyInput = document.getElementById('raCustomCompany');
if (addCompanyBtn && customCompanyInput) {
    addCompanyBtn.addEventListener('click', function () {
        var val = customCompanyInput.value.trim();
        if (val && selectedCompanies.indexOf(val) === -1) {
            selectedCompanies.push(val);
            // Add pill-style tag
            var grid = document.getElementById('raCompanyGrid');
            if (grid) {
                var tag = document.createElement('label');
                tag.className = 'ra-company-item ra-company-selected ra-company-custom';
                var cb = document.createElement('input');
                cb.type = 'checkbox'; cb.checked = true;
                cb.setAttribute('data-company', val);
                cb.className = 'ra-company-cb';
                cb.addEventListener('change', function () {
                    var idx = selectedCompanies.indexOf(val);
                    if (!cb.checked && idx !== -1) { selectedCompanies.splice(idx, 1); tag.remove(); }
                    checkSubmitReady();
                });
                tag.appendChild(cb);
                var box = document.createElement('div');
                box.className = 'ra-company-box';
                box.innerHTML = '<span class="ra-company-name">' + val + '</span><div class="ra-company-tags"><span class="ra-tag">Custom</span></div>';
                tag.appendChild(box);
                grid.appendChild(tag);
            }
            customCompanyInput.value = '';
            checkSubmitReady();
        }
    });
    customCompanyInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') addCompanyBtn.click();
    });
}

/* =========================================================
   ██  SECTION 1 – FILE UPLOAD
   ========================================================= */
var dropzone      = document.getElementById('raDropzone');
var fileInput     = document.getElementById('raFileInput');
var filePreview   = document.getElementById('raFilePreview');
var fileNameEl    = document.getElementById('raFileName');
var fileSizeEl    = document.getElementById('raFileSize');
var fileRemoveBtn = document.getElementById('raFileRemove');
var fileChangeBtn = document.getElementById('raFileChange');
var uploadError   = document.getElementById('raUploadError');
var uploadErrTxt  = document.getElementById('raUploadErrorText');
var dropIcon      = document.getElementById('raDropIcon');
var dropTitle     = document.getElementById('raDropTitle');
var dropSub       = document.getElementById('raDropSub');

function formatBytes(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(2) + ' MB';
}

function showUploadError(msg) {
    if (!uploadError) return;
    uploadErrTxt.textContent = msg;
    uploadError.style.display = 'flex';
    setTimeout(function () { uploadError.style.display = 'none'; }, 5000);
}

function validateFile(file) {
    if (!file) return false;
    var ext = file.name.split('.').pop().toLowerCase();
    if (ext !== 'pdf') { showUploadError('Only PDF files are supported. Please upload a .pdf file.'); return false; }
    if (file.size > 10 * 1024 * 1024) { showUploadError('File is too large. Maximum size is 10 MB.'); return false; }
    return true;
}

function setFile(file) {
    if (!validateFile(file)) return;
    selectedFile = file;
    if (fileNameEl) fileNameEl.textContent = file.name;
    if (fileSizeEl) fileSizeEl.textContent = formatBytes(file.size);
    if (filePreview) filePreview.style.display = 'flex';
    // Update drop zone look
    if (dropTitle) dropTitle.textContent = 'File ready';
    if (dropSub)   dropSub.style.display = 'none';
    if (dropIcon)  { dropIcon.className = 'fas fa-circle-check ra-drop-icon ra-drop-icon-ok'; }
    if (dropzone)  dropzone.classList.add('ra-dropzone-ready');
    if (uploadError) uploadError.style.display = 'none';
    checkSubmitReady();
}

function clearFile() {
    selectedFile = null;
    if (fileInput)    fileInput.value = '';
    if (filePreview)  filePreview.style.display = 'none';
    if (dropTitle)    dropTitle.textContent = 'Drag & drop your resume here';
    if (dropSub)      dropSub.style.display = '';
    if (dropIcon)     dropIcon.className = 'fas fa-file-arrow-up ra-drop-icon';
    if (dropzone)     dropzone.classList.remove('ra-dropzone-ready');
    checkSubmitReady();
}

if (dropzone) {
    dropzone.addEventListener('click', function (e) {
        if (fileRemoveBtn && fileRemoveBtn.contains(e.target)) return;
        if (fileChangeBtn && fileChangeBtn.contains(e.target)) return;
        if (fileInput) fileInput.click();
    });
    dropzone.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (fileInput) fileInput.click(); }
    });
    dropzone.addEventListener('dragover', function (e) {
        e.preventDefault(); dropzone.classList.add('ra-dragover');
    });
    dropzone.addEventListener('dragleave', function () { dropzone.classList.remove('ra-dragover'); });
    dropzone.addEventListener('drop', function (e) {
        e.preventDefault(); dropzone.classList.remove('ra-dragover');
        var files = e.dataTransfer.files;
        if (files && files[0]) setFile(files[0]);
    });
}

if (fileInput)     fileInput.addEventListener('change', function () { if (fileInput.files && fileInput.files[0]) setFile(fileInput.files[0]); });
if (fileRemoveBtn) fileRemoveBtn.addEventListener('click', function (e) { e.stopPropagation(); clearFile(); });
if (fileChangeBtn) fileChangeBtn.addEventListener('click', function (e) { e.stopPropagation(); if (fileInput) fileInput.click(); });

// ── Submit readiness ──────────────────────────────────────
var submitBtn = document.getElementById('raSubmitBtn');

function checkSubmitReady() {
    if (!submitBtn) return;
    var rolesOk = selectedRoles.length > 0;
    var fileOk  = selectedFile !== null;
    submitBtn.disabled = !(rolesOk && fileOk);
}

/* =========================================================
   ██  PDF TEXT EXTRACTION
   ========================================================= */
function extractPDFText(file) {
    return new Promise(function (resolve, reject) {
        if (!window.pdfjsLib) { reject(new Error('PDF.js not loaded')); return; }
        var reader = new FileReader();
        reader.onload = function (e) {
            var typedArray = new Uint8Array(e.target.result);
            pdfjsLib.getDocument({ data: typedArray }).promise.then(function (pdf) {
                var pagePromises = [];
                for (var i = 1; i <= pdf.numPages; i++) {
                    pagePromises.push(
                        pdf.getPage(i).then(function (page) {
                            return page.getTextContent().then(function (tc) {
                                return tc.items.map(function (it) { return it.str; }).join(' ');
                            });
                        })
                    );
                }
                Promise.all(pagePromises).then(function (pages) { resolve(pages.join('\n')); }).catch(reject);
            }).catch(reject);
        };
        reader.onerror = reject;
        reader.readAsArrayBuffer(file);
    });
}

/* =========================================================
   ██  AI ANALYSIS ENGINE
   ========================================================= */

var TECH_KEYWORDS = [
    'javascript','python','java','c++','c#','typescript','react','angular','vue','node',
    'express','django','flask','spring','html','css','sql','mysql','postgresql','mongodb',
    'redis','docker','kubernetes','aws','azure','gcp','git','github','linux','rest','api',
    'graphql','machine learning','deep learning','tensorflow','pytorch','scikit','pandas',
    'numpy','data structures','algorithms','oop','agile','scrum','ci/cd','devops',
    'microservices','cloud','backend','frontend','fullstack','android','ios','flutter',
    'swift','kotlin','rust','go','scala','hadoop','spark','tableau','power bi','excel'
];

var ACTION_VERBS = [
    'developed','built','designed','implemented','created','led','managed','optimised',
    'optimized','improved','achieved','delivered','reduced','increased','launched',
    'automated','engineered','architected','collaborated','mentored','deployed',
    'integrated','migrated','analyzed','solved','researched','published','presented',
    'awarded','secured','won','maintained','refactored','scaled','accelerated'
];

var IMPORTANT_SECTIONS = [
    'education','experience','work experience','skills','projects',
    'certifications','achievements','summary','objective','internship'
];

var METRIC_PATTERNS = [
    /\d+\s*%/i, /\$\d+/, /₹\d+/,
    /\d+\s*(lpa|lakh|cr|crore|million|billion|k\b)/i,
    /\d+\s*(users?|students?|customers?|clients?|employees?|members?)/i,
    /reduced.*\d+/i, /increased.*\d+/i, /improved.*\d+/i,
    /\d+\s*(hours?|days?|weeks?|months?)/i
];

function analyzeResume(text) {
    var lower = text.toLowerCase();
    var words = lower.split(/\s+/);

    // Section detection
    var foundSections = IMPORTANT_SECTIONS.filter(function (s) { return lower.indexOf(s) !== -1; });
    var missingSections = IMPORTANT_SECTIONS.filter(function (s) {
        return ['summary','objective'].indexOf(s) === -1 && lower.indexOf(s) === -1;
    });

    // Keywords
    var foundKeywords = TECH_KEYWORDS.filter(function (k) { return lower.indexOf(k) !== -1; });
    var keywordScore = Math.min(foundKeywords.length / 12, 1);

    // Action verbs
    var foundVerbs = ACTION_VERBS.filter(function (v) { return lower.indexOf(v) !== -1; });
    var verbScore = Math.min(foundVerbs.length / 8, 1);

    // Metrics
    var metricCount = METRIC_PATTERNS.filter(function (p) { return p.test(text); }).length;
    var metricScore = Math.min(metricCount / 4, 1);

    // Contact
    var hasEmail    = /[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}/i.test(text);
    var hasPhone    = /((\+91|0)?[\s\-]?[6-9]\d{9})/.test(text);
    var hasLinkedin = /linkedin\.com\/in\//i.test(text);
    var hasGithub   = /github\.com\//i.test(text);
    var contactScore = ((hasEmail ? 1 : 0) + (hasPhone ? 1 : 0) + (hasLinkedin ? 0.5 : 0) + (hasGithub ? 0.5 : 0)) / 3;

    // Length
    var wordCount = words.length;
    var lengthScore = wordCount < 150 ? 0.3 : wordCount < 300 ? 0.6 : wordCount < 800 ? 1.0 : wordCount < 1200 ? 0.85 : 0.6;

    // Sections
    var sectionScore = Math.min(foundSections.length / 5, 1);

    // Has internship / projects
    var hasInternship = lower.indexOf('intern') !== -1;
    var hasProjects   = lower.indexOf('project') !== -1;
    var projectCount  = (text.match(/project\s*[\d:#\-–]/gi) || []).length || (hasProjects ? 1 : 0);

    // Weighted score (out of 100)
    var raw = (keywordScore * 30 + verbScore * 20 + metricScore * 20 + contactScore * 15 + lengthScore * 10 + sectionScore * 5);
    var score = Math.round(Math.min(Math.max(raw, 15), 97));

    // ── Strengths ──
    var strengths = [];
    if (foundKeywords.length >= 10) strengths.push('Strong technical keyword density — ' + foundKeywords.length + ' relevant skills detected');
    else if (foundKeywords.length >= 5) strengths.push('Good technical coverage with ' + foundKeywords.length + ' key skills found');
    if (metricCount >= 3) strengths.push('Excellent use of quantified achievements (' + metricCount + ' metrics found)');
    else if (metricCount >= 1) strengths.push('Uses some metric-driven statements (' + metricCount + ' found)');
    if (foundVerbs.length >= 6) strengths.push('Strong action verbs (' + foundVerbs.slice(0, 4).join(', ') + ', …)');
    if (hasLinkedin) strengths.push('LinkedIn profile link included — boosts credibility');
    if (hasGithub)   strengths.push('GitHub profile link present — great for tech roles');
    if (hasEmail && hasPhone) strengths.push('Complete contact information provided');
    if (foundSections.length >= 4) strengths.push('Well-structured resume — ' + foundSections.slice(0, 4).join(', '));
    if (hasInternship) strengths.push('Internship experience detected — adds practical value');
    if (hasProjects)   strengths.push('Projects section present — demonstrates hands-on work');
    if (strengths.length === 0) strengths.push('Resume uploaded successfully and text extracted');

    // ── Weaknesses ──
    var weaknesses = [];
    if (metricCount < 2) weaknesses.push('Lacks quantified achievements (e.g. "Reduced load time by 40%")');
    if (foundKeywords.length < 6) weaknesses.push('Low keyword density — may not pass ATS screening');
    if (foundVerbs.length < 4) weaknesses.push('Weak action verbs — use "engineered", "optimized", etc.');
    if (!hasLinkedin) weaknesses.push('No LinkedIn URL found — add it to increase visibility');
    if (!hasGithub && foundKeywords.some(function (k) { return ['python','javascript','java','react','node','c++'].indexOf(k) !== -1; }))
        weaknesses.push('No GitHub profile found — essential for software roles');
    if (missingSections.length > 0) weaknesses.push('Missing sections: ' + missingSections.slice(0, 3).join(', '));
    if (wordCount < 200) weaknesses.push('Resume is too short (' + wordCount + ' words) — aim for 400–700 words');
    if (wordCount > 1100) weaknesses.push('Resume too long (' + wordCount + ' words) — keep under 1000 words');
    if (!hasEmail) weaknesses.push('No email address detected — add a professional email');
    if (!hasInternship) weaknesses.push('No internship experience found — consider adding relevant experience');
    if (weaknesses.length === 0) weaknesses.push('No major issues detected — keep refining with more metrics and keywords');

    // ── Suggestions (rich, actionable) ──
    var suggestions = [
        { icon: 'fa-chart-line', title: 'Quantify Everything', text: 'Add 2–3 measurable outcomes per role: "Improved API response time by 35%"' },
        { icon: 'fa-file-alt',   title: 'Professional Summary', text: 'Include a 3–4 line summary at top with your key strengths and goals' },
        { icon: 'fa-robot',      title: 'ATS Optimization',     text: 'Use plain text formatting — no tables, images, or fancy columns' },
        { icon: 'fa-key',        title: 'Keyword Tailoring',    text: 'Mirror exact keywords from job descriptions from your target companies' },
        { icon: 'fa-certificate','title': 'Certifications',     text: 'Add AWS, Google, or HackerRank certificates — they stand out at dream firms' },
        { icon: 'fa-list-check', title: 'Bullet Point Power',   text: 'Start every bullet with a strong action verb in past tense' },
        { icon: 'fa-code-branch','title': 'GitHub Presence',    text: 'Showcase 3–4 pinned repositories with clear READMEs and live demos' },
        { icon: 'fa-graduation-cap','title': 'CGPA Strategy',   text: 'Show GPA only if 8.0+ CGPA — otherwise focus on project impact' }
    ];
    if (!hasGithub) suggestions.unshift({ icon: 'fa-github', title: 'Create GitHub Profile', text: 'A GitHub profile is mandatory for SDE/Data roles at top companies' });
    if (metricCount < 2) suggestions.unshift({ icon: 'fa-percent', title: 'Add Numbers Now', text: 'Quantify achievements: users served, time saved, performance % improved' });
    suggestions = suggestions.slice(0, 6);

    // ── Role Matches ──
    var roleMatches = [];
    var allTargets = selectedRoles.concat(selectedCompanies.filter(function (c) { return c !== 'Any Company'; }));
    allTargets.forEach(function (target) {
        var t = target.toLowerCase();
        var matchScore = 0;
        var targetWords = t.split(/\s+/);
        var matchedWords = targetWords.filter(function (w) { return lower.indexOf(w) !== -1; }).length;
        matchScore += (matchedWords / Math.max(targetWords.length, 1)) * 45;
        var techHit = foundKeywords.filter(function (k) {
            return lower.indexOf(k) !== -1 && (
                t.indexOf('software') !== -1 || t.indexOf('data') !== -1 ||
                t.indexOf('sde') !== -1 || t.indexOf('frontend') !== -1 ||
                t.indexOf('backend') !== -1 || t.indexOf('ml') !== -1 ||
                t.indexOf('ai') !== -1 || t.indexOf('cloud') !== -1
            );
        }).length;
        matchScore += Math.min(techHit * 4, 30);
        matchScore += score * 0.25;
        matchScore = Math.round(Math.min(Math.max(matchScore + (Math.random() * 8 - 4), 15), 97));
        roleMatches.push({ name: target, pct: matchScore });
    });

    // ── Score breakdown ──
    var breakdown = [
        { label: 'Keywords',     pct: Math.round(keywordScore * 100),  icon: 'fa-tags' },
        { label: 'Impact',       pct: Math.round(metricScore * 100),   icon: 'fa-chart-bar' },
        { label: 'Action Verbs', pct: Math.round(verbScore * 100),     icon: 'fa-pen' },
        { label: 'Contact',      pct: Math.round(contactScore * 100),  icon: 'fa-address-card' },
        { label: 'Structure',    pct: Math.round(sectionScore * 100),  icon: 'fa-layer-group' }
    ];

    return {
        score: score,
        strengths: strengths,
        weaknesses: weaknesses,
        suggestions: suggestions,
        roleMatches: roleMatches,
        breakdown: breakdown,
        meta: {
            keywords:  foundKeywords,
            hasInternship: hasInternship,
            projectCount: projectCount,
            wordCount: wordCount,
            hasGithub: hasGithub,
            hasLinkedin: hasLinkedin
        }
    };
}

/* =========================================================
   ██  RESULTS RENDERING
   ========================================================= */

function escapeHtml(str) {
    return (str + '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// Score ring
function animateScoreRing(score) {
    var ringFill  = document.getElementById('raRingFill');
    var scoreNum  = document.getElementById('raScoreNum');
    var scoreBadge = document.getElementById('raScoreBadge');
    var scoreDesc  = document.getElementById('raScoreDesc');
    if (!ringFill || !scoreNum) return;

    var circumference = 2 * Math.PI * 50;
    ringFill.style.strokeDasharray  = circumference;
    ringFill.style.strokeDashoffset = circumference;

    var color, badgeClass, desc;
    if (score < 50) {
        color = '#ef4444'; badgeClass = 'ra-badge-red';
        desc = 'Your resume needs significant improvement to be competitive.';
    } else if (score < 75) {
        color = '#f59e0b'; badgeClass = 'ra-badge-amber';
        desc = 'Decent resume — targeted improvements can make it stand out.';
    } else {
        color = '#22c55e'; badgeClass = 'ra-badge-green';
        desc = 'Great resume! You\'re placement-ready for top companies.';
    }
    ringFill.style.stroke = color;

    if (scoreBadge) {
        scoreBadge.textContent = score < 50 ? 'Needs Work' : score < 75 ? 'Good' : 'Excellent';
        scoreBadge.className = 'ra-score-badge ' + badgeClass;
    }
    if (scoreDesc) scoreDesc.textContent = desc;

    var start = null;
    var duration = 1600;
    function step(ts) {
        if (!start) start = ts;
        var progress = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = Math.round(eased * score);
        scoreNum.textContent = current;
        var offset = circumference - eased * (score / 100) * circumference;
        ringFill.style.strokeDashoffset = offset;
        if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}

// Score breakdown bars
function renderBreakdown(breakdown) {
    var el = document.getElementById('raScoreBreakdown');
    if (!el) return;
    el.innerHTML = breakdown.map(function (item) {
        var color = item.pct >= 75 ? '#22c55e' : item.pct >= 50 ? '#f59e0b' : '#ef4444';
        return '<div class="ra-breakdown-item">' +
            '<span class="ra-breakdown-label"><i class="fas ' + item.icon + '"></i>' + item.label + '</span>' +
            '<div class="ra-breakdown-bar-bg">' +
            '<div class="ra-breakdown-bar-fill" style="--bw:' + item.pct + '%;background:' + color + '"></div>' +
            '</div>' +
            '<span class="ra-breakdown-pct" style="color:' + color + '">' + item.pct + '%</span>' +
            '</div>';
    }).join('');
    setTimeout(function () {
        el.querySelectorAll('.ra-breakdown-bar-fill').forEach(function (bar) {
            bar.classList.add('ra-bar-animate-bw');
        });
    }, 200);
}

// Feedback lists
function renderList(ulEl, items, icon) {
    if (!ulEl) return;
    ulEl.innerHTML = items.map(function (item, idx) {
        return '<li class="ra-feedback-item" style="animation-delay:' + (idx * 0.06) + 's">' +
            '<i class="fas ' + icon + '"></i><span>' + escapeHtml(item) + '</span></li>';
    }).join('');
}

// Suggestions grid
function renderSuggestions(suggestions) {
    var grid = document.getElementById('raSuggestionsGrid');
    if (!grid) return;
    grid.innerHTML = suggestions.map(function (s, i) {
        return '<div class="ra-suggestion-card" style="animation-delay:' + (i * 0.07) + 's">' +
            '<div class="ra-suggestion-icon"><i class="fas ' + s.icon + '"></i></div>' +
            '<div class="ra-suggestion-text">' +
            '<strong>' + escapeHtml(s.title) + '</strong>' +
            '<p>' + escapeHtml(s.text) + '</p>' +
            '</div></div>';
    }).join('');
}

// Match bars
function renderMatchBars(matches) {
    var listEl = document.getElementById('raMatchList');
    if (!listEl) return;
    if (!matches || matches.length === 0) {
        listEl.innerHTML = '<p class="ra-match-placeholder">No targets specified.</p>';
        return;
    }
    listEl.innerHTML = matches.map(function (m) {
        var barColor = m.pct >= 75 ? '#22c55e' : m.pct >= 50 ? '#f59e0b' : '#ef4444';
        return '<div class="ra-match-item">' +
            '<div class="ra-match-label-row">' +
            '<span class="ra-match-name">' + escapeHtml(m.name) + '</span>' +
            '<span class="ra-match-pct" style="color:' + barColor + '">' + m.pct + '%</span>' +
            '</div>' +
            '<div class="ra-match-bar-bg">' +
            '<div class="ra-match-bar-fill" style="--target-width:' + m.pct + '%;background:' + barColor + '"></div>' +
            '</div></div>';
    }).join('');
    setTimeout(function () {
        listEl.querySelectorAll('.ra-match-bar-fill').forEach(function (el) { el.classList.add('ra-bar-animate'); });
    }, 80);
}

/* ── Senior Comparison ── */
function renderSeniorComparison(meta) {
    var container = document.getElementById('raSeniorContent');
    var badgeEl   = document.getElementById('raSeniorBadge');
    if (!container) return;

    if (selectedRoles.length === 0) {
        container.innerHTML = '<p class="ra-match-placeholder">Select target roles to see comparison with placed seniors.</p>';
        return;
    }

    // Pick best matching senior profile
    var role = selectedRoles[0];
    var company = selectedCompanies[0] || 'Default';
    var roleData = PLACED_SENIORS[role] || PLACED_SENIORS['SDE'];
    var senior = roleData[company] || roleData['Default'];

    if (badgeEl) badgeEl.textContent = role + (company && company !== 'Default' ? ' → ' + company : '');

    // My resume stats (estimated)
    var mySkills      = Math.min(Math.round((meta.keywords.length / 20) * 100), 95);
    var myProjects    = meta.projectCount || 0;
    var myInternships = meta.hasInternship ? 1 : 0;
    var myATS         = meta.keywords.length >= 10 ? 'High' : meta.keywords.length >= 5 ? 'Medium' : 'Low';

    var rows = [
        { label: 'Skills Match',  mine: mySkills + '%',          senior: senior.skills + '%', better: mySkills >= senior.skills },
        { label: 'Projects',      mine: myProjects,              senior: senior.projects,      better: myProjects >= senior.projects },
        { label: 'Internships',   mine: myInternships,           senior: senior.internships,   better: myInternships >= senior.internships },
        { label: 'ATS Score',     mine: myATS,                   senior: senior.ats,           better: myATS === senior.ats || (myATS === 'High') }
    ];

    var html = '<div class="ra-senior-meta">' +
        '<span class="ra-senior-label">Comparing with</span>' +
        '<span class="ra-senior-role-tag"><i class="fas fa-user-graduate"></i> Placed Senior · ' + role + (company !== 'Default' ? ' at ' + company : '') + '</span>' +
        '</div>';

    html += '<div class="ra-compare-table-wrap"><table class="ra-compare-table">' +
        '<thead><tr><th>Feature</th><th>Your Resume</th><th>Placed Senior</th><th>Gap</th></tr></thead><tbody>';

    rows.forEach(function (row) {
        html += '<tr>' +
            '<td class="ra-ct-label">' + row.label + '</td>' +
            '<td class="ra-ct-mine ' + (row.better ? 'ra-ct-ok' : 'ra-ct-bad') + '">' + row.mine + '</td>' +
            '<td class="ra-ct-senior">' + row.senior + '</td>' +
            '<td class="ra-ct-gap">' + (row.better
                ? '<span class="ra-gap-ok"><i class="fas fa-check"></i> On par</span>'
                : '<span class="ra-gap-bad"><i class="fas fa-arrow-up"></i> Improve</span>') + '</td>' +
            '</tr>';
    });

    html += '</tbody></table></div>';
    container.innerHTML = html;
}

/* ── Gap Analysis ── */
function renderGapAnalysis(meta) {
    var container = document.getElementById('raGapContent');
    if (!container) return;

    var gaps = [];

    if (!meta.hasInternship)
        gaps.push({ icon: 'fa-briefcase-clock',   title: 'No Internship Experience',  text: 'Placed seniors have 1–2 internships. Try campus programs or open-source contributions.' });
    if (meta.projectCount < 2)
        gaps.push({ icon: 'fa-folder-open',        title: 'Insufficient Projects',     text: 'Add 3–4 complete projects with tech stack, role, and measurable outcomes.' });
    if (!meta.hasGithub)
        gaps.push({ icon: 'fa-code-branch',        title: 'Missing GitHub Profile',    text: 'Recruiters check GitHub. Add your profile and pin your best 3 repos.' });
    if (!meta.hasLinkedin)
        gaps.push({ icon: 'fa-linkedin',           title: 'No LinkedIn Profile',       text: 'LinkedIn is critical for networking. A complete profile boosts visibility 40×.' });
    if (meta.keywords.length < 8)
        gaps.push({ icon: 'fa-tags',               title: 'Low Technical Skills Count', text: 'Company-specific skills missing. Add role-relevant tools like Docker, AWS, pandas.' });

    // Role-specific gaps
    if (selectedRoles.indexOf('SDE') !== -1 && meta.keywords.indexOf('data structures') === -1)
        gaps.push({ icon: 'fa-sitemap',            title: 'No DSA Keywords',           text: 'Add data structures & algorithms keywords — critical for SDE FAANG screening.' });
    if (selectedRoles.indexOf('Data') !== -1 && meta.keywords.indexOf('machine learning') === -1)
        gaps.push({ icon: 'fa-brain',              title: 'ML/AI Skills Missing',      text: 'Data roles require ML, Python, pandas, scikit-learn. Add them if you\'ve used them.' });
    if (selectedRoles.indexOf('Core') !== -1 && meta.keywords.indexOf('c++') === -1)
        gaps.push({ icon: 'fa-microchip',          title: 'Core Tech Stack Weak',      text: 'Core roles expect C++/embedded knowledge. Mention relevant coursework or projects.' });

    if (gaps.length === 0) {
        container.innerHTML = '<div class="ra-gap-empty"><i class="fas fa-party-horn"></i><p>No critical gaps found! Your resume looks well-rounded for your target roles.</p></div>';
        return;
    }

    container.innerHTML = '<div class="ra-gap-grid">' + gaps.map(function (g, i) {
        return '<div class="ra-gap-item" style="animation-delay:' + (i * 0.08) + 's">' +
            '<div class="ra-gap-icon"><i class="fas ' + g.icon + '"></i></div>' +
            '<div class="ra-gap-text"><strong>' + escapeHtml(g.title) + '</strong><p>' + escapeHtml(g.text) + '</p></div>' +
            '</div>';
    }).join('') + '</div>';
}

function showResults(result) {
    lastAnalysis = result;
    animateScoreRing(result.score);
    renderBreakdown(result.breakdown);
    renderList(document.getElementById('raStrengthsList'),  result.strengths,  'fa-check');
    renderList(document.getElementById('raWeaknessesList'), result.weaknesses, 'fa-xmark');
    renderSuggestions(result.suggestions);
    renderMatchBars(result.roleMatches);
    renderSeniorComparison(result.meta);
    renderGapAnalysis(result.meta);

    var resultsEl = document.getElementById('raResults');
    if (resultsEl) {
        resultsEl.style.display = 'block';
        requestAnimationFrame(function () { resultsEl.classList.add('ra-results-visible'); });
    }
}

/* ── Loading Steps ── */
function animateLoadingSteps(cb) {
    var steps = ['raStep1','raStep2','raStep3','raStep4'];
    var i = 0;
    function next() {
        if (i > 0) { var prev = document.getElementById(steps[i-1]); if (prev) prev.classList.remove('active'); }
        if (i < steps.length) {
            var cur = document.getElementById(steps[i]); if (cur) cur.classList.add('active');
            i++; setTimeout(next, 620);
        } else { setTimeout(cb, 300); }
    }
    next();
}

/* ── Submit Handler ── */
if (submitBtn) {
    submitBtn.addEventListener('click', function () {
        if (!selectedFile) return;
        var resultsEl = document.getElementById('raResults');
        var loadingEl = document.getElementById('raLoading');

        if (resultsEl) { resultsEl.style.display = 'none'; resultsEl.classList.remove('ra-results-visible'); }
        if (loadingEl) loadingEl.style.display = 'flex';
        submitBtn.disabled = true;

        ['raStep1','raStep2','raStep3','raStep4'].forEach(function (id) {
            var el = document.getElementById(id); if (el) el.classList.remove('active');
        });
        var s1 = document.getElementById('raStep1'); if (s1) s1.classList.add('active');

        extractPDFText(selectedFile).then(function (text) {
            if (!text || text.trim().length < 20) throw new Error('Unable to extract readable text. Try a text-based PDF.');
            animateLoadingSteps(function () {
                var result = analyzeResume(text);
                if (loadingEl) loadingEl.style.display = 'none';
                showResults(result);
                submitBtn.disabled = false;
                if (resultsEl) resultsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        }).catch(function (err) {
            if (loadingEl) loadingEl.style.display = 'none';
            submitBtn.disabled = false;
            showUploadError('Unable to read resume. ' + (err.message || 'Try another file.'));
        });
    });
}

/* ── Re-analyze ── */
var reanalyzeBtn = document.getElementById('raReanalyzeBtn');
if (reanalyzeBtn) {
    reanalyzeBtn.addEventListener('click', function () {
        clearFile();
        var resultsEl = document.getElementById('raResults');
        if (resultsEl) { resultsEl.style.display = 'none'; resultsEl.classList.remove('ra-results-visible'); }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ── Page enter ──────────────────────────────────────────────
document.body.classList.add('page-enter');
