/**
 * NEETPrep Pro – script.js
 * Complete CBT Test Series Engine
 * ─────────────────────────────────────────────
 * Features: Google Sheets CSV import, full CBT
 * interface, timer, palette, anti-cheat, analytics,
 * auto-save, resume, dark mode, calculator, results.
 */

'use strict';

/* ═══════════════════════════════════════════
   DEMO QUESTIONS (used when no sheet is loaded)
═══════════════════════════════════════════ */
const DEMO_QUESTIONS = [
  // Biology
  { subject:'Biology',chapter:'Cell Biology',id:'B001',text:'The powerhouse of the cell is:',a:'Nucleus',b:'Mitochondria',c:'Ribosome',d:'Golgi apparatus',answer:'b',difficulty:'Easy',explanation:'Mitochondria produce ATP through cellular respiration.' },
  { subject:'Biology',chapter:'Cell Biology',id:'B002',text:'DNA replication occurs in which phase of the cell cycle?',a:'G1 phase',b:'S phase',c:'G2 phase',d:'M phase',answer:'b',difficulty:'Medium',explanation:'DNA synthesis (replication) occurs during the Synthesis (S) phase.' },
  { subject:'Biology',chapter:'Genetics',id:'B003',text:'Which of the following is a sex-linked disorder?',a:'Phenylketonuria',b:'Colour blindness',c:'Sickle cell anemia',d:'Thalassemia',answer:'b',difficulty:'Medium',explanation:'Colour blindness is X-linked recessive.' },
  { subject:'Biology',chapter:'Plant Physiology',id:'B004',text:'The process by which plants lose water through stomata is called:',a:'Guttation',b:'Bleeding',c:'Transpiration',d:'Evaporation',answer:'c',difficulty:'Easy',explanation:'Transpiration is water loss through stomata.' },
  { subject:'Biology',chapter:'Human Physiology',id:'B005',text:'Which enzyme begins starch digestion in the mouth?',a:'Pepsin',b:'Lipase',c:'Salivary amylase',d:'Trypsin',answer:'c',difficulty:'Easy',explanation:'Salivary amylase (ptyalin) breaks down starch into maltose.' },
  { subject:'Biology',chapter:'Ecology',id:'B006',text:'The primary source of energy in most ecosystems is:',a:'Decomposers',b:'Producers',c:'Primary consumers',d:'Secondary consumers',answer:'b',difficulty:'Easy',explanation:'Producers (plants) trap solar energy, forming the base of food chains.' },
  { subject:'Biology',chapter:'Genetics',id:'B007',text:'In a dihybrid cross, the F2 phenotypic ratio is:',a:'3:1',b:'1:2:1',c:'9:3:3:1',d:'1:1:1:1',answer:'c',difficulty:'Hard',explanation:'Mendel\'s law of independent assortment gives 9:3:3:1 in F2.' },
  { subject:'Biology',chapter:'Evolution',id:'B008',text:'Who proposed the theory of Natural Selection?',a:'Lamarck',b:'Mendel',c:'Darwin',d:'Watson',answer:'c',difficulty:'Easy',explanation:'Charles Darwin proposed Natural Selection in "On the Origin of Species" (1859).' },
  { subject:'Biology',chapter:'Human Physiology',id:'B009',text:'Which blood group is known as the universal donor?',a:'A',b:'B',c:'AB',d:'O',answer:'d',difficulty:'Easy',explanation:'O negative blood can be donated to any blood group.' },
  { subject:'Biology',chapter:'Cell Biology',id:'B010',text:'Which organelle is responsible for protein synthesis?',a:'Lysosome',b:'Ribosome',c:'Mitochondria',d:'Vacuole',answer:'b',difficulty:'Easy',explanation:'Ribosomes are the sites of protein synthesis.' },
  // Physics
  { subject:'Physics',chapter:'Mechanics',id:'P001',text:'Newton\'s second law of motion states that F = ma. If F = 20 N and m = 4 kg, what is the acceleration?',a:'5 m/s²',b:'80 m/s²',c:'0.2 m/s²',d:'16 m/s²',answer:'a',difficulty:'Easy',explanation:'a = F/m = 20/4 = 5 m/s².' },
  { subject:'Physics',chapter:'Thermodynamics',id:'P002',text:'The SI unit of temperature is:',a:'Celsius',b:'Fahrenheit',c:'Kelvin',d:'Rankine',answer:'c',difficulty:'Easy',explanation:'Kelvin (K) is the SI base unit of thermodynamic temperature.' },
  { subject:'Physics',chapter:'Optics',id:'P003',text:'The critical angle for total internal reflection depends on:',a:'The wavelength of light only',b:'The refractive indices of both media',c:'The angle of incidence',d:'The intensity of light',answer:'b',difficulty:'Medium',explanation:'sin(C) = n2/n1, where n1 and n2 are refractive indices.' },
  { subject:'Physics',chapter:'Electricity',id:'P004',text:'Ohm\'s Law states: V = IR. What is the resistance if V = 12V and I = 3A?',a:'36 Ω',b:'4 Ω',c:'0.25 Ω',d:'9 Ω',answer:'b',difficulty:'Easy',explanation:'R = V/I = 12/3 = 4 Ω.' },
  { subject:'Physics',chapter:'Modern Physics',id:'P005',text:'The photoelectric effect was explained by:',a:'Newton',b:'Maxwell',c:'Einstein',d:'Bohr',answer:'c',difficulty:'Medium',explanation:'Einstein explained the photoelectric effect using the concept of photons (1905).' },
  // Chemistry
  { subject:'Chemistry',chapter:'Atomic Structure',id:'C001',text:'The number of electrons in the outermost shell of a carbon atom is:',a:'2',b:'4',c:'6',d:'8',answer:'b',difficulty:'Easy',explanation:'Carbon (Z=6) has configuration 2,4 — 4 electrons in the outermost shell.' },
  { subject:'Chemistry',chapter:'Chemical Bonding',id:'C002',text:'Which type of bond is formed by sharing of electrons?',a:'Ionic bond',b:'Metallic bond',c:'Covalent bond',d:'Hydrogen bond',answer:'c',difficulty:'Easy',explanation:'Covalent bonds involve sharing of electron pairs between atoms.' },
  { subject:'Chemistry',chapter:'Organic Chemistry',id:'C003',text:'The IUPAC name of CH₃-CH₂-OH is:',a:'Methanol',b:'Propanol',c:'Ethanol',d:'Butanol',answer:'c',difficulty:'Easy',explanation:'CH₃CH₂OH has 2 carbons, hence ethanol (eth = 2).' },
  { subject:'Chemistry',chapter:'Thermodynamics',id:'C004',text:'A reaction with ΔG < 0 is:',a:'Non-spontaneous',b:'At equilibrium',c:'Spontaneous',d:'Endothermic',answer:'c',difficulty:'Medium',explanation:'Negative ΔG indicates a spontaneous (thermodynamically favorable) reaction.' },
  { subject:'Chemistry',chapter:'Electrochemistry',id:'C005',text:'In a galvanic cell, oxidation occurs at the:',a:'Cathode',b:'Anode',c:'Salt bridge',d:'Electrolyte',answer:'b',difficulty:'Medium',explanation:'Oxidation (loss of electrons) occurs at the anode in a galvanic cell.' },
];

/* ═══════════════════════════════════════════
   GLOBALS
═══════════════════════════════════════════ */
let allQuestions    = [];   // processed questions
let currentIndex    = 0;
let currentSection  = 'Biology';
let answers         = {};   // { globalIdx: 'a'|'b'|'c'|'d' }
let marked          = {};   // { globalIdx: true }
let visited         = {};   // { globalIdx: true }
let timerInterval   = null;
let secondsLeft     = 0;
let tabSwitchCount  = 0;
let autoSaveInterval= null;
let config          = {};
let startTimestamp  = null;
let examSubmitted   = false;
let calcExpr        = '';

const SAVE_KEY = 'neet_cbt_state';
const SECTIONS = ['Biology','Physics','Chemistry'];

/* ═══════════════════════════════════════════
   UTILITIES
═══════════════════════════════════════════ */
const $ = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

function showScreen(id) {
  $$('.screen').forEach(s => s.classList.remove('active'));
  $(id).classList.add('active');
}

function showToast(msg, dur = 3000) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), dur);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function formatTime(secs) {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  return [h, m, s].map(v => String(v).padStart(2, '0')).join(':');
}

function playSound(type) {
  if (!config.sound) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    if (type === 'select') { o.frequency.value = 880; g.gain.value = 0.03; }
    else if (type === 'submit') { o.frequency.value = 440; g.gain.value = 0.05; }
    o.start(); g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15);
    setTimeout(() => ctx.close(), 300);
  } catch(e) {}
}

/* ═══════════════════════════════════════════
   DARK MODE
═══════════════════════════════════════════ */
function initDarkMode() {
  const saved = localStorage.getItem('neet_dark');
  if (saved === 'true') document.body.classList.add('dark');
  updateDarkBtn();
}
function toggleDark() {
  document.body.classList.toggle('dark');
  localStorage.setItem('neet_dark', document.body.classList.contains('dark'));
  updateDarkBtn();
}
function updateDarkBtn() {
  const btn = $('btn-dark-toggle');
  if (btn) btn.textContent = document.body.classList.contains('dark') ? '☀' : '🌙';
}

/* ═══════════════════════════════════════════
   GOOGLE SHEETS LOADER
═══════════════════════════════════════════ */
async function loadFromSheet(url) {
  const status = $('sheet-status');
  status.textContent = '⏳ Fetching questions...';
  status.className = 'sheet-status loading';

  try {
    // Handle both published CSV and Apps Script URLs
    let fetchUrl = url.trim();
    if (fetchUrl.includes('docs.google.com/spreadsheets') && !fetchUrl.includes('/export')) {
      // Convert view URL to CSV export
      const id = fetchUrl.match(/\/d\/([^/]+)/)?.[1];
      if (id) fetchUrl = `https://docs.google.com/spreadsheets/d/${id}/export?format=csv`;
    }

    const resp = await fetch(fetchUrl);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const text = await resp.text();
    const rows = parseCSV(text);
    if (rows.length < 2) throw new Error('No data found');

    const headers = rows[0].map(h => h.toLowerCase().trim());
    const questions = [];

    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      if (row.length < 9) continue;
      const get = key => {
        const idx = headers.indexOf(key);
        return idx >= 0 ? (row[idx] || '').trim() : (row[headers.length <= 4 ? 0 : 0] || '').trim();
      };

      // Support both header-named and positional columns
      questions.push({
        subject:    row[0]?.trim() || 'Biology',
        chapter:    row[1]?.trim() || 'General',
        id:         row[2]?.trim() || `Q${i}`,
        text:       row[3]?.trim() || '',
        a:          row[4]?.trim() || '',
        b:          row[5]?.trim() || '',
        c:          row[6]?.trim() || '',
        d:          row[7]?.trim() || '',
        answer:     (row[8]?.trim() || 'a').toLowerCase(),
        difficulty: row[9]?.trim() || 'Medium',
        explanation:row[10]?.trim() || '',
        image:      row[11]?.trim() || '',
        type:       row[12]?.trim() || 'MCQ',
        language:   row[13]?.trim() || 'English',
      });
    }

    if (questions.length === 0) throw new Error('No valid questions found');
    allQuestions = questions;
    status.textContent = `✅ Loaded ${questions.length} questions from Google Sheets`;
    status.className = 'sheet-status ok';
    updateStatsUI();
    showConfigCard();
    showToast(`${questions.length} questions loaded!`);
  } catch (e) {
    status.textContent = `❌ Error: ${e.message}. Check the URL and ensure it's publicly shared.`;
    status.className = 'sheet-status err';
    console.error(e);
  }
}

function parseCSV(text) {
  const rows = [];
  const lines = text.split('\n');
  for (const line of lines) {
    if (!line.trim()) continue;
    const row = [];
    let cur = '', inQ = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQ && line[i+1] === '"') { cur += '"'; i++; }
        else inQ = !inQ;
      } else if (ch === ',' && !inQ) {
        row.push(cur); cur = '';
      } else cur += ch;
    }
    row.push(cur);
    rows.push(row);
  }
  return rows;
}

function updateStatsUI() {
  const bio = allQuestions.filter(q => q.subject === 'Biology').length;
  const phy = allQuestions.filter(q => q.subject === 'Physics').length;
  const che = allQuestions.filter(q => q.subject === 'Chemistry').length;
  $('stat-bio').textContent = bio;
  $('stat-phy').textContent = phy;
  $('stat-che').textContent = che;
  $('stat-total').textContent = allQuestions.length;
  $('stats-row').style.display = 'grid';
}

function showConfigCard() {
  $('config-card').style.display = 'block';
}

/* ═══════════════════════════════════════════
   EXAM SETUP
═══════════════════════════════════════════ */
function prepareExam() {
  config = {
    duration:    parseInt($('cfg-duration').value) * 60,
    negative:    $('cfg-negative').checked,
    shuffle:     $('cfg-shuffle').checked,
    shuffleOpts: $('cfg-shuffle-opts').checked,
    anticheat:   $('cfg-anticheat').checked,
    sound:       $('cfg-sound').checked,
  };

  // Prepare questions per section limits
  let bio = allQuestions.filter(q => q.subject === 'Biology');
  let phy = allQuestions.filter(q => q.subject === 'Physics');
  let che = allQuestions.filter(q => q.subject === 'Chemistry');

  if (config.shuffle) {
    bio = shuffle(bio); phy = shuffle(phy); che = shuffle(che);
  }

  // Limit to NEET counts
  bio = bio.slice(0, 90);
  phy = phy.slice(0, 45);
  che = che.slice(0, 45);

  allQuestions = [...bio, ...phy, ...che];

  if (config.shuffleOpts) {
    allQuestions = allQuestions.map(q => shuffleOptions(q));
  }

  // Reset state
  answers = {}; marked = {}; visited = {};
  currentIndex = 0; currentSection = 'Biology';
  secondsLeft = config.duration;
  examSubmitted = false;
  tabSwitchCount = 0;
  startTimestamp = Date.now();

  $('instr-duration').textContent = `${Math.round(config.duration / 60)} minutes`;
}

function shuffleOptions(q) {
  const opts = [
    { key: 'a', text: q.a },
    { key: 'b', text: q.b },
    { key: 'c', text: q.c },
    { key: 'd', text: q.d },
  ];
  const shuffled = shuffle(opts);
  const newQ = { ...q };
  const keyMap = {};
  shuffled.forEach((o, i) => {
    const newKey = ['a','b','c','d'][i];
    newQ[newKey] = o.text;
    keyMap[o.key] = newKey;
  });
  newQ.answer = keyMap[q.answer];
  return newQ;
}

/* ═══════════════════════════════════════════
   INSTRUCTIONS SCREEN
═══════════════════════════════════════════ */
function showInstructions() {
  showScreen('screen-instructions');
  startCountdown();
  $('agree-check').checked = false;
  $('btn-begin').disabled = true;
}

function startCountdown() {
  let secs = 5;
  $('countdown-num').textContent = secs;
  const t = setInterval(() => {
    secs--;
    if (secs <= 0) {
      clearInterval(t);
      $('instr-countdown').textContent = 'Ready!';
      return;
    }
    $('countdown-num').textContent = secs;
  }, 1000);
}

/* ═══════════════════════════════════════════
   EXAM SCREEN
═══════════════════════════════════════════ */
function startExam() {
  buildSectionTabs();
  buildPalette();
  loadQuestion(currentIndex);
  startTimer();
  startAutoSave();
  if (config.anticheat) setupAntiCheat();
  if (config.anticheat) disableRightClick();
  enterFullscreen();
  showScreen('screen-exam');
}

/* Section tabs */
function buildSectionTabs() {
  const container = $('section-tabs');
  container.innerHTML = '';
  const sectionCounts = {};
  allQuestions.forEach(q => { sectionCounts[q.subject] = (sectionCounts[q.subject] || 0) + 1; });

  SECTIONS.forEach(sec => {
    if (!sectionCounts[sec]) return;
    const btn = document.createElement('button');
    btn.className = `section-tab ${sec}`;
    btn.textContent = `${sec} (${sectionCounts[sec]})`;
    btn.dataset.section = sec;
    if (sec === currentSection) btn.classList.add('active');
    btn.addEventListener('click', () => jumpToSection(sec));
    container.appendChild(btn);
  });
}

function jumpToSection(sec) {
  const idx = allQuestions.findIndex(q => q.subject === sec);
  if (idx >= 0) { currentSection = sec; loadQuestion(idx); }
}

/* Load question */
function loadQuestion(idx) {
  if (idx < 0 || idx >= allQuestions.length) return;
  currentIndex = idx;
  visited[idx] = true;
  const q = allQuestions[idx];
  currentSection = q.subject;

  // Meta tags
  $('q-subject-tag').textContent = q.subject;
  $('q-subject-tag').className = `subject-tag ${q.subject}`;
  $('q-chapter-tag').textContent = q.chapter;
  $('q-difficulty-tag').textContent = q.difficulty || 'Medium';
  $('q-difficulty-tag').className = `difficulty-tag ${q.difficulty || 'Medium'}`;
  $('q-counter').textContent = `Q ${idx + 1} / ${allQuestions.length}`;

  // Question text
  $('q-text').textContent = q.text;

  // Image
  if (q.image) {
    $('q-image').src = q.image;
    $('q-image-wrap').style.display = 'block';
  } else {
    $('q-image-wrap').style.display = 'none';
  }

  // Options
  const container = $('options-container');
  container.innerHTML = '';
  ['a','b','c','d'].forEach((key, i) => {
    const text = q[key];
    if (!text) return;
    const btn = document.createElement('button');
    btn.className = 'option-btn' + (answers[idx] === key ? ' selected' : '');
    btn.dataset.key = key;
    btn.innerHTML = `<span class="option-label">${['A','B','C','D'][i]}</span><span class="option-text">${text}</span>`;
    btn.addEventListener('click', () => selectOption(key));
    container.appendChild(btn);
  });

  // Mark button
  $('btn-mark').classList.toggle('active', !!marked[idx]);

  // Nav buttons
  $('btn-prev').disabled = idx === 0;
  $('btn-next').textContent = idx === allQuestions.length - 1 ? 'Submit →' : 'Next →';

  // Section tabs
  $$('.section-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.section === q.subject);
  });

  updatePalette();
  updateProgress();
}

function selectOption(key) {
  answers[currentIndex] = key;
  $$('.option-btn').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.key === key);
  });
  playSound('select');
  updatePalette();
  updateProgress();
  saveState();
}

/* ═══════════════════════════════════════════
   PALETTE
═══════════════════════════════════════════ */
function buildPalette() {
  const container = $('palette-sections');
  container.innerHTML = '';

  const groups = {};
  allQuestions.forEach((q, i) => {
    if (!groups[q.subject]) groups[q.subject] = [];
    groups[q.subject].push({ q, i });
  });

  SECTIONS.forEach(sec => {
    if (!groups[sec]) return;
    const grp = document.createElement('div');
    grp.className = 'palette-section-group';
    const title = document.createElement('div');
    title.className = `palette-section-title ${sec}`;
    title.textContent = sec;
    grp.appendChild(title);

    const grid = document.createElement('div');
    grid.className = 'palette-grid';

    groups[sec].forEach(({ q, i }) => {
      const btn = document.createElement('button');
      btn.className = 'palette-btn';
      btn.textContent = i + 1;
      btn.id = `pb-${i}`;
      btn.addEventListener('click', () => {
        loadQuestion(i);
        if (window.innerWidth <= 768) closePalette();
      });
      grid.appendChild(btn);
    });

    grp.appendChild(grid);
    container.appendChild(grp);
  });

  updatePalette();
}

function updatePalette() {
  let ans = 0, notAns = 0, rev = 0, notVis = 0;

  allQuestions.forEach((q, i) => {
    const btn = $(`pb-${i}`);
    if (!btn) return;
    btn.className = 'palette-btn';
    if (i === currentIndex) btn.classList.add('current');

    if (marked[i] && answers[i]) { btn.classList.add('marked-answered'); rev++; }
    else if (marked[i]) { btn.classList.add('marked'); rev++; }
    else if (answers[i]) { btn.classList.add('answered'); ans++; }
    else if (visited[i]) { btn.classList.add('not-answered'); notAns++; }
    else { notVis++; }
  });

  $('ps-answered').textContent = ans;
  $('ps-not-answered').textContent = notAns;
  $('ps-marked').textContent = rev;
  $('ps-not-visited').textContent = notVis;
}

function updateProgress() {
  const attempted = Object.keys(answers).length;
  const remaining = allQuestions.length - attempted;
  $('prog-attempted').textContent = `${attempted} Attempted`;
  $('prog-remaining').textContent = `${remaining} Remaining`;
  const pct = allQuestions.length > 0 ? (attempted / allQuestions.length * 100) : 0;
  $('progress-fill').style.width = pct + '%';
}

/* ═══════════════════════════════════════════
   TIMER
═══════════════════════════════════════════ */
function startTimer() {
  updateTimerUI();
  timerInterval = setInterval(() => {
    secondsLeft--;
    if (secondsLeft <= 0) {
      clearInterval(timerInterval);
      showToast('⏰ Time up! Auto-submitting…');
      setTimeout(submitExam, 1500);
      return;
    }
    updateTimerUI();
  }, 1000);
}

function updateTimerUI() {
  const el = $('timer-display');
  el.textContent = formatTime(secondsLeft);
  el.classList.remove('warning', 'danger');
  if (secondsLeft <= 300) el.classList.add('danger');
  else if (secondsLeft <= 600) el.classList.add('warning');
}

function pauseTimer() { clearInterval(timerInterval); }

/* ═══════════════════════════════════════════
   AUTO-SAVE & RESUME
═══════════════════════════════════════════ */
function saveState() {
  const state = {
    allQuestions, answers, marked, visited,
    currentIndex, currentSection, secondsLeft,
    config, startTimestamp,
  };
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch(e) {}
}

function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch(e) { return null; }
}

function clearState() {
  localStorage.removeItem(SAVE_KEY);
}

function startAutoSave() {
  autoSaveInterval = setInterval(saveState, 5000);
}

function resumeExam(state) {
  allQuestions   = state.allQuestions;
  answers        = state.answers;
  marked         = state.marked;
  visited        = state.visited;
  currentIndex   = state.currentIndex;
  currentSection = state.currentSection;
  secondsLeft    = state.secondsLeft;
  config         = state.config;
  startTimestamp = state.startTimestamp;

  buildSectionTabs();
  buildPalette();
  loadQuestion(currentIndex);
  startTimer();
  startAutoSave();
  if (config.anticheat) { setupAntiCheat(); disableRightClick(); }
  showScreen('screen-exam');
}

/* ═══════════════════════════════════════════
   ANTI-CHEAT
═══════════════════════════════════════════ */
function setupAntiCheat() {
  document.addEventListener('visibilitychange', handleVisibilityChange);
  window.addEventListener('blur', handleBlur);
}

function handleVisibilityChange() {
  if (document.hidden && !examSubmitted) handleTabSwitch();
}
function handleBlur() {
  if (!examSubmitted && document.visibilityState !== 'hidden') return;
}
function handleTabSwitch() {
  tabSwitchCount++;
  $('cheat-count').textContent =
    tabSwitchCount >= 3 ? 'Warning 3/3: Auto-submit on next switch.' : `Warning ${tabSwitchCount}/3`;
  $('modal-cheat').classList.add('open');
  if (tabSwitchCount >= 4) {
    setTimeout(submitExam, 2000);
  }
}

function disableRightClick() {
  document.addEventListener('contextmenu', e => e.preventDefault());
}

/* ═══════════════════════════════════════════
   SUBMIT
═══════════════════════════════════════════ */
function openSubmitModal() {
  const ans = Object.keys(answers).length;
  const rev = Object.keys(marked).filter(k => !!marked[k]).length;
  const skip = allQuestions.length - ans;

  $('submit-summary').innerHTML = `
    <div class="sum-item">Total Questions: <strong>${allQuestions.length}</strong></div>
    <div class="sum-item">Answered: <strong>${ans}</strong></div>
    <div class="sum-item">Marked for Review: <strong>${rev}</strong></div>
    <div class="sum-item">Not Answered: <strong>${skip}</strong></div>
    <div class="sum-item">Time Remaining: <strong>${formatTime(secondsLeft)}</strong></div>
  `;
  $('modal-submit').classList.add('open');
}

function submitExam() {
  examSubmitted = true;
  pauseTimer();
  clearInterval(autoSaveInterval);
  $('modal-submit').classList.remove('open');
  clearState();
  if (config.anticheat) {
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    window.removeEventListener('blur', handleBlur);
  }
  document.exitFullscreen?.();
  playSound('submit');
  buildResultScreen();
  showScreen('screen-result');
}

/* ═══════════════════════════════════════════
   KEYBOARD SHORTCUTS
═══════════════════════════════════════════ */
document.addEventListener('keydown', e => {
  if ($('screen-exam').classList.contains('active') && !examSubmitted) {
    if (e.target.tagName === 'INPUT') return;
    switch(e.key) {
      case 'ArrowRight': nextQuestion(); break;
      case 'ArrowLeft':  prevQuestion(); break;
      case 'm': case 'M': toggleMark(); break;
      case 'c': case 'C': clearResponse(); break;
      case 's': case 'S': openSubmitModal(); break;
      case '1': selectOption('a'); break;
      case '2': selectOption('b'); break;
      case '3': selectOption('c'); break;
      case '4': selectOption('d'); break;
    }
  }
});

function nextQuestion() {
  if (currentIndex < allQuestions.length - 1) loadQuestion(currentIndex + 1);
  else openSubmitModal();
}
function prevQuestion() {
  if (currentIndex > 0) loadQuestion(currentIndex - 1);
}
function toggleMark() {
  marked[currentIndex] = !marked[currentIndex];
  $('btn-mark').classList.toggle('active', !!marked[currentIndex]);
  updatePalette();
  saveState();
}
function clearResponse() {
  delete answers[currentIndex];
  $$('.option-btn').forEach(b => b.classList.remove('selected'));
  updatePalette();
  updateProgress();
  saveState();
}

/* ═══════════════════════════════════════════
   FULLSCREEN
═══════════════════════════════════════════ */
function enterFullscreen() {
  try { document.documentElement.requestFullscreen?.(); } catch(e) {}
}

/* ═══════════════════════════════════════════
   RESULT SCREEN
═══════════════════════════════════════════ */
function buildResultScreen() {
  let correct = 0, wrong = 0, skipped = 0;
  let marks = 0;
  const chapterData = {};
  const subjectData = { Biology: { correct:0, wrong:0, total:0 }, Physics: { correct:0, wrong:0, total:0 }, Chemistry: { correct:0, wrong:0, total:0 } };

  allQuestions.forEach((q, i) => {
    const userAns = answers[i];
    const sub = q.subject in subjectData ? q.subject : 'Biology';
    subjectData[sub].total++;

    if (!chapterData[q.chapter]) chapterData[q.chapter] = { correct:0, total:0, subject: sub };
    chapterData[q.chapter].total++;

    if (!userAns) { skipped++; }
    else if (userAns === q.answer) {
      correct++; marks += 4;
      subjectData[sub].correct++;
      chapterData[q.chapter].correct++;
    } else {
      wrong++;
      if (config.negative) marks -= 1;
      subjectData[sub].wrong++;
    }
  });

  const accuracy = allQuestions.length > 0 ? Math.round(correct / allQuestions.length * 100) : 0;
  const timeTaken = startTimestamp ? Math.round((Date.now() - startTimestamp) / 1000) : 0;

  // Score display
  $('res-marks').textContent = marks;
  $('res-accuracy').textContent = `${accuracy}% Accuracy`;
  $('res-time').textContent = `Time: ${formatTime(timeTaken)}`;
  $('res-correct').textContent = correct;
  $('res-wrong').textContent = wrong;
  $('res-skipped').textContent = skipped;
  $('res-total-q').textContent = allQuestions.length;

  // Rank prediction
  const maxMarks = 720;
  const pct = marks / maxMarks * 100;
  let rank = '';
  if (pct >= 90) rank = '🏆 Expected Rank: 1–1000 (AIQ)';
  else if (pct >= 75) rank = '🥇 Expected Rank: 1000–10,000';
  else if (pct >= 60) rank = '🥈 Expected Rank: 10,000–50,000';
  else if (pct >= 40) rank = '🥉 Expected Rank: 50,000–1,00,000';
  else rank = '📚 Keep Practicing!';
  $('res-rank').textContent = rank;

  // Animated arc
  const arc = $('score-arc');
  const circumference = 2 * Math.PI * 52;
  const offset = circumference * (1 - Math.max(0, marks) / 720);
  setTimeout(() => {
    arc.style.transition = 'stroke-dashoffset 1.5s ease';
    arc.style.strokeDashoffset = offset;
  }, 300);

  // Charts
  renderSubjectChart(subjectData);
  renderPieChart(correct, wrong, skipped);

  // Chapter analysis
  renderChapterAnalysis(chapterData);

  // Review list
  renderReviewList();
}

function renderSubjectChart(data) {
  const ctx = $('chart-subject').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: Object.keys(data),
      datasets: [
        { label: 'Correct', data: Object.values(data).map(d => d.correct), backgroundColor: '#00b97c', borderRadius: 6 },
        { label: 'Wrong',   data: Object.values(data).map(d => d.wrong),   backgroundColor: '#e63535', borderRadius: 6 },
        { label: 'Total',   data: Object.values(data).map(d => d.total),   backgroundColor: 'rgba(0,102,255,0.15)', borderRadius: 6 },
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { labels: { color: getComputedStyle(document.documentElement).getPropertyValue('--text').trim() || '#0a2540' } } },
      scales: { y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } } }
    }
  });
}

function renderPieChart(correct, wrong, skipped) {
  const ctx = $('chart-pie').getContext('2d');
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Correct', 'Wrong', 'Skipped'],
      datasets: [{ data: [correct, wrong, skipped], backgroundColor: ['#00b97c','#e63535','#8b5cf6'], borderWidth: 0 }]
    },
    options: { responsive: true, maintainAspectRatio: false, cutout: '65%', plugins: { legend: { position: 'bottom' } } }
  });
}

function renderChapterAnalysis(data) {
  const container = $('chapter-analysis');
  container.innerHTML = '';
  Object.entries(data).sort((a, b) => b[1].total - a[1].total).forEach(([chapter, d]) => {
    const pct = d.total > 0 ? Math.round(d.correct / d.total * 100) : 0;
    const color = pct >= 70 ? '#00b97c' : pct >= 40 ? '#f59500' : '#e63535';
    container.innerHTML += `
      <div class="chapter-row">
        <div class="ch-name" title="${chapter}">${chapter}</div>
        <div class="ch-bar-track"><div class="ch-bar-fill" style="width:${pct}%;background:${color}"></div></div>
        <div class="ch-score" style="color:${color}">${d.correct}/${d.total}</div>
      </div>`;
  });
  // Animate bars
  setTimeout(() => {}, 100);
}

function renderReviewList() {
  const container = $('review-list');
  container.innerHTML = '';
  allQuestions.forEach((q, i) => {
    const userAns = answers[i];
    const isCorrect = userAns === q.answer;
    const status = !userAns ? 'skipped' : isCorrect ? 'correct' : 'wrong';
    const optLabels = { a:'A', b:'B', c:'C', d:'D' };

    let optsHTML = '';
    ['a','b','c','d'].forEach(key => {
      if (!q[key]) return;
      let cls = 'review-opt';
      if (key === q.answer) cls += ' correct-answer';
      else if (key === userAns && !isCorrect) cls += ' user-answer';
      optsHTML += `<div class="${cls}">${optLabels[key]}. ${q[key]}</div>`;
    });

    container.innerHTML += `
      <div class="review-item ${status}">
        <div class="review-q-text"><strong>Q${i+1}.</strong> ${q.text}</div>
        <div class="review-options">${optsHTML}</div>
        ${q.explanation ? `<div class="review-explanation">💡 ${q.explanation}</div>` : ''}
      </div>`;
  });
}

/* ═══════════════════════════════════════════
   CALCULATOR
═══════════════════════════════════════════ */
function initCalculator() {
  let expr = '0';

  $$('.calc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const v = btn.dataset.val;
      const disp = $('calc-display');

      if (v === 'CE') { expr = '0'; }
      else if (v === '⌫') { expr = expr.length > 1 ? expr.slice(0,-1) : '0'; }
      else if (v === '=') {
        try {
          const safe = expr.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-');
          expr = String(eval(safe));
        } catch(e) { expr = 'Error'; }
      } else if (v === '√') {
        try { expr = String(Math.sqrt(parseFloat(expr))); } catch(e) { expr = 'Error'; }
      } else {
        if (expr === '0' && '0123456789'.includes(v)) expr = v;
        else expr += v;
      }
      disp.value = expr;
    });
  });

  $('calc-close').addEventListener('click', () => $('modal-calc').classList.remove('open'));
}

/* ═══════════════════════════════════════════
   PALETTE PANEL MOBILE
═══════════════════════════════════════════ */
function openPalette() { $('palette-panel').classList.add('open'); }
function closePalette() { $('palette-panel').classList.remove('open'); }

/* ═══════════════════════════════════════════
   EVENT LISTENERS
═══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initDarkMode();
  initCalculator();

  // Check for saved state
  const saved = loadState();
  if (saved && saved.allQuestions && saved.allQuestions.length > 0) {
    $('resume-banner').style.display = 'flex';
  }

  // Dark toggle
  $('btn-dark-toggle').addEventListener('click', toggleDark);

  // Load sheet
  $('btn-load-sheet').addEventListener('click', () => {
    const url = $('sheet-url').value.trim();
    if (!url) { showToast('Please enter a Google Sheets URL'); return; }
    loadFromSheet(url);
  });

  // Demo mode
  $('btn-demo').addEventListener('click', () => {
    allQuestions = DEMO_QUESTIONS;
    updateStatsUI();
    showConfigCard();
    showToast('✨ Demo questions loaded!');
    $('sheet-status').textContent = `✅ Loaded ${DEMO_QUESTIONS.length} demo questions`;
    $('sheet-status').className = 'sheet-status ok';
  });

  // Start exam
  $('btn-start-exam').addEventListener('click', () => {
    if (allQuestions.length === 0) { showToast('Load questions first'); return; }
    prepareExam();
    showInstructions();
  });

  // Instructions agree
  $('agree-check').addEventListener('change', e => {
    $('btn-begin').disabled = !e.target.checked;
  });
  $('btn-begin').addEventListener('click', startExam);

  // Exam buttons
  $('btn-next').addEventListener('click', nextQuestion);
  $('btn-prev').addEventListener('click', prevQuestion);
  $('btn-mark').addEventListener('click', toggleMark);
  $('btn-clear').addEventListener('click', clearResponse);
  $('btn-submit-exam').addEventListener('click', openSubmitModal);

  // Submit modal
  $('modal-cancel').addEventListener('click', () => $('modal-submit').classList.remove('open'));
  $('modal-confirm').addEventListener('click', submitExam);

  // Anti-cheat modal
  $('modal-cheat-ok').addEventListener('click', () => $('modal-cheat').classList.remove('open'));

  // Calculator
  $('btn-calc').addEventListener('click', () => $('modal-calc').classList.add('open'));

  // Palette toggle (mobile)
  $('palette-toggle-btn').addEventListener('click', openPalette);
  $('palette-close').addEventListener('click', closePalette);

  // Resume
  $('btn-resume').addEventListener('click', () => {
    const state = loadState();
    if (state) {
      config = state.config || {};
      resumeExam(state);
    }
  });
  $('btn-discard').addEventListener('click', () => {
    clearState();
    $('resume-banner').style.display = 'none';
    showToast('Saved test discarded');
  });

  // Result
  $('btn-new-test').addEventListener('click', () => {
    allQuestions = []; answers = {}; marked = {}; visited = {};
    showScreen('screen-dashboard');
  });
  $('btn-print').addEventListener('click', () => window.print());

  // Close modal on overlay click
  $$('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay && overlay.id !== 'modal-cheat') {
        overlay.classList.remove('open');
      }
    });
  });

  // Sheet URL – press Enter
  $('sheet-url').addEventListener('keydown', e => {
    if (e.key === 'Enter') $('btn-load-sheet').click();
  });
});
