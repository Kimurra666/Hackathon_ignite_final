'use strict';

// ── Page Entrance ─────────────────────────────────────────────
(function(){
    var o=document.getElementById('pageSlideOverlay');
    if(o){o.classList.add('slide-entering');requestAnimationFrame(function(){requestAnimationFrame(function(){o.classList.add('slide-done');setTimeout(function(){o.style.display='none';},500);});});}
    var m=document.getElementById('homeMain');
    if(m){m.classList.add('analytics-content-enter');setTimeout(function(){m.classList.add('analytics-content-visible');},80);}
})();

// ── Particles ──────────────────────────────────────────────────
(function(){
    var c=document.getElementById('particles');if(!c)return;
    for(var i=0;i<20;i++){var p=document.createElement('div');p.classList.add('particle');var s=Math.random()*4+2;p.style.cssText='width:'+s+'px;height:'+s+'px;left:'+Math.random()*100+'%;animation-duration:'+(Math.random()*14+10)+'s;animation-delay:'+(Math.random()*10)+'s';c.appendChild(p);}
})();

// ── Session ───────────────────────────────────────────────────
var userName=sessionStorage.getItem('user_fullname')||'Student';
var pn=document.getElementById('profileName');if(pn)pn.textContent=userName.split(' ')[0];
var pa=document.getElementById('profileAvatar');
if(pa){var ini=userName.split(' ').map(function(n){return n.charAt(0).toUpperCase();}).join('').substring(0,2);pa.innerHTML='<span>'+ini+'</span>';}

// ── ALL STUDENT DATA ──────────────────────────────────────────
var ALL_DATA=[
    {name:'Manthan Ajit Godeshwar',branch:'BIO',  company:'Amazon',            ctc:15,   year:2024},
    {name:'Aishwary Kumar Singh',  branch:'CH',   company:'Tata Elxsi',        ctc:10,   year:2024},
    {name:'Amitabh Shukla',        branch:'CH',   company:'Tata Elxsi',        ctc:10,   year:2024},
    {name:'Arshi Khan',            branch:'CH',   company:'Tata Steel',        ctc:12.17,year:2024},
    {name:'Ayush Dubey',           branch:'CH',   company:'Tata Elxsi',        ctc:10,   year:2024},
    {name:'Medha Kumari',          branch:'CH',   company:'Tata Steel',        ctc:12.17,year:2024},
    {name:'Nikhil Gupta',          branch:'CE',   company:'Amazon',            ctc:15.12,year:2024},
    {name:'Aayush Mahobia',        branch:'CSE',  company:'PocketFM',          ctc:24.69,year:2024},
    {name:'Adarsh Kumar Jha',      branch:'CSE',  company:'E2Open',            ctc:16,   year:2024},
    {name:'Akash Gupta',           branch:'CSE',  company:'PocketFM',          ctc:24.69,year:2024},
    {name:'Anurag Singh Thakur',   branch:'CSE',  company:'Optum',             ctc:20.78,year:2024},
    {name:'Arya Srivastava',       branch:'CSE',  company:'DBOI',              ctc:20.2, year:2024},
    {name:'Divyansh Saxena',       branch:'CSE',  company:'PocketFM',          ctc:24.69,year:2024},
    {name:'Divyansh Pandey',       branch:'CSE',  company:'Google',            ctc:58,   year:2024},
    {name:'Harshal Wasnik',        branch:'CSE',  company:'Optum',             ctc:20.78,year:2024},
    {name:'Kakumani Sai Prem',     branch:'CSE',  company:'VISA',              ctc:31,   year:2024},
    {name:'Kurama Yaswanth',       branch:'CSE',  company:'DBOI',              ctc:20.2, year:2024},
    {name:'Neel Sharma',           branch:'CSE',  company:'DBOI',              ctc:20.2, year:2024},
    {name:'Neha Kariya',           branch:'CSE',  company:'DBOI',              ctc:20.2, year:2024},
    {name:'Potta Srihitha',        branch:'CSE',  company:'Fanatics',          ctc:18,   year:2024},
    {name:'Pragya Dave',           branch:'CSE',  company:'Salesforce',        ctc:40,   year:2024},
    {name:'Ravirala Priyanka',     branch:'CSE',  company:'E2Open',            ctc:16,   year:2024},
    {name:'S. Devi Suma',          branch:'CSE',  company:'VISA',              ctc:31,   year:2024},
    {name:'Sahil Mahajan',         branch:'CSE',  company:'Soroco India',      ctc:19,   year:2024},
    {name:'Sakshi Sahare',         branch:'CSE',  company:'PhonePe',           ctc:16,   year:2024},
    {name:'Shubham Yadav',         branch:'CSE',  company:'Oracle',            ctc:35.97,year:2024},
    {name:'Survi Akhil',           branch:'CSE',  company:'Optum',             ctc:20.78,year:2024},
    {name:'Utkarsh Alshi',         branch:'CSE',  company:'DBOI',              ctc:20.2, year:2024},
    {name:'Vibhuti Chandrakar',    branch:'CSE',  company:'DBOI',              ctc:20.2, year:2024},
    {name:'Anushka Ranjan',        branch:'EE',   company:'Optum',             ctc:19,   year:2024},
    {name:'Chinmaya Kumar Das',    branch:'EE',   company:'Optum',             ctc:19,   year:2024},
    {name:'Kumar Utsav',           branch:'EE',   company:'Western Digital',   ctc:19.15,year:2024},
    {name:'S. Devi Suma (EE)',     branch:'EE',   company:'Western Digital',   ctc:19.15,year:2024},
    {name:'Sourav Kumar',          branch:'EE',   company:'Optum',             ctc:19,   year:2024},
    {name:'Sweta Kumari',          branch:'EE',   company:'Western Digital',   ctc:19.15,year:2024},
    {name:'Tulika Dutta',          branch:'EE',   company:'Western Digital',   ctc:19.15,year:2024},
    {name:'Uday Sharma',           branch:'EE',   company:'ServiceNow',        ctc:42,   year:2024},
    {name:'Anadi Agarwal',         branch:'ECE',  company:'PhonePe',           ctc:16,   year:2024},
    {name:'Ankita Soni',           branch:'ECE',  company:'Optum',             ctc:19,   year:2024},
    {name:'Khusi Bansal',          branch:'ECE',  company:'Salesforce',        ctc:46,   year:2024},
    {name:'Mounika Seepana',       branch:'ECE',  company:'Optum',             ctc:19,   year:2024},
    {name:'Palagani Gowri',        branch:'ECE',  company:'Texas Instruments', ctc:34,   year:2024},
    {name:'Piyush Kumar',          branch:'ECE',  company:'Cisco',             ctc:24.15,year:2024},
    {name:'Pranjal Naman',         branch:'ECE',  company:'Cisco',             ctc:28.38,year:2024},
    {name:'Prince Tripathi',       branch:'ECE',  company:'Cisco',             ctc:28.38,year:2024},
    {name:'Saransh Sharma',        branch:'ECE',  company:'Oracle India',      ctc:35.97,year:2024},
    {name:'Shruti Chauhan',        branch:'ECE',  company:'PhonePe',           ctc:16,   year:2024},
    {name:'Virat Raj',             branch:'ECE',  company:'Oracle India',      ctc:35.97,year:2024},
    {name:'Abhishek Mahato',       branch:'IT',   company:'Cisco',             ctc:24.15,year:2024},
    {name:'Aman Singh',            branch:'IT',   company:'Oracle',            ctc:35.97,year:2024},
    {name:'Arine Lakshmi Kumar',   branch:'IT',   company:'Fanatics',          ctc:18,   year:2024},
    {name:'Avyukt R Kumar',        branch:'IT',   company:'PocketFM',          ctc:24,   year:2024},
    {name:'Chitransh Jaware',      branch:'IT',   company:'Western Digital',   ctc:19,   year:2024},
    {name:'Dheeraj Barman',        branch:'IT',   company:'Optum',             ctc:20.78,year:2024},
    {name:'Falguni Srivastava',    branch:'IT',   company:'Optum',             ctc:20.78,year:2024},
    {name:'Harsh Khilaji',         branch:'IT',   company:'Western Digital',   ctc:19,   year:2024},
    {name:'Harsh Nahar',           branch:'IT',   company:'Western Digital',   ctc:19,   year:2024},
    {name:'Mansi Agarwal',         branch:'IT',   company:'Cisco',             ctc:24.15,year:2024},
    {name:'Mohit Mishra',          branch:'IT',   company:'Cisco',             ctc:24.15,year:2024},
    {name:'Neeraj Yahu',           branch:'IT',   company:'JP Morgan Chase & Co.',ctc:19.75,year:2024},
    {name:'Paras Singh Parihar',   branch:'IT',   company:'Fanatics',          ctc:18,   year:2024},
    {name:'Piyush Gaur',           branch:'IT',   company:'Oracle',            ctc:35.97,year:2024},
    {name:'Prerna Singh',          branch:'IT',   company:'Soroco India',      ctc:19,   year:2024},
    {name:'Rohit Kumar',           branch:'IT',   company:'Oracle',            ctc:35.97,year:2024},
    {name:'Saaraanash Mishra',     branch:'IT',   company:'HPCL',              ctc:17.41,year:2024},
    {name:'Sajal Dadsena',         branch:'IT',   company:'DE Shaw',           ctc:52,   year:2024},
    {name:'Sakshi Jha',            branch:'IT',   company:'Cisco',             ctc:24.15,year:2024},
    {name:'Sambhav Joshi',         branch:'IT',   company:'Visa',              ctc:32,   year:2024},
    {name:'Samitha Reddy',         branch:'IT',   company:'DBOI',              ctc:20.2, year:2024},
    {name:'Samruddhi Thakare',     branch:'IT',   company:'Fanatics',          ctc:18,   year:2024},
    {name:'Shreya Pandey',         branch:'IT',   company:'DBOI',              ctc:20.2, year:2024},
    {name:'Suvveda Tejash Kumar',  branch:'IT',   company:'Fanatics',          ctc:18,   year:2024},
    {name:'Tenzin',                branch:'IT',   company:'HPCL',              ctc:17.41,year:2024},
    {name:'Tripti Rao',            branch:'IT',   company:'Service Now',       ctc:42,   year:2024},
    {name:'Vibhor Singh',          branch:'IT',   company:'DE Shaw',           ctc:52,   year:2024},
    {name:'Viraj Chandra',         branch:'IT',   company:'Google',            ctc:58,   year:2024},
    {name:'Amisha Tayal',          branch:'IT',   company:'Fanatics',          ctc:18,   year:2024},
    {name:'Anushkha Gupta',        branch:'MCA',  company:'Optum',             ctc:18,   year:2024},
    {name:'Manya Mittal',          branch:'MCA',  company:'Optum',             ctc:18,   year:2024},
    {name:'Shivani Gour',          branch:'MCA',  company:'Optum',             ctc:18,   year:2024},
    {name:'Tanya',                 branch:'MCA',  company:'Optum',             ctc:18,   year:2024},
    {name:'Apurv Luka',            branch:'ME',   company:'Amazon',            ctc:15.16,year:2024},
    {name:'Arikathota Karthik',    branch:'ME',   company:'PhonePe',           ctc:16,   year:2024},
    {name:'Ayush Singh',           branch:'ME',   company:'PhonePe',           ctc:16,   year:2024},
    {name:'Harsha Lal',            branch:'ME',   company:'TVS Motors',        ctc:8,    year:2024},
    {name:'Pokuri V Chowdary',     branch:'ME',   company:'TVS Motors',        ctc:8,    year:2024},
    {name:'Chitwan Raj',           branch:'Mining',company:'PhonePe',          ctc:16,   year:2024},
    {name:'Deepak Tiwari',         branch:'Mining',company:'Amazon',           ctc:15.12,year:2024}
];

var BN={BIO:'Biomedical',CH:'Chemical',CE:'Civil',CSE:'CSE',EE:'Electrical',ECE:'ECE',IT:'IT',MCA:'MCA',ME:'Mechanical',Mining:'Mining'};

// ═══════════════════════════════════════════════════════════════
//  MARKDOWN PARSER — reads company.md and converts to structured data
// ═══════════════════════════════════════════════════════════════

/**
 * Parse company.md text into an array of company objects.
 * Each section starts with "## CompanyName"
 */
function parseCompanyMd(mdText) {
    var companies = [];
    // Split on "## " to separate each company section
    var sections = mdText.split(/^## /m);

    sections.forEach(function(section) {
        if (!section.trim()) return;
        var lines = section.split('\n');
        var companyName = lines[0].trim();
        if (!companyName) return;

        var company = {
            name: companyName,
            trends: [],
            rounds: [],
            skills: {},
            roadmap: []
        };

        var currentSection = null;
        var currentRound = null;
        var currentSkillGroup = null;
        var currentStep = null;

        for (var i = 1; i < lines.length; i++) {
            var line = lines[i];
            var trimmed = line.trim();

            // H3 section headers
            if (/^### /.test(line)) {
                currentSection = trimmed.replace(/^### /, '').trim();
                currentRound = null;
                currentSkillGroup = null;
                currentStep = null;
                continue;
            }

            // H4 sub-section headers (rounds / skill groups / roadmap steps)
            if (/^#### /.test(line)) {
                var h4 = trimmed.replace(/^#### /, '').trim();

                if (currentSection === 'Interview Rounds') {
                    // Parse: "Round X: Title [Duration, Difficulty]"
                    var roundMatch = h4.match(/^Round\s+\d+:\s+(.+?)\s*\[([^\]]+)\]$/);
                    if (roundMatch) {
                        var durationDiff = roundMatch[2].split(',');
                        currentRound = {
                            num: company.rounds.length + 1,
                            title: roundMatch[1].trim(),
                            dur: durationDiff[0] ? durationDiff[0].trim() : '60 min',
                            diff: durationDiff[1] ? durationDiff[1].trim() : 'Medium',
                            diffCls: getDiffCls(durationDiff[1] ? durationDiff[1].trim() : 'Medium'),
                            desc: '',
                            topics: [],
                            rawTopicsLine: ''
                        };
                        company.rounds.push(currentRound);
                    } else {
                        // Fallback: just use the h4 as round title
                        currentRound = {
                            num: company.rounds.length + 1,
                            title: h4,
                            dur: '60 min',
                            diff: 'Medium',
                            diffCls: 'pill-yellow',
                            desc: '',
                            topics: []
                        };
                        company.rounds.push(currentRound);
                    }
                } else if (currentSection === 'Skills') {
                    currentSkillGroup = h4;
                    if (!company.skills[currentSkillGroup]) {
                        company.skills[currentSkillGroup] = [];
                    }
                } else if (currentSection === 'Roadmap') {
                    // Parse: "Step N: Title [Duration]"
                    var stepMatch = h4.match(/^Step\s+(\d+):\s+(.+?)\s*(?:\[([^\]]+)\])?$/);
                    if (stepMatch) {
                        currentStep = {
                            step: parseInt(stepMatch[1]),
                            title: stepMatch[2].trim(),
                            badge: stepMatch[3] ? stepMatch[3].trim() : '',
                            badgeCls: getBadgeCls(parseInt(stepMatch[1])),
                            gradient: getStepGradient(parseInt(stepMatch[1])),
                            items: [],
                            tags: []
                        };
                        company.roadmap.push(currentStep);
                    }
                }
                continue;
            }

            // List items (bullets)
            if (/^-\s+/.test(line)) {
                var item = trimmed.replace(/^-\s+/, '').trim();

                if (currentSection === 'Trends') {
                    company.trends.push(item);
                } else if (currentSection === 'Roadmap' && currentStep) {
                    currentStep.items.push(item);
                }
                continue;
            }

            // Plain content lines within sections
            if (trimmed && currentSection) {
                if (currentSection === 'Interview Rounds' && currentRound) {
                    if (trimmed.startsWith('Topics:')) {
                        // Parse topics line: "Topics: DSA, Aptitude, Coding"
                        var topicsStr = trimmed.replace(/^Topics:\s*/, '');
                        currentRound.topics = topicsStr.split(',').map(function(t) {
                            t = t.trim();
                            return [t, getTagClass(t)];
                        });
                    } else if (trimmed.startsWith('Description:')) {
                        currentRound.desc = trimmed.replace(/^Description:\s*/, '');
                    } else if (currentRound.topics.length === 0 && !trimmed.startsWith('Round')) {
                        // Might be topics on next line without "Topics:" prefix
                    }
                } else if (currentSection === 'Skills' && currentSkillGroup) {
                    // Skills line: "Java, Python, C++"
                    var skillItems = trimmed.split(',').map(function(s){ return s.trim(); }).filter(Boolean);
                    skillItems.forEach(function(sk) {
                        company.skills[currentSkillGroup].push(sk);
                    });
                } else if (currentSection === 'Roadmap' && currentStep) {
                    if (trimmed.startsWith('Tags:')) {
                        var tagsStr = trimmed.replace(/^Tags:\s*/, '');
                        currentStep.tags = tagsStr.split(',').map(function(t) {
                            t = t.trim();
                            return [t, getTagClass(t)];
                        });
                    }
                }
            }
        }

        companies.push(company);
    });

    console.log('[CompanyMD] Parsed', companies.length, 'companies:', companies.map(function(c){return c.name;}));
    return companies;
}

// ── Tag / Difficulty Class Helpers ────────────────────────────
function getDiffCls(diff) {
    if (!diff) return 'pill-yellow';
    var d = diff.toLowerCase();
    if (d.indexOf('very hard') !== -1 || d.indexOf('very high') !== -1) return 'pill-red';
    if (d.indexOf('hard') !== -1 || d.indexOf('high') !== -1) return 'pill-red';
    if (d.indexOf('easy') !== -1 || d.indexOf('low') !== -1) return 'pill-green';
    return 'pill-yellow';
}

function getTagClass(tag) {
    if (!tag) return 'tag-default';
    var t = tag.toLowerCase();
    if (t.indexOf('dsa') !== -1 || t.indexOf('algorithm') !== -1 || t.indexOf('data struct') !== -1 || t.indexOf('array') !== -1 || t.indexOf('graph') !== -1 || t.indexOf('tree') !== -1 || t.indexOf('dp') !== -1 || t.indexOf('dynamic') !== -1 || t.indexOf('leetcode') !== -1) return 'tag-dsa';
    if (t.indexOf('sql') !== -1 || t.indexOf('dbms') !== -1 || t.indexOf('database') !== -1 || t.indexOf('pl/sql') !== -1) return 'tag-dbms';
    if (t.indexOf('java') !== -1 || t.indexOf('python') !== -1 || t.indexOf('c++') !== -1 || t.indexOf('kotlin') !== -1 || t.indexOf('oop') !== -1 || t.indexOf('object') !== -1 || t.indexOf('javascript') !== -1) return 'tag-java';
    if (t.indexOf('system design') !== -1 || t.indexOf('scalab') !== -1 || t.indexOf('microservice') !== -1 || t.indexOf('distributed') !== -1) return 'tag-sys';
    if (t.indexOf('hr') !== -1 || t.indexOf('behavioral') !== -1 || t.indexOf('leadership') !== -1 || t.indexOf('behavioural') !== -1 || t.indexOf('culture') !== -1) return 'tag-hr';
    if (t.indexOf('aptitude') !== -1 || t.indexOf('quant') !== -1 || t.indexOf('math') !== -1 || t.indexOf('probability') !== -1) return 'tag-apt';
    if (t.indexOf('coding') !== -1 || t.indexOf('code') !== -1) return 'tag-code';
    if (t.indexOf('network') !== -1 || t.indexOf('tcp') !== -1 || t.indexOf('http') !== -1 || t.indexOf('dns') !== -1 || t.indexOf('cn') === 0 || t === 'cn') return 'tag-net';
    if (t.indexOf('os') === 0 || t === 'os' || t.indexOf('operating') !== -1 || t.indexOf('process') !== -1 || t.indexOf('thread') !== -1 || t.indexOf('memory') !== -1 || t.indexOf('deadlock') !== -1 || t.indexOf('embedded') !== -1) return 'tag-os';
    if (t.indexOf('communication') !== -1 || t.indexOf('soft') !== -1 || t.indexOf('team') !== -1 || t.indexOf('analytical') !== -1) return 'tag-soft';
    if (t.indexOf('git') !== -1 || t.indexOf('linux') !== -1 || t.indexOf('api') !== -1 || t.indexOf('rest') !== -1 || t.indexOf('docker') !== -1 || t.indexOf('cloud') !== -1 || t.indexOf('aws') !== -1) return 'tag-tool';
    if (t.indexOf('competitive') !== -1 || t.indexOf('bonus') !== -1 || t.indexOf('mock') !== -1 || t.indexOf('leet') !== -1) return 'tag-bonus';
    return 'tag-default';
}

function getBadgeCls(step) {
    var cls = ['pill-blue','pill-purple','pill-yellow','pill-red','pill-green'];
    return cls[(step - 1) % cls.length];
}

function getStepGradient(step) {
    var g = [
        'linear-gradient(135deg,#6366f1,#818cf8)',
        'linear-gradient(135deg,#7c3aed,#a855f7)',
        'linear-gradient(135deg,#d97706,#f59e0b)',
        'linear-gradient(135deg,#dc2626,#f87171)',
        'linear-gradient(135deg,#059669,#34d399)'
    ];
    return g[(step - 1) % g.length];
}

// ── Parse trend line → label / value / pill ───────────────────
function parseTrendLine(raw) {
    // Format: "Label: Value [Pill]"  or  "Label: Value"
    var match = raw.match(/^(.+?):\s+(.+?)\s*(?:\[([^\]]+)\])?$/);
    if (!match) return {label: raw, value: '', pill: {text: '', cls: 'pill-blue'}};
    var pill = match[3] || '';
    var pillCls = 'pill-blue';
    if (/growing|high demand|good/i.test(pill)) pillCls = 'pill-green';
    else if (/elite|premium/i.test(pill)) pillCls = 'pill-purple';
    else if (/competitive|mid|consistent|stable/i.test(pill)) pillCls = 'pill-yellow';
    else if (/hard|very hard/i.test(pill)) pillCls = 'pill-red';
    return {label: match[1].trim(), value: match[2].trim(), pill: {text: pill, cls: pillCls}};
}

// ══ BOOT ═════════════════════════════════════════════════════

var selectedCompany = (new URLSearchParams(window.location.search)).get('company') || '';
try { selectedCompany = decodeURIComponent(selectedCompany); } catch(e) {}

// ⚠️ FALLBACK: npx serve does a 301 redirect from .html URLs and strips query params.
// Read from sessionStorage if URL param is empty.
if (!selectedCompany) {
    selectedCompany = sessionStorage.getItem('ci_selected_company') || '';
    if (selectedCompany) {
        console.log('[CompanyInsights] Company recovered from sessionStorage:', selectedCompany);
    }
}
// Clear the sessionStorage key so it doesn't persist across unrelated navigations
if (selectedCompany) {
    sessionStorage.removeItem('ci_selected_company');
}

console.log('[CompanyInsights] Selected company (final):', selectedCompany);

var _ALL_SECTION_IDS = ['ciStatsSection','ciTrendsSection','ciBranchSection','ciInterviewSection','ciSkillsSection','ciRoadmapSection','ciStudentsSection'];

function _hideSections() {
    _ALL_SECTION_IDS.forEach(function(id){ var el=document.getElementById(id);if(el)el.style.display='none'; });
}
function _showSections() {
    _ALL_SECTION_IDS.forEach(function(id){ var el=document.getElementById(id);if(el)el.style.display=''; });
}

// ── Match company from parsed MD (case-insensitive) ──────────
function findCompanyInMd(parsedCompanies, searchName) {
    if (!parsedCompanies || !parsedCompanies.length) return null;
    var nameLower = searchName.toLowerCase().trim();
    // Exact match first
    for (var i = 0; i < parsedCompanies.length; i++) {
        if (parsedCompanies[i].name.toLowerCase().trim() === nameLower) {
            return parsedCompanies[i];
        }
    }
    // Partial match fallback
    for (var j = 0; j < parsedCompanies.length; j++) {
        if (parsedCompanies[j].name.toLowerCase().indexOf(nameLower) !== -1 ||
            nameLower.indexOf(parsedCompanies[j].name.toLowerCase()) !== -1) {
            return parsedCompanies[j];
        }
    }
    return null;
}

// ── Match student data (case-insensitive) ────────────────────
function filterStudents(searchName) {
    var lower = searchName.toLowerCase().trim();
    return ALL_DATA.filter(function(s) {
        return s.company.toLowerCase().trim() === lower;
    });
}

// ── Render page from parsed MD company object ─────────────────
function renderFromMd(mdCompany, companyName, studentData) {
    // Page title
    var pt = document.getElementById('ciPageTitle');
    if (pt) pt.textContent = companyName + ' Insights for NIT Raipur';
    document.title = companyName + ' Insights — Placement Tracker';
    var sn = document.getElementById('subCompanyName'); if(sn) sn.textContent = companyName;

    _showSections();
    renderStatsFromMd(mdCompany, companyName, studentData);
    renderTrendsFromMd(mdCompany);
    renderBranch(studentData);
    renderRoundsFromMd(mdCompany);
    renderSkillsFromMd(mdCompany);
    renderRoadmapFromMd(mdCompany, companyName);
    renderStudents(studentData);
}

// ── Stats ────────────────────────────────────────────────────
function renderStatsFromMd(mdCompany, companyName, studentData) {
    var g = document.getElementById('ciStatsGrid'); if (!g) return;
    var real = studentData.length;
    var ctcs = studentData.map(function(s){return s.ctc;});
    var avg = real ? (ctcs.reduce(function(a,b){return a+b;},0)/real).toFixed(1) : '—';
    var maxCTC = real ? Math.max.apply(null,ctcs) : '—';

    // Try to extract package range from trends
    var pkgRange = '';
    if (mdCompany && mdCompany.trends) {
        mdCompany.trends.forEach(function(t) {
            if (/package range/i.test(t) || /package/i.test(t)) {
                var m = t.match(/(\d+[\d–\-]+\d+\s*LPA)/i);
                if (m) pkgRange = m[1];
            }
        });
    }

    // Difficulty from trends
    var difficulty = 'High';
    if (mdCompany && mdCompany.trends) {
        mdCompany.trends.forEach(function(t) {
            if (/interview difficulty/i.test(t)) {
                var m = t.match(/Interview Difficulty:\s*([^[\n]+)/i);
                if (m) difficulty = m[1].split('—')[0].trim();
            }
        });
    }

    var roundCount = mdCompany && mdCompany.rounds ? mdCompany.rounds.length : 4;

    var statsData = [
        {label:'Students Placed', value:real||0,        unit:'',    sub:'NIT Raipur 2024',    glow:'glow-emerald'},
        {label:'Difficulty',      value:difficulty,     unit:'',    sub:'DSA focus',           glow:'glow-purple'},
        {label:'Highest Package', value:maxCTC,         unit:'LPA', sub:'From NIT Raipur',    glow:'glow-amber'},
        {label:'Avg Package',     value:avg,            unit:'LPA', sub:'NIT Raipur data',    glow:'glow-indigo'},
        {label:'Rounds',          value:roundCount,     unit:'',    sub:'Typical',             glow:'glow-amber'},
        {label:'Selection Rate',  value:'~5',           unit:'%',   sub:'Competitive',         glow:'glow-cyan'}
    ];

    var html = '';
    statsData.forEach(function(s) {
        html += '<div class="ci-stat-box"><div class="ci-stat-box-glow '+s.glow+'"></div>';
        html += '<div class="ci-stat-label">'+s.label+'</div>';
        html += '<div class="ci-stat-value">'+s.value+'<small>'+s.unit+'</small></div>';
        html += '<div class="ci-stat-sub">'+s.sub+'</div></div>';
    });
    g.innerHTML = html;
}

// ── Trends ───────────────────────────────────────────────────
function renderTrendsFromMd(mdCompany) {
    var g = document.getElementById('ciTrendGrid'); if (!g) return;
    if (!mdCompany || !mdCompany.trends || !mdCompany.trends.length) {
        g.innerHTML = '<p style="color:rgba(255,255,255,.4)">No trend data available.</p>';
        return;
    }
    var html = '';
    mdCompany.trends.forEach(function(t) {
        var parsed = parseTrendLine(t);
        html += '<div class="ci-trend-card">';
        html += '<div class="ci-trend-card-label">'+parsed.label+'</div>';
        html += '<div class="ci-trend-card-value">'+parsed.value+'</div>';
        if (parsed.pill.text) {
            html += '<span class="ci-trend-pill '+parsed.pill.cls+'">'+parsed.pill.text+'</span>';
        }
        html += '</div>';
    });
    g.innerHTML = html;
}

// ── Rounds ───────────────────────────────────────────────────
function renderRoundsFromMd(mdCompany) {
    var el = document.getElementById('ciRounds'); if (!el) return;
    if (!mdCompany || !mdCompany.rounds || !mdCompany.rounds.length) {
        el.innerHTML = '<p style="color:rgba(255,255,255,.4)">No interview round data available.</p>';
        return;
    }
    var numColors=['#6366f1','#7c3aed','#0891b2','#059669','#d97706'];
    var html = '';
    mdCompany.rounds.forEach(function(r, i) {
        html += '<div class="ci-round-card" style="animation:ciFadeUp .45s '+(i*80)+'ms ease both">';
        html += '<div class="ci-round-num" style="background:'+numColors[i%numColors.length]+'">'+r.num+'</div>';
        html += '<div class="ci-round-info"><div class="ci-round-title">'+r.title+'</div>';
        if (r.desc) html += '<div class="ci-round-desc">'+r.desc+'</div>';
        html += '<div class="ci-round-topics">';
        r.topics.forEach(function(t){ html += '<span class="ci-tag '+t[1]+'">'+t[0]+'</span>'; });
        html += '</div></div>';
        html += '<div class="ci-round-meta"><span class="ci-round-dur"><i class="fas fa-clock"></i>'+r.dur+'</span>';
        html += '<span class="ci-round-diff '+r.diffCls+'">'+r.diff+'</span></div>';
        html += '</div>';
    });
    el.innerHTML = html;
}

// ── Skills ───────────────────────────────────────────────────
var SKILL_ICON_MAP = {
    'Core Skills': 'fas fa-code',
    'Programming Languages': 'fas fa-terminal',
    'Tools & Tech': 'fas fa-wrench',
    'Soft Skills': 'fas fa-comments',
    'Bonus Skills': 'fas fa-star',
    'Bonus': 'fas fa-star'
};

function renderSkillsFromMd(mdCompany) {
    var el = document.getElementById('ciSkillsGroups'); if (!el) return;
    if (!mdCompany || !mdCompany.skills || !Object.keys(mdCompany.skills).length) {
        el.innerHTML = '<p style="color:rgba(255,255,255,.4)">No skills data available.</p>';
        return;
    }
    var html = '';
    Object.keys(mdCompany.skills).forEach(function(groupName) {
        var items = mdCompany.skills[groupName];
        if (!items || !items.length) return;
        var icon = SKILL_ICON_MAP[groupName] || 'fas fa-layer-group';
        html += '<div class="ci-skill-group">';
        html += '<div class="ci-skill-group-label"><i class="'+icon+'"></i> '+groupName+' <span></span></div>';
        html += '<div class="ci-skill-tags">';
        items.forEach(function(skill) {
            html += '<span class="ci-tag '+getTagClass(skill)+'">'+skill+'</span>';
        });
        html += '</div></div>';
    });
    el.innerHTML = html;
}

// ── Roadmap ──────────────────────────────────────────────────
function renderRoadmapFromMd(mdCompany, companyName) {
    var title = document.getElementById('ciRoadmapTitle');
    if (title) title.textContent = 'Preparation Roadmap for ' + companyName;
    var el = document.getElementById('ciRoadmap'); if (!el) return;
    if (!mdCompany || !mdCompany.roadmap || !mdCompany.roadmap.length) {
        el.innerHTML = '<p style="color:rgba(255,255,255,.4)">No roadmap data available.</p>';
        return;
    }
    var html = '';
    mdCompany.roadmap.forEach(function(s, i) {
        html += '<div class="ci-roadmap-step" style="animation:ciFadeUp .5s '+(i*100)+'ms ease both">';
        html += '<div class="ci-step-dot" style="background:'+s.gradient+'">'+s.step+'</div>';
        html += '<div class="ci-step-body">';
        html += '<div class="ci-step-title">'+s.title;
        if (s.badge) html += ' <span class="ci-step-badge '+s.badgeCls+'">'+s.badge+'</span>';
        html += '</div>';
        html += '<div class="ci-step-items">';
        s.items.forEach(function(item){ html += '<div class="ci-step-item">'+item+'</div>'; });
        html += '</div>';
        if (s.tags && s.tags.length) {
            html += '<div class="ci-step-tags">';
            s.tags.forEach(function(t){ html += '<span class="ci-tag '+t[1]+'">'+t[0]+'</span>'; });
            html += '</div>';
        }
        html += '</div></div>';
    });
    el.innerHTML = html;
}

// ── Branch Bars ──────────────────────────────────────────────
var _activeBranch = 'ALL';
function renderBranch(companyData) {
    var sub=document.getElementById('ciBranchSub'), chips=document.getElementById('ciBranchChips');
    var brCounts={};
    companyData.forEach(function(s){brCounts[s.branch]=(brCounts[s.branch]||0)+1;});
    var branches=Object.keys(brCounts).sort(function(a,b){return brCounts[b]-brCounts[a];});
    var maxC=branches.length?Math.max.apply(null,branches.map(function(b){return brCounts[b];})):1;
    if(sub)sub.textContent=companyData.length+' students placed across '+branches.length+' branch'+(branches.length!==1?'es':'');
    if(chips){
        var ch='<span class="ci-chip active" data-b="ALL">All</span>';
        branches.forEach(function(b){ch+='<span class="ci-chip" data-b="'+b+'">'+(BN[b]||b)+' ('+brCounts[b]+')</span>';});
        chips.innerHTML=ch;
        chips.querySelectorAll('.ci-chip').forEach(function(chip){
            chip.addEventListener('click',function(){
                chips.querySelectorAll('.ci-chip').forEach(function(c){c.classList.remove('active');});
                chip.classList.add('active');
                _activeBranch=chip.getAttribute('data-b');
                renderBars(brCounts,branches,maxC);
                renderStudents(companyData);
            });
        });
    }
    renderBars(brCounts,branches,maxC);
}
function renderBars(brCounts,branches,maxC){
    var el=document.getElementById('ciBranchBars');if(!el)return;
    var list=_activeBranch==='ALL'?branches:branches.filter(function(b){return b===_activeBranch;});
    if(!list.length){el.innerHTML='<p style="color:rgba(255,255,255,.35)">No data for selected branch.</p>';return;}
    var html='';
    list.forEach(function(b){
        var pct=Math.round((brCounts[b]/maxC)*100);
        html+='<div class="ci-bar-row"><span class="ci-bar-label">'+(BN[b]||b)+'</span>';
        html+='<div class="ci-bar-track"><div class="ci-bar-fill" style="width:0" data-t="'+pct+'%"></div></div>';
        html+='<span class="ci-bar-count">'+brCounts[b]+'</span></div>';
    });
    el.innerHTML=html;
    requestAnimationFrame(function(){
        el.querySelectorAll('.ci-bar-fill').forEach(function(f){setTimeout(function(){f.style.width=f.getAttribute('data-t');},50);});
    });
}

// ── Students ─────────────────────────────────────────────────
var GRADIENTS=['linear-gradient(135deg,#6366f1,#818cf8)','linear-gradient(135deg,#0ea5e9,#38bdf8)','linear-gradient(135deg,#10b981,#34d399)','linear-gradient(135deg,#f59e0b,#fbbf24)','linear-gradient(135deg,#ec4899,#f472b6)','linear-gradient(135deg,#14b8a6,#2dd4bf)','linear-gradient(135deg,#f97316,#fb923c)'];
function avatarGrad(name){return GRADIENTS[name.charCodeAt(0)%GRADIENTS.length];}

function renderStudents(companyData){
    var el=document.getElementById('ciStudentsGrid'),sub=document.getElementById('ciStudentsSub');
    if(!el)return;
    var list=_activeBranch==='ALL'?companyData:companyData.filter(function(s){return s.branch===_activeBranch;});
    if(sub)sub.textContent=list.length+' student'+(list.length!==1?'s':'')+' placed'+((_activeBranch!=='ALL')?' from '+(BN[_activeBranch]||_activeBranch):'');
    if(!list.length){el.innerHTML='<p style="color:rgba(255,255,255,.35);padding:1rem 0">No students for this filter.</p>';return;}
    var html='';
    list.forEach(function(s,i){
        var ini=s.name.split(' ').map(function(n){return n.charAt(0);}).join('').substring(0,2).toUpperCase();
        html+='<div class="ci-student-card" style="animation:ciFadeUp .4s '+(i*35)+'ms ease both">';
        html+='<div class="ci-avatar" style="background:'+avatarGrad(s.name)+'">'+ini+'</div>';
        html+='<span class="ci-student-name">'+s.name+'</span>';
        html+='<span class="ci-student-meta">'+(BN[s.branch]||s.branch)+' · '+s.year+'</span>';
        html+='<span class="ci-student-ctc">₹ '+s.ctc+' LPA</span>';
        html+='</div>';
    });
    el.innerHTML=html;
}

// ═══════════════════════════════════════════════════════════════
//  MAIN BOOT — Fetch company.md → parse → match → render
// ═══════════════════════════════════════════════════════════════

function loadCompanyData() {
    var shimmer = document.getElementById('ciShimmer');
    var hero    = document.querySelector('.ci-hero');

    // No company param → show empty state
    if (!selectedCompany) {
        console.warn('[CompanyInsights] No company param in URL');
        _hideSections();
        if (hero) hero.style.display = 'none';
        var emEl = document.getElementById('ciEmpty');
        if (emEl) {
            emEl.style.display = 'block';
            emEl.innerHTML = '<i class="fas fa-search"></i><p>No company selected. <a href="analytics.html" style="color:#818cf8">Go back to Analytics</a> and select a company first.</p>';
        }
        return;
    }

    // Hide sections, show shimmer
    _hideSections();
    if (hero) hero.style.display = 'none';
    if (shimmer) shimmer.style.display = 'flex';

    var studentData = filterStudents(selectedCompany);
    console.log('[CompanyInsights] Students found for "'+selectedCompany+'":', studentData.length);

    // Try to fetch company.md
    fetch('company.md')
        .then(function(response) {
            if (!response.ok) throw new Error('HTTP ' + response.status);
            return response.text();
        })
        .then(function(mdText) {
            console.log('[CompanyInsights] company.md loaded, length:', mdText.length);
            var allCompanies = parseCompanyMd(mdText);
            var mdCompany = findCompanyInMd(allCompanies, selectedCompany);

            console.log('[CompanyInsights] Available companies in MD:', allCompanies.map(function(c){return c.name;}));
            console.log('[CompanyInsights] Matched MD company:', mdCompany ? mdCompany.name : 'none');

            // Hide shimmer, show hero
            if (shimmer) shimmer.style.display = 'none';
            if (hero) hero.style.display = '';

            if (mdCompany) {
                // Render from parsed markdown data
                renderFromMd(mdCompany, selectedCompany, studentData);
            } else {
                // Company not in MD → still render with student data only + fallback insights
                console.warn('[CompanyInsights] Company "'+selectedCompany+'" not found in company.md. Using fallback.');
                renderFallback(selectedCompany, studentData);
            }
        })
        .catch(function(err) {
            console.warn('[CompanyInsights] Failed to fetch company.md:', err.message, '— using fallback data');
            // Fallback to hardcoded insights data
            if (shimmer) shimmer.style.display = 'none';
            if (hero) hero.style.display = '';
            renderFallback(selectedCompany, studentData);
        });
}

// ── Fallback renderer (hardcoded insights) ───────────────────
function renderFallback(companyName, studentData) {
    var pt = document.getElementById('ciPageTitle');
    if (pt) pt.textContent = companyName + ' Insights for NIT Raipur';
    document.title = companyName + ' Insights — Placement Tracker';
    var sn = document.getElementById('subCompanyName'); if(sn) sn.textContent = companyName;

    _showSections();

    // Stats using real student data
    var g = document.getElementById('ciStatsGrid');
    if (g) {
        var ctcs = studentData.map(function(s){return s.ctc;});
        var avg = studentData.length ? (ctcs.reduce(function(a,b){return a+b;},0)/studentData.length).toFixed(1) : '—';
        var maxC = studentData.length ? Math.max.apply(null,ctcs) : '—';
        var statsData = [
            {label:'Students Placed', value:studentData.length,  unit:'',    sub:'NIT Raipur 2024', glow:'glow-emerald'},
            {label:'Difficulty',      value:'High',              unit:'',    sub:'DSA focus',       glow:'glow-purple'},
            {label:'Highest Package', value:maxC,                unit:'LPA', sub:'From NIT Raipur', glow:'glow-amber'},
            {label:'Avg Package',     value:avg,                 unit:'LPA', sub:'NIT Raipur data', glow:'glow-indigo'},
            {label:'Rounds',          value:'4',                 unit:'',    sub:'Typical',         glow:'glow-amber'},
            {label:'Selection Rate',  value:'~5',                unit:'%',   sub:'Competitive',     glow:'glow-cyan'}
        ];
        var html = '';
        statsData.forEach(function(s){
            html += '<div class="ci-stat-box"><div class="ci-stat-box-glow '+s.glow+'"></div>';
            html += '<div class="ci-stat-label">'+s.label+'</div>';
            html += '<div class="ci-stat-value">'+s.value+'<small>'+s.unit+'</small></div>';
            html += '<div class="ci-stat-sub">'+s.sub+'</div></div>';
        });
        g.innerHTML = html;
    }

    // Trends (generic)
    var tg = document.getElementById('ciTrendGrid');
    if (tg) {
        var trends = [
            {label:'Hiring Trend',  value:'Active hiring',        pill:{text:'Growing',     cls:'pill-green'}},
            {label:'Branches',      value:'CSE, IT, ECE',         pill:{text:'All Branches',cls:'pill-blue'}},
            {label:'Package Range', value:'15–45 LPA',            pill:{text:'Competitive', cls:'pill-yellow'}},
            {label:'Profile',       value:'SDE / Software Eng.',  pill:{text:'Tech Role',   cls:'pill-purple'}},
            {label:'Difficulty',    value:'Medium–High',          pill:{text:'DSA Focus',   cls:'pill-red'}},
            {label:'Duration',      value:'2–4 Weeks',            pill:{text:'Mid-length',  cls:'pill-blue'}}
        ];
        var th = '';
        trends.forEach(function(t){
            th += '<div class="ci-trend-card"><div class="ci-trend-card-label">'+t.label+'</div>';
            th += '<div class="ci-trend-card-value">'+t.value+'</div>';
            th += '<span class="ci-trend-pill '+t.pill.cls+'">'+t.pill.text+'</span></div>';
        });
        tg.innerHTML = th;
    }

    renderBranch(studentData);

    // Rounds (generic)
    var re = document.getElementById('ciRounds');
    if (re) {
        var rounds = [
            {num:1,title:'Online Assessment',       dur:'60–90 min', diff:'Medium', diffCls:'pill-yellow', desc:'Coding test on HackerRank / HackerEarth. Typically 2–3 coding problems.', topics:[['DSA','tag-dsa'],['Aptitude','tag-apt'],['Coding','tag-code']]},
            {num:2,title:'Technical Interview I',   dur:'45–60 min', diff:'Hard',   diffCls:'pill-red',    desc:'Deep dive into fundamentals. Expect to write code on paper/screen.',      topics:[['Data Structures','tag-dsa'],['Algorithms','tag-dsa'],['DBMS','tag-dbms']]},
            {num:3,title:'Technical Interview II',  dur:'45–60 min', diff:'Hard',   diffCls:'pill-red',    desc:'System design & object-oriented concepts. Problem-solving scenarios.',    topics:[['System Design','tag-sys'],['OOPs','tag-java'],['OS','tag-os']]},
            {num:4,title:'HR Round',                dur:'20–30 min', diff:'Easy',   diffCls:'pill-green',  desc:'Behavioural questions, culture fit, leadership scenarios.',               topics:[['Behavioural','tag-hr'],['Leadership','tag-hr'],['Communication','tag-soft']]}
        ];
        var numColors=['#6366f1','#7c3aed','#0891b2','#059669'];
        var rh = '';
        rounds.forEach(function(r,i){
            rh += '<div class="ci-round-card" style="animation:ciFadeUp .45s '+(i*80)+'ms ease both">';
            rh += '<div class="ci-round-num" style="background:'+numColors[i]+'">'+r.num+'</div>';
            rh += '<div class="ci-round-info"><div class="ci-round-title">'+r.title+'</div>';
            rh += '<div class="ci-round-desc">'+r.desc+'</div>';
            rh += '<div class="ci-round-topics">';
            r.topics.forEach(function(t){rh += '<span class="ci-tag '+t[1]+'">'+t[0]+'</span>';});
            rh += '</div></div>';
            rh += '<div class="ci-round-meta"><span class="ci-round-dur"><i class="fas fa-clock"></i>'+r.dur+'</span>';
            rh += '<span class="ci-round-diff '+r.diffCls+'">'+r.diff+'</span></div></div>';
        });
        re.innerHTML = rh;
    }

    // Skills (generic)
    var sg = document.getElementById('ciSkillsGroups');
    if (sg) {
        var skillGroups = [
            {group:'Core Skills',         icon:'fas fa-code',     tags:[['DSA','tag-dsa'],['Problem Solving','tag-dsa'],['OOP','tag-java'],['System Design','tag-sys'],['DBMS','tag-dbms'],['OS','tag-os'],['CN','tag-net']]},
            {group:'Programming Languages',icon:'fas fa-terminal', tags:[['Java','tag-java'],['Python','tag-java'],['C++','tag-java']]},
            {group:'Tools & Tech',         icon:'fas fa-wrench',   tags:[['Git','tag-tool'],['Linux','tag-tool'],['REST APIs','tag-tool'],['Docker','tag-tool']]},
            {group:'Soft Skills',          icon:'fas fa-comments',  tags:[['Communication','tag-soft'],['Analytical Thinking','tag-soft'],['Leadership','tag-soft']]},
            {group:'Bonus',                icon:'fas fa-star',      tags:[['Competitive Programming','tag-bonus'],['LeetCode Med–Hard','tag-bonus']]}
        ];
        var sh = '';
        skillGroups.forEach(function(g){
            sh += '<div class="ci-skill-group"><div class="ci-skill-group-label"><i class="'+g.icon+'"></i> '+g.group+' <span></span></div>';
            sh += '<div class="ci-skill-tags">';
            g.tags.forEach(function(t){sh += '<span class="ci-tag '+t[1]+'">'+t[0]+'</span>';});
            sh += '</div></div>';
        });
        sg.innerHTML = sh;
    }

    // Roadmap (generic)
    var roadmapTitle = document.getElementById('ciRoadmapTitle');
    if (roadmapTitle) roadmapTitle.textContent = 'Preparation Roadmap for ' + companyName;
    var rm = document.getElementById('ciRoadmap');
    if (rm) {
        var steps = [
            {step:1,title:'Foundations',    badge:'Week 1–4',   badgeCls:'pill-blue',   gradient:'linear-gradient(135deg,#6366f1,#818cf8)', items:['Learn one language deeply — Java / Python / C++','Understand OOP: classes, inheritance, polymorphism','Practice basic I/O and time complexity'],tags:[['Java','tag-java'],['OOP','tag-java'],['Big-O','tag-dsa']]},
            {step:2,title:'DSA Mastery',    badge:'Week 5–12',  badgeCls:'pill-purple', gradient:'linear-gradient(135deg,#7c3aed,#a855f7)', items:['Arrays, Trees, Linked Lists, Stacks, Queues','Graphs, DP, Backtracking','Solve 150+ LeetCode problems (focus Medium)'],tags:[['Arrays','tag-dsa'],['Graphs','tag-dsa'],['LeetCode','tag-bonus']]},
            {step:3,title:'Core Subjects',  badge:'Week 13–16', badgeCls:'pill-yellow', gradient:'linear-gradient(135deg,#d97706,#f59e0b)', items:['DBMS: Normalization, SQL, Transactions','OS: Process scheduling, Memory, Deadlock','CN: TCP/IP, DNS, HTTP, REST'],tags:[['DBMS','tag-dbms'],['OS','tag-os'],['Networking','tag-net']]},
            {step:4,title:'System Design',  badge:'Week 17–20', badgeCls:'pill-red',    gradient:'linear-gradient(135deg,#dc2626,#f87171)', items:['Learn scalable system fundamentals','APIs, Load Balancing, Caching','Study real-world architectures'],tags:[['System Design','tag-sys'],['APIs','tag-tool'],['Scalability','tag-sys']]},
            {step:5,title:'Mock & Polish',  badge:'Week 21–24', badgeCls:'pill-green',  gradient:'linear-gradient(135deg,#059669,#34d399)', items:['Attempt mock interviews on Pramp / Interviewing.io','Prepare STAR format for behavioural questions','Review company-specific interview experiences'],tags:[['Mock Interviews','tag-soft'],['Behavioural','tag-hr'],['Communication','tag-soft']]}
        ];
        var rdh = '';
        steps.forEach(function(s,i){
            rdh += '<div class="ci-roadmap-step" style="animation:ciFadeUp .5s '+(i*100)+'ms ease both">';
            rdh += '<div class="ci-step-dot" style="background:'+s.gradient+'">'+s.step+'</div>';
            rdh += '<div class="ci-step-body"><div class="ci-step-title">'+s.title+' <span class="ci-step-badge '+s.badgeCls+'">'+s.badge+'</span></div>';
            rdh += '<div class="ci-step-items">';
            s.items.forEach(function(item){rdh += '<div class="ci-step-item">'+item+'</div>';});
            rdh += '</div><div class="ci-step-tags">';
            s.tags.forEach(function(t){rdh += '<span class="ci-tag '+t[1]+'">'+t[0]+'</span>';});
            rdh += '</div></div></div>';
        });
        rm.innerHTML = rdh;
    }

    renderStudents(studentData);
}

// ── Boot ─────────────────────────────────────────────────────
loadCompanyData();

// ── Back button ────────────────────────────────────────────────
var bb = document.getElementById('backBtn');
if(bb) bb.addEventListener('click', function(e) {
    e.preventDefault();
    document.body.classList.add('page-exit');
    setTimeout(function() { window.location.assign('analytics.html'); }, 280);
});

// ── Header scroll + Hamburger ──────────────────────────────────
var hdr = document.getElementById('homeHeader');
window.addEventListener('scroll', function() { if(hdr) hdr.classList.toggle('header-compact', window.scrollY > 40); });
var hbg = document.getElementById('hamburgerBtn'), nav = document.getElementById('homeNav');
if(hbg && nav) {
    hbg.addEventListener('click', function() { hbg.classList.toggle('active'); nav.classList.toggle('nav-open'); });
    nav.querySelectorAll('.home-nav-link').forEach(function(l) { l.addEventListener('click', function() { hbg.classList.remove('active'); nav.classList.remove('nav-open'); }); });
}
