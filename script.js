(() => {
  // ---- Data: subjects mapping per course & semester (subject names + codes) ----
  const data = {
    BBA: {
      1: [
        {code:'F010101T', name:'A.Business Economics, B.Basic Accounting'},
        {code:'F010102T', name:'A.Business Statistics, B.Principles of Management'},
        {code:'F010103T', name:'A.Business Ethics and Governance, B.Computer Applications'}
      ],
      2: [
        {code:'F010201T', name:'A.Organisational Behavior, B.Human Resource Development, Marketing Theory and Practices'},
        {code:'F010203T', name:'A.Business Mathematics, B.Advertising Management'}
      ],
      3: [
        {code:'F010301T', name:'A.Management & Cost Accounting, B.Business Law'},
        {code:'F010302T', name:'A.Production Management, B.Business Policy'},
        {code:'F010303T', name:'A.Business Communication, B.Business Environment'}
      ],
      4: [
        {code:'F010401T', name:'A.Supply Chain Management, B.Research Methodology'},
        {code:'F010402T', name:'A.Specialised Accounting, B.Consumer Behaviour'},
        {code:'F010403T', name:'A.Investment Analysis & Portfolio Management, B.Company Law'}
      ],
      5: [
        {code:'F010501T', name:'A.Income Tax, B.Marketing Communication'},
        {code:'F010502T', name:'A.Entrepreneurship and small business management, B.Sales management'},
        {code:'F010503T', name:'A.Industrial Relations & Labour Laws, B.Company Accounts'}
      ],
      6: [
        {code:'F010601T', name:'A.Project Management, B.Goods & Service Tax'},
        {code:'F010602T', name:'A.Auditing, B.International Trade'},
        {code:'F010603T', name:'A.Strategic Management, B.Training and Development'}
      ]
    },
    BCA: {
      1: [
        {code:'BCA-1001', name:'Computer Fundamental & Problem Solving Techniques'},
        {code:'BCA-1002', name:'C Programming'},
        {code:'BCA-1003', name:'Principle of Management'},
        {code:'BCA-1004', name:'Business Communication'},
        {code:'BCA-1005', name:'Mathematics – I'}
      ],
      2: [
        {code:'BCA-2001', name:'Object Oriented Programming Using C++'},
        {code:'BCA-2002', name:'Internet Technology and Web Design'},
        {code:'BCA-2003', name:'Organization Behavior'},
        {code:'BCA-2004', name:'Financial Accounting & Management'},
        {code:'BCA-2005', name:'Mathematics II'}
      ],
      3: [
        {code:'BCA-3001', name:'Python Programming'},
        {code:'BCA-3002', name:'Data Structure Using C & C++'},
        {code:'BCA-3003', name:'Operating System'},
        {code:'BCA-3004', name:'Digital Electronics & Computer Organization'},
        {code:'BCA-3005', name:'Elements of Statistics'}
      ],
      4: [
        {code:'BCA-4001', name:'Computer Graphics & Animation'},
        {code:'BCA-4002', name:'Database Management System'},
        {code:'BCA-4003', name:'Software Engineering'},
        {code:'BCA-4004', name:'Optimization Techniques'},
        {code:'BCA-4005', name:'Mathematics-III'}
      ],
      5: [
        {code:'BCA-5001', name:'Knowledge Management'},
        {code:'BCA-5002', name:'Java Programming and Dynamic Webpage Design'},
        {code:'BCA-5003', name:'Computer Network'},
        {code:'BCA-5004', name:'Numerical Methods'}
      ],
      6: [
        {code:'BCA-6001', name:'Information & Cyber Security'},
        {code:'BCA-6002', name:'Internet Of Things'},
        {code:'BCA-6003', name:'E-Commerce'},
        {code:'BCA-6004', name:'Data Science and Machine Learning'}
      ]
    }
  };

  // ---- DOM Elements ----
  const landing = document.getElementById('landing-page');
  const authModal = document.getElementById('auth-modal');
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');
  const btnLogin = document.getElementById('btn-login');
  const btnSignup = document.getElementById('btn-signup');
  const btnShowSignup = document.getElementById('show-signup');
  const btnBackToLogin = document.getElementById('back-to-login');
  const authClose = document.getElementById('auth-close');
  const ctaSignup = document.getElementById('cta-signup');
  const ctaExplore = document.getElementById('cta-explore');

  const mainApp = document.getElementById('main-app');
  const userWelcome = document.getElementById('user-welcome');
  const cards = document.querySelectorAll('.card.clickable');

  const viewDownload = document.getElementById('view-download');
  const viewUpload = document.getElementById('view-upload');
  const viewSubject = document.getElementById('view-subject');

  const notesCourse = document.getElementById('notes-course');
  const notesSem = document.getElementById('notes-sem');
  const notesSubmit = document.getElementById('notes-submit');
  const notesResults = document.getElementById('notes-results');

  const qpCourse = document.getElementById('qp-course');
  const qpSem = document.getElementById('qp-sem');
  const qpSubmit = document.getElementById('qp-submit');
  const qpResults = document.getElementById('qp-results');

  const subjectTitle = document.getElementById('subject-title');
  const subjectNotes = document.getElementById('subject-notes');

  const logoutBtn = document.getElementById('logout-btn');

  // ---- Helpers to show/hide pages ----
  function showLanding() {
    landing.classList.remove('hidden');
    mainApp.classList.add('hidden');
    landing.classList.add('active');
  }
  function showApp() {
    landing.classList.add('hidden');
    landing.classList.remove('active');
    mainApp.classList.remove('hidden');
    mainApp.classList.add('fade-in');
  }
  function hideAllViews() {
    [viewDownload, viewUpload, viewSubject].forEach(v => v.classList.add('hidden'));
  }

  // ---- Modal handlers ----
  function showModal(showSignup=false){
    authModal.setAttribute('aria-hidden','false');
    loginForm.classList.toggle('active', !showSignup);
    signupForm.classList.toggle('active', showSignup);
  }
  function hideModal(){ authModal.setAttribute('aria-hidden','true'); }

  btnLogin.addEventListener('click', ()=> showModal(false));
  btnSignup.addEventListener('click', ()=> showModal(true));
  btnShowSignup.addEventListener('click', ()=> showModal(true));
  btnBackToLogin.addEventListener('click', ()=> showModal(false));
  authClose.addEventListener('click', hideModal);
  ctaSignup.addEventListener('click', ()=> showModal(true));
  ctaExplore.addEventListener('click', ()=> window.scrollTo({top:window.innerHeight,behavior:'smooth'}));

  // ---- Mock login/signup ----
  loginForm.addEventListener('submit', (e)=> {
    e.preventDefault();
    const user = document.getElementById('login-username').value || 'Student';
    userWelcome.textContent = user;
    hideModal();
    showApp();
  });
  signupForm.addEventListener('submit', (e)=> {
    e.preventDefault();
    const fn = document.getElementById('first-name').value || 'Student';
    const ln = document.getElementById('last-name').value || '';
    userWelcome.textContent = fn + (ln?(' '+ln):'');
    hideModal();
    showApp();
  });

  // ---- Cards click to open Download / Upload ----
  cards.forEach(c => c.addEventListener('click', ()=> {
    const view = c.dataset.view;
    hideAllViews();
    if (view === 'download') {
      viewDownload.classList.remove('hidden');
      viewDownload.scrollIntoView({behavior:'smooth'});
    } else if (view === 'upload') {
      viewUpload.classList.remove('hidden');
      // populate subject list in upload form (all subjects combined)
      populateUploadSubjects();
    }
  }));

  // ---- Logout ----
  logoutBtn.addEventListener('click', ()=> {
    alert('You have been logged out.');
    // reset UI to landing
    showLanding();
    hideAllViews();
  });

  // ---- Notes: when user selects Course+Sem and clicks Submit ----
  notesSubmit.addEventListener('click', ()=> {
    const course = notesCourse.value;
    const sem = Number(notesSem.value);
    renderSubjectsList(course, sem, 'notes');
  });

  // ---- QP submit ----
  qpSubmit.addEventListener('click', ()=> {
    const course = qpCourse.value;
    const sem = Number(qpSem.value);
    renderSubjectsList(course, sem, 'qp');
  });

  // ---- Render subjects list for selected course & sem ----
  function renderSubjectsList(course, sem, mode) {
    const list = data[course] && data[course][sem];
    const container = (mode === 'notes') ? notesResults : qpResults;
    container.innerHTML = '';
    if (!list || list.length === 0) {
      container.innerHTML = `<p class="small">No subjects found for ${course} Semester ${sem}.</p>`;
      return;
    }

    // Build cards for subjects
    list.forEach((sub, idx) => {
      const card = document.createElement('div');
      card.className = 'subject-card';
      card.innerHTML = `
        <div>
          <strong>${sub.code}</strong>
          <div class="small">${sub.name}</div>
        </div>
        <div class="subject-actions">
          <button class="btn" data-course="${course}" data-sem="${sem}" data-idx="${idx}" data-mode="${mode}">Open</button>
        </div>
      `;
      container.appendChild(card);
    });

    // Wire open buttons
    container.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', (e)=> {
        const course = e.currentTarget.dataset.course;
        const sem = Number(e.currentTarget.dataset.sem);
        const idx = Number(e.currentTarget.dataset.idx);
        const mode = e.currentTarget.dataset.mode;
        openSubject(course, sem, idx, mode);
      });
    });
  }

  // ---- Open subject: show unit-wise pdfs (units 1..5) ----
  function openSubject(course, sem, idx, mode) {
    const sub = (data[course] && data[course][sem] && data[course][sem][idx]);
    if (!sub) return;
    // Title shows whether Notes or Question Papers
    const titlePrefix = (mode === 'notes') ? 'Subject Notes' : 'Question Papers';
    subjectTitle.textContent = `${titlePrefix} • ${course} Sem ${sem} • ${sub.code}`;
    subjectNotes.innerHTML = '';

    // For demo we show Unit 1..5 links (if course-sem has fewer subjects, still show up to 5)
    for (let u = 1; u <= 5; u++) {
      const li = document.createElement('li');
      // Using mock file link - replace with real URLs when available
      const fileName = `${sub.code}_Unit${u}.pdf`;
      li.innerHTML = `
        <div>
          <div style="font-weight:600">${sub.name} — Unit ${u}</div>
          <div class="small">${fileName}</div>
        </div>
        <div class="file-actions">
          <a class="btn" href="#" download="${fileName}">Download</a>
        </div>
      `;
      subjectNotes.appendChild(li);
    }

    // show subject view
    hideAllViews();
    viewSubject.classList.remove('hidden');
    viewSubject.scrollIntoView({behavior:'smooth'});
  }

  // ---- Back buttons from subject and download ----
  document.getElementById('subject-back').addEventListener('click', ()=> {
    // return to download selection
    hideAllViews();
    viewDownload.classList.remove('hidden');
  });
  document.getElementById('download-back').addEventListener('click', ()=> {
    hideAllViews();
  });

  // ---- Upload page helpers ----
  function populateUploadSubjects() {
    const select = document.getElementById('up-subject');
    select.innerHTML = '';
    // Flatten subjects (all course/sem subjects) for uploader convenience
    Object.keys(data).forEach(course => {
      Object.keys(data[course]).forEach(sem => {
        data[course][sem].forEach(s => {
          const opt = document.createElement('option');
          opt.value = `${course} | Sem ${sem} | ${s.code}`;
          opt.text = `${course} Sem ${sem} • ${s.code} — ${s.name}`;
          select.appendChild(opt);
        });
      });
    });
  }

  document.getElementById('upload-form').addEventListener('submit', (e)=> {
    e.preventDefault();
    alert('Upload simulated (demo). In production this will send file to server.');
    // clear
    document.getElementById('up-title').value = '';
    document.getElementById('up-file').value = '';
  });
  document.getElementById('upload-cancel').addEventListener('click', ()=> {
    hideAllViews();
    viewUpload.classList.add('hidden');
  });

  // ---- Topbar back (to landing) ----
  document.getElementById('app-back').addEventListener('click', ()=> {
    hideAllViews();
    showLanding();
  });

  document.getElementById('download-section'); // (unused here)

  // Ensure initial state: hide modal and app
  authModal.setAttribute('aria-hidden','true');

  // Expose showApp on successful login/signup is handled earlier (login form)
  // but also allow quick demo: if user clicks CTA-signup we open modal handled above.

  // When user clicks "Download" card from dashboard we already show viewDownload
  // If you want direct demo: openApp for quick preview:
  // showApp(); // <-- uncomment to auto-show app on page load for testing
})();
