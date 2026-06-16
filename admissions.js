/* ============================================================
   STAR COLLEGE — ADMISSIONS PAGE — admissions.js
   All interactive features: pure Vanilla JavaScript
   ============================================================ */

// ============================================================
// NAVBAR SCROLL
// ============================================================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  document.getElementById('backToTop').classList.toggle('hidden', window.scrollY < 400);
});

// ============================================================
// HAMBURGER MENU
// ============================================================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) navLinks.classList.remove('open');
});

// ============================================================
// TYPEWRITER EFFECT
// ============================================================
const typeTexts = ['Starts Here.', 'Begins Today.', 'Takes Off Now.'];
let typeIdx = 0, charIdx = 0, isDeleting = false;
const typeEl = document.getElementById('typewriter');
function type() {
  const current = typeTexts[typeIdx];
  if (!isDeleting) {
    typeEl.textContent = current.substring(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) { isDeleting = true; setTimeout(type, 2000); return; }
  } else {
    typeEl.textContent = current.substring(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) { isDeleting = false; typeIdx = (typeIdx + 1) % typeTexts.length; }
  }
  setTimeout(type, isDeleting ? 60 : 100);
}
type();

// ============================================================
// PARTICLE CANVAS
// ============================================================
(function () {
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  function resize() { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; }
  window.addEventListener('resize', resize); resize();
  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = -(Math.random() * 0.5 + 0.2);
      this.alpha = Math.random() * 0.6 + 0.2;
    }
    update() {
      this.x += this.speedX; this.y += this.speedY;
      this.alpha -= 0.002;
      if (this.y < 0 || this.alpha <= 0) this.reset();
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle = '#c9a84c';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
  for (let i = 0; i < 80; i++) particles.push(new Particle());
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }
  animate();
})();

// ============================================================
// COUNTDOWN TIMER
// ============================================================
(function () {
  const deadline = new Date('2026-07-31T23:59:59');
  const ids = { days: 'cd-days', hours: 'cd-hours', minutes: 'cd-minutes', seconds: 'cd-seconds' };
  function update() {
    const now = new Date();
    const diff = Math.max(0, deadline - now);
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    function pad(n) { return String(n).padStart(2, '0'); }
    document.getElementById(ids.days).textContent = pad(d);
    document.getElementById(ids.hours).textContent = pad(h);
    document.getElementById(ids.minutes).textContent = pad(m);
    document.getElementById(ids.seconds).textContent = pad(s);
  }
  update(); setInterval(update, 1000);
})();

// ============================================================
// SCROLL REVEAL (Intersection Observer)
// ============================================================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal-section, .why-card, .process-step, .course-card').forEach(el => {
  revealObserver.observe(el);
});

// ============================================================
// COURSE EXPLORER
// ============================================================
const courseData = [
  {
    id: 'cse', icon: 'fas fa-laptop-code', name: 'Computer Science Engineering',
    overview: 'A flagship program covering algorithms, OS, databases, networks, and modern software engineering.',
    skills: ['Data Structures', 'Machine Learning', 'Cloud Computing', 'Full Stack Dev', 'Cybersecurity'],
    careers: ['Software Engineer', 'Cloud Architect', 'DevOps Engineer', 'Product Manager'],
    scope: 'CSE graduates are among the highest demanded globally with roles in AI, cloud, and systems.',
    salary: '₹6 – ₹40 LPA',
    recruiters: ['Google', 'Microsoft', 'Amazon', 'TCS', 'Infosys', 'Zoho']
  },
  {
    id: 'aids', icon: 'fas fa-brain', name: 'Artificial Intelligence & Data Science',
    overview: 'Specialized program in ML, deep learning, NLP, computer vision, and big data analytics.',
    skills: ['Python', 'TensorFlow', 'Statistics', 'NLP', 'Data Visualization'],
    careers: ['Data Scientist', 'ML Engineer', 'AI Researcher', 'Business Analyst'],
    scope: 'AI & DS is the fastest growing field with over 97,000 open positions in India alone.',
    salary: '₹8 – ₹45 LPA',
    recruiters: ['Google DeepMind', 'Flipkart', 'Swiggy', 'NVIDIA', 'Fractal Analytics']
  },
  {
    id: 'it', icon: 'fas fa-network-wired', name: 'Information Technology',
    overview: 'IT management, networking, cybersecurity, ERP, and enterprise software systems.',
    skills: ['Networking', 'Cybersecurity', 'ERP', 'Cloud', 'Project Management'],
    careers: ['IT Consultant', 'Systems Analyst', 'Network Engineer', 'Security Analyst'],
    scope: 'IT professionals are the backbone of every digital enterprise worldwide.',
    salary: '₹5 – ₹32 LPA',
    recruiters: ['Wipro', 'Accenture', 'IBM', 'HCL', 'Capgemini']
  },
  {
    id: 'ece', icon: 'fas fa-microchip', name: 'Electronics & Communication Engg.',
    overview: 'VLSI design, embedded systems, signal processing, IoT, and wireless communication.',
    skills: ['VLSI', 'Embedded C', 'Signal Processing', '5G', 'PCB Design'],
    careers: ['VLSI Engineer', 'Embedded Developer', 'RF Engineer', 'IoT Architect'],
    scope: 'With 5G and IoT boom, ECE engineers are in massive demand across sectors.',
    salary: '₹5 – ₹28 LPA',
    recruiters: ['Intel', 'Qualcomm', 'BSNL', 'Texas Instruments', 'Samsung']
  },
  {
    id: 'eee', icon: 'fas fa-bolt', name: 'Electrical & Electronics Engineering',
    overview: 'Power systems, electric vehicles, automation, renewable energy, and control systems.',
    skills: ['Power Systems', 'PLC/SCADA', 'EV Technology', 'MATLAB', 'Smart Grid'],
    careers: ['Power Engineer', 'EV Engineer', 'Automation Engineer', 'Energy Analyst'],
    scope: 'India\'s energy transition to renewables and EVs creates massive EEE demand.',
    salary: '₹4.5 – ₹24 LPA',
    recruiters: ['BHEL', 'NTPC', 'Siemens', 'ABB', 'Tesla India']
  },
  {
    id: 'mech', icon: 'fas fa-gears', name: 'Mechanical Engineering',
    overview: 'Thermodynamics, manufacturing, CAD/CAM, robotics, and industrial automation.',
    skills: ['AutoCAD', 'SolidWorks', 'CNC Machining', 'Robotics', '3D Printing'],
    careers: ['Design Engineer', 'Production Engineer', 'Robotics Engineer', 'R&D Specialist'],
    scope: 'Mechanical engineers drive innovation in automotive, aerospace, and manufacturing.',
    salary: '₹4 – ₹22 LPA',
    recruiters: ['TATA Motors', 'L&T', 'HAL', 'Caterpillar', 'Bosch']
  },
  {
    id: 'civil', icon: 'fas fa-building-columns', name: 'Civil Engineering',
    overview: 'Structural design, urban planning, water resources, geotechnical, and smart infrastructure.',
    skills: ['AutoCAD Civil', 'STAAD Pro', 'GIS', 'BIM', 'Project Management'],
    careers: ['Structural Engineer', 'Urban Planner', 'Site Engineer', 'Project Manager'],
    scope: 'India\'s infrastructure boom and smart city missions drive civil engineering growth.',
    salary: '₹4 – ₹20 LPA',
    recruiters: ['L&T Construction', 'DLF', 'NHAI', 'Shapoorji', 'AECOM']
  }
];

const courseGrid = document.getElementById('courseGrid');
courseData.forEach((c, i) => {
  const card = document.createElement('div');
  card.className = 'course-card';
  card.style.transitionDelay = `${i * 0.07}s`;
  card.innerHTML = `
    <div class="course-header" onclick="toggleCourse(this)">
      <div class="course-header-left">
        <div class="course-icon"><i class="${c.icon}"></i></div>
        <h3>${c.name}</h3>
      </div>
      <i class="fas fa-chevron-down course-toggle"></i>
    </div>
    <div class="course-body">
      <div class="course-body-inner">
        <p style="font-size:0.88rem;color:var(--muted);margin-bottom:0.8rem">${c.overview}</p>
        <p style="font-size:0.75rem;color:var(--gold);font-family:var(--font-label);letter-spacing:.1em;margin-bottom:.4rem">SKILLS LEARNED</p>
        <div class="course-detail-row">${c.skills.map(s => `<span class="course-tag">${s}</span>`).join('')}</div>
        <p style="font-size:0.75rem;color:var(--gold);font-family:var(--font-label);letter-spacing:.1em;margin-top:.8rem;margin-bottom:.4rem">TOP RECRUITERS</p>
        <div class="course-detail-row">${c.recruiters.map(r => `<span class="course-tag">${r}</span>`).join('')}</div>
        <div class="course-meta">
          <div class="course-meta-item"><label>Career Paths</label><span>${c.careers.slice(0,2).join(', ')}</span></div>
          <div class="course-meta-item"><label>Avg. Salary Range</label><span>${c.salary}</span></div>
          <div class="course-meta-item" style="grid-column:1/-1"><label>Future Scope</label><span>${c.scope}</span></div>
        </div>
      </div>
    </div>`;
  courseGrid.appendChild(card);
  revealObserver.observe(card);
});
function toggleCourse(header) {
  const card = header.closest('.course-card');
  const isOpen = card.classList.contains('open');
  document.querySelectorAll('.course-card.open').forEach(c => c.classList.remove('open'));
  if (!isOpen) card.classList.add('open');
}

// ============================================================
// CAREER MATCH QUIZ
// ============================================================
const quizQuestions = [
  { q: 'Do you enjoy coding and programming?', opts: ['Yes, very much', 'Somewhat', 'Not really', 'Not at all'] },
  { q: 'Do you enjoy solving logical and mathematical problems?', opts: ['Yes, always', 'Often', 'Sometimes', 'Rarely'] },
  { q: 'Are you fascinated by electronics and circuits?', opts: ['Absolutely', 'Yes to some extent', 'A little', 'Not really'] },
  { q: 'Do you enjoy working with machines and manufacturing?', opts: ['Yes, love it', 'Sometimes', 'Not my thing', 'No'] },
  { q: 'Are you interested in infrastructure or construction projects?', opts: ['Yes, very interested', 'Somewhat', 'A little', 'Not at all'] }
];

const quizScores = { cse: 0, aids: 0, ece: 0, mech: 0, civil: 0 };
let quizStep = 0;
const answers = [];
const quizContainer = document.getElementById('quizContainer');
const quizProgressEl = document.getElementById('quizProgress');

function renderQuiz() {
  if (quizStep >= quizQuestions.length) { showQuizResult(); return; }
  const q = quizQuestions[quizStep];
  quizProgressEl.style.width = `${((quizStep) / quizQuestions.length) * 100}%`;
  quizContainer.innerHTML = `
    <p class="quiz-question">${quizStep + 1}. ${q.q}</p>
    <div class="quiz-options">${q.opts.map((o, i) => `<button class="quiz-option" onclick="selectOption(${i},'${o.replace(/'/g,"\\'")}',this)">${o}</button>`).join('')}</div>
    <div class="quiz-nav"><button class="btn-primary" id="quizNextBtn" onclick="quizNext()" style="display:none">Next →</button></div>`;
}

function selectOption(idx, text, btn) {
  document.querySelectorAll('.quiz-option').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  answers[quizStep] = idx;
  document.getElementById('quizNextBtn').style.display = 'inline-flex';
}

function quizNext() {
  if (answers[quizStep] === undefined) return;
  quizStep++;
  renderQuiz();
}

function showQuizResult() {
  // Score mapping: answer index 0=4pts, 1=3, 2=2, 3=1
  const w = answers.map(a => 4 - a);
  const results = [
    { name: 'Computer Science Engineering', score: w[0] * 2 + w[1] },
    { name: 'AI & Data Science', score: w[0] + w[1] * 2 },
    { name: 'Electronics & Communication Engg.', score: w[2] * 2 },
    { name: 'Mechanical Engineering', score: w[3] * 2 },
    { name: 'Civil Engineering', score: w[4] * 2 }
  ];
  results.sort((a, b) => b.score - a.score);
  const best = results[0];
  const confidence = Math.min(98, Math.round((best.score / (4 * 2)) * 100));
  quizProgressEl.style.width = '100%';
  quizContainer.innerHTML = `
    <div class="quiz-result">
      <p style="color:var(--muted);font-size:.85rem">RECOMMENDED FOR YOU</p>
      <div class="result-course">${best.name}</div>
      <p style="color:var(--muted);font-size:.88rem;margin-bottom:.3rem">Confidence Score: <strong style="color:var(--gold)">${confidence}%</strong></p>
      <div class="confidence-bar"><div class="confidence-fill" id="confFill"></div></div>
      <p class="career-path">Career Path: Software, Research, Innovation & Leadership</p>
      <div style="margin-top:1.5rem;display:flex;gap:.8rem;justify-content:center;flex-wrap:wrap">
        <a href="#courses" class="btn-primary">Explore This Course</a>
        <button class="btn-outline" onclick="quizStep=0;answers.length=0;renderQuiz()">Retake Quiz</button>
      </div>
    </div>`;
  setTimeout(() => { const f = document.getElementById('confFill'); if (f) f.style.width = confidence + '%'; }, 200);
}
renderQuiz();

// ============================================================
// SCHOLARSHIP CHECKER
// ============================================================
function checkScholarship() {
  const pct = parseFloat(document.getElementById('sc-percent').value);
  const sports = document.getElementById('sc-sports').value;
  const firstGen = document.getElementById('sc-firstgen').value;
  const res = document.getElementById('scholarResult');
  if (isNaN(pct) || pct < 0 || pct > 100) { res.innerHTML = '<p style="color:#ff8080">Please enter a valid percentage.</p>'; res.classList.remove('hidden', 'no-scholar'); return; }
  let type = '', amount = 0, benefits = '';
  if (pct >= 95) { type = 'Chancellor\'s Gold Scholarship'; amount = 100; benefits = 'Full Tuition Fee Waiver + Monthly Stipend ₹5,000'; }
  else if (pct >= 90) { type = 'Merit Excellence Scholarship'; amount = 75; benefits = '75% Tuition Fee Waiver + Free Hostel'; }
  else if (pct >= 85) { type = 'Academic Merit Scholarship'; amount = 50; benefits = '50% Tuition Fee Waiver'; }
  else if (pct >= 75) { type = 'Aspire Scholarship'; amount = 25; benefits = '25% Tuition Fee Waiver'; }
  if (sports === 'national') { amount = Math.min(100, amount + 30); type += ' + Sports Excellence Award'; benefits += ' + Sports Allowance ₹3,000/month'; }
  else if (sports === 'state') { amount = Math.min(100, amount + 15); }
  else if (sports === 'district') { amount = Math.min(100, amount + 5); }
  if (firstGen === 'yes') { amount = Math.min(100, amount + 10); benefits += ' + First Generation Grant'; }
  if (amount === 0) {
    res.className = 'result-card no-scholar';
    res.innerHTML = `<h4>Not Eligible</h4><p>Maintain above 75% in 12th to qualify for scholarships. Keep striving!</p>`;
  } else {
    res.className = 'result-card';
    res.innerHTML = `<h4>${type}</h4><div class="amount">${amount}% Waiver</div><p>${benefits}</p>`;
  }
  res.classList.remove('hidden');
}

// ============================================================
// FEE CALCULATOR
// ============================================================
const tuitionFees = { cse: 95000, aids: 95000, it: 90000, ece: 90000, eee: 85000, mech: 80000, civil: 75000 };
const hostelFees = { no: 0, ac: 70000, nonac: 45000 };
const transportFee = 18000;

function calculateFee() {
  const course = document.getElementById('fee-course').value;
  const hostel = document.getElementById('fee-hostel').value;
  const transport = document.getElementById('fee-transport').value;
  const tuition = tuitionFees[course];
  const hostelCost = hostelFees[hostel];
  const transCost = transport === 'yes' ? transportFee : 0;
  const total = tuition + hostelCost + transCost;
  const rows = [
    ['Tuition Fee', `₹${tuition.toLocaleString('en-IN')}`],
    hostelCost ? ['Hostel Fee (' + (hostel === 'ac' ? 'AC' : 'Non-AC') + ')', `₹${hostelCost.toLocaleString('en-IN')}`] : null,
    transCost ? ['Transport Fee', `₹${transCost.toLocaleString('en-IN')}`] : null
  ].filter(Boolean);
  document.getElementById('feeRows').innerHTML = rows.map(r => `<div class="fee-row"><span>${r[0]}</span><span>${r[1]}</span></div>`).join('');
  document.getElementById('feeTotal').textContent = `₹${total.toLocaleString('en-IN')}`;
  document.getElementById('feeResult').classList.remove('hidden');
}

// ============================================================
// MULTI-STEP APPLICATION FORM
// ============================================================
const formSteps = ['Personal Info', 'Academic Info', 'Course Selection', 'Documents', 'Review & Submit'];
let formStep = 0;
const formData = {};

const formBody = document.getElementById('formBody');
const formPrev = document.getElementById('formPrev');
const formNext = document.getElementById('formNext');
const formStepsHeader = document.getElementById('formStepsHeader');
const formProgressEl = document.getElementById('formProgress');

function renderFormSteps() {
  formStepsHeader.innerHTML = formSteps.map((s, i) => `<div class="form-step-pill ${i === formStep ? 'active' : i < formStep ? 'done' : ''}">${i < formStep ? '✓ ' : ''}${s}</div>`).join('');
  formProgressEl.style.width = `${((formStep) / (formSteps.length - 1)) * 100}%`;
  formPrev.style.visibility = formStep === 0 ? 'hidden' : 'visible';
  formNext.textContent = formStep === formSteps.length - 1 ? '✓ Submit Application' : 'Next →';
}

function renderFormBody() {
  renderFormSteps();
  let html = '<div class="form-step-content">';
  switch (formStep) {
    case 0:
      html += `<h3 class="form-step-title">Personal Information</h3>
        <div class="form-grid-2">
          <div class="form-group"><label>Full Name *</label><input type="text" id="f-name" value="${formData.name||''}" placeholder="Your full name" /></div>
          <div class="form-group"><label>Date of Birth *</label><input type="date" id="f-dob" value="${formData.dob||''}" /></div>
          <div class="form-group"><label>Gender *</label><select id="f-gender"><option ${formData.gender==='male'?'selected':''}>Male</option><option ${formData.gender==='female'?'selected':''}>Female</option><option ${formData.gender==='other'?'selected':''}>Other</option></select></div>
          <div class="form-group"><label>Phone Number *</label><input type="tel" id="f-phone" value="${formData.phone||''}" placeholder="+91 XXXXX XXXXX" /></div>
          <div class="form-group" style="grid-column:1/-1"><label>Email Address *</label><input type="email" id="f-email" value="${formData.email||''}" placeholder="you@email.com" /></div>
        </div>`;
      break;
    case 1:
      html += `<h3 class="form-step-title">Academic Information</h3>
        <div class="form-grid-2">
          <div class="form-group"><label>10th Percentage *</label><input type="number" id="f-10th" value="${formData.tenth||''}" min="0" max="100" placeholder="e.g. 88" /></div>
          <div class="form-group"><label>12th Percentage *</label><input type="number" id="f-12th" value="${formData.twelfth||''}" min="0" max="100" placeholder="e.g. 91" /></div>
          <div class="form-group" style="grid-column:1/-1"><label>School / College Name *</label><input type="text" id="f-school" value="${formData.school||''}" placeholder="Name of your institution" /></div>
        </div>`;
      break;
    case 2:
      html += `<h3 class="form-step-title">Course Selection</h3>
        <div class="form-group"><label>Preferred Course *</label><select id="f-course">
          ${courseData.map(c => `<option ${formData.course===c.name?'selected':''}>${c.name}</option>`).join('')}
        </select></div>
        <div class="form-grid-2">
          <div class="form-group"><label>Hostel Required?</label><select id="f-hostel"><option ${formData.hostel==='No'?'selected':''}>No</option><option ${formData.hostel==='AC Hostel'?'selected':''}>AC Hostel</option><option ${formData.hostel==='Non-AC Hostel'?'selected':''}>Non-AC Hostel</option></select></div>
          <div class="form-group"><label>Transport Required?</label><select id="f-transport"><option ${formData.transport==='No'?'selected':''}>No</option><option ${formData.transport==='Yes'?'selected':''}>Yes</option></select></div>
        </div>`;
      break;
    case 3:
      html += `<h3 class="form-step-title">Document Upload</h3>
        <div class="form-group">
          <label>Passport Photo</label>
          <label class="file-upload-area"><i class="fas fa-image"></i><span>Click to upload Photo (JPG/PNG)</span><input type="file" accept="image/*" style="display:none" /></label>
        </div>
        <div class="form-group">
          <label>Mark Sheets (10th & 12th)</label>
          <label class="file-upload-area"><i class="fas fa-file-pdf"></i><span>Click to upload Mark Sheets (PDF)</span><input type="file" accept=".pdf,image/*" multiple style="display:none" /></label>
        </div>
        <div class="form-group">
          <label>Additional Certificates (Optional)</label>
          <label class="file-upload-area"><i class="fas fa-folder-open"></i><span>Click to upload Certificates</span><input type="file" accept=".pdf,image/*" multiple style="display:none" /></label>
        </div>`;
      break;
    case 4:
      html += `<h3 class="form-step-title">Review & Submit</h3>
        <div class="review-block">
          <h4>PERSONAL INFORMATION</h4>
          <div class="review-row"><span>Name</span><span>${formData.name||'—'}</span></div>
          <div class="review-row"><span>DOB</span><span>${formData.dob||'—'}</span></div>
          <div class="review-row"><span>Phone</span><span>${formData.phone||'—'}</span></div>
          <div class="review-row"><span>Email</span><span>${formData.email||'—'}</span></div>
        </div>
        <div class="review-block">
          <h4>ACADEMIC INFORMATION</h4>
          <div class="review-row"><span>10th %</span><span>${formData.tenth||'—'}%</span></div>
          <div class="review-row"><span>12th %</span><span>${formData.twelfth||'—'}%</span></div>
          <div class="review-row"><span>Institution</span><span>${formData.school||'—'}</span></div>
        </div>
        <div class="review-block">
          <h4>COURSE SELECTION</h4>
          <div class="review-row"><span>Course</span><span>${formData.course||'—'}</span></div>
          <div class="review-row"><span>Hostel</span><span>${formData.hostel||'No'}</span></div>
          <div class="review-row"><span>Transport</span><span>${formData.transport||'No'}</span></div>
        </div>
        <p style="font-size:.82rem;color:var(--muted);margin-top:1rem">By submitting, you agree to STAR COLLEGE's Admission Terms & Privacy Policy.</p>`;
      break;
  }
  html += '</div>';
  formBody.innerHTML = html;
}

function saveFormData() {
  if (formStep === 0) {
    formData.name = document.getElementById('f-name')?.value;
    formData.dob = document.getElementById('f-dob')?.value;
    formData.gender = document.getElementById('f-gender')?.value;
    formData.phone = document.getElementById('f-phone')?.value;
    formData.email = document.getElementById('f-email')?.value;
  } else if (formStep === 1) {
    formData.tenth = document.getElementById('f-10th')?.value;
    formData.twelfth = document.getElementById('f-12th')?.value;
    formData.school = document.getElementById('f-school')?.value;
  } else if (formStep === 2) {
    formData.course = document.getElementById('f-course')?.value;
    formData.hostel = document.getElementById('f-hostel')?.value;
    formData.transport = document.getElementById('f-transport')?.value;
  }
}

function validateStep() {
  if (formStep === 0) {
    if (!document.getElementById('f-name')?.value.trim()) { alert('Please enter your full name.'); return false; }
    if (!document.getElementById('f-email')?.value.trim()) { alert('Please enter your email.'); return false; }
    if (!document.getElementById('f-phone')?.value.trim()) { alert('Please enter your phone number.'); return false; }
  }
  if (formStep === 1) {
    const t = document.getElementById('f-10th')?.value;
    const tw = document.getElementById('f-12th')?.value;
    if (!t || t < 0 || t > 100) { alert('Please enter a valid 10th percentage.'); return false; }
    if (!tw || tw < 0 || tw > 100) { alert('Please enter a valid 12th percentage.'); return false; }
  }
  return true;
}

function formNav(dir) {
  if (dir === 1) {
    if (!validateStep()) return;
    saveFormData();
    if (formStep === formSteps.length - 1) {
      formSubmit(); return;
    }
    formStep++;
  } else {
    formStep = Math.max(0, formStep - 1);
  }
  renderFormBody();
  window.scrollTo({ top: document.getElementById('apply-form').offsetTop - 100, behavior: 'smooth' });
}

function formSubmit() {
  const appId = 'SC2026' + String(Math.floor(Math.random() * 900) + 100);
  formBody.innerHTML = `<div class="form-step-content" style="text-align:center;padding:2rem 0">
    <div style="font-size:4rem;color:var(--gold);margin-bottom:1rem"><i class="fas fa-circle-check"></i></div>
    <h3 style="font-family:var(--font-display);font-size:2rem;color:var(--white);margin-bottom:.5rem">Application Submitted!</h3>
    <p style="color:var(--muted);margin-bottom:1rem">Your Application ID is:</p>
    <div style="font-family:var(--font-label);font-size:2rem;color:var(--gold);letter-spacing:.2em;background:rgba(201,168,76,.08);border:1px solid rgba(201,168,76,.25);border-radius:12px;padding:1rem 2rem;display:inline-block;margin-bottom:1.5rem">${appId}</div>
    <p style="color:var(--muted);font-size:.88rem">A confirmation email will be sent to <strong style="color:var(--gold-3)">${formData.email||'your email'}</strong>. Our team will contact you within 2 working days.</p>
  </div>`;
  formProgressEl.style.width = '100%';
  formStepsHeader.innerHTML = formSteps.map(s => `<div class="form-step-pill done">✓ ${s}</div>`).join('');
  document.getElementById('formNav').style.display = 'none';
}

renderFormBody();

// ============================================================
// ADMISSION STATUS CHECKER
// ============================================================
const demoStatuses = {
  SC2026001: { name: 'Arjun Kumar', course: 'CSE', status: 2 },
  SC2026002: { name: 'Priya Sharma', course: 'AI & DS', status: 3 },
  SC2026003: { name: 'Karthik Raj', course: 'IT', status: 1 },
  SC2026004: { name: 'Meena Devi', course: 'ECE', status: 0 },
};
const statusLabels = ['Application Received', 'Under Review', 'Approved', 'Pending Documents'];
const statusIcons = ['fa-envelope-open', 'fa-magnifying-glass', 'fa-circle-check', 'fa-file-circle-exclamation'];

function checkStatus() {
  const id = document.getElementById('statusId').value.trim().toUpperCase();
  const res = document.getElementById('statusResult');
  if (!id) { res.innerHTML = '<p style="color:#ff8080;margin-top:1rem">Please enter an Application ID.</p>'; res.classList.remove('hidden'); return; }
  const data = demoStatuses[id];
  if (!data) {
    res.innerHTML = `<p style="color:#ff8080;margin-top:1.5rem"><i class="fas fa-triangle-exclamation"></i> Application ID not found. Please check and try again. Demo IDs: SC2026001 – SC2026004</p>`;
    res.classList.remove('hidden'); return;
  }
  let stepsHtml = statusLabels.map((label, i) => {
    let cls = i < data.status ? 'completed' : i === data.status ? 'current' : '';
    let icon = i < data.status ? 'fa-check' : i === data.status ? statusIcons[i] : 'fa-circle';
    return `<div class="status-step"><div class="status-dot ${cls}"><i class="fas ${icon}"></i></div><span class="status-label ${cls==='current'?'current':''}">${label}</span></div>`;
  }).join('');
  res.innerHTML = `
    <div style="margin-top:1.5rem;padding:1.2rem;background:rgba(201,168,76,.05);border:1px solid rgba(201,168,76,.2);border-radius:12px;margin-bottom:1.2rem">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div><p style="font-size:.75rem;color:var(--gold);font-family:var(--font-label);letter-spacing:.1em">APPLICANT</p><p style="color:var(--white);font-family:var(--font-display);font-size:1.1rem">${data.name}</p></div>
        <div style="text-align:right"><p style="font-size:.75rem;color:var(--gold);font-family:var(--font-label);letter-spacing:.1em">COURSE</p><p style="color:var(--white)">${data.course}</p></div>
      </div>
    </div>
    <div class="status-timeline">${stepsHtml}</div>`;
  res.classList.remove('hidden');
}

// ============================================================
// BOOK A COUNSELLOR
// ============================================================
function bookCounsellor() {
  const name = document.getElementById('cs-name').value.trim();
  const phone = document.getElementById('cs-phone').value.trim();
  const date = document.getElementById('cs-date').value;
  const time = document.getElementById('cs-time').value;
  const course = document.getElementById('cs-course').value;
  if (!name || !phone || !date) { alert('Please fill in all required fields.'); return; }
  document.getElementById('popupMessage').textContent =
    `Hi ${name}, your counselling session for ${course} is booked on ${new Date(date).toLocaleDateString('en-IN',{dateStyle:'long'})} at ${time}. Our counsellor will call you at ${phone}.`;
  document.getElementById('counselPopup').classList.remove('hidden');
}
function closePopup() { document.getElementById('counselPopup').classList.add('hidden'); }

// ============================================================
// FAQ ACCORDION
// ============================================================
const faqs = [
  { q: 'How can I apply for admission?', a: 'You can apply online through our admissions page by clicking "Apply Now". Fill in the multi-step form with personal, academic, and course details. You will receive an Application ID upon submission.' },
  { q: 'What scholarships are available at STAR COLLEGE?', a: 'We offer Merit Scholarships (25%–100% tuition waiver based on 12th percentage), Sports Excellence Awards, First Generation scholarships, and need-based financial aid. Use the Scholarship Eligibility Checker on this page.' },
  { q: 'Is hostel accommodation available?', a: 'Yes, we provide both AC and Non-AC hostel facilities for boys and girls separately, with 24×7 security, mess, laundry, Wi-Fi, and medical facilities.' },
  { q: 'What is the placement record at STAR COLLEGE?', a: 'STAR COLLEGE maintains a 98% placement rate with 500+ recruiters including Google, Microsoft, Amazon, TCS, Infosys, and many more. Average package is ₹7.2 LPA with highest package of ₹42 LPA.' },
  { q: 'What documents are required for admission?', a: '10th Mark Sheet, 12th Mark Sheet, Transfer Certificate, Community Certificate, Passport Size Photos (4), Aadhaar Card copy, and Migration Certificate (if applicable).' }
];
const faqList = document.getElementById('faqList');
faqs.forEach((f, i) => {
  const item = document.createElement('div');
  item.className = 'faq-item';
  item.innerHTML = `<div class="faq-q" onclick="toggleFaq(this)"><span>${f.q}</span><i class="fas fa-plus"></i></div><div class="faq-a"><div class="faq-a-inner">${f.a}</div></div>`;
  faqList.appendChild(item);
});
function toggleFaq(el) {
  const item = el.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// ============================================================
// TESTIMONIAL SLIDER
// ============================================================
let slideIdx = 0;
const track = document.getElementById('testimonialTrack');
const cards = track ? track.querySelectorAll('.testimonial-card') : [];
const dotsContainer = document.getElementById('sliderDots');

if (cards.length) {
  cards.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goSlide(i);
    dotsContainer.appendChild(dot);
  });
}

function goSlide(idx) {
  slideIdx = (idx + cards.length) % cards.length;
  if (track) track.style.transform = `translateX(-${slideIdx * 100}%)`;
  document.querySelectorAll('.slider-dot').forEach((d, i) => d.classList.toggle('active', i === slideIdx));
}
function sliderNav(dir) { goSlide(slideIdx + dir); }
setInterval(() => sliderNav(1), 5000);

// ============================================================
// CHATBOT
// ============================================================
const chatResponses = {
  'admission process': 'Our admission process: 1) Register online 2) Select course 3) Upload documents 4) Verification 5) Pay fees 6) Get confirmation! Use Application ID to track status. Apply Now at the top of this page.',
  'fees': 'Tuition fees range from ₹75,000–₹95,000/year depending on the course. Hostel: ₹45,000 (Non-AC) or ₹70,000 (AC)/year. Transport: ₹18,000/year. Use the Fee Calculator on this page for exact figures.',
  'hostel': 'Yes! STAR COLLEGE offers AC and Non-AC hostels separately for boys and girls. Facilities include 24×7 security, Wi-Fi, mess, laundry, gym, and an in-campus medical centre.',
  'scholarships': 'We offer scholarships based on 12th percentage: ≥75% → 25% waiver, ≥85% → 50%, ≥90% → 75%, ≥95% → 100% waiver. Sports and First Generation students get additional benefits. Check the Scholarship Eligibility Checker!',
  'placements': '98% placement rate | 500+ recruiters | Avg Package ₹7.2 LPA | Highest ₹42 LPA. Companies: Google, Microsoft, Amazon, Wipro, TCS, and more. Dedicated placement training program from semester 5.',
};

function toggleChatbot() {
  const win = document.getElementById('chatbotWindow');
  win.classList.toggle('hidden');
  document.querySelector('.chat-badge').style.display = 'none';
}

function chatAsk(topic) {
  addChat(topic, 'user');
  const key = topic.toLowerCase();
  const answer = chatResponses[key] || 'I can help with Admission Process, Fees, Hostel, Scholarships, and Placements. Please select a topic or call us at +91 98765 43210.';
  setTimeout(() => addChat(answer, 'bot'), 600);
  document.getElementById('chatQuickReplies')?.remove();
}

function chatSend() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;
  input.value = '';
  addChat(msg, 'user');
  const lower = msg.toLowerCase();
  let answer = 'I\'m here to help! Ask me about Admission Process, Fees, Hostel, Scholarships, or Placements.';
  for (const [key, val] of Object.entries(chatResponses)) {
    if (lower.includes(key.split(' ')[0])) { answer = val; break; }
  }
  setTimeout(() => addChat(answer, 'bot'), 700);
}

function addChat(text, type) {
  const msgs = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `chat-msg ${type}`;
  div.textContent = text;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

// ============================================================
// SCROLL REVEAL FOR STAGGERED CARDS
// ============================================================
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      cardObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.why-card, .parent-card, .transport-card').forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.07}s`;
  cardObserver.observe(el);
});
document.querySelectorAll('.process-step').forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.12}s`;
  cardObserver.observe(el);
});

// ============================================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      navLinks.classList.remove('open');
    }
  });
});