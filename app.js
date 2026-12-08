// Lógica principal del Portal de Guías de Examen — Profe Kenneth
(function () {
  const STORAGE_KEY = 'portal_guias_kenneth_v1';

  const state = {
    studentName: '',
    currentSchoolId: null,
    coins: 0,
    isAdmin: false,
    adminShowAnswers: true,
    adminActiveSubjectId: 'esp2',
    novaHidden: false,
    nova: {
      color: 'azul',
      owned: [],
      equipped: {
        cabeza: null,
        cara: null,
        cuello: null,
        camiseta: null,
        extra: null,
        pies: null
      }
    },
    activeQuiz: null,
    activeShopCategory: 'color',
    previousViewBeforeShop: 'view-dashboard'
  };

  function saveState() {
    try {
      const payload = {
        studentName: state.studentName,
        currentSchoolId: state.currentSchoolId,
        coins: state.coins,
        nova: state.nova
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {
      // Ignorar si localStorage no está disponible
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.studentName) state.studentName = parsed.studentName;
      if (typeof parsed.coins === 'number') state.coins = parsed.coins;
      if (parsed.nova) {
        state.nova.color = parsed.nova.color || 'azul';
        state.nova.owned = Array.isArray(parsed.nova.owned) ? parsed.nova.owned : [];
        state.nova.equipped = Object.assign(
          { cabeza: null, cara: null, cuello: null, camiseta: null, extra: null, pies: null },
          parsed.nova.equipped || {}
        );
      }
    } catch (_) {
      // Ignorar errores de lectura
    }
  }

  // Helpers DOM
  const $ = (id) => document.getElementById(id);

  function showView(viewId) {
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const target = $(viewId);
    if (target) target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    updateTopbar();
    renderAllNovaAvatars();
    applyNovaVisibility();
  }

  function updateStudentNameSpans() {
    const label = state.studentName || 'Alumno';
    document.querySelectorAll('.student-name-span').forEach((el) => {
      el.textContent = label;
    });
  }

  function updateCoinsUI(animate) {
    if (state.isAdmin) {
      $('coin-count').textContent = '∞';
      $('shop-coin-count').textContent = '∞';
      $('coin-label-top').textContent = 'ilimitadas';
      $('shop-coin-label').textContent = 'monedas ilimitadas (Modo Profe)';
    } else {
      $('coin-count').textContent = state.coins;
      $('shop-coin-count').textContent = state.coins;
      $('coin-label-top').textContent = 'monedas';
      $('shop-coin-label').textContent = 'monedas disponibles';
    }
    if (animate) {
      const pill = $('coin-pill');
      pill.classList.remove('pulse');
      void pill.offsetWidth;
      pill.classList.add('pulse');
    }
  }

  function applySchoolTheme(school) {
    if (school && school.theme) {
      document.body.setAttribute('data-theme', school.theme);
    } else {
      document.body.removeAttribute('data-theme');
    }
  }

  function updateTopbar() {
    const isNameView = $('view-name').classList.contains('active');
    const school = state.currentSchoolId ? window.SCHOOLS_DATA[state.currentSchoolId] : null;
    applySchoolTheme(school);

    const badge = $('topbar-brand-badge');
    const brandTitle = $('topbar-brand-title');
    if (school && school.logo) {
      badge.classList.add('has-logo');
      badge.innerHTML = `<img src="${school.logo}" alt="${school.shortName}" />`;
      brandTitle.textContent = school.shortName;
    } else {
      badge.classList.remove('has-logo');
      badge.textContent = 'PK';
      brandTitle.textContent = 'Portal Profe Kenneth';
    }

    if (state.isAdmin) {
      $('topbar-subtitle').textContent = school
        ? `👑 Profe Kenneth · ${school.shortName}`
        : '👑 Profe Kenneth · Administrador';
    } else if (isNameView || !state.studentName) {
      $('topbar-subtitle').textContent = 'Portal de Guías de Examen';
    } else {
      $('topbar-subtitle').textContent = school
        ? `${state.studentName} · Portal Profe Kenneth`
        : `Alumno: ${state.studentName}`;
    }

    const inSchool = Boolean(school);
    $('btn-nova-intro').classList.toggle('hidden', isNameView && !state.isAdmin);
    $('btn-switch-user').classList.toggle('hidden', isNameView && !state.isAdmin);
    $('btn-open-shop').classList.toggle('hidden', !inSchool && !state.isAdmin);
    $('coin-pill').classList.toggle('hidden', !inSchool && !state.isAdmin);

    const adminBtn = $('btn-admin-portal');
    adminBtn.classList.toggle('active-admin', state.isAdmin);
    adminBtn.textContent = state.isAdmin
      ? '👑 Portal del Administrador (Profe · ∞)'
      : '🛠️ Portal del Administrador';

    updateCoinsUI(false);
  }

  function renderAllNovaAvatars() {
    const svg = window.renderNovaSVG(state.nova);
    ['welcome-nova-avatar', 'dash-nova-avatar', 'summary-nova-avatar', 'shop-nova-avatar', 'modal-nova-avatar'].forEach((id) => {
      const el = $(id);
      if (el) el.innerHTML = svg;
    });
  }

  // ==========================================
  // 1. IDENTIFICACIÓN Y SELECCIÓN DE SECCIÓN
  // ==========================================
  $('form-name').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = $('input-student-name').value.trim();
    if (!val) {
      $('name-error').classList.remove('hidden');
      return;
    }
    $('name-error').classList.add('hidden');
    state.studentName = val;
    saveState();
    updateStudentNameSpans();
    showView('view-sections');
  });

  $('btn-back-to-name').addEventListener('click', () => {
    $('input-student-name').value = state.studentName;
    showView('view-name');
  });

  $('btn-switch-user').addEventListener('click', () => {
    state.currentSchoolId = null;
    state.activeQuiz = null;
    $('input-student-name').value = state.studentName;
    showView('view-sections');
  });

  $('btn-home').addEventListener('click', () => {
    if (!state.studentName) {
      showView('view-name');
    } else if (state.currentSchoolId) {
      renderDashboard();
      showView('view-dashboard');
    } else {
      showView('view-sections');
    }
  });

  // Modal de contraseña para cada sección
  let pendingSchoolId = null;

  document.querySelectorAll('.btn-select-school').forEach((btn) => {
    btn.addEventListener('click', () => {
      const schoolId = btn.dataset.school;
      const school = window.SCHOOLS_DATA[schoolId];
      if (!school) return;

      // En Modo Administrador no se pide contraseña para ninguna sección
      if (state.isAdmin) {
        state.currentSchoolId = school.id;
        saveState();
        renderDashboard();
        showView('view-dashboard');
        return;
      }

      pendingSchoolId = schoolId;
      const pwVisual = $('pw-modal-visual');
      if (school.logo) {
        pwVisual.className = 'pw-logo-wrap';
        pwVisual.innerHTML = `<img src="${school.logo}" alt="${school.shortName}" />`;
      } else {
        pwVisual.className = 'modal-icon';
        pwVisual.textContent = '🔐';
      }
      $('pw-modal-title').textContent = school.name;
      $('pw-modal-desc').textContent = `Hola ${state.studentName}, ingresa la contraseña de esta sección para continuar.`;
      $('input-password').value = '';
      $('pw-error').classList.add('hidden');
      $('modal-password').classList.remove('hidden');
      setTimeout(() => $('input-password').focus(), 50);
    });
  });

  function closePasswordModal() {
    $('modal-password').classList.add('hidden');
    pendingSchoolId = null;
  }

  $('btn-close-pw-modal').addEventListener('click', closePasswordModal);
  $('btn-cancel-pw').addEventListener('click', closePasswordModal);

  $('form-password').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!pendingSchoolId) return;
    const school = window.SCHOOLS_DATA[pendingSchoolId];
    const entered = $('input-password').value.trim();

    if (entered === school.password) {
      state.currentSchoolId = school.id;
      saveState();
      closePasswordModal();
      renderDashboard();
      showView('view-dashboard');
    } else {
      $('pw-error').classList.remove('hidden');
      $('input-password').select();
    }
  });

  // ==========================================
  // 2. PRESENTACIÓN DE NOVA
  // ==========================================
  function openNovaIntro() {
    const name = state.studentName ? `, ${state.studentName}` : '';
    $('nova-intro-message').textContent =
      `¡Hola${name}! Soy Nova, el asistente virtual del maestro Kenneth y estoy aquí para ayudarte a prepararte para tus exámenes. Por cada pregunta que contestes bien te daré 10 monedas para comprarme ropa en la Tiendita, y al terminar cada guía te diré exactamente qué temas debes repasar para sacar un 10.`;
    renderAllNovaAvatars();
    $('modal-nova-intro').classList.remove('hidden');
  }

  function closeNovaIntro() {
    $('modal-nova-intro').classList.add('hidden');
  }

  $('btn-welcome-nova').addEventListener('click', openNovaIntro);
  $('btn-nova-intro').addEventListener('click', openNovaIntro);
  $('btn-dash-nova').addEventListener('click', openNovaIntro);
  $('btn-shop-nova-intro').addEventListener('click', openNovaIntro);
  $('btn-close-nova-modal').addEventListener('click', closeNovaIntro);
  $('btn-ok-nova-modal').addEventListener('click', closeNovaIntro);

  // ==========================================
  // 3. DASHBOARD DE MATERIAS
  // ==========================================
  function renderDashboard() {
    const school = window.SCHOOLS_DATA[state.currentSchoolId];
    if (!school) return;

    const dashLogo = $('dash-school-logo');
    if (school.logo) {
      dashLogo.classList.remove('hidden');
      dashLogo.innerHTML = `<img src="${school.logo}" alt="${school.shortName}" />`;
    } else {
      dashLogo.classList.add('hidden');
      dashLogo.innerHTML = '';
    }

    $('dash-school-tag').textContent = school.name;
    $('dash-title').textContent = `¡Bienvenido, ${state.studentName}!`;
    $('dash-desc').textContent = school.description;
    $('dash-nova-mood').textContent =
      state.coins >= 50
        ? `¡Tienes ${state.coins} monedas para mi ropa!`
        : '¡Resuelve una guía para ganar monedas!';

    const grid = $('subjects-grid');
    grid.innerHTML = '';

    if (school.status === 'empty' || school.subjects.length === 0) {
      const card = document.createElement('div');
      card.className = 'card empty-section-card';
      card.innerHTML = `
        <div class="school-icon bg-amber" style="margin:0 auto 0.75rem;">🛠️</div>
        <h3>${school.emptyTitle}</h3>
        <p class="muted" style="max-width:560px;margin:0.5rem auto 1.25rem;">${school.emptyMessage}</p>
        <button type="button" class="btn btn-primary" id="btn-empty-go-shop">🛍️ Visitar la Tiendita de Nova</button>
      `;
      grid.appendChild(card);
      $('btn-empty-go-shop').addEventListener('click', () => openShop('view-dashboard'));
      return;
    }

    school.subjects.forEach((subj) => {
      const card = document.createElement('article');
      card.className = 'card subject-card';

      const statusBadge = subj.ready
        ? `<span class="status-badge badge-ready">15 reactivos interactivos</span>`
        : `<span class="status-badge badge-info">Próximamente</span>`;

      card.innerHTML = `
        <div class="subject-top">
          <div class="subject-icon">${subj.icon}</div>
          ${statusBadge}
        </div>
        <h3>${subj.name}</h3>
        <div class="subject-meta">
          <span>📚 ${subj.grade}</span>
          ${subj.ready ? '<span>🪙 Hasta 150 monedas</span>' : '<span>🔬 Formato Ciencias</span>'}
        </div>
        <p class="muted">${subj.summary}</p>
        <div style="margin-top:auto;">
          ${
            subj.ready
              ? `<button type="button" class="btn btn-primary" data-subj="${subj.id}">Comenzar guía interactiva →</button>`
              : `<button type="button" class="btn btn-ghost" disabled style="opacity:0.75;cursor:not-allowed;">En espera de reactivos del Profe Kenneth</button>`
          }
        </div>
      `;

      const startBtn = card.querySelector('[data-subj]');
      if (startBtn) {
        startBtn.addEventListener('click', () => startQuiz(subj));
      }
      grid.appendChild(card);
    });
  }

  $('btn-dash-change-school').addEventListener('click', () => {
    state.currentSchoolId = null;
    showView('view-sections');
  });

  $('btn-dash-shop').addEventListener('click', () => openShop('view-dashboard'));
  $('btn-open-shop').addEventListener('click', () => {
    const active = document.querySelector('.view.active');
    openShop(active ? active.id : 'view-dashboard');
  });

  // ==========================================
  // 4. GUÍA DE EXAMEN INTERACTIVA
  // ==========================================
  function startQuiz(subject) {
    state.activeQuiz = {
      subject: subject,
      index: 0,
      hits: 0,
      coinsEarnedHere: 0,
      answered: false,
      mistakes: []
    };

    $('quiz-subject-badge').textContent = subject.name;
    $('quiz-title').textContent = subject.title;
    $('reading-title').textContent = subject.readingTitle;
    $('reading-content').innerHTML = subject.readingParagraphs.map((p) => `<p>${p}</p>`).join('');
    $('reading-body').classList.remove('hidden');

    $('question-card').classList.remove('hidden');
    $('quiz-summary').classList.add('hidden');

    showView('view-quiz');
    renderCurrentQuestion();
  }

  $('btn-toggle-reading').addEventListener('click', () => {
    $('reading-body').classList.toggle('hidden');
  });

  $('btn-exit-quiz').addEventListener('click', () => {
    state.activeQuiz = null;
    renderDashboard();
    showView('view-dashboard');
  });

  function renderCurrentQuestion() {
    const quiz = state.activeQuiz;
    const total = quiz.subject.questions.length;
    const q = quiz.subject.questions[quiz.index];

    quiz.answered = false;
    $('quiz-progress-text').textContent = `${quiz.index + 1} / ${total}`;
    $('quiz-hits-text').textContent = quiz.hits;
    $('quiz-coins-text').textContent = `+${quiz.coinsEarnedHere} 🪙`;
    $('quiz-progress-bar').style.width = `${((quiz.index) / total) * 100}%`;

    $('q-section-tag').textContent = q.section;
    $('q-text').textContent = q.text;

    const optionsWrap = $('q-options');
    optionsWrap.innerHTML = '';

    q.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isHinted = state.isAdmin && state.adminShowAnswers && opt.key === q.correct;
      btn.className = `option-btn${isHinted ? ' admin-hint-correct' : ''}`;
      btn.dataset.key = opt.key;
      btn.innerHTML = `
        <span class="option-letter">${opt.key}</span>
        <span>${opt.text}</span>
        ${isHinted ? '<span class="admin-profe-badge">✔ Respuesta Profe</span>' : ''}
      `;
      btn.addEventListener('click', () => handleAnswer(opt.key));
      optionsWrap.appendChild(btn);
    });

    // Respuesta sugerida para preguntas abiertas (11-15)
    const sugBox = $('suggested-answer-box');
    const sugContent = $('suggested-content');
    sugContent.classList.add('hidden');
    if (q.isOpenQuestion && q.suggestedAnswer) {
      sugBox.classList.remove('hidden');
      $('suggested-text').textContent = q.suggestedAnswer;
      $('btn-toggle-suggested').textContent = '💡 Ver "Respuesta sugerida" para escribir en tu examen';
    } else {
      sugBox.classList.add('hidden');
    }

    $('q-feedback').classList.add('hidden');
    $('q-feedback').classList.remove('is-correct', 'is-wrong');
    $('btn-next-question').classList.add('hidden');
  }

  $('btn-toggle-suggested').addEventListener('click', () => {
    const content = $('suggested-content');
    const hidden = content.classList.toggle('hidden');
    $('btn-toggle-suggested').textContent = hidden
      ? '💡 Ver "Respuesta sugerida" para escribir en tu examen'
      : '🔽 Ocultar "Respuesta sugerida"';
  });

  function handleAnswer(selectedKey) {
    const quiz = state.activeQuiz;
    if (!quiz || quiz.answered) return;
    quiz.answered = true;

    const q = quiz.subject.questions[quiz.index];
    const isCorrect = selectedKey === q.correct;
    const correctOpt = q.options.find((o) => o.key === q.correct);

    document.querySelectorAll('#q-options .option-btn').forEach((btn) => {
      btn.disabled = true;
      const key = btn.dataset.key;
      if (key === q.correct) btn.classList.add('correct');
      if (key === selectedKey && !isCorrect) btn.classList.add('wrong');
    });

    const feedback = $('q-feedback');
    const fbTitle = $('feedback-title');
    const fbDetail = $('feedback-detail');
    const fbCorrect = $('feedback-correct-answer');

    feedback.classList.remove('hidden', 'is-correct', 'is-wrong');

    if (isCorrect) {
      quiz.hits += 1;
      quiz.coinsEarnedHere += 10;
      state.coins += 10;
      saveState();
      updateCoinsUI(true);

      feedback.classList.add('is-correct');
      fbTitle.textContent = `✅ ¡Correcto, ${state.studentName}! Ganaste +10 monedas 🪙`;
      fbDetail.textContent = q.explanation;
      fbCorrect.classList.add('hidden');
    } else {
      quiz.mistakes.push({
        number: q.id,
        topic: q.topic,
        correctText: `${correctOpt.key.toUpperCase()}) ${correctOpt.text}`
      });

      feedback.classList.add('is-wrong');
      fbTitle.textContent = '❌ Respuesta incorrecta';
      fbDetail.textContent = q.explanation;
      fbCorrect.textContent = `✔ La respuesta correcta es: ${correctOpt.key.toUpperCase()}) ${correctOpt.text}`;
      fbCorrect.classList.remove('hidden');
    }

    $('quiz-hits-text').textContent = quiz.hits;
    $('quiz-coins-text').textContent = `+${quiz.coinsEarnedHere} 🪙`;
    $('quiz-progress-bar').style.width = `${((quiz.index + 1) / quiz.subject.questions.length) * 100}%`;

    const nextBtn = $('btn-next-question');
    nextBtn.textContent =
      quiz.index + 1 < quiz.subject.questions.length
        ? 'Siguiente pregunta →'
        : 'Ver resultados y consejos de Nova →';
    nextBtn.classList.remove('hidden');
  }

  $('btn-next-question').addEventListener('click', () => {
    const quiz = state.activeQuiz;
    if (!quiz) return;
    if (quiz.index + 1 < quiz.subject.questions.length) {
      quiz.index += 1;
      renderCurrentQuestion();
    } else {
      showQuizSummary();
    }
  });

  function showQuizSummary() {
    const quiz = state.activeQuiz;
    const total = quiz.subject.questions.length;
    const points = Math.round((quiz.hits / total) * 100);

    $('question-card').classList.add('hidden');
    $('quiz-summary').classList.remove('hidden');

    $('summary-score-num').textContent = `${quiz.hits}/${total}`;
    $('summary-points-num').textContent = `${points} / 100 pts`;
    $('summary-coins-earned').textContent = quiz.coinsEarnedHere;

    if (quiz.hits === total) {
      $('summary-headline').textContent = '¡Puntuación perfecta! Estás súper preparado para sacar un 10.';
    } else if (quiz.hits >= 11) {
      $('summary-headline').textContent = '¡Muy buen trabajo! Con un pequeño repaso asegurarás el 10.';
    } else {
      $('summary-headline').textContent = '¡Buen intento! Revisa los consejos de Nova y vuelve a intentarlo.';
    }

    // Consejo de Nova según errores
    const mistakesList = $('nova-mistakes-list');
    mistakesList.innerHTML = '';

    if (quiz.mistakes.length === 0) {
      $('nova-advice-intro').textContent =
        `¡Increíble, ${state.studentName}! No fallaste ni una sola pregunta en ${quiz.subject.name}. Sigue repasando las "Respuestas sugeridas" para redactar excelente en tu examen escrito.`;
    } else {
      $('nova-advice-intro').textContent =
        `${state.studentName}, te recomiendo repasar especialmente estos ${quiz.mistakes.length} tema(s) donde tuviste error para llegar al 10:`;
      quiz.mistakes.forEach((m) => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>Reactivo ${m.number} (${m.topic}):</strong> Repasa este tema. Recuerda que la respuesta correcta era <em>${m.correctText}</em>.`;
        mistakesList.appendChild(li);
      });
    }

    // Tips para sacar 10
    const tipsList = $('summary-tips-list');
    tipsList.innerHTML = '';
    quiz.subject.tipsForTen.forEach((tip) => {
      const li = document.createElement('li');
      li.textContent = tip;
      tipsList.appendChild(li);
    });

    renderAllNovaAvatars();
  }

  $('btn-retry-quiz').addEventListener('click', () => {
    if (state.activeQuiz) {
      startQuiz(state.activeQuiz.subject);
    }
  });

  $('btn-summary-back').addEventListener('click', () => {
    state.activeQuiz = null;
    renderDashboard();
    showView('view-dashboard');
  });

  $('btn-summary-shop').addEventListener('click', () => {
    openShop('view-quiz');
  });

  // ==========================================
  // 5. TIENDITA DE NOVA
  // ==========================================
  function openShop(returnViewId) {
    state.previousViewBeforeShop = returnViewId || 'view-dashboard';
    renderShop();
    showView('view-shop');
  }

  $('btn-exit-shop').addEventListener('click', () => {
    if (state.previousViewBeforeShop === 'view-quiz' && state.activeQuiz) {
      showView('view-quiz');
    } else if (state.currentSchoolId) {
      renderDashboard();
      showView('view-dashboard');
    } else if (state.studentName) {
      showView('view-sections');
    } else {
      showView('view-name');
    }
  });

  $('btn-reset-outfit').addEventListener('click', () => {
    state.nova.equipped = {
      cabeza: null,
      cara: null,
      cuello: null,
      camiseta: null,
      extra: null,
      pies: null
    };
    saveState();
    $('shop-nova-bubble').textContent = '¡Listo! Volví a mi diseño base original.';
    renderShop();
    renderAllNovaAvatars();
  });

  function renderShop() {
    updateCoinsUI(false);

    // Tabs
    const tabsEl = $('shop-tabs');
    tabsEl.innerHTML = '';
    window.SHOP_CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `tab-btn ${state.activeShopCategory === cat.id ? 'active' : ''}`;
      btn.textContent = cat.label;
      btn.addEventListener('click', () => {
        state.activeShopCategory = cat.id;
        renderShop();
      });
      tabsEl.appendChild(btn);
    });

    // Etiquetas de prendas equipadas
    const eqTags = $('equipped-tags');
    eqTags.innerHTML = '';
    const colorObj = window.NOVA_COLORS[state.nova.color];
    const cTag = document.createElement('span');
    cTag.className = 'eq-tag';
    cTag.textContent = `Color: ${colorObj.name}`;
    eqTags.appendChild(cTag);

    Object.entries(state.nova.equipped).forEach(([slot, itemId]) => {
      if (!itemId) return;
      const item = window.SHOP_ITEMS.find((i) => i.id === itemId);
      if (item) {
        const tag = document.createElement('span');
        tag.className = 'eq-tag';
        tag.textContent = item.name;
        eqTags.appendChild(tag);
      }
    });

    // Grid de artículos
    const grid = $('shop-items-grid');
    grid.innerHTML = '';

    if (state.activeShopCategory === 'color') {
      Object.values(window.NOVA_COLORS).forEach((col) => {
        const isSelected = state.nova.color === col.id;
        const card = document.createElement('div');
        card.className = `shop-item ${isSelected ? 'equipped' : ''}`;
        card.innerHTML = `
          <div class="item-thumb">
            <div class="color-swatch" style="background:${col.swatch};"></div>
          </div>
          <div class="item-name">${col.name}</div>
          <div class="item-desc">${col.desc}</div>
          <span class="item-price free">GRATIS</span>
          <button type="button" class="btn ${isSelected ? 'btn-outline' : 'btn-primary'}" style="width:100%;">
            ${isSelected ? '✔ Color actual' : 'Elegir color'}
          </button>
        `;
        card.querySelector('button').addEventListener('click', () => {
          state.nova.color = col.id;
          saveState();
          $('shop-nova-bubble').textContent = `¡Genial! Ahora soy Nova color ${col.name}.`;
          renderShop();
          renderAllNovaAvatars();
        });
        grid.appendChild(card);
      });
      return;
    }

    const items = window.SHOP_ITEMS.filter((i) => i.category === state.activeShopCategory);
    items.forEach((item) => {
      const owned = state.nova.owned.includes(item.id);
      const equipped = state.nova.equipped[item.category] === item.id;
      const canAfford = state.isAdmin || state.coins >= item.price;

      const card = document.createElement('div');
      card.className = `shop-item ${equipped ? 'equipped' : ''}`;

      let btnHTML = '';
      if (equipped) {
        btnHTML = `<button type="button" class="btn btn-outline" style="width:100%;">Quitar prenda</button>`;
      } else if (owned) {
        btnHTML = `<button type="button" class="btn btn-primary" style="width:100%;">Poner a Nova</button>`;
      } else if (state.isAdmin) {
        btnHTML = `<button type="button" class="btn btn-primary" style="width:100%;">Obtener gratis (∞ 🪙)</button>`;
      } else if (canAfford) {
        btnHTML = `<button type="button" class="btn btn-primary" style="width:100%;">Comprar (${item.price} 🪙)</button>`;
      } else {
        btnHTML = `<button type="button" class="btn btn-ghost" disabled style="width:100%;opacity:0.65;">Te faltan ${item.price - state.coins} 🪙</button>`;
      }

      const priceLabel = owned
        ? '✔ Adquirido'
        : state.isAdmin
          ? `👑 ${item.price} 🪙 (Gratis · Admin)`
          : `🪙 ${item.price} monedas`;

      card.innerHTML = `
        <div class="item-thumb">${window.renderItemThumbSVG(item)}</div>
        <div class="item-name">${item.name}</div>
        <div class="item-desc">${item.desc}</div>
        <span class="item-price">${priceLabel}</span>
        ${btnHTML}
      `;

      const actionBtn = card.querySelector('button');
      if (!actionBtn.disabled) {
        actionBtn.addEventListener('click', () => {
          if (equipped) {
            state.nova.equipped[item.category] = null;
            $('shop-nova-bubble').textContent = `Me quité "${item.name}".`;
          } else if (owned) {
            state.nova.equipped[item.category] = item.id;
            $('shop-nova-bubble').textContent = `¡Qué bien me queda "${item.name}"!`;
          } else if (state.isAdmin) {
            state.nova.owned.push(item.id);
            state.nova.equipped[item.category] = item.id;
            $('shop-nova-bubble').textContent = `¡Listo, Profe! Me puse "${item.name}" con tus monedas ilimitadas.`;
          } else if (state.coins >= item.price) {
            state.coins -= item.price;
            state.nova.owned.push(item.id);
            state.nova.equipped[item.category] = item.id;
            $('shop-nova-bubble').textContent = `¡Gracias ${state.studentName}! Compraste "${item.name}" y me queda perfecto.`;
          }
          saveState();
          renderShop();
          renderAllNovaAvatars();
        });
      }

      grid.appendChild(card);
    });
  }

  // ==========================================
  // 6. ACCIONES INTERACTIVAS DE NOVA (SALUDAR, FESTEJAR, DESAPARECER)
  // ==========================================
  function setNovaStatusMessages(welcomeMsg, dashMsg, shopMsg) {
    if ($('welcome-nova-bubble')) $('welcome-nova-bubble').textContent = welcomeMsg;
    if ($('dash-nova-mood')) $('dash-nova-mood').textContent = dashMsg;
    if ($('shop-nova-bubble')) $('shop-nova-bubble').textContent = shopMsg;
  }

  function applyNovaVisibility() {
    document.querySelectorAll('.nova-avatar-slot').forEach((slot) => {
      slot.classList.toggle('nova-hidden', state.novaHidden);
    });
    document.querySelectorAll('.js-nova-toggle').forEach((btn) => {
      btn.textContent = state.novaHidden ? '✨ Aparecer' : '👻 Desaparecer';
    });
  }

  function triggerNovaAnimation(className) {
    document.querySelectorAll('.nova-avatar-slot').forEach((slot) => {
      slot.classList.remove('nova-wave', 'nova-celebrate');
      void slot.offsetWidth;
      slot.classList.add(className);
      setTimeout(() => slot.classList.remove(className), 2000);
    });
  }

  function launchConfetti() {
    const layer = $('confetti-layer');
    if (!layer) return;
    const colors = ['#0ea5e9', '#10b981', '#facc15', '#ef4444', '#f472b6', '#8b5cf6', '#fb923c'];
    const total = 75;
    for (let i = 0; i < total; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.setProperty('--drift', `${(Math.random() - 0.5) * 180}px`);
      piece.style.setProperty('--spin', `${(Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 480)}deg`);
      const duration = 2.0 + Math.random() * 1.4;
      piece.style.animationDuration = `${duration}s`;
      piece.style.animationDelay = `${Math.random() * 0.25}s`;
      layer.appendChild(piece);
      setTimeout(() => piece.remove(), (duration + 0.4) * 1000);
    }
  }

  document.querySelectorAll('.js-nova-wave').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.novaHidden) {
        state.novaHidden = false;
        applyNovaVisibility();
      }
      const who = state.studentName ? `, ${state.studentName}` : '';
      triggerNovaAnimation('nova-wave');
      setNovaStatusMessages(
        `¡Hola${who}! 👋 ¡Qué alegría verte! Vamos a sacar un 10 juntos.`,
        `¡Hola${who}! 👋 ¡Mucho éxito hoy!`,
        `¡Hola${who}! 👋 ¿Qué look probamos hoy?`
      );
    });
  });

  document.querySelectorAll('.js-nova-celebrate').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.novaHidden) {
        state.novaHidden = false;
        applyNovaVisibility();
      }
      const who = state.studentName ? `, ${state.studentName}` : '';
      triggerNovaAnimation('nova-celebrate');
      launchConfetti();
      setNovaStatusMessages(
        `¡Wuuu! 🎉 ¡A celebrar${who}! ¡Eres un crack estudiando!`,
        `¡Festejando contigo${who}! 🎉`,
        `¡Festejo total${who}! 🎉 ¡Me encanta este estilo!`
      );
    });
  });

  document.querySelectorAll('.js-nova-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.novaHidden = !state.novaHidden;
      applyNovaVisibility();
      if (state.novaHidden) {
        setNovaStatusMessages(
          '💨 ¡Puf! Nova desapareció por un momento... presiona "Aparecer" para llamarlo.',
          '💨 Modo invisible activado',
          '💨 ¡Puf! Nova se escondió en la tienda.'
        );
      } else {
        triggerNovaAnimation('nova-wave');
        setNovaStatusMessages(
          '✨ ¡Ta-rán! ¡Ya volví para ayudarte!',
          '✨ ¡De regreso y listo para estudiar!',
          '✨ ¡Aquí estoy de nuevo!'
        );
      }
    });
  });

  // ==========================================
  // 7. PORTAL DEL ADMINISTRADOR (PROFE KENNETH - SIN CONTRASEÑA)
  // ==========================================
  function openAdminPanel() {
    $('admin-unlock-msg').classList.add('hidden');
    $('chk-admin-show-answers').checked = state.adminShowAnswers;
    renderAdminAnswerKey();
    $('modal-admin-panel').classList.remove('hidden');
  }

  function closeAdminPanel() {
    $('modal-admin-panel').classList.add('hidden');
  }

  function getReadySubjects() {
    const list = [];
    Object.values(window.SCHOOLS_DATA).forEach((school) => {
      (school.subjects || []).forEach((s) => {
        if (s.ready && s.questions && s.questions.length) {
          list.push({ schoolName: school.shortName, subject: s });
        }
      });
    });
    return list;
  }

  function renderAdminAnswerKey() {
    const entries = getReadySubjects();
    const tabsEl = $('admin-subject-tabs');
    const listEl = $('admin-answers-list');
    tabsEl.innerHTML = '';
    listEl.innerHTML = '';

    if (entries.length === 0) return;

    if (!entries.some((e) => e.subject.id === state.adminActiveSubjectId)) {
      state.adminActiveSubjectId = entries[0].subject.id;
    }

    entries.forEach(({ schoolName, subject }) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `tab-btn ${subject.id === state.adminActiveSubjectId ? 'active' : ''}`;
      btn.textContent = `${subject.icon} ${subject.name} (${schoolName})`;
      btn.addEventListener('click', () => {
        state.adminActiveSubjectId = subject.id;
        renderAdminAnswerKey();
      });
      tabsEl.appendChild(btn);
    });

    const activeEntry = entries.find((e) => e.subject.id === state.adminActiveSubjectId) || entries[0];
    const subj = activeEntry.subject;

    subj.questions.forEach((q) => {
      const correctOpt = q.options.find((o) => o.key === q.correct);
      const card = document.createElement('div');
      card.className = 'admin-q-card';
      card.innerHTML = `
        <div class="admin-q-meta">
          <span>${q.section}</span>
          <span>Tema: ${q.topic}</span>
        </div>
        <div class="admin-q-title">${q.text}</div>
        <div class="admin-correct-pill">
          ✔ Respuesta correcta: ${correctOpt ? `${correctOpt.key.toUpperCase()}) ${correctOpt.text}` : q.correct}
        </div>
        <p class="admin-explanation"><strong>Explicación:</strong> ${q.explanation}</p>
        ${
          q.suggestedAnswer
            ? `<div class="admin-suggested"><strong>✍️ Respuesta sugerida para examen:</strong> ${q.suggestedAnswer}</div>`
            : ''
        }
      `;
      listEl.appendChild(card);
    });
  }

  $('btn-admin-portal').addEventListener('click', () => {
    state.isAdmin = true;
    if (!state.studentName) {
      state.studentName = 'Profe Kenneth';
      $('input-student-name').value = state.studentName;
      updateStudentNameSpans();
    }
    updateTopbar();
    if ($('view-shop').classList.contains('active')) renderShop();
    if ($('view-quiz').classList.contains('active') && state.activeQuiz && !state.activeQuiz.answered) {
      renderCurrentQuestion();
    }
    openAdminPanel();
  });

  $('btn-close-admin-panel').addEventListener('click', closeAdminPanel);

  $('btn-admin-logout').addEventListener('click', () => {
    state.isAdmin = false;
    closeAdminPanel();
    updateTopbar();
    if ($('view-shop').classList.contains('active')) renderShop();
    if ($('view-quiz').classList.contains('active') && state.activeQuiz && !state.activeQuiz.answered) {
      renderCurrentQuestion();
    }
  });

  $('btn-admin-unlock-all').addEventListener('click', () => {
    window.SHOP_ITEMS.forEach((item) => {
      if (!state.nova.owned.includes(item.id)) {
        state.nova.owned.push(item.id);
      }
    });
    saveState();
    const msg = $('admin-unlock-msg');
    msg.textContent = `✔ ¡Listo! Se desbloquearon las ${window.SHOP_ITEMS.length} prendas y accesorios de Nova.`;
    msg.classList.remove('hidden');
    if ($('view-shop').classList.contains('active')) renderShop();
  });

  $('btn-admin-go-shop').addEventListener('click', () => {
    closeAdminPanel();
    const active = document.querySelector('.view.active');
    openShop(active ? active.id : 'view-sections');
  });

  $('chk-admin-show-answers').addEventListener('change', (e) => {
    state.adminShowAnswers = e.target.checked;
    if ($('view-quiz').classList.contains('active') && state.activeQuiz && !state.activeQuiz.answered) {
      renderCurrentQuestion();
    }
  });

  document.querySelectorAll('.btn-admin-jump').forEach((btn) => {
    btn.addEventListener('click', () => {
      const schoolId = btn.dataset.school;
      if (!window.SCHOOLS_DATA[schoolId]) return;
      state.currentSchoolId = schoolId;
      state.activeQuiz = null;
      saveState();
      closeAdminPanel();
      renderDashboard();
      showView('view-dashboard');
    });
  });

  // Inicialización
  loadState();
  if (state.studentName) {
    $('input-student-name').value = state.studentName;
  }
  updateStudentNameSpans();
  updateTopbar();
  renderAllNovaAvatars();
})();
