/**
 * IELTS Academic Reading Platform
 * Computer-Delivered IELTS Simulation Engine & Reading Skills Builder
 * Features:
 * - 30 Reading Skills Passages (10 Easy, 10 Medium, 10 Hard)
 * - Parallel per-paragraph vocab note-taking with auto-save to localStorage
 * - A1-A2 simplified 1-2 line summaries & academic vocabulary definitions
 * - Bulletproof, user-friendly Drag & Drop and Click-to-Place matching headings
 * - 100% Selectable text with smart floating highlighter
 * - Count-Up Timer (00:00 -> 59:59)
 * - High-visibility active TFNG buttons
 */

(function () {
  'use strict';

  // --- Official IELTS Academic Reading Band Score Table ---
  function calculateBandScore(correctCount, totalQuestions) {
    let scaled = correctCount;
    if (totalQuestions !== 40 && totalQuestions > 0) {
      scaled = Math.round((correctCount / totalQuestions) * 40);
    }

    if (scaled >= 39) return { band: '9.0', desc: 'Expert User' };
    if (scaled >= 37) return { band: '8.5', desc: 'Very Good User' };
    if (scaled >= 35) return { band: '8.0', desc: 'Very Good User' };
    if (scaled >= 33) return { band: '7.5', desc: 'Good User' };
    if (scaled >= 30) return { band: '7.0', desc: 'Good User' };
    if (scaled >= 27) return { band: '6.5', desc: 'Competent User' };
    if (scaled >= 23) return { band: '6.0', desc: 'Competent User' };
    if (scaled >= 20) return { band: '5.5', desc: 'Modest User' };
    if (scaled >= 16) return { band: '5.0', desc: 'Modest User' };
    if (scaled >= 13) return { band: '4.5', desc: 'Limited User' };
    if (scaled >= 10) return { band: '4.0', desc: 'Limited User' };
    if (scaled >= 7) return { band: '3.5', desc: 'Extremely Limited User' };
    return { band: '3.0', desc: 'Intermittent User' };
  }

  // --- App State ---
  const state = {
    tests: [],
    readingPassages: [],
    currentTest: null,
    currentPartIndex: 0,
    currentQuestionNumber: 1,
    userAnswers: {},       // { [qNum]: string | string[] }
    flaggedQuestions: new Set(),

    // Timer: starts at 00:00 and counts up to 59:59
    elapsedSeconds: 0,
    maxSeconds: 3600,
    timerMode: 'countup',  // 'countup' or 'countdown'
    timerInterval: null,
    isPaused: false,

    isSubmitted: false,
    isReviewMode: false,

    homeMode: 'tests',     // 'tests', 'skills', or 'roadmap'
    currentCategoryFilter: 'all',
    currentDifficultyFilter: 'all',
    currentRoadmapFilter: 'all',
    currentSelectedDay: null,
    currentReadingPassage: null,

    fontSizeIndex: 0,
    fontSizes: ['16px', '18px', '20px'],
    themeIndex: 0,
    themes: ['', 'theme-dark', 'theme-yellow-black'],

    selectedHeadingForPlacement: null // For click-to-place matching headings
  };

  // --- DOM Elements ---
  const dom = {
    homeView: document.getElementById('home-view'),
    examView: document.getElementById('exam-view'),
    readerView: document.getElementById('reader-view'),

    homeBtn: document.getElementById('home-nav-btn'),
    homeBrandBtn: document.getElementById('home-brand-btn'),
    homeTestsSection: document.getElementById('home-tests-section'),
    homeSkillsSection: document.getElementById('home-skills-section'),
    homeRoadmapSection: document.getElementById('home-roadmap-section'),
    tabMockTests: document.getElementById('tab-mock-tests'),
    tabReadingSkills: document.getElementById('tab-reading-skills'),
    tabRoadmap: document.getElementById('tab-roadmap'),
    calendarGrid: document.getElementById('calendar-grid'),
    progressBar: document.getElementById('progress-bar'),
    progressText: document.getElementById('progress-text'),
    progressPct: document.getElementById('progress-pct'),
    taskModal: document.getElementById('task-modal'),
    modalDayTitle: document.getElementById('modal-day-title'),
    modalTaskDetails: document.getElementById('modal-task-details'),
    modalPhaseTag: document.getElementById('modal-phase-tag'),
    completeTaskBtn: document.getElementById('complete-task-btn'),

    testCardsGrid: document.getElementById('test-cards-grid'),
    readingCardsGrid: document.getElementById('reading-cards-grid'),
    catFilterBtns: document.querySelectorAll('.cat-filter-btn'),

    readerBody: document.getElementById('reader-body'),
    readerHeaderBadge: document.getElementById('reader-header-badge'),

    timerDisplay: document.getElementById('timer-display'),
    timerModeToggle: document.getElementById('timer-mode-toggle'),
    pauseBtn: document.getElementById('pause-timer-btn'),
    resetTimerBtn: document.getElementById('reset-timer-btn'),
    testSelector: document.getElementById('test-selector'),
    addTestBtn: document.getElementById('add-test-btn'),
    homeAddTestBtn: document.getElementById('home-add-test-btn'),
    fontSizeBtn: document.getElementById('font-size-btn'),
    themeToggleBtn: document.getElementById('theme-toggle-btn'),
    fullscreenBtn: document.getElementById('fullscreen-btn'),
    bannerPartTitle: document.getElementById('banner-part-title'),
    bannerInstructions: document.getElementById('banner-instructions'),
    flagToggleBtn: document.getElementById('flag-toggle-btn'),
    passagePane: document.getElementById('passage-pane'),
    questionsPane: document.getElementById('questions-pane'),
    splitter: document.getElementById('splitter-handle'),
    workspace: document.getElementById('workspace-container'),
    partsTabContainer: document.getElementById('parts-tab-container'),
    questionsGridStrip: document.getElementById('questions-grid-strip'),
    checkAnswersBtn: document.getElementById('check-answers-btn'),
    prevBtn: document.getElementById('prev-btn'),
    nextBtn: document.getElementById('next-btn'),
    hlFloatingBar: document.getElementById('hl-floating-bar'),
    scoreModal: document.getElementById('score-modal'),
    uploaderModal: document.getElementById('uploader-modal')
  };

  // --- Initialization ---
  function init() {
    initAvatarSystem();
    loadTestsFromStorage();
    loadReadingSkillsData();
    renderHomePage();
    renderReadingSkillsGrid();
    renderRoadmapCalendar();
    populateTestSelector();

    setupSplitter();
    setupTimer();
    setupHighlighter();
    setupGlobalEventListeners();
    setupMobileNavThreeDot();
    initFeedbackSection();
    initAuth();
    restoreSimCustomModel();

    if (window.location.pathname === '/writing-practice' || window.location.hash === '#writing-practice') {
      showWritingPracticeView();
    } else {
      showHomeView();
    }

    window.addEventListener('popstate', () => {
      const sa = document.getElementById('study-abroad-view');
      if (sa && sa.classList.contains('active-view')) {
        // Stay in Study Abroad view - do not force home view
        return;
      }
      const wv = document.getElementById('writing-view');
      if (wv && wv.classList.contains('active-view')) {
        if (state.currentWritingTab && state.currentWritingTab !== 'hub') {
          switchWritingTab('hub');
          return;
        }
      }
      const wp = document.getElementById('writing-practice-view');
      if (wp && wp.classList.contains('active-view')) {
        handleWritingPracticeBack();
        return;
      }
      if (window.location.pathname === '/writing-practice' || window.location.hash === '#writing-practice') {
        showWritingPracticeView();
      } else if (window.location.pathname === '/' && (!window.location.hash || window.location.hash === '#top' || window.location.hash === '#home')) {
        showHomeView();
      }
    });
  }

  // --- Data Loading ---
  function loadTestsFromStorage() {
    let custom = [];
    try {
      const stored = localStorage.getItem('ielts_custom_tests');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          // Only permit user-created custom tests that don't overwrite authentic PDF tests
          custom = parsed.filter(t => t && t.id && t.id.startsWith('custom-'));
        }
      }
    } catch (e) {
      console.error('Error loading custom tests:', e);
    }
    const defaultTests = (typeof DEFAULT_TESTS !== 'undefined') ? DEFAULT_TESTS : (window.DEFAULT_TESTS || []);
    const crackTests = (typeof CRACK_IELTS_TESTS !== 'undefined') ? CRACK_IELTS_TESTS : (window.CRACK_IELTS_TESTS || []);
    const testMap = new Map();
    // Authentic PDF tests take priority
    [...defaultTests, ...crackTests].forEach(function (t) {
      if (t && t.id) testMap.set(t.id, t);
    });
    // Add custom tests only if ID does not collide
    custom.forEach(function (t) {
      if (t && t.id && !testMap.has(t.id)) testMap.set(t.id, t);
    });
    state.tests = Array.from(testMap.values());
  }

  function loadReadingSkillsData() {
    state.readingPassages = (typeof READING_SKILLS_PASSAGES !== 'undefined') ? READING_SKILLS_PASSAGES : [];
  }

  // --- Screen Navigation: Home vs Exam vs Reader ---
  function navigateToHomeSection(sectionId) {
    showHomeView();
    setTimeout(function () {
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }, 50);
  }

  function showIeltsPracticeView() {
    stopTimer();
    hideAllViews();
    const v = document.getElementById('ielts-practice-view');
    if (v) v.classList.add('active-view');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function showIeltsPractice() {
    showIeltsPracticeView();
  }

  function showRealReadingListView(origin) {
    stopTimer();
    hideAllViews();
    if (origin) state.lastReadingOriginView = origin;
    const v = document.getElementById('ielts-real-reading-list-view');
    if (v) v.classList.add('active-view');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showRealListeningListView(origin) {
    stopTimer();
    hideAllViews();
    if (origin) state.lastListeningOriginView = origin;
    const examListening = document.getElementById('listening-exam-view');
    if (examListening) {
      examListening.classList.remove('active', 'active-view');
      examListening.style.removeProperty('display');
    }
    const v = document.getElementById('ielts-real-listening-list-view');
    if (v) {
      v.classList.add('active-view');
      v.style.removeProperty('display');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function goBackFromRealListening() {
    goBackOneStep('card-listening-home');
  }

  function showRealTestHub() {
    stopTimer();
    hideAllViews();
    const v = document.getElementById('ielts-real-test-hub-view');
    if (v) v.classList.add('active-view');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showPracticePortals() {
    showIeltsPracticeView();
  }

  function showHomeView(targetId) {
    stopTimer();

    // Auto-detect target based on currently active view before hiding
    if (!targetId) {
      if (document.getElementById('vocabulary-view') && document.getElementById('vocabulary-view').classList.contains('active-view')) {
        targetId = 'card-vocab-home';
      } else if (document.getElementById('roadmap-view') && document.getElementById('roadmap-view').classList.contains('active-view')) {
        targetId = 'card-routine-home';
      } else if (document.getElementById('grammar-view') && document.getElementById('grammar-view').classList.contains('active-view')) {
        targetId = 'card-grammar-home';
      } else if (document.getElementById('podcast-view') && document.getElementById('podcast-view').classList.contains('active-view')) {
        targetId = 'card-podcast-home';
      } else if (document.getElementById('reading-skills-selection-view') && document.getElementById('reading-skills-selection-view').classList.contains('active-view')) {
        targetId = 'card-reading-skills-home';
      } else if (document.getElementById('study-abroad-view') && document.getElementById('study-abroad-view').classList.contains('active-view')) {
        targetId = 'study-abroad-showcase';
      } else if (document.getElementById('ielts-practice-view') && document.getElementById('ielts-practice-view').classList.contains('active-view')) {
        targetId = 'card-practice-portals-home';
      } else if (document.getElementById('reading-selection-view') && document.getElementById('reading-selection-view').classList.contains('active-view')) {
        targetId = 'card-reading-home';
      } else if ((document.getElementById('writing-view') && document.getElementById('writing-view').classList.contains('active-view')) || (document.getElementById('writing-practice-view') && document.getElementById('writing-practice-view').classList.contains('active-view'))) {
        targetId = 'card-writing-home';
      } else if ((document.getElementById('listening-view') && document.getElementById('listening-view').classList.contains('active-view')) || (document.getElementById('listening-exam-view') && document.getElementById('listening-exam-view').classList.contains('active-view'))) {
        targetId = 'card-listening-home';
      } else if (document.getElementById('shadowing-view') && document.getElementById('shadowing-view').classList.contains('active-view')) {
        targetId = 'card-speaking-home';
      }
    }

    if (!isGoingBack) {
      viewHistoryStack.length = 0;
      isGoingBack = true;
      hideAllViews();
      isGoingBack = false;
    } else {
      hideAllViews();
    }
    if (window.location.pathname === '/writing-practice') {
      try { window.history.pushState(null, '', '/'); } catch (e) { }
    }
    if (dom.homeView) dom.homeView.classList.add('active-view');
    renderHomePage();

    if (targetId) {
      setTimeout(function () {
        const el = document.getElementById(targetId);
        if (el) {
          const navH = 76;
          const rect = el.getBoundingClientRect();
          const targetY = window.pageYOffset + rect.top - navH - 24;
          window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' });
        }
      }, 60);
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function showExamView(testId) {
    stopTimer();
    hideAllViews();
    if (dom.examView) dom.examView.classList.add('active-view');

    if (testId) {
      dom.testSelector.value = testId;
      loadTest(testId);
    }
  }

  let pendingReaderExitTarget = 'passages';

  function requestReaderExit(target) {
    pendingReaderExitTarget = target || 'passages';
    const modal = document.getElementById('reader-exit-modal');
    if (modal) {
      modal.hidden = false;
    } else {
      confirmReaderExit();
    }
  }

  function cancelReaderExit() {
    const modal = document.getElementById('reader-exit-modal');
    if (modal) modal.hidden = true;
  }

  function confirmReaderExit() {
    const modal = document.getElementById('reader-exit-modal');
    if (modal) modal.hidden = true;
    viewHistoryStack.length = 0;
    if (pendingReaderExitTarget === 'home') {
      showHomeView('card-reading-skills-home');
    } else {
      showReadingSkillsSelection();
    }
  }

  function requestEsbExit() {
    const modal = document.getElementById('esb-exit-modal');
    if (modal) {
      modal.hidden = false;
    } else {
      confirmEsbExit();
    }
  }

  function cancelEsbExit() {
    const modal = document.getElementById('esb-exit-modal');
    if (modal) modal.hidden = true;
  }

  function confirmEsbExit() {
    const modal = document.getElementById('esb-exit-modal');
    if (modal) modal.hidden = true;
    goBackOneStep('card-writing-home');
  }

  function requestWritingExit() {
    const modal = document.getElementById('writing-exit-modal');
    if (modal) {
      modal.hidden = false;
    } else {
      confirmWritingExit();
    }
  }

  function cancelWritingExit() {
    const modal = document.getElementById('writing-exit-modal');
    if (modal) modal.hidden = true;
  }

  function confirmWritingExit() {
    const modal = document.getElementById('writing-exit-modal');
    if (modal) modal.hidden = true;
    closeWritingModal();
  }

  function backFromReadingSkillsGuide() {
    viewHistoryStack.length = 0;
    const modal = document.getElementById('reader-exit-modal');
    if (modal) modal.hidden = true;
    document.body.style.overflow = '';
    showReadingSkillsSelection();
  }

  function showReaderView(passageId) {
    stopTimer();
    hideAllViews();
    if (dom.readerView) dom.readerView.classList.add('active-view');
    renderReaderPassage(passageId);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }


  // Mobile Navigation Drawer Controls
  function toggleMobileMenu() {
    const navMenu = document.getElementById('main-nav-menu') || document.querySelector('.nav-menu');
    const toggleBtn = document.getElementById('mobile-nav-toggle');
    if (!navMenu) return;
    const isOpen = navMenu.classList.toggle('is-open');
    if (toggleBtn) {
      toggleBtn.classList.toggle('active', isOpen);
      toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }
  }

  function closeMobileMenu() {
    const navMenu = document.getElementById('main-nav-menu') || document.querySelector('.nav-menu');
    const toggleBtn = document.getElementById('mobile-nav-toggle');
    if (navMenu && navMenu.classList.contains('is-open')) {
      navMenu.classList.remove('is-open');
      if (toggleBtn) {
        toggleBtn.classList.remove('active');
        toggleBtn.setAttribute('aria-expanded', 'false');
      }
    }
  }

  // Document listeners for closing mobile menu on outside tap or Escape
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.top')) {
      closeMobileMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeYouTubeResourcesModal();
      closeMobileMenu();
    }
  });

  const viewHistoryStack = [];
  const transientViewIds = new Set(['exam-view', 'reading-exam-view', 'listening-exam-view', 'reading-test-frame-view']);
  let isGoingBack = false;

  function hideAllViews() {
    const currentActive = document.querySelector('.view-screen.active-view');
    if (!isGoingBack && currentActive && currentActive.id && !transientViewIds.has(currentActive.id)) {
      if (viewHistoryStack[viewHistoryStack.length - 1] !== currentActive.id) {
        viewHistoryStack.push(currentActive.id);
      }
    }
    const readingFrame = document.getElementById('reading-test-iframe');
    if (readingFrame && readingFrame.getAttribute('src') && readingFrame.getAttribute('src') !== 'about:blank') {
      readingFrame.src = 'about:blank';
    }
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => { });
    }
    closeMobileMenu();
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      isPlayingPassageAudio = false;
      updateAudioBtnUI(false);
    }
    const viewIds = [
      'home-view', 'exam-view', 'reader-view', 'writing-view',
      'listening-view', 'shadowing-view', 'podcast-view', 'roadmap-view', 'grammar-view',
      'reading-selection-view', 'reading-skills-selection-view', 'listening-exam-view', 'vocabulary-view', 'reading-test-frame-view', 'ielts-practice-view', 'reading-exam-view', 'ielts-real-listening-list-view', 'ielts-real-reading-list-view', 'ielts-real-test-hub-view',
      'study-abroad-view', 'dream-journey-view', 'writing-practice-view', 'essay-skill-builder-view', 'essay-builder-detail-view', 'vocab-day-view', 'speaking-routine-view', 'speaking-day-view', 'admin-attendance-view', 'linking-words-view', 'linking-words-detail-view', 'vocab-notes-view', 'writing-notes-view', 'spelling-practice-view', 'lw-traps-view', 'lw-sheet-view'
    ];
    viewIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.remove('active-view');
    });
    // Ensure body and html overflow are clean
    if (typeof document !== 'undefined') {
      document.querySelectorAll('.view-screen').forEach(el => el.classList.remove('active-view'));
      document.body.style.overflow = '';
      document.body.style.height = '';
      document.documentElement.style.overflow = '';
      document.documentElement.style.height = '';
    }
  }

  // --- Home Mode Switcher: Tests vs Skills vs Roadmap ---
  function switchHomeMode(mode) {
    state.homeMode = mode;

    if (dom.tabMockTests) dom.tabMockTests.classList.toggle('active', mode === 'tests');
    if (dom.tabReadingSkills) dom.tabReadingSkills.classList.toggle('active', mode === 'skills');
    if (dom.tabRoadmap) dom.tabRoadmap.classList.toggle('active', mode === 'roadmap');

    if (dom.homeTestsSection) dom.homeTestsSection.style.display = (mode === 'tests') ? 'block' : 'none';
    if (dom.homeSkillsSection) dom.homeSkillsSection.style.display = (mode === 'skills') ? 'block' : 'none';
    if (dom.homeRoadmapSection) dom.homeRoadmapSection.style.display = (mode === 'roadmap') ? 'block' : 'none';

    if (mode === 'tests') {
      renderHomePage();
    } else if (mode === 'skills') {
      renderReadingSkillsGrid();
    } else if (mode === 'roadmap') {
      renderRoadmapCalendar(state.currentRoadmapFilter || 'all');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // --- Home Page Rendering: Mock Tests ---
  function renderHomePage() {
    if (!dom.testCardsGrid) return;

    let filtered = state.tests;
    if (state.currentCategoryFilter === 'full') {
      filtered = state.tests.filter(t => t.category === 'full' || t.parts.length > 1);
    } else if (state.currentCategoryFilter === 'single') {
      filtered = state.tests.filter(t => t.category === 'single' || t.parts.length === 1);
    }

    let html = '';
    filtered.forEach(test => {
      const isFeatured = test.id === 'test-comm-conflict';
      const questionCount = countTotalQuestions(test);
      const badges = [];

      if (test.badge) {
        badges.push(`<span class="test-badge ${isFeatured ? 'badge-featured' : (test.category === 'full' ? 'badge-full' : 'badge-single')}">${escapeHtml(test.badge)}</span>`);
      }

      const qTypes = getQuestionTypesInTest(test);

      html += `
        <div class="test-card ${isFeatured ? 'featured-card' : ''}">
          <div class="test-card-top">
            <div>${badges.join(' ')}</div>
            <h3 class="test-card-title">${escapeHtml(test.title)}</h3>
            <p class="test-card-subtitle">${escapeHtml(test.subtitle || '')}</p>
            
            <div class="test-meta-pills">
              <span class="meta-pill">${Math.round((test.duration || 3600) / 60)} Mins</span>
              <span class="meta-pill"> ${questionCount} Questions</span>
              ${qTypes.map(t => `<span class="meta-pill">${escapeHtml(t)}</span>`).join('')}
            </div>
          </div>

          <div>
            <button class="test-start-btn" onclick="window.ieltsApp.startTestFromHome('${test.id}')">
              <span>Start Mock Test</span>
              <span>→</span>
            </button>
          </div>
        </div>
      `;
    });

    dom.testCardsGrid.innerHTML = html;
  }

  function countTotalQuestions(test) {
    let count = 0;
    (test.parts || []).forEach(p => {
      (p.questionGroups || []).forEach(g => {
        count += (g.questions || []).length;
      });
    });
    return count;
  }

  function getQuestionTypesInTest(test) {
    const types = new Set();
    (test.parts || []).forEach(p => {
      (p.questionGroups || []).forEach(g => {
        if (g.type === 'matching-headings') types.add('Matching Headings');
        else if (g.type === 'true-false-not-given') types.add('True/False/Not Given');
        else if (g.type === 'diagram-labeling') types.add('Diagram Labeling');
        else if (g.type === 'summary-completion') types.add('Summary Completion');
        else if (g.type === 'multiple-choice') types.add('Multiple Choice');
        else if (g.type === 'matching-researchers') types.add('Matching Researchers');
        else if (g.type === 'short-answer') types.add('Short Answer');
      });
    });
    return Array.from(types).slice(0, 3);
  }

  // --- Reading Skills Grid Rendering (30 Passages) ---
  function filterReadingSkills(difficulty) {
    state.currentDifficultyFilter = difficulty;
    document.querySelectorAll('#home-skills-section .cat-filter-btn').forEach(btn => {
      if (btn.getAttribute('data-difficulty') === difficulty) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
    renderReadingSkillsGrid();
  }

  function renderReadingSkillsGrid() {
    if (!dom.readingCardsGrid) return;

    let list = state.readingPassages;
    if (state.currentDifficultyFilter !== 'all') {
      list = list.filter(p => p.level === state.currentDifficultyFilter);
    }

    let html = '';
    list.forEach(p => {
      let badgeClass = 'reading-badge-easy';
      if (p.level === 'medium') badgeClass = 'reading-badge-medium';
      if (p.level === 'hard') badgeClass = 'reading-badge-hard';

      html += `
        <div class="reading-card">
          <div class="reading-card-top">
            <div>
              <span class="reading-badge ${badgeClass}">${escapeHtml(p.levelLabel)}</span>
            </div>
            <h3 class="reading-card-title">${escapeHtml(p.title)}</h3>
            <p class="reading-card-subtitle">Topic: ${escapeHtml(p.topic)}</p>
            
            <div class="reading-meta-pills">
              <span class="meta-pill">~${p.estimatedMinutes} mins read</span>
              <span class="meta-pill"> ${p.wordCount} words</span>
              <span class="meta-pill"> Vocab Notes</span>
              <span class="meta-pill"> A1-A2 Summary</span>
            </div>
          </div>

          <div>
            <button class="read-passage-btn" onclick="window.ieltsApp.openReadingPassage('${p.id}')">
              <span>Read &amp; Learn Vocab</span>
              <span>→</span>
            </button>
          </div>
        </div>
      `;
    });

    dom.readingCardsGrid.innerHTML = html;
  }

  // --- Reading Skills Interactive Reader Screen ---
  let isPlayingPassageAudio = false;

  function togglePassageAudio(passageId) {
    if (!('speechSynthesis' in window)) {
      showReaderToast('Speech synthesis is not supported in this browser.');
      return;
    }

    if (isPlayingPassageAudio) {
      window.speechSynthesis.cancel();
      isPlayingPassageAudio = false;
      updateAudioBtnUI(false);
      return;
    }

    const passage = state.currentReadingPassage;
    if (!passage) return;

    window.speechSynthesis.cancel();

    // Prepare full text
    const fullText = passage.title + '. ' + passage.paragraphs.map(p => p.text).join(' ');
    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.lang = 'en-US';
    utterance.rate = 0.93; // Comfortable learning speed
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const engVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Daniel') || v.name.includes('en-GB') || v.name.includes('en-US')));
    if (engVoice) utterance.voice = engVoice;

    utterance.onstart = function () {
      isPlayingPassageAudio = true;
      updateAudioBtnUI(true);
    };

    utterance.onend = function () {
      isPlayingPassageAudio = false;
      updateAudioBtnUI(false);
    };

    utterance.onerror = function () {
      isPlayingPassageAudio = false;
      updateAudioBtnUI(false);
    };

    window.speechSynthesis.speak(utterance);
  }

  function updateAudioBtnUI(isPlaying) {
    const btn = document.getElementById('r-tts-btn');
    const label = document.getElementById('r-audio-btn-label');
    if (!btn || !label) return;
    if (isPlaying) {
      btn.classList.add('r-playing');
      label.textContent = 'Pause Narration';
    } else {
      btn.classList.remove('r-playing');
      label.textContent = 'Listen to Passage';
    }
  }

  function copyPassageText() {
    const passage = state.currentReadingPassage;
    if (!passage) return;
    const textToCopy = passage.title + '\n\n' + passage.paragraphs.map(p => (p.label ? p.label + ':\n' : '') + p.text).join('\n\n');
    navigator.clipboard.writeText(textToCopy).then(() => {
      showReaderToast('Passage copied to clipboard!');
    }).catch(() => {
      showReaderToast('Could not copy passage text.');
    });
  }

  function showReaderToast(message) {
    let toast = document.getElementById('r-floating-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'r-floating-toast';
      toast.className = 'r-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2400);
  }

  function updateConsolidatedNotesReview(passageId) {
    const passage = state.currentReadingPassage;
    if (!passage || passage.id !== passageId) return;

    const container = document.getElementById('consolidated-notes-container');
    const badge = document.getElementById('consolidated-notes-badge');
    if (!container) return;

    let userNotesCount = 0;
    const notesList = passage.paragraphs.map((para, idx) => {
      const key = `ielts_reading_notes_${passage.id}_${para.id}`;
      const note = (localStorage.getItem(key) || '').trim();
      if (note) userNotesCount++;
      return { label: para.label || `Paragraph ${idx + 1}`, note };
    }).filter(item => item.note);

    if (badge) badge.textContent = `${userNotesCount} Notes Saved`;

    if (notesList.length > 0) {
      container.innerHTML = `
        <div class="r-saved-notes-grid">
          ${notesList.map(item => `
            <div class="r-saved-note-item">
              <span class="r-saved-note-label">${escapeHtml(item.label)}</span>
              <div class="r-saved-note-text">${escapeHtml(item.note)}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      container.innerHTML = `
        <div class="r-empty-notes-prompt">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
          <p>You haven't typed any notes for this passage yet. Use the <strong>"Paragraph Notes"</strong> box under any paragraph above to jot down difficult vocabulary or collocations—they will be neatly consolidated here!</p>
        </div>
      `;
    }
  }

  function saveParaNote(passageId, paraId, text) {
    const key = `ielts_reading_notes_${passageId}_${paraId}`;
    localStorage.setItem(key, text);

    const statusEl = document.getElementById(`note-status-${paraId}`);
    if (statusEl) {
      statusEl.textContent = 'Saving...';
      statusEl.style.color = '#eab308';
      clearTimeout(statusEl._timer);
      statusEl._timer = setTimeout(() => {
        statusEl.textContent = '✓ Saved';
        statusEl.style.color = '#10b981';
      }, 400);
    }

    updateConsolidatedNotesReview(passageId);
  }

  let rsPassageTimer = null;
  let rsVocTip = null;
  let rsTipEventsBound = false;

  function hideRsVocTip() {
    if (rsVocTip) { rsVocTip.remove(); rsVocTip = null; }
  }

  function renderReaderPassage(passageId) {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    isPlayingPassageAudio = false;
    if (rsPassageTimer) { clearInterval(rsPassageTimer); rsPassageTimer = null; }
    hideRsVocTip();

    const list = (typeof READING_SKILLS_PASSAGES !== 'undefined') ? READING_SKILLS_PASSAGES : (state.readingPassages || []);
    const passage = list.find(p => p.id === passageId);
    if (!passage) return;
    state.currentReadingPassage = passage;

    const currentIndex = list.findIndex(p => p.id === passage.id);
    const pNum = passage.number || (currentIndex + 1);
    const prevPassage = currentIndex > 0 ? list[currentIndex - 1] : null;
    const nextPassage = currentIndex < list.length - 1 ? list[currentIndex + 1] : null;
    const suggestedMin = passage.estimatedMinutes || 5;

    if (dom.readerHeaderBadge) {
      dom.readerHeaderBadge.className = 'reading-badge reading-badge-easy';
      dom.readerHeaderBadge.textContent = `PASSAGE ${pNum} · BAND ${passage.band || '5.5'}`;
    }
    syncReaderMarkDoneBtn(passage.id);

    const STRUCTS = [
      ['Negative Words', 'not, never, no, hardly, rarely, neither'],
      ['Extreme Words', 'always, all, every, only, entirely, none'],
      ['Time Words', 'in 1450, later, by the 1800s, until, since'],
      ['Comparison', 'more than, whereas, unlike, similar to, -er/-est'],
      ['Process', 'first, then, next, after this, finally'],
      ['Example or Examples', 'for example, such as, for instance'],
      ['Linkers', 'however, moreover, although, therefore'],
      ['Cause/ Effect', 'because, due to, as a result, leads to'],
      ['Shift', 'starts with one idea, then turns: but, yet, recently'],
      ['Paraphrase', 'same idea said again in different words'],
      ['Inference', 'meaning is suggested, not said directly'],
      ['Repetition', 'a key word or idea repeated or echoed']
    ];

    const esc = s => escapeHtml(String(s || ''));
    const L = i => String.fromCharCode(65 + i);
    const wc = passage.paragraphs.reduce((a, x) => a + (x.text || '').split(/\s+/).filter(Boolean).length, 0);
    const vocabList = passage.keyVocab || [];

    // Passage with signal words and vocabulary marked (exact passage_01.html logic)
    const usedVoc = new Set();
    function markup(text, sig) {
      const ranges = [];
      const low = text.toLowerCase();
      const add = (w, cls, data) => {
        if (!w) return false;
        let i = 0;
        const lw = w.toLowerCase();
        while ((i = low.indexOf(lw, i)) !== -1) {
          const e = i + lw.length;
          const edge = (i === 0 || !/[a-z]/i.test(text[i - 1])) && (cls === 'voc' || e >= text.length || !/[a-z]/i.test(text[e]));
          if (edge && !ranges.some(r => i < r[1] && e > r[0])) {
            ranges.push([i, e, cls, data]);
            if (cls === 'voc') return true;
          }
          i = e;
        }
        return false;
      };
      [...(sig || [])].sort((a, b) => b.length - a.length).forEach(w => add(w, 'sig'));
      vocabList.forEach((v, k) => { if (!usedVoc.has(k) && add(v.word, 'voc', k)) usedVoc.add(k); });
      ranges.sort((a, b) => a[0] - b[0]);
      let out = '', pos = 0;
      for (const [s, e, cls, d] of ranges) {
        out += esc(text.slice(pos, s));
        out += cls === 'sig'
          ? `<span class="sig">${esc(text.slice(s, e))}</span>`
          : `<span class="voc" tabindex="0" data-v="${d}">${esc(text.slice(s, e))}</span>`;
        pos = e;
      }
      return out + esc(text.slice(pos));
    }

    const passageHtml = passage.paragraphs.map((x, i) =>
      `<div class="p" id="r-para-${L(i)}"><div class="L">${L(i)}</div><div class="t">${markup(x.text || '', x.clues || [])}</div></div>`
    ).join('');

    const opts = '<option value="">Choose…</option>' + STRUCTS.map(s => `<option>${esc(s[0])}</option>`).join('');
    const mapRowsHtml = passage.paragraphs.map((x, i) => `
      <tr id="rs-row${i}">
        <td class="para">${L(i)}</td>
        <td>
          <div class="quiz">
            <select id="rs-q${i}" aria-label="Structure of paragraph ${L(i)}">${opts}</select>
            <div class="answer">
              <div class="sname">${esc(x.structure)}</div>
              <div class="sw">${(x.clues || []).slice(0, 4).map(w => '“' + esc(w) + '”').join(', ')}</div>
            </div>
            <div class="row"><button type="button" data-check="${i}">Check</button><span class="fb" id="rs-f${i}"></span></div>
          </div>
        </td>
        <td class="sm-col"><span class="hide">${esc(x.howItWorks)}</span></td>
        <td class="sumc"><span class="hide">${esc(x.paraSummaryA1)}</span></td>
      </tr>
    `).join('');

    const vocabRowsHtml = vocabList.map(v => `
      <tr>
        <td class="z w">${esc(v.word)}</td>
        <td class="z pos">${esc(v.type)}</td>
        <td class="z">${esc(v.meaning)}</td>
        <td class="z bn">${esc(v.bangla)}</td>
        <td class="z syn">${esc(v.synonyms)}</td>
      </tr>
    `).join('');

    const usedStructs = new Set(passage.paragraphs.map(x => x.structure));
    const structRowsHtml = STRUCTS.map((s, i) => `
      <tr>
        <td class="num">${i + 1}</td>
        <td class="${usedStructs.has(s[0]) ? 'used' : ''}">${esc(s[0])}${usedStructs.has(s[0]) ? ' ✓' : ''}</td>
        <td>${esc(s[1])}</td>
      </tr>
    `).join('');

    dom.readerBody.innerHTML = `
      <div class="page">
        <div class="runhead">IELTS Reading Skill Builder</div>
        <div class="kicker">PASSAGE ${pNum} · BAND ${esc(passage.band || '5.5')}</div>
        <h1 id="rs-title">${esc(passage.title)}</h1>
        <div class="meta" id="rs-meta">Topic: ${esc(passage.topic || 'Academic')} &nbsp; | &nbsp; ${wc} words &nbsp; | &nbsp; Suggested time: ${suggestedMin} min</div>

        <div class="toolbar">
          <button type="button" id="rs-tStart">Start timer</button>
          <span class="timer" id="rs-clock">0:00</span>
          <button type="button" id="rs-tReset">Reset</button>
          <span class="spacer"></span>
          <button type="button" id="rs-sig" class="on">Hide signal words</button>
          <button type="button" id="rs-fsDown" title="Smaller text">A−</button>
          <button type="button" id="rs-fsUp" title="Bigger text">A+</button>
          <button type="button" id="rs-theme">Dark / Light</button>
        </div>

        <div id="rs-passage">${passageHtml}</div>

        <h2>Structure Map</h2>
        <p class="hint">Choose the structure for each paragraph and press Check. The answers stay blurred until you try.</p>
        <div class="table-scroll">
          <table id="rs-map">
            <thead>
              <tr>
                <th style="width:52px">Para</th>
                <th style="width:30%">Structure</th>
                <th class="sm-col">How it works</th>
                <th>Simple summary (A1-A2)</th>
              </tr>
            </thead>
            <tbody>${mapRowsHtml}</tbody>
          </table>
        </div>
        <div class="bar">
          <span class="score" id="rs-score">Score: 0 / ${passage.paragraphs.length}</span>
          <span class="spacer"></span>
          <button type="button" id="rs-revealAll">Show all answers</button>
          <button type="button" id="rs-resetAll">Try again</button>
        </div>

        <h2>Vocabulary</h2>
        <p class="hint">Dotted words in the passage show their meaning when you tap or hover.</p>
        <table class="vt">
          <thead>
            <tr><th>Word</th><th>Type</th><th>Meaning</th><th>বাংলা</th><th class="syn">Synonyms</th></tr>
          </thead>
          <tbody id="rs-vocab">${vocabRowsHtml}</tbody>
        </table>

        <details>
          <summary>The 12 reading paragraph structures</summary>
          <table id="rs-structTable">
            <thead><tr><th>#</th><th>Structure</th><th>Look for</th></tr></thead>
            <tbody>${structRowsHtml}</tbody>
          </table>
        </details>

        <div class="foot">IELTS Reading Skill Builder · Passage ${pNum} of ${list.length}</div>

        <div class="rs-pnav">
          ${prevPassage ? `<button type="button" onclick="window.ieltsApp.openReadingPassage('${prevPassage.id}')">&larr; Passage ${prevPassage.number || currentIndex}: ${esc(prevPassage.title)}</button>` : '<span></span>'}
          ${nextPassage ? `<button type="button" onclick="window.ieltsApp.openReadingPassage('${nextPassage.id}')">Passage ${nextPassage.number || (currentIndex + 2)}: ${esc(nextPassage.title)} &rarr;</button>` : '<span></span>'}
        </div>
      </div>
    `;

    const readerViewEl = document.getElementById('reader-view');
    if (readerViewEl) {
      readerViewEl.classList.add('signals');
      readerViewEl.dataset.level = passage.level || 'initial';
    }

    // Quiz logic
    const result = {};
    const updateScore = () => {
      const el = document.getElementById('rs-score');
      if (el) el.textContent = `Score: ${Object.values(result).filter(Boolean).length} / ${passage.paragraphs.length}`;
    };
    const reveal = i => {
      const r = document.getElementById('rs-row' + i);
      if (r) r.classList.add('done');
    };
    const mapEl = document.getElementById('rs-map');
    if (mapEl) {
      mapEl.addEventListener('click', e => {
        const i = e.target.dataset.check;
        if (i === undefined) return;
        const sel = document.getElementById('rs-q' + i).value;
        const f = document.getElementById('rs-f' + i);
        const row = document.getElementById('rs-row' + i);
        if (row.classList.contains('done')) return;
        if (!sel) { f.className = 'fb'; f.textContent = 'Pick one first'; return; }
        const ok = sel === passage.paragraphs[i].structure;
        result[i] = ok;
        f.className = 'fb ' + (ok ? 'ok' : 'no');
        f.textContent = ok ? 'Correct!' : 'You chose ' + sel;
        e.target.style.display = 'none';
        reveal(i);
        updateScore();
      });
    }
    const revBtn = document.getElementById('rs-revealAll');
    if (revBtn) revBtn.onclick = () => passage.paragraphs.forEach((_, i) => reveal(i));
    const rstBtn = document.getElementById('rs-resetAll');
    if (rstBtn) {
      rstBtn.onclick = () => {
        passage.paragraphs.forEach((_, i) => {
          const r = document.getElementById('rs-row' + i);
          if (r) r.classList.remove('done');
          const q = document.getElementById('rs-q' + i);
          if (q) q.value = '';
          const f = document.getElementById('rs-f' + i);
          if (f) f.textContent = '';
          const chk = mapEl ? mapEl.querySelector(`[data-check="${i}"]`) : null;
          if (chk) chk.style.display = '';
        });
        for (const k in result) delete result[k];
        updateScore();
      };
    }

    // Signal toggle
    const sigBtn = document.getElementById('rs-sig');
    if (sigBtn && readerViewEl) {
      sigBtn.onclick = () => {
        const on = readerViewEl.classList.toggle('signals');
        sigBtn.classList.toggle('on', on);
        sigBtn.textContent = on ? 'Hide signal words' : 'Show signal words';
      };
    }

    // Timer
    let secs = 0;
    const clock = document.getElementById('rs-clock');
    const tStart = document.getElementById('rs-tStart');
    const tReset = document.getElementById('rs-tReset');
    const draw = () => {
      if (!clock) return;
      clock.textContent = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
      clock.classList.toggle('over', secs > suggestedMin * 60);
    };
    if (tStart) {
      tStart.onclick = () => {
        if (rsPassageTimer) {
          clearInterval(rsPassageTimer);
          rsPassageTimer = null;
          tStart.textContent = 'Resume';
          tStart.classList.remove('on');
        } else {
          rsPassageTimer = setInterval(() => { secs++; draw(); }, 1000);
          tStart.textContent = 'Pause';
          tStart.classList.add('on');
        }
      };
    }
    if (tReset) {
      tReset.onclick = () => {
        clearInterval(rsPassageTimer);
        rsPassageTimer = null;
        secs = 0;
        draw();
        if (tStart) { tStart.textContent = 'Start timer'; tStart.classList.remove('on'); }
      };
    }

    // Font size & theme (scoped to #reader-view)
    let fs = 17;
    const setFs = d => {
      fs = Math.min(23, Math.max(14, fs + d));
      if (readerViewEl) readerViewEl.style.setProperty('--fs', fs + 'px');
    };
    const fsUp = document.getElementById('rs-fsUp');
    const fsDown = document.getElementById('rs-fsDown');
    const themeBtn = document.getElementById('rs-theme');
    if (fsUp) fsUp.onclick = () => setFs(1);
    if (fsDown) fsDown.onclick = () => setFs(-1);
    if (themeBtn && readerViewEl) {
      themeBtn.onclick = () => {
        const dark = readerViewEl.dataset.theme ? readerViewEl.dataset.theme === 'dark' : false;
        readerViewEl.dataset.theme = dark ? 'light' : 'dark';
      };
    }

    // Tooltip events (bound once globally, reads state.currentReadingPassage)
    if (!rsTipEventsBound) {
      rsTipEventsBound = true;
      const showTip = el => {
        hideRsVocTip();
        const cur = state.currentReadingPassage;
        if (!cur || !cur.keyVocab) return;
        const v = cur.keyVocab[el.dataset.v];
        if (!v) return;
        rsVocTip = document.createElement('div');
        rsVocTip.className = 'rs-voc-tip';
        rsVocTip.innerHTML = `<b>${escapeHtml(v.word)}</b> <i>${escapeHtml(v.type)}</i><br>${escapeHtml(v.meaning)}<br><span class="bn">${escapeHtml(v.bangla)}</span><br><span style="opacity:.75">≈ ${escapeHtml(v.synonyms)}</span>`;
        document.body.appendChild(rsVocTip);
        const r = el.getBoundingClientRect();
        const t = rsVocTip.getBoundingClientRect();
        const left = Math.min(Math.max(8, r.left + window.scrollX), window.scrollX + document.documentElement.clientWidth - t.width - 8);
        let top = r.top + window.scrollY - t.height - 8;
        if (r.top - t.height < 70) top = r.bottom + window.scrollY + 8;
        rsVocTip.style.left = left + 'px';
        rsVocTip.style.top = top + 'px';
      };
      document.addEventListener('mouseover', e => { if (e.target.classList && e.target.classList.contains('voc')) showTip(e.target); });
      document.addEventListener('mouseout', e => { if (e.target.classList && e.target.classList.contains('voc')) hideRsVocTip(); });
      document.addEventListener('click', e => { if (e.target.classList && e.target.classList.contains('voc')) showTip(e.target); else hideRsVocTip(); });
      document.addEventListener('focusin', e => { if (e.target.classList && e.target.classList.contains('voc')) showTip(e.target); });
      window.addEventListener('scroll', hideRsVocTip, { passive: true });
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // --- 60-Day IELTS Routine & Roadmap (Moktadir's IELTS School Framework) ---
  function convertToBanglaNumber(number) {
    const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return number.toString().split('').map(digit => banglaDigits[digit] || digit).join('');
  }

  function getCompletedRoadmapDays() {
    try {
      const saved = localStorage.getItem('mis_roadmap_progress');
      if (saved) return JSON.parse(saved);
      return [1, 2]; // Initial sample progress matching reference design
    } catch (e) {
      console.error('Error reading mis_roadmap_progress:', e);
    }
    return [1, 2];
  }

  function saveCompletedRoadmapDays(days) {
    localStorage.setItem('mis_roadmap_progress', JSON.stringify(days));
  }

  function getRoadmapTasks() {
    return (typeof ROADMAP_TASKS !== 'undefined') ? ROADMAP_TASKS : {};
  }

  function renderRoadmapCalendar(filter = 'all') {
    state.currentRoadmapFilter = filter;
    if (!dom.calendarGrid) return;

    const completed = getCompletedRoadmapDays();
    const tasks = getRoadmapTasks();

    let daysToDisplay = [];
    for (let i = 1; i <= 60; i++) {
      if (filter === 'all') {
        daysToDisplay.push(i);
      } else if (filter === 'w1' && i >= 1 && i <= 7) {
        daysToDisplay.push(i);
      } else if (filter === 'w2' && i >= 8 && i <= 14) {
        daysToDisplay.push(i);
      } else if (filter === 'w3' && i >= 15 && i <= 21) {
        daysToDisplay.push(i);
      } else if (filter === 'w4' && i >= 22 && i <= 28) {
        daysToDisplay.push(i);
      } else if (filter === 'w5' && i >= 29 && i <= 35) {
        daysToDisplay.push(i);
      } else if (filter === 'w6' && i >= 36 && i <= 42) {
        daysToDisplay.push(i);
      } else if (filter === 'w7' && i >= 43 && i <= 49) {
        daysToDisplay.push(i);
      } else if (filter === 'w8' && i >= 50 && i <= 60) {
        daysToDisplay.push(i);
      } else if (filter === 'completed' && completed.includes(i)) {
        daysToDisplay.push(i);
      } else if (filter === 'pending' && !completed.includes(i)) {
        daysToDisplay.push(i);
      }
    }

    // Determine current / in-progress target day (active selection or next uncompleted)
    let nextUncompleted = 1;
    for (let d = 1; d <= 60; d++) {
      if (!completed.includes(d)) {
        nextUncompleted = d;
        break;
      }
    }
    const currentTargetDay = state.currentSelectedDay || 26;

    let html = '';
    daysToDisplay.forEach(dayNum => {
      const isDone = completed.includes(dayNum);
      const isCurrent = (!isDone && dayNum === currentTargetDay);

      html += `<button type="button" id="day-${dayNum}" aria-pressed="${isDone ? 'true' : 'false'}" onclick="window.ieltsApp.openRoadmapDayModal(${dayNum})" title="Day ${dayNum} Task">${dayNum}</button>`;
    });

    if (daysToDisplay.length === 0) {
      html = `<div style="grid-column: 1 / -1; text-align:center; padding: 40px; color:var(--text-muted);">No days match this filter.</div>`;
    }

    dom.calendarGrid.innerHTML = html;
    updateRoadmapProgressUI();
  }

  function updateRoadmapProgressUI() {
    const completed = getCompletedRoadmapDays();
    const count = completed.length;
    const pct = Math.round((count / 60) * 100);

    if (dom.progressText) {
      dom.progressText.textContent = `${count} of 60 days completed`;
    }
    if (dom.progressPct) {
      dom.progressPct.textContent = `${pct}%`;
    }
    if (dom.progressBar) {
      dom.progressBar.style.width = `${pct}%`;
    }
  }

  function filterRoadmap(filter) {
    document.querySelectorAll('[data-roadmap-filter]').forEach(btn => {
      if (btn.getAttribute('data-roadmap-filter') === filter) btn.classList.add('active');
      else btn.classList.remove('active');
    });
    renderRoadmapCalendar(filter);
  }

  function getRoutineDateLabel(dayNumber) {
    // Anchored to Day 2 = Sunday, 27/12/2026 => Day 1 = Saturday, 26/12/2026
    const base = new Date(2026, 11, 26); // Month is 0-indexed (11 = December)
    base.setDate(base.getDate() + (Number(dayNumber) - 1));
    const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dd = String(base.getDate()).padStart(2, '0');
    const mm = String(base.getMonth() + 1).padStart(2, '0');
    const yyyy = base.getFullYear();
    return `Day ${dayNumber} · ${weekdays[base.getDay()]}, ${dd}/${mm}/${yyyy}`;
  }

  function openRoutineTask(key, dayNumber) {
    const day = Number(dayNumber) || 1;
    closeRoadmapModal();

    const flashTarget = (el) => {
      if (!el) return;
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.remove('iw-dr-target-flash');
      void el.offsetWidth;
      el.classList.add('iw-dr-target-flash');
      setTimeout(() => el.classList.remove('iw-dr-target-flash'), 1600);
    };

    switch (key) {
      case 'shadowing': {
        showShadowingView();
        setTimeout(() => flashTarget(document.getElementById('media-card-shadowing')), 140);
        break;
      }
      case 'reading': {
        const passages = (typeof READING_SKILLS_PASSAGES !== 'undefined') ? READING_SKILLS_PASSAGES : (state.readingPassages || []);
        const target = passages.find(p => Number(p.number) === day);
        if (target && target.id) showReaderView(target.id);
        else showReadingSkillsSelection();
        break;
      }
      case 'bbc': {
        showPodcastView();
        filterMediaCards('bbc');
        setTimeout(() => flashTarget(document.getElementById('podcast-cards-grid')), 140);
        break;
      }
      case 'writing': {
        const list = (typeof window.ESSAY_SKILL_BUILDER_DATA !== 'undefined') ? window.ESSAY_SKILL_BUILDER_DATA : [];
        if (Array.isArray(list) && list.some(e => Number(e.num) === day)) {
          openEssayBuilderSheet(day);
        } else {
          showEssaySkillBuilder();
        }
        break;
      }
      case 'ted': {
        showPodcastView();
        filterMediaCards('ted');
        setTimeout(() => flashTarget(document.getElementById('podcast-cards-grid')), 140);
        break;
      }
      case 'vocab': {
        openVocabDayModal(day);
        break;
      }
      case 'paraphrase': {
        if (day >= 31 && day <= 40) {
          const ch = day - 30;
          if (typeof openLinkingWordsChapter === 'function') openLinkingWordsChapter(ch);
          else showLinkingWordsView();
        } else if (day >= 41 && day <= 50) {
          const f = day - 40;
          if (typeof openSentenceFormula === 'function') openSentenceFormula(f);
          else { showLinkingWordsView(); toggleLinkingWordsRef('formulas'); }
        } else {
          showVocabNotesView();
        }
        break;
      }
      case 'listening': {
        showListeningView();
        break;
      }
      case 'listening-paraphrase': {
        if (window.ListeningParaphrases && typeof window.ListeningParaphrases.openDay === 'function') {
          window.ListeningParaphrases.openDay(day);
        } else if (window.ListeningParaphrases && typeof window.ListeningParaphrases.openHub === 'function') {
          window.ListeningParaphrases.openHub();
        } else {
          showListeningView();
        }
        break;
      }
      case 'spelling': {
        showSpellingPracticeView();
        break;
      }
      default:
        break;
    }
  }

  function buildDailyRoutineHtml(dayNumber) {
    const day = Number(dayNumber) || 1;
    let paraphraseItem;
    if (day >= 31 && day <= 40) {
      const ch = day - 30;
      paraphraseItem = { key: 'paraphrase', title: 'Linking Words for IELTS Writing', desc: `Complete Chapter ${ch} of 10 (Day ${day}).` };
    } else if (day >= 41 && day <= 50) {
      const f = day - 40;
      paraphraseItem = { key: 'paraphrase', title: '10 Sentence Formulas for IELTS Writing (Band 7.5–8)', desc: `Complete Formula ${f} of 10 (Day ${day}).` };
    } else {
      paraphraseItem = { key: 'paraphrase', title: 'Reading Paraphrase', desc: `Complete Day ${dayNumber}.` };
    }
    const items = [
      { key: 'shadowing', title: 'Shadowing', desc: `Complete Shadowing 1, Practice ${dayNumber}.` },
      { key: 'reading', title: 'Reading Skills Build-Up', desc: `Complete the Day ${dayNumber} passage.` },
      { key: 'bbc', title: 'BBC Podcast', desc: 'Listen to one podcast twice.' },
      { key: 'writing', title: 'Writing Skills Build-Up', desc: `Complete Day ${dayNumber} Writing Analysis and write by following the examples.` },
      { key: 'ted', title: 'TED Talks', desc: 'Practice audio listening.' },
      { key: 'vocab', title: 'Vocabulary', desc: `Complete Day ${dayNumber}.` },
      paraphraseItem,
      { key: 'listening', title: 'Short Listening Practice', desc: 'Complete two listening exercises.' },
      { key: 'listening-paraphrase', title: 'Listening Paraphrases', desc: `Complete Day ${dayNumber} (60-Day Listening Paraphrases).` },
      { key: 'spelling', title: 'Spelling Practice', desc: `Complete Day ${dayNumber}.` }
    ];
    const dateLabel = getRoutineDateLabel(dayNumber);
    return `
      <div class="iw-dr-wrap" data-dr-day="${dayNumber}">
        <div class="iw-dr-head">
          <div class="iw-dr-brand">IELTS WARRIORS</div>
          <p class="iw-dr-date">${dateLabel}</p>
          <div class="iw-dr-progress-track" aria-hidden="true">
            <div class="iw-dr-progress-fill" id="iw-dr-progress-fill" style="width:0%"></div>
          </div>
          <p class="iw-dr-count" id="iw-dr-count">0 / ${items.length} done</p>
        </div>
        <div class="iw-dr-list">
          ${items.map((it, idx) => `
            <div class="iw-dr-item" data-idx="${idx}">
              <label class="iw-dr-check-wrap">
                <input type="checkbox" id="d${dayNumber}-dr-${idx + 1}" class="iw-dr-cb">
                <span class="iw-dr-text">
                  <b>${it.title}</b>
                  <small>${it.desc}</small>
                </span>
              </label>
              <button type="button" class="iw-dr-open-btn" data-dr-go="${it.key}" aria-label="Open ${it.title}">Open &rarr;</button>
            </div>
          `).join('')}
        </div>
        <div class="iw-dr-goal">
          <b>Daily Goal:</b> Complete all the core tasks and focus on understanding, pronunciation, vocabulary, and accuracy.
        </div>
        <div class="iw-dr-actions">
          <button type="button" class="iw-dr-reset-btn" id="iw-dr-reset-btn">Reset Day ${dayNumber}</button>
        </div>
      </div>
    `;
  }

  function openRoadmapDayModal(dayNumber) {
    state.currentSelectedDay = dayNumber;
    renderRoadmapCalendar(state.currentRoadmapFilter || 'all');
    const completed = getCompletedRoadmapDays();
    const isDone = completed.includes(dayNumber);

    if (dom.modalDayTitle) {
      dom.modalDayTitle.textContent = `Day ${dayNumber} Daily Routine`;
    }

    // Determine Phase Tag
    let phase = 'Phase 1: Foundation';
    if (dayNumber > 15 && dayNumber <= 30) phase = 'Phase 2: Question Types & Skills';
    else if (dayNumber > 30 && dayNumber <= 45) phase = 'Phase 3: Speed & Mocks';
    else if (dayNumber > 45) phase = 'Phase 4: Final Exam Readiness';
    if (dom.modalPhaseTag) dom.modalPhaseTag.textContent = phase;

    if (dom.modalTaskDetails) {
      dom.modalTaskDetails.innerHTML = buildDailyRoutineHtml(dayNumber);
      const storageKey = `ielts-day${dayNumber}`;
      let saved = [];
      try { saved = JSON.parse(localStorage.getItem(storageKey)) || []; } catch (_) { saved = []; }

      const checkboxes = Array.from(dom.modalTaskDetails.querySelectorAll('.iw-dr-cb'));
      const fillEl = document.getElementById('iw-dr-progress-fill');
      const countEl = document.getElementById('iw-dr-count');
      const resetBtn = document.getElementById('iw-dr-reset-btn');

      const syncRoutine = () => {
        const vals = checkboxes.map(cb => cb.checked);
        const doneN = vals.filter(Boolean).length;
        const pct = checkboxes.length ? Math.round((doneN / checkboxes.length) * 100) : 0;
        if (fillEl) fillEl.style.width = pct + '%';
        if (countEl) countEl.textContent = `${doneN} / ${checkboxes.length} done`;
        checkboxes.forEach(cb => {
          const lbl = cb.closest('.iw-dr-item');
          if (lbl) lbl.classList.toggle('is-checked', cb.checked);
        });
        try { localStorage.setItem(storageKey, JSON.stringify(vals)); } catch (_) {}
      };

      checkboxes.forEach((cb, k) => {
        cb.checked = isDone ? true : !!saved[k];
        cb.addEventListener('change', syncRoutine);
      });

      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          checkboxes.forEach(cb => { cb.checked = false; });
          try { localStorage.removeItem(storageKey); } catch (_) {}
          syncRoutine();
        });
      }

      dom.modalTaskDetails.querySelectorAll('.iw-dr-open-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          openRoutineTask(btn.getAttribute('data-dr-go'), dayNumber);
        });
      });

      syncRoutine();
    }

    if (dom.completeTaskBtn) {
      if (isDone) {
        dom.completeTaskBtn.textContent = 'Mark as Incomplete ↺';
        dom.completeTaskBtn.style.background = '#475569';
      } else {
        dom.completeTaskBtn.textContent = 'Mark as Complete';
        dom.completeTaskBtn.style.background = 'linear-gradient(135deg, #0e332d 0%, #1b5e52 100%)';
      }
    }

    if (dom.taskModal) {
      dom.taskModal.style.display = 'flex';
    }
  }

  function closeRoadmapModal() {
    if (dom.taskModal) {
      dom.taskModal.style.display = 'none';
    }
  }

  function toggleCurrentDayComplete() {
    const dayNumber = state.currentSelectedDay;
    if (!dayNumber) return;

    let completed = getCompletedRoadmapDays();
    if (completed.includes(dayNumber)) {
      completed = completed.filter(d => d !== dayNumber);
    } else {
      completed.push(dayNumber);
      // Also mark all checkboxes for this day as checked
      if (dom.modalTaskDetails) {
        dom.modalTaskDetails.querySelectorAll('input[type="checkbox"]').forEach(cb => {
          cb.checked = true;
          const boxId = cb.id || '';
          if (boxId) localStorage.setItem(`mis_task_checkbox_${dayNumber}_${boxId}`, 'true');
        });
      }
    }

    saveCompletedRoadmapDays(completed);
    updateRoadmapProgressUI();
    renderRoadmapCalendar(state.currentRoadmapFilter || 'all');
    closeRoadmapModal();
  }

  // --- CD IELTS Exam Simulation ---
  function populateTestSelector() {
    if (!dom.testSelector) return;
    dom.testSelector.innerHTML = '';
    state.tests.forEach(t => {
      const opt = document.createElement('option');
      opt.value = t.id;
      opt.textContent = t.title;
      dom.testSelector.appendChild(opt);
    });
  }

  function loadTest(testId) {
    const found = state.tests.find(t => t.id === testId);
    if (!found) return;
    if (isTask2) {
      markWritingDone('ielts_t2_completed_v1', found.id);
      renderWritingTask2(state.currentTask2Filter || 'all');
    } else {
      markWritingDone('ielts_t1_completed_v1', found.id);
      renderWritingTask1(state.currentTask1Filter || 'all');
    }

    state.currentTest = found;
    state.currentPartIndex = 0;
    state.userAnswers = {};
    state.flaggedQuestions.clear();
    state.isSubmitted = false;
    state.isReviewMode = false;
    state.selectedHeadingForPlacement = null;

    // Reset elapsed timer to 00:00
    state.elapsedSeconds = 0;
    state.maxSeconds = found.duration || 3600;
    state.isPaused = false;

    dom.checkAnswersBtn.textContent = 'Check Answers';
    dom.checkAnswersBtn.style.display = 'block';

    const firstQ = found.parts[0]?.questionGroups[0]?.questions[0]?.number || 1;
    state.currentQuestionNumber = firstQ;

    renderCurrentPart();
    updateTimerDisplay();
    startTimer();
  }

  function renderCurrentPart() {
    if (!state.currentTest) return;
    const part = state.currentTest.parts[state.currentPartIndex];
    if (!part) return;

    const isFullMock = state.currentTest.category === 'full' || state.currentTest.parts.length === 3;
    if (isFullMock) {
      dom.bannerPartTitle.textContent = `${state.currentTest.title} • ${part.passage.title} (${part.range})`;
    } else {
      dom.bannerPartTitle.textContent = `${part.title} - ${part.passage.title}`;
    }
    dom.bannerInstructions.textContent = part.instructions || `Read the text and answer ${part.range}.`;

    renderPassage(part);
    renderQuestions(part);
    renderBottomNavBar();
    updateFlagBtn();
    highlightActiveQuestion();
  }

  function renderPassage(part) {
    const p = part.passage;
    let html = `
      <div class="passage-header">
        <h1 class="passage-title">${escapeHtml(p.title)}</h1>
        ${p.subtitle ? `<div class="passage-subtitle">${escapeHtml(p.subtitle)}</div>` : ''}
      </div>
      <div class="passage-body" id="passage-text-container">
    `;

    if (p.paragraphs && p.paragraphs.length > 0) {
      p.paragraphs.forEach(sec => {
        html += `<div class="passage-section" id="section-${sec.id}">`;

        // Matching Headings Drop Zone
        if (sec.headingQuestion) {
          const qNum = sec.headingQuestion;
          const placedVal = state.userAnswers[qNum] || '';

          html += `
            <div class="heading-drop-zone ${placedVal ? 'has-placed' : ''}" 
                 id="drop-zone-${qNum}" 
                 data-question-number="${qNum}"
                 onclick="window.ieltsApp.handleDropZoneClick(${qNum})"
                 title="Drag a heading here or click to place">
              ${placedVal ? `
                <div class="placed-heading-chip">
                  <span>${escapeHtml(placedVal)}</span>
                  ${!state.isReviewMode ? `
                    <button class="remove-heading-btn" title="Remove" onclick="event.stopPropagation(); window.ieltsApp.removePlacedHeading(${qNum})">×</button>
                  ` : ''}
                </div>
              ` : `
                <span class="drop-zone-placeholder">[ ${qNum} ] Drop heading here</span>
              `}
            </div>
          `;
        }

        if (sec.label && !sec.headingQuestion) {
          html += `<div class="section-label">${escapeHtml(sec.label)}</div>`;
        }

        html += `<p class="passage-paragraph">${formatParagraphText(sec.text)}</p>`;
        html += `</div>`;
      });
    }

    html += `</div>`;
    dom.passagePane.innerHTML = html;

    setupPassageDropZones();
  }

  function formatParagraphText(text) {
    return escapeHtml(text).replace(/\n/g, '<br>');
  }

  function renderQuestions(part) {
    let html = '';

    part.questionGroups.forEach(group => {
      html += `
        <div class="question-group-header">
          <h2 class="question-group-title">${escapeHtml(group.range || '')}</h2>
          <div class="question-group-instructions">${escapeHtml(group.instructions || '')}</div>
        </div>
      `;

      if (group.type === 'diagram-labeling' && group.image) {
        html += `
          <div class="diagram-container">
            ${group.title ? `<h3 style="margin-bottom:10px; font-weight:700;">${escapeHtml(group.title)}</h3>` : ''}
            <img src="${group.image}" alt="Diagram" class="diagram-image">
          </div>
        `;
      }

      // Matching Headings List
      if (group.type === 'matching-headings' && group.headings) {
        html += `
          <div class="headings-box">
            <div class="headings-box-title">List of Headings:</div>
            <div class="headings-list">
        `;
        group.headings.forEach((heading, idx) => {
          const headingNum = heading.split('.')[0].trim();
          const isPlaced = Object.values(state.userAnswers).some(ans => {
            if (typeof ans !== 'string') return false;
            return ans.trim() === headingNum || ans.trim() === heading.trim();
          });

          html += `
            <div class="heading-chip ${isPlaced ? 'placed' : ''} ${(state.selectedHeadingForPlacement && state.selectedHeadingForPlacement.toLowerCase() === headingNum.toLowerCase()) ? 'active picked-up' : ''}" 
                 id="heading-chip-${idx}"
                 draggable="${!isPlaced && !state.isReviewMode}"
                 data-heading="${escapeHtml(heading)}"
                 data-roman="${escapeHtml(headingNum)}"
                 title="${isPlaced ? 'Already placed in a section' : 'Drag this heading into a gap on the left, or click to select'}"
                 onclick="window.ieltsApp.selectHeadingForPlacement('${escapeHtml(headingNum)}')">
              ${escapeHtml(heading)}
            </div>
          `;
        });
        html += `
            </div>
          </div>
        `;
      }

      if (['summary-completion', 'notes-completion', 'sentence-completion', 'flow-chart-completion', 'table-completion'].includes(group.type)) {
        html += renderNotesOrSummaryGroup(group);
      } else {
        group.questions.forEach(q => {
          html += renderSingleQuestion(q, group);
        });
      }
    });

    html += `
      <div class="pane-navigation-controls">
        <button class="nav-arrow-btn" id="pane-prev-btn" onclick="window.ieltsApp.goToPrevQuestion()" title="Previous Question">&lt;</button>
        <button class="nav-arrow-btn" id="pane-next-btn" onclick="window.ieltsApp.goToNextQuestion()" title="Next Question">&gt;</button>
      </div>
    `;

    dom.questionsPane.innerHTML = html;
    setupDraggableHeadings();
  }



  function renderGapInputHTML(q) {
    const num = q.number;
    const userAnswer = state.userAnswers[num] || '';
    const isFlagged = state.flaggedQuestions.has(num);
    const isActive = num === state.currentQuestionNumber;

    let reviewHtml = '';
    let statusClass = '';
    if (state.isReviewMode) {
      const isCorrect = checkIsAnswerCorrect(q, userAnswer);
      statusClass = isCorrect ? 'ok' : 'bad';
      const correctStr = (q.correctAnswers || []).join(' OR ');
      reviewHtml = isCorrect
        ? ` <span class="ans ok-text">✔</span>`
        : ` <span class="ans bad-text">✔ Correct answer: <strong>${escapeHtml(correctStr)}</strong></span>` +
        (q.evidence ? ` <button type="button" class="locate-evidence-btn mini" onclick="window.ieltsApp.locateEvidence(${num})" title="Show in Passage">Show in Passage</button>` : '');
    }

    return `<span class="gap-slot ${isFlagged ? 'flagged' : ''}" id="gap-slot-${num}">` +
      `<b class="n-badge ${isActive ? 'active' : ''}">${num}</b> ` +
      `<input type="text" ` +
      `class="cd-gap-input ${statusClass} ${userAnswer ? 'has-val' : ''}" ` +
      `id="input-q-${num}" ` +
      `name="t${num}" ` +
      `data-qnum="${num}" ` +
      `value="${escapeHtml(String(userAnswer))}" ` +
      `autocomplete="off" ` +
      `spellcheck="false" ` +
      `${state.isReviewMode ? 'disabled' : ''} ` +
      `onfocus="window.ieltsApp.setActiveQuestion(${num})" ` +
      `oninput="window.ieltsApp.handleAnswerChange(${num}, this.value)">` +
      reviewHtml +
      `</span>`;
  }

  function renderNotesOrSummaryGroup(group) {
    let mainTitle = group.title || '';

    let html = `<div class="notes" id="group-notes-${group.range || ''}">`;
    if (mainTitle) {
      html += `<h4 class="notes-main-title" style="font-size:17px">${escapeHtml(mainTitle)}</h4>`;
    }

    let lastHeading = '';

    group.questions.forEach((q) => {
      const num = q.number;
      let prompt = (q.prompt || '').trim();
      let suffix = (q.suffix || '').trim();
      const isFlagged = state.flaggedQuestions.has(num);
      const isActive = num === state.currentQuestionNumber;

      // Extract section/heading prefix (e.g., "Appearance:", "Nesting:", "Hunting:", etc.)
      let currentHeading = '';
      const headingMatch = prompt.match(/^([A-Za-z0-9\s,'’()–—-]+):\s*(.*)$/);
      if (headingMatch) {
        currentHeading = headingMatch[1].trim();
        prompt = headingMatch[2].trim();
      }

      // Output <h4> if new section heading detected
      if (currentHeading && currentHeading.toLowerCase() !== lastHeading.toLowerCase()) {
        html += `<h4>${escapeHtml(currentHeading)}</h4>`;
        lastHeading = currentHeading;
      }

      const inputHtml = renderGapInputHTML(q);
      const exactBracket = new RegExp('\\[\\s*' + num + '\\s*\\]', 'g');
      const anyBracket = /\\[\\s*\\d+\\s*\\]/g;

      let lineHtml = '';
      if (exactBracket.test(prompt)) {
        lineHtml = escapeHtml(prompt).replace(exactBracket, inputHtml);
      } else if (anyBracket.test(prompt)) {
        lineHtml = escapeHtml(prompt).replace(anyBracket, inputHtml);
      } else if (prompt.endsWith('?')) {
        lineHtml = `<div class="short-answer-prompt">${escapeHtml(prompt)}</div><div class="short-answer-input-row">${inputHtml}</div>`;
      } else {
        lineHtml = escapeHtml(prompt) + ' ' + inputHtml + (suffix ? ' ' + escapeHtml(suffix) : '');
      }

      html += `
        <p class="notes-item question-item ${isActive ? 'active active-focus' : ''} ${isFlagged ? 'flagged' : ''}" 
           id="question-item-${num}" 
           data-qnum="${num}"
           onclick="window.ieltsApp.setActiveQuestion(${num})">
          – ${lineHtml}
        </p>
      `;

      // Render contextAfter line if present (e.g. non-question bullet in original exam)
      if (q.contextAfter) {
        html += `<p class="notes-bullet-context">– ${escapeHtml(q.contextAfter)}</p>`;
      }
    });

    html += `</div>`;
    return html;
  }

  function renderSingleQuestion(q, group) {
    const isFlagged = state.flaggedQuestions.has(q.number);
    const userAnswer = state.userAnswers[q.number] || '';
    const isActive = q.number === state.currentQuestionNumber;

    let html = `
      <div class="question-item ${isActive ? 'active active-focus' : ''} ${isFlagged ? 'flagged' : ''}" 
           id="question-item-${q.number}" 
           data-qnum="${q.number}"
           onclick="window.ieltsApp.setActiveQuestion(${q.number})">
        <div class="question-header-row">
          <span class="question-num-tag">${q.number}</span>
          <div class="question-prompt">
            ${escapeHtml(q.prompt || '')}
            ${q.suffix ? ` <span class="prompt-suffix">${escapeHtml(q.suffix)}</span>` : ''}
          </div>
        </div>
    `;

    // 1. True / False / Not Given & Yes / No / Not Given
    if (group.type === 'true-false-not-given' || group.type === 'yes-no-not-given') {
      const options = group.type === 'yes-no-not-given'
        ? ['YES', 'NO', 'NOT GIVEN']
        : ['TRUE', 'FALSE', 'NOT GIVEN'];

      html += `<div class="opts tfng-options" style="margin-top:8px;">`;
      options.forEach(opt => {
        const isSelected = String(userAnswer).toUpperCase() === opt;
        let reviewClass = '';
        if (state.isReviewMode) {
          const isCorrect = (q.correctAnswers || []).some(c => String(c).toUpperCase() === opt);
          if (isCorrect) reviewClass = 'ok';
          else if (isSelected) reviewClass = 'bad';
        }
        html += `
          <label class="tfng-label ${isSelected ? 'active selected' : ''} ${reviewClass}" 
                 data-option="${opt}"
                 id="tfng-lbl-${q.number}-${opt}">
            <input type="radio" 
                   name="q-${q.number}" 
                   value="${opt}" 
                   ${isSelected ? 'checked' : ''} 
                   ${state.isReviewMode ? 'disabled' : ''}
                   onchange="window.ieltsApp.handleAnswerChange(${q.number}, '${opt}')">
            ${opt}
          </label>
        `;
      });
      html += `</div>`;
    }
    // 2. Short Answer / Diagram Labeling (when rendered singly)
    else if (group.type === 'short-answer' || group.type === 'diagram-labeling') {
      html += `
        <div class="cd-short-answer-row" style="margin: 10px 0 14px; display:flex; align-items:center; gap:10px;">
          <span class="cd-gap-badge">[ ${q.number} ]</span>
          <input type="text" 
                 class="cd-gap-input full-width ${userAnswer ? 'has-val' : ''}" 
                 id="input-q-${q.number}" 
                 data-qnum="${q.number}"
                 placeholder="Type your answer here..." 
                 value="${escapeHtml(String(userAnswer))}"
                 autocomplete="off"
                 spellcheck="false"
                 ${state.isReviewMode ? 'disabled' : ''}
                 onfocus="window.ieltsApp.setActiveQuestion(${q.number})"
                 oninput="window.ieltsApp.handleAnswerChange(${q.number}, this.value)">
        </div>
      `;
    }
    // 2B. Matching Information (Paragraphs A-G)
    else if (group.type === 'matching-information') {
      const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
      html += `
        <div class="matching-info-pills" style="display:flex; flex-wrap:wrap; gap:8px; margin:10px 0 12px;">
      `;
      letters.forEach(letter => {
        const isSelected = String(userAnswer).toUpperCase() === letter;
        html += `
          <button type="button" 
                  class="matching-pill-btn ${isSelected ? 'active selected' : ''}" 
                  style="min-width:38px; height:36px; padding:0 12px; border-radius:8px; font-weight:700; font-size:0.9rem; border:1.5px solid ${isSelected ? '#2563eb' : '#cbd5e1'}; background:${isSelected ? '#2563eb' : '#ffffff'}; color:${isSelected ? '#ffffff' : '#1e293b'}; cursor:pointer; transition:all 0.15s ease;"
                  ${state.isReviewMode ? 'disabled' : ''}
                  onclick="window.ieltsApp.handleAnswerChange(${q.number}, '${letter}')">
            ${letter}
          </button>
        `;
      });
      html += `
        </div>
        <div class="blank-input-row" style="margin-bottom:12px; display:flex; align-items:center; gap:8px;">
          <span style="font-size:0.85rem; color:#64748b; font-weight:600;">Or type letter:</span>
          <input type="text" 
                 class="blank-text-input" 
                 id="input-q-${q.number}"
                 maxlength="2"
                 placeholder="A" 
                 value="${escapeHtml(String(userAnswer))}"
                 style="max-width:70px; text-transform:uppercase; text-align:center; font-weight:800; font-size:1rem; padding:6px 10px; border:1.5px solid #cbd5e1; border-radius:6px;"
                 ${state.isReviewMode ? 'disabled' : ''}
                 oninput="window.ieltsApp.handleAnswerChange(${q.number}, this.value.toUpperCase())">
        </div>
      `;
    }
    // 3. Multiple Choice
    else if (group.type === 'multiple-choice') {
      html += `<div class="mcq-options">`;
      (q.options || []).forEach(opt => {
        const isSelected = String(userAnswer).toUpperCase() === opt.letter.toUpperCase();
        html += `
          <label class="mcq-option-label ${isSelected ? 'active selected' : ''}" data-letter="${opt.letter}">
            <input type="radio" 
                   name="q-${q.number}" 
                   value="${opt.letter}" 
                   ${isSelected ? 'checked' : ''}
                   ${state.isReviewMode ? 'disabled' : ''}
                   onchange="window.ieltsApp.handleAnswerChange(${q.number}, '${opt.letter}')"
                   style="display:none">
            <span class="mcq-letter">${opt.letter}</span>
            <span class="mcq-text">${escapeHtml(opt.text)}</span>
          </label>
        `;
      });
      html += `</div>`;
    }
    // 4. Multiple Choice Multi
    else if (group.type === 'multiple-choice-multi') {
      const selectedArr = Array.isArray(userAnswer) ? userAnswer : (userAnswer ? [userAnswer] : []);
      html += `<div class="mcq-options">`;
      (group.options || []).forEach(opt => {
        const isSelected = selectedArr.includes(opt.letter);
        html += `
          <label class="mcq-option-label ${isSelected ? 'active selected' : ''}" data-letter="${opt.letter}">
            <input type="checkbox" 
                   name="q-${q.number}" 
                   value="${opt.letter}" 
                   ${isSelected ? 'checked' : ''}
                   ${state.isReviewMode ? 'disabled' : ''}
                   onchange="window.ieltsApp.handleMultiChoiceChange(${q.number}, '${opt.letter}', ${group.maxChoices || 2})"
                   style="display:none">
            <span class="mcq-letter">${opt.letter}</span>
            <span class="mcq-text">${escapeHtml(opt.text)}</span>
          </label>
        `;
      });
      html += `</div>`;
    }
    // 5. Matching Researchers
    else if (group.type === 'matching-researchers') {
      html += `<div class="tfng-options">`;
      (group.researchers || []).forEach(r => {
        const isSelected = String(userAnswer).toUpperCase() === r.code.toUpperCase();
        html += `
          <label class="tfng-label ${isSelected ? 'active selected' : ''}" data-option="${r.code}" id="tfng-lbl-${q.number}-${r.code}">
            <input type="radio" 
                   name="q-${q.number}" 
                   value="${r.code}" 
                   ${isSelected ? 'checked' : ''}
                   ${state.isReviewMode ? 'disabled' : ''}
                   onchange="window.ieltsApp.handleAnswerChange(${q.number}, '${r.code}')">
            ${r.code} - ${escapeHtml(r.name)}
          </label>
        `;
      });
      html += `</div>`;
    }
    // 6. Matching Headings (Interactive Roman numeral pills + input)
    else if (group.type === 'matching-headings') {
      const romanList = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x'];
      html += `
        <div class="matching-headings-pills" style="display:flex; flex-wrap:wrap; gap:6px; margin:8px 0 10px;">
      `;
      romanList.forEach(r => {
        const isSelected = String(userAnswer).toLowerCase() === r;
        html += `
          <button type="button" 
                  class="matching-pill-btn ${isSelected ? 'active selected' : ''}" 
                  style="min-width:34px; height:32px; padding:0 10px; border-radius:6px; font-weight:700; font-size:0.82rem; border:1.5px solid ${isSelected ? '#2563eb' : '#cbd5e1'}; background:${isSelected ? '#2563eb' : '#ffffff'}; color:${isSelected ? '#ffffff' : '#1e293b'}; cursor:pointer;"
                  ${state.isReviewMode ? 'disabled' : ''}
                  onclick="window.ieltsApp.handleAnswerChange(${q.number}, '${r}')">
            ${r}
          </button>
        `;
      });
      html += `
        </div>
        <div class="blank-input-row" style="margin-bottom:12px; display:flex; align-items:center; gap:8px;">
          <span style="font-size:0.85rem; color:#64748b; font-weight:600;">Heading numeral:</span>
          <input type="text" 
                 class="blank-text-input" 
                 id="input-q-${q.number}"
                 placeholder="e.g. iii" 
                 value="${escapeHtml(String(userAnswer))}"
                 style="max-width:100px; text-transform:lowercase; text-align:center; font-weight:700; padding:6px 10px; border:1.5px solid #cbd5e1; border-radius:6px;"
                 ${state.isReviewMode ? 'disabled' : ''}
                 oninput="window.ieltsApp.handleAnswerChange(${q.number}, this.value)">
        </div>
      `;
    }

    if (state.isReviewMode) {
      const isCorrect = checkIsAnswerCorrect(q, userAnswer);
      const correctStr = (q.correctAnswers || []).join(' OR ');

      html += `
        <div class="review-card ${isCorrect ? 'correct' : 'incorrect'}">
          <div class="review-status-header ${isCorrect ? 'correct' : 'incorrect'}">
            <span>${isCorrect ? ' Correct' : ' Incorrect'}</span>
            ${q.evidence ? `
              <button class="locate-evidence-btn" onclick="window.ieltsApp.locateEvidence(${q.number})">
                 Show in Passage
              </button>
            ` : ''}
          </div>
          <div><strong>Your Answer:</strong> ${escapeHtml(String(userAnswer || '(No answer)'))}</div>
          <div><strong>Correct Answer:</strong> <span style="font-weight:700; color:var(--success);">${escapeHtml(correctStr)}</span></div>
          ${q.explanation ? `
            <div class="explanation-text">
              <strong>Explanation:</strong> ${escapeHtml(q.explanation)}
            </div>
          ` : ''}
        </div>
      `;
    }

    html += `</div>`;
    return html;
  }

  // --- Bottom Navigation Bar ---
  function renderBottomNavBar() {
    if (!state.currentTest) return;

    dom.partsTabContainer.innerHTML = '';
    state.currentTest.parts.forEach((part, idx) => {
      const partQuestions = getAllQuestionsInPart(part);
      const totalInPart = partQuestions.length;
      let answeredCount = 0;
      partQuestions.forEach(q => {
        const val = state.userAnswers[q.number];
        if (val !== undefined && val !== null && String(val).trim() !== '') {
          answeredCount++;
        }
      });

      const btn = document.createElement('button');
      btn.className = `part-tab-btn ${idx === state.currentPartIndex ? 'active' : ''}`;
      const isFullMock = state.currentTest.category === 'full' || state.currentTest.parts.length === 3;
      let displayTitle = part.title;
      if (isFullMock) {
        displayTitle = (part.passage && part.passage.title) ? part.passage.title : part.title;
        displayTitle = displayTitle.replace(/^Passage\s*\d+\s*[:-]?\s*/i, '');
      }
      btn.innerHTML = `
        <span title="${escapeHtml(displayTitle)}">${escapeHtml(displayTitle)} (${part.range})</span>
        <span class="part-count-text">${answeredCount} of ${totalInPart}</span>
      `;
      btn.onclick = () => switchPart(idx);
      dom.partsTabContainer.appendChild(btn);
    });

    dom.questionsGridStrip.innerHTML = '';
    const currentPart = state.currentTest.parts[state.currentPartIndex];
    if (!currentPart) return;

    const questions = getAllQuestionsInPart(currentPart);
    questions.forEach(q => {
      const pill = document.createElement('button');
      const val = state.userAnswers[q.number];
      const isAnswered = val !== undefined && val !== null && String(val).trim() !== '';
      const isActive = q.number === state.currentQuestionNumber;
      const isFlagged = state.flaggedQuestions.has(q.number);

      pill.className = `q-nav-pill ${isActive ? 'active' : ''} ${isAnswered ? 'answered' : ''} ${isFlagged ? 'flagged' : ''}`;
      pill.textContent = q.number;
      pill.onclick = () => {
        setActiveQuestion(q.number);
      };
      dom.questionsGridStrip.appendChild(pill);
    });
  }

  function getAllQuestionsInPart(part) {
    const list = [];
    part.questionGroups.forEach(g => {
      g.questions.forEach(q => list.push(q));
    });
    return list;
  }

  function switchPart(partIndex) {
    if (partIndex === state.currentPartIndex) return;
    state.currentPartIndex = partIndex;
    const part = state.currentTest.parts[partIndex];
    if (part && part.questionGroups[0]?.questions[0]) {
      state.currentQuestionNumber = part.questionGroups[0].questions[0].number;
    }
    renderCurrentPart();
  }

  function setActiveQuestion(qNum) {
    state.currentQuestionNumber = qNum;

    let targetPartIdx = -1;
    state.currentTest.parts.forEach((p, pIdx) => {
      const qList = getAllQuestionsInPart(p);
      if (qList.some(q => q.number === qNum)) {
        targetPartIdx = pIdx;
      }
    });

    if (targetPartIdx !== -1 && targetPartIdx !== state.currentPartIndex) {
      state.currentPartIndex = targetPartIdx;
      renderCurrentPart();
    } else {
      highlightActiveQuestion();
    }

    updateFlagBtn();

    const qEl = document.getElementById(`question-item-${qNum}`);
    if (qEl) {
      qEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      document.querySelectorAll('.question-item, .cd-completion-row').forEach(el => el.classList.remove('active', 'active-focus'));
      qEl.classList.add('active', 'active-focus');
    }

    document.querySelectorAll('.cd-inline-gap').forEach(el => el.classList.remove('active-gap'));
    const gapWrap = document.getElementById(`gap-wrapper-${qNum}`);
    if (gapWrap) {
      gapWrap.classList.add('active-gap');
    }

    const inputEl = document.getElementById(`input-q-${qNum}`);
    if (inputEl && document.activeElement !== inputEl) {
      inputEl.focus();
    }
  }

  function highlightActiveQuestion() {
    document.querySelectorAll('.q-nav-pill').forEach(pill => {
      const pNum = parseInt(pill.textContent, 10);
      if (pNum === state.currentQuestionNumber) {
        pill.classList.add('active');
      } else {
        pill.classList.remove('active');
      }
    });
  }

  function updateFlagBtn() {
    const isFlagged = state.flaggedQuestions.has(state.currentQuestionNumber);
    if (dom.flagToggleBtn) {
      dom.flagToggleBtn.classList.toggle('flagged', isFlagged);
      dom.flagToggleBtn.classList.toggle('active', isFlagged);
      dom.flagToggleBtn.innerHTML = isFlagged ? 'Flagged' : 'Review';
    }
    const qEl = document.getElementById(`question-item-${state.currentQuestionNumber}`);
    if (qEl) {
      qEl.classList.toggle('flagged', isFlagged);
    }
    const gapWrap = document.getElementById(`gap-wrapper-${state.currentQuestionNumber}`);
    if (gapWrap) {
      gapWrap.classList.toggle('flagged-gap', isFlagged);
    }
  }

  // --- Answer Handling with Live High-Visibility Feedback ---
  function handleAnswerChange(qNum, value) {
    state.userAnswers[qNum] = value;

    // Sync input element value and has-val styling
    const inputEl = document.getElementById(`input-q-${qNum}`);
    if (inputEl) {
      if (inputEl.value !== value) inputEl.value = value;
      inputEl.classList.toggle('has-val', Boolean(String(value).trim()));
    }

    // Update question item and option active styling immediately
    const qItem = document.getElementById(`question-item-${qNum}`);
    if (qItem) {
      // 1. TFNG & Yes/No & Researchers
      const labels = qItem.querySelectorAll('.tfng-label');
      labels.forEach(lbl => {
        const optVal = lbl.getAttribute('data-option');
        const isMatch = optVal && optVal.toUpperCase() === String(value).toUpperCase();
        lbl.classList.toggle('active', isMatch);
        lbl.classList.toggle('selected', isMatch);
      });

      // 2. MCQ Single Choice
      const mcqLabels = qItem.querySelectorAll('.mcq-option-label');
      mcqLabels.forEach(lbl => {
        const letVal = lbl.getAttribute('data-letter') || lbl.querySelector('input')?.value;
        const isMatch = letVal && letVal.toUpperCase() === String(value).toUpperCase();
        lbl.classList.toggle('active', isMatch);
        lbl.classList.toggle('selected', isMatch);
      });

      // 3. Matching Information & Headings Pill Buttons
      const pillBtns = qItem.querySelectorAll('.matching-pill-btn');
      pillBtns.forEach(btn => {
        const bVal = btn.getAttribute('data-letter') || btn.getAttribute('data-roman') || btn.textContent.trim();
        const isMatch = bVal && bVal.toUpperCase() === String(value).trim().toUpperCase();
        btn.classList.toggle('active', isMatch);
        btn.classList.toggle('selected', isMatch);
        btn.style.borderColor = isMatch ? '#2563eb' : '#cbd5e1';
        btn.style.background = isMatch ? '#2563eb' : '#ffffff';
        btn.style.color = isMatch ? '#ffffff' : '#1e293b';
      });
    }

    // Sync with passage drop zone if matching heading
    const dropZone = document.getElementById(`drop-zone-${qNum}`);
    if (dropZone) {
      if (value && String(value).trim() !== '') {
        dropZone.innerHTML = `
          <div class="placed-heading-chip">
            <span>${escapeHtml(value)}</span>
            <button class="remove-heading-btn" title="Remove" onclick="event.stopPropagation(); window.ieltsApp.removePlacedHeading(${qNum})">×</button>
          </div>
        `;
        dropZone.classList.add('has-placed', 'active');
      } else {
        dropZone.innerHTML = `<span class="drop-zone-placeholder">[ ${qNum} ] Drop heading here</span>`;
        dropZone.classList.remove('has-placed', 'active');
      }
    }

    updateHeadingChipsState();
    renderBottomNavBar();
  }

  function handleMultiChoiceChange(qNum, letter, maxChoices) {
    let current = state.userAnswers[qNum];
    let arr = Array.isArray(current) ? [...current] : (current ? [current] : []);

    const idx = arr.indexOf(letter);
    if (idx !== -1) {
      arr.splice(idx, 1);
    } else {
      if (arr.length < maxChoices) {
        arr.push(letter);
      } else {
        arr.shift();
        arr.push(letter);
      }
    }

    state.userAnswers[qNum] = arr;
    renderCurrentPart();
  }

  function updateHeadingChipsState() {
    document.querySelectorAll('.heading-chip').forEach(chip => {
      const roman = chip.getAttribute('data-roman') || chip.getAttribute('data-heading')?.split('.')[0].trim();
      const isPlaced = Object.values(state.userAnswers).some(ans => {
        if (!ans) return false;
        return ans.trim().toLowerCase() === roman.toLowerCase();
      });

      if (isPlaced) {
        chip.classList.add('placed');
        chip.setAttribute('draggable', 'false');
      } else {
        chip.classList.remove('placed');
        chip.setAttribute('draggable', 'true');
      }
    });
  }

  // --- User-Friendly Drag & Drop + Click-to-Place ---
  function setupDraggableHeadings() {
    const chips = document.querySelectorAll('.heading-chip');
    chips.forEach(chip => {
      chip.addEventListener('dragstart', (e) => {
        if (state.isReviewMode || chip.classList.contains('placed')) {
          e.preventDefault();
          return;
        }
        const roman = chip.getAttribute('data-roman') || chip.getAttribute('data-heading').split('.')[0].trim();
        e.dataTransfer.setData('text/plain', roman);
        e.dataTransfer.effectAllowed = 'move';
        chip.classList.add('dragging');
      });

      chip.addEventListener('dragend', () => {
        chip.classList.remove('dragging');
        document.querySelectorAll('.heading-drop-zone').forEach(z => z.classList.remove('drag-over'));
      });
    });
  }

  function setupPassageDropZones() {
    const zones = document.querySelectorAll('.heading-drop-zone');
    zones.forEach(zone => {
      zone.addEventListener('dragover', (e) => {
        e.preventDefault();
        if (state.isReviewMode) return;
        e.dataTransfer.dropEffect = 'move';
        zone.classList.add('drag-over');
      });

      zone.addEventListener('dragleave', () => {
        zone.classList.remove('drag-over');
      });

      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('drag-over');
        if (state.isReviewMode) return;

        const headingVal = e.dataTransfer.getData('text/plain');
        if (!headingVal) return;

        const qNum = parseInt(zone.getAttribute('data-question-number'), 10);
        handleAnswerChange(qNum, headingVal);

        const inputEl = document.getElementById(`input-q-${qNum}`);
        if (inputEl) inputEl.value = headingVal;
      });
    });
  }

  // Click-to-Place Selection
  function selectHeadingForPlacement(roman) {
    if (state.isReviewMode) return;

    if (state.selectedHeadingForPlacement === roman) {
      // Deselect if clicked again
      state.selectedHeadingForPlacement = null;
      document.querySelectorAll('.heading-chip').forEach(c => c.classList.remove('active', 'picked-up'));
      return;
    }

    state.selectedHeadingForPlacement = roman;
    document.querySelectorAll('.heading-chip').forEach(c => {
      const isMatch = (c.getAttribute('data-roman') || '').toLowerCase() === String(roman).toLowerCase();
      c.classList.toggle('active', isMatch);
      c.classList.toggle('picked-up', isMatch);
    });
  }

  function handleDropZoneClick(qNum) {
    if (state.isReviewMode) return;

    // If a heading was selected by click, drop it here!
    if (state.selectedHeadingForPlacement) {
      handleAnswerChange(qNum, state.selectedHeadingForPlacement);
      state.selectedHeadingForPlacement = null;
      document.querySelectorAll('.heading-chip').forEach(c => c.classList.remove('picked-up'));
      const inputEl = document.getElementById(`input-q-${qNum}`);
      if (inputEl) inputEl.value = state.userAnswers[qNum];
      return;
    }

    setActiveQuestion(qNum);
  }

  function removePlacedHeading(qNum) {
    if (state.isReviewMode) return;
    handleAnswerChange(qNum, '');
    const inputEl = document.getElementById(`input-q-${qNum}`);
    if (inputEl) inputEl.value = '';
  }

  // --- Text Highlighting & Copying (Passage & Writing Masterclass) ---
  var activeHighlightRange = null;

  function setupHighlighter() {
    var bar = document.getElementById('hl-floating-bar');
    if (bar) {
      bar.addEventListener('mousedown', function (e) {
        e.preventDefault(); // Prevents selection from collapsing when clicking buttons
      });
    }

    document.addEventListener('mouseup', handleTextSelection);
    document.addEventListener('keyup', handleTextSelection);
    document.addEventListener('dblclick', handleTextSelection);

    // Hide floating bar on click outside
    document.addEventListener('mousedown', function (e) {
      var b = document.getElementById('hl-floating-bar');
      if (b && !b.contains(e.target)) {
        b.style.display = 'none';
      }
    });

    // Single-click on ANY highlight in Writing or Reading to clear/remove it
    document.addEventListener('click', function (e) {
      var mark = e.target.closest('.highlight-yellow, .highlight-green, .highlight-blue, .ielts-hl, .rt-mark, mark');
      if (mark) {
        e.stopPropagation();
        e.preventDefault();
        var parent = mark.parentNode;
        if (parent) {
          while (mark.firstChild) {
            parent.insertBefore(mark.firstChild, mark);
          }
          parent.removeChild(mark);
          parent.normalize();
        }
        var b = document.getElementById('hl-floating-bar');
        if (b) b.style.display = 'none';
        activeHighlightRange = null;
      }
    });
  }

  function handleTextSelection() {
    var bar = document.getElementById('hl-floating-bar');
    if (!bar) return;

    var sel = window.getSelection();
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
      bar.style.display = 'none';
      return;
    }

    var text = sel.toString().trim();
    if (!text || text.length === 0) {
      bar.style.display = 'none';
      return;
    }

    var range = sel.getRangeAt(0);
    var target = range.commonAncestorContainer;
    if (target.nodeType === 3) target = target.parentNode;

    // Never highlight inside editable textareas or inputs
    if (target.closest('textarea, input')) {
      bar.style.display = 'none';
      return;
    }

    // Verify selection is within an active passage, reader area, or writing area
    var isAllowed = target.closest(
      '#writing-modal, ' +
      '#writing-view, ' +
      '.writing-fullscreen-container, ' +
      '#writing-modal-essay, ' +
      '#writing-modal-prompt, ' +
      '#writing-modal-rationale, ' +
      '#writing-modal-vocab-container, ' +
      '#sim-model-preview, ' +
      '#sim-prompt-title, ' +
      '#exam-view, ' +
      '#reader-view, ' +
      '#passage-pane, ' +
      '#passage-content, ' +
      '.pane-content, ' +
      '.reader-text, ' +
      '.reader-passage-wrap, ' +
      '#reading-selection-view, ' +
      '#rt-practice-container, ' +
      '#rt-ptext, ' +
      '#rt-panes, ' +
      '.rt-pane, ' +
      '.rt-passage-content, ' +
      '.rt-passage-text, ' +
      '.rt-questions-content, ' +
      '.rt-qbody, ' +
      '.rt-instructions-card, ' +
      '.rt-listbox-card'
    );

    if (!isAllowed) {
      bar.style.display = 'none';
      return;
    }

    activeHighlightRange = range.cloneRange();

    var rect = range.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      bar.style.display = 'none';
      return;
    }

    // Attach inside fullscreenElement if active so it stays visible in fullscreen
    var container = document.fullscreenElement || document.body;
    if (bar.parentNode !== container) {
      container.appendChild(bar);
    }

    // Position using fixed coordinates above the selection
    var barWidth = 280;
    var top = rect.top - 52;
    var left = rect.left + (rect.width / 2) - (barWidth / 2);

    if (top < 10) top = rect.bottom + 12;
    if (left < 10) left = 10;
    if (left + barWidth > window.innerWidth - 10) left = window.innerWidth - barWidth - 10;

    bar.style.top = top + 'px';
    bar.style.left = left + 'px';
    bar.style.display = 'flex';
  }

  function applyHighlight(colorClass) {
    if (!colorClass.startsWith('highlight-')) {
      colorClass = 'highlight-' + colorClass;
    }
    var sel = window.getSelection();
    var range = activeHighlightRange || (sel && !sel.isCollapsed && sel.rangeCount > 0 ? sel.getRangeAt(0) : null);
    if (!range) return;

    try {
      var span = document.createElement('span');
      span.className = colorClass;
      span.title = 'Click to remove this highlight';

      try {
        range.surroundContents(span);
      } catch (err) {
        var content = range.extractContents();
        span.appendChild(content);
        range.insertNode(span);
      }

      if (sel) sel.removeAllRanges();
      activeHighlightRange = null;

      var bar = document.getElementById('hl-floating-bar');
      if (bar) bar.style.display = 'none';
    } catch (e) {
      console.warn('Highlight apply error:', e);
    }
  }

  function clearHighlight() {
    var sel = window.getSelection();
    var range = activeHighlightRange || (sel && !sel.isCollapsed && sel.rangeCount > 0 ? sel.getRangeAt(0) : null);
    if (range) {
      var allMarks = Array.from(document.querySelectorAll('.highlight-yellow, .highlight-green, .highlight-blue, .ielts-hl, .rt-mark, mark'));
      var removed = 0;
      allMarks.forEach(function (m) {
        var isIntersect = false;
        try {
          if (range.intersectsNode) isIntersect = range.intersectsNode(m);
        } catch (err) { }
        if (isIntersect) {
          var p = m.parentNode;
          if (p) {
            while (m.firstChild) p.insertBefore(m.firstChild, m);
            p.removeChild(m);
            p.normalize();
            removed++;
          }
        }
      });

      if (removed === 0) {
        var node = range.commonAncestorContainer;
        while (node && node !== document.body) {
          if (node.nodeType === 1 && (
            node.classList.contains('highlight-yellow') ||
            node.classList.contains('highlight-green') ||
            node.classList.contains('highlight-blue') ||
            node.classList.contains('ielts-hl') ||
            node.classList.contains('rt-mark') ||
            node.tagName === 'MARK'
          )) {
            var parent = node.parentNode;
            if (parent) {
              while (node.firstChild) parent.insertBefore(node.firstChild, node);
              parent.removeChild(node);
              parent.normalize();
              break;
            }
          }
          node = node.parentNode;
        }
      }
    }
    if (sel) sel.removeAllRanges();
    activeHighlightRange = null;
    var bar = document.getElementById('hl-floating-bar');
    if (bar) bar.style.display = 'none';
  }

  function clearAllWritingHighlights() {
    var marks = document.querySelectorAll(
      '#writing-modal .highlight-yellow, #writing-modal .highlight-green, #writing-modal .highlight-blue, #writing-modal .ielts-hl, ' +
      '#writing-view .highlight-yellow, #writing-view .highlight-green, #writing-view .highlight-blue, #writing-view .ielts-hl'
    );
    marks.forEach(function (m) {
      var p = m.parentNode;
      if (p) {
        while (m.firstChild) p.insertBefore(m.firstChild, m);
        p.removeChild(m);
        p.normalize();
      }
    });
    var bar = document.getElementById('hl-floating-bar');
    if (bar) bar.style.display = 'none';
    activeHighlightRange = null;
  }

  function copySelectedText() {
    var sel = window.getSelection();
    var str = (sel ? sel.toString().trim() : '') || (activeHighlightRange ? activeHighlightRange.toString().trim() : '');
    if (!str) return;
    navigator.clipboard.writeText(str).then(function () {
      var bar = document.getElementById('hl-floating-bar');
      if (bar) bar.style.display = 'none';
      if (typeof showReaderToast === 'function') {
        showReaderToast('Selected text copied to clipboard!');
      }
    });
  }

  // --- Locate Evidence in Passage ---
  function locateEvidence(qNum) {
    let questionObj = null;
    state.currentTest.parts.forEach(p => {
      p.questionGroups.forEach(g => {
        g.questions.forEach(q => {
          if (q.number === qNum) questionObj = q;
        });
      });
    });

    if (!questionObj || !questionObj.evidence) {
      alert('Evidence sentence not indexed for question ' + qNum);
      return;
    }

    const passageContainer = dom.passagePane;
    const evidenceText = questionObj.evidence.trim();
    const cleanEv = evidenceText.replace(/^[.\s"“”'’]+|[.\s"“”'’]+$/g, '').trim();

    const paragraphs = passageContainer.querySelectorAll('.passage-paragraph');
    let matchedPara = null;

    // 1. Try exact or normalized slice match
    const probe = cleanEv.slice(0, Math.min(28, cleanEv.length));
    paragraphs.forEach(p => {
      if (p.textContent.includes(probe) || p.textContent.toLowerCase().includes(probe.toLowerCase())) {
        matchedPara = p;
      }
    });

    // 2. Fallback: try match by distinct phrase or keywords
    if (!matchedPara && cleanEv.length > 15) {
      const words = cleanEv.split(/\s+/).filter(w => w.length > 4);
      if (words.length >= 2) {
        const phrase = words.slice(0, 3).join(' ').toLowerCase();
        paragraphs.forEach(p => {
          if (p.textContent.toLowerCase().includes(phrase)) {
            matchedPara = p;
          }
        });
      }
    }

    // 3. Fallback: try by questionObj.section
    if (!matchedPara && questionObj.section) {
      const secEl = passageContainer.querySelector('#section-' + questionObj.section.toLowerCase());
      if (secEl) {
        matchedPara = secEl.querySelector('.passage-paragraph') || secEl;
      }
    }

    if (matchedPara) {
      document.querySelectorAll('.locate-evidence-btn').forEach(b => b.classList.remove('active'));
      const currBtn = document.querySelector(`#question-item-${qNum} .locate-evidence-btn`);
      if (currBtn) currBtn.classList.add('active');

      document.querySelectorAll('.evidence-highlight').forEach(el => {
        el.classList.remove('evidence-highlight');
      });

      matchedPara.classList.add('evidence-highlight');
      matchedPara.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      alert('Evidence located in Section ' + (questionObj.section || '') + ':\n"' + evidenceText + '"');
    }
  }

  // --- Splitter Logic ---
  function setupSplitter() {
    if (!dom.splitter) return;
    let isDragging = false;

    dom.splitter.addEventListener('mousedown', (e) => {
      isDragging = true;
      dom.splitter.classList.add('dragging');
      document.body.style.cursor = 'col-resize';
      e.preventDefault();
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const containerRect = dom.workspace.getBoundingClientRect();
      const offset = e.clientX - containerRect.left;
      const percentage = (offset / containerRect.width) * 100;

      if (percentage > 20 && percentage < 80) {
        dom.passagePane.style.flex = `0 0 ${percentage}%`;
        dom.questionsPane.style.flex = `0 0 ${100 - percentage}%`;
      }
    });

    window.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        dom.splitter.classList.remove('dragging');
        document.body.style.cursor = '';
      }
    });
  }

  // --- Timer Engine: Count-up (00:00 -> 59:59) ---
  function setupTimer() {
    if (dom.pauseBtn) dom.pauseBtn.addEventListener('click', toggleTimerPause);
    if (dom.resetTimerBtn) dom.resetTimerBtn.addEventListener('click', resetTimer);
    if (dom.timerModeToggle) dom.timerModeToggle.addEventListener('click', toggleTimerMode);
  }

  function startTimer() {
    clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
      if (!state.isPaused && !state.isSubmitted) {
        state.elapsedSeconds++;

        if (state.elapsedSeconds >= state.maxSeconds) {
          clearInterval(state.timerInterval);
          alert('60 minutes reached! Submitting your test.');
          submitTest();
        }

        updateTimerDisplay();
      }
    }, 1000);
  }

  function stopTimer() {
    clearInterval(state.timerInterval);
  }

  function toggleTimerPause() {
    state.isPaused = !state.isPaused;
    if (dom.pauseBtn) {
      dom.pauseBtn.innerHTML = state.isPaused ? '▶' : '||';
      dom.pauseBtn.title = state.isPaused ? 'Resume Timer' : 'Pause Timer';
      dom.pauseBtn.classList.toggle('active', state.isPaused);
    }
  }

  function resetTimer() {
    if (confirm('Reset timer to 00:00?')) {
      state.elapsedSeconds = 0;
      state.isPaused = false;
      dom.pauseBtn.innerHTML = '||';
      updateTimerDisplay();
    }
  }

  function toggleTimerMode() {
    state.timerMode = state.timerMode === 'countup' ? 'countdown' : 'countup';
    if (dom.timerModeToggle) {
      dom.timerModeToggle.textContent = state.timerMode === 'countup' ? 'UP' : 'DOWN';
      dom.timerModeToggle.classList.toggle('active', state.timerMode === 'countdown');
    }
    updateTimerDisplay();
  }

  function updateTimerDisplay() {
    if (!dom.timerDisplay) return;

    let displaySeconds = state.elapsedSeconds;
    if (state.timerMode === 'countdown') {
      displaySeconds = Math.max(0, state.maxSeconds - state.elapsedSeconds);
    }

    const minutes = Math.floor(displaySeconds / 60);
    const seconds = displaySeconds % 60;
    const formatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    dom.timerDisplay.textContent = formatted;

    if (state.elapsedSeconds >= 3300) {
      dom.timerDisplay.className = 'timer-box danger';
    } else if (state.elapsedSeconds >= 3000) {
      dom.timerDisplay.className = 'timer-box warning';
    } else {
      dom.timerDisplay.className = 'timer-box';
    }
  }

  // --- Navigation Controls ---
  function goToPrevQuestion() {
    const allQNums = getAllQuestionNumbersInTest();
    const curIdx = allQNums.indexOf(state.currentQuestionNumber);
    if (curIdx > 0) {
      setActiveQuestion(allQNums[curIdx - 1]);
    }
  }

  function goToNextQuestion() {
    const allQNums = getAllQuestionNumbersInTest();
    const curIdx = allQNums.indexOf(state.currentQuestionNumber);
    if (curIdx < allQNums.length - 1) {
      setActiveQuestion(allQNums[curIdx + 1]);
    }
  }

  function getAllQuestionNumbersInTest() {
    const list = [];
    if (!state.currentTest) return list;
    state.currentTest.parts.forEach(p => {
      p.questionGroups.forEach(g => {
        g.questions.forEach(q => list.push(q.number));
      });
    });
    return list;
  }

  // --- Submission & Scoring ---
  function checkIsAnswerCorrect(question, userAns) {
    if (!userAns || String(userAns).trim() === '') return false;

    const correctList = question.correctAnswers || [];
    const cleanUser = String(userAns).trim().toLowerCase().replace(/[.,;:'"]/g, '');

    if (Array.isArray(userAns)) {
      const match = userAns.some(val => {
        const cleanVal = String(val).trim().toLowerCase();
        return correctList.some(c => String(c).trim().toLowerCase() === cleanVal);
      });
      return match;
    }

    return correctList.some(correct => {
      const cleanCorrect = String(correct).trim().toLowerCase().replace(/[.,;:'"]/g, '');
      return cleanUser === cleanCorrect;
    });
  }

  function submitTest() {
    state.isSubmitted = true;
    state.isReviewMode = true;
    clearInterval(state.timerInterval);

    let totalQuestions = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let unattemptedCount = 0;

    const partBreakdowns = [];

    state.currentTest.parts.forEach(part => {
      let partTotal = 0;
      let partCorrect = 0;

      part.questionGroups.forEach(g => {
        g.questions.forEach(q => {
          totalQuestions++;
          partTotal++;

          const userAns = state.userAnswers[q.number];
          if (!userAns || String(userAns).trim() === '') {
            unattemptedCount++;
          } else {
            const isCorr = checkIsAnswerCorrect(q, userAns);
            if (isCorr) {
              correctCount++;
              partCorrect++;
            } else {
              incorrectCount++;
            }
          }
        });
      });

      partBreakdowns.push({
        title: part.title,
        passageTitle: part.passage.title,
        correct: partCorrect,
        total: partTotal
      });
    });

    const bandInfo = calculateBandScore(correctCount, totalQuestions);

    showScoreModal({
      band: bandInfo.band,
      desc: bandInfo.desc,
      correct: correctCount,
      incorrect: incorrectCount,
      unattempted: unattemptedCount,
      total: totalQuestions,
      parts: partBreakdowns,
      timeTaken: state.elapsedSeconds
    });

    dom.checkAnswersBtn.textContent = 'View Scorecard';
    renderCurrentPart();
  }

  function showScoreModal(data) {
    const mins = Math.floor(data.timeTaken / 60);
    const secs = data.timeTaken % 60;

    let partsHtml = '';
    data.parts.forEach(p => {
      partsHtml += `
        <div style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid var(--border-light);">
          <span><strong>${escapeHtml(p.title)}:</strong> ${escapeHtml(p.passageTitle)}</span>
          <span style="font-weight:700;">${p.correct} / ${p.total}</span>
        </div>
      `;
    });

    const modalBody = document.getElementById('score-modal-body');
    modalBody.innerHTML = `
      <div class="band-hero-box">
        <div class="band-hero-title">Overall IELTS Band Score</div>
        <div class="band-hero-number">${data.band}</div>
        <div class="band-hero-desc">${data.desc}</div>
      </div>

      <div class="score-summary-grid">
        <div class="score-stat-card">
          <div class="score-stat-number" style="color:var(--success);">${data.correct}</div>
          <div class="score-stat-label">Correct</div>
        </div>
        <div class="score-stat-card">
          <div class="score-stat-number" style="color:var(--danger);">${data.incorrect}</div>
          <div class="score-stat-label">Incorrect</div>
        </div>
        <div class="score-stat-card">
          <div class="score-stat-number" style="color:var(--text-muted);">${data.unattempted}</div>
          <div class="score-stat-label">Unattempted</div>
        </div>
        <div class="score-stat-card">
          <div class="score-stat-number">${mins}m ${secs}s</div>
          <div class="score-stat-label">Time Elapsed</div>
        </div>
      </div>

      <div style="margin-top:20px;">
        <h4 style="margin-bottom:10px; font-weight:800;">Breakdown by Passage:</h4>
        ${partsHtml}
      </div>

      <div class="score-modal-actions" style="margin-top:24px; display:flex; gap:12px; justify-content:center; flex-wrap:wrap;">
        <button class="btn-primary" onclick="document.getElementById('score-modal').classList.remove('active')" style="padding:10px 20px; font-weight:700; border-radius:8px; cursor:pointer;">
          Review Answers &amp; Evidence
        </button>
        <button class="btn-secondary" onclick="window.ieltsApp.retakeTest()" style="padding:10px 20px; font-weight:700; border-radius:8px; cursor:pointer;">
          ↺ Retake Test
        </button>
        <button class="btn-secondary" onclick="document.getElementById('score-modal').classList.remove('active'); window.ieltsApp.showHomeView();" style="padding:10px 20px; font-weight:700; border-radius:8px; cursor:pointer;">
          Back to Home
        </button>
      </div>
    `;

    dom.scoreModal.classList.add('active');
  }

  // --- Accessibility Controls ---
  function cycleFontSize() {
    state.fontSizeIndex = (state.fontSizeIndex + 1) % state.fontSizes.length;
    document.documentElement.style.setProperty('--font-base', state.fontSizes[state.fontSizeIndex]);
  }

  function adjustExamFontSize(delta) {
    const next = Math.min(state.fontSizes.length - 1, Math.max(0, state.fontSizeIndex + delta));
    state.fontSizeIndex = next;
    document.documentElement.style.setProperty('--font-base', state.fontSizes[state.fontSizeIndex]);
    const downBtn = document.getElementById('font-size-down-btn');
    const upBtn = document.getElementById('font-size-up-btn');
    if (downBtn) downBtn.disabled = state.fontSizeIndex <= 0;
    if (upBtn) upBtn.disabled = state.fontSizeIndex >= state.fontSizes.length - 1;
  }

  function cycleTheme() {
    state.themeIndex = (state.themeIndex + 1) % state.themes.length;
    document.body.className = state.themes[state.themeIndex];
  }

  // --- Global Event Listeners ---
  function setupMobileNavThreeDot() {
    try {
      // 1. Main Home Navbar (#main-nav) three-dot menu for small devices
      const mainNav = document.getElementById('main-nav');
      if (mainNav && !mainNav.querySelector('.main-threedot-btn')) {
        const mainWrap = mainNav.querySelector('.wrap');
        const mainUl = mainNav.querySelector('ul');
        if (mainWrap && mainUl) {
          const mBtn = document.createElement('button');
          mBtn.type = 'button';
          mBtn.className = 'main-threedot-btn';
          mBtn.setAttribute('aria-label', 'Open navigation menu');
          mBtn.setAttribute('aria-expanded', 'false');
          mBtn.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="12" cy="19" r="2.2"/></svg>';

          mBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            const open = !mainNav.classList.contains('main-nav-open');
            mainNav.classList.toggle('main-nav-open', open);
            mBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
          });

          mainWrap.appendChild(mBtn);

          mainUl.addEventListener('click', function (ev) {
            if (ev.target.closest('a, button')) {
              setTimeout(function () {
                mainNav.classList.remove('main-nav-open');
                mBtn.setAttribute('aria-expanded', 'false');
              }, 80);
            }
          });

          document.addEventListener('click', function (ev) {
            if (!ev.target.closest('#main-nav')) {
              mainNav.classList.remove('main-nav-open');
              mBtn.setAttribute('aria-expanded', 'false');
            }
          });

          document.addEventListener('keydown', function (ev) {
            if (ev.key === 'Escape') {
              mainNav.classList.remove('main-nav-open');
              mBtn.setAttribute('aria-expanded', 'false');
            }
          });
        }
      }

      // 2. All sub-page navbars (.roadmap-global-nav, .writing-secondary-nav, .sa-global-nav, Reading .reader-header, Grammar #preielts-app header.top)
      const navSelectors = [
        { nav: '.roadmap-global-nav', wrap: '.roadmap-nav-wrap', center: '.roadmap-nav-center', right: '.roadmap-nav-right' },
        { nav: '.writing-secondary-nav', wrap: '.writing-nav-wrap', center: '.writing-nav-center', right: '.writing-nav-right' },
        { nav: '.sa-global-nav', wrap: '.sa-nav-wrap', center: '.sa-nav-center', right: '.sa-nav-right' },
        { nav: '#reading-selection-view .reader-header', wrap: null, center: '.roadmap-nav-center', right: '.header-actions' },
        { nav: '#preielts-app header.top', wrap: '.top-in', center: 'nav.nav', right: '.top-actions' }
      ];
      function attachThreeDotToNavs(root) {
        const scope = root || document;
        navSelectors.forEach(function (cfg) {
          scope.querySelectorAll(cfg.nav).forEach(function (nav) {
            if (nav.querySelector('.nav-threedot-btn')) return;
            const wrap = cfg.wrap ? nav.querySelector(cfg.wrap) : nav;
            const center = nav.querySelector(cfg.center);
            const right = cfg.right ? nav.querySelector(cfg.right) : null;
            const hasCenterActions = center && center.querySelectorAll('a, button').length > 0;
            const hasRightActions = right && right.querySelectorAll('a, button').length > 0;
            if (!wrap || (!hasCenterActions && !hasRightActions)) return;

            nav.classList.add('has-threedot');

            const dotBtn = document.createElement('button');
            dotBtn.type = 'button';
            dotBtn.className = 'nav-threedot-btn';
            dotBtn.setAttribute('aria-label', 'Open navigation menu');
            dotBtn.setAttribute('aria-expanded', 'false');
            dotBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';

            dotBtn.addEventListener('click', function (e) {
              e.stopPropagation();
              const willOpen = !nav.classList.contains('nav-menu-open');
              document.querySelectorAll('.has-threedot.nav-menu-open').forEach(function (other) {
                if (other !== nav) {
                  other.classList.remove('nav-menu-open');
                  const ob = other.querySelector('.nav-threedot-btn');
                  if (ob) ob.setAttribute('aria-expanded', 'false');
                }
              });
              nav.classList.toggle('nav-menu-open', willOpen);
              dotBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
            });

            wrap.appendChild(dotBtn);

            [center, right].forEach(function (zone) {
              if (!zone) return;
              zone.addEventListener('click', function (ev) {
                const target = ev.target.closest('a, button');
                if (target && !target.classList.contains('writing-fs-btn')) {
                  setTimeout(function () {
                    nav.classList.remove('nav-menu-open');
                    dotBtn.setAttribute('aria-expanded', 'false');
                  }, 80);
                }
              });
            });
          });
        });
      }

      attachThreeDotToNavs(document);

      // Re-attach for dynamically rendered Grammar Practice (#preielts-app)
      const piHost = document.getElementById('preielts-app');
      if (piHost && typeof MutationObserver !== 'undefined') {
        const piObs = new MutationObserver(function () {
          attachThreeDotToNavs(document);
        });
        piObs.observe(piHost, { childList: true, subtree: true });
      }

      document.addEventListener('click', function (ev) {
        if (!ev.target.closest('.has-threedot')) {
          document.querySelectorAll('.has-threedot.nav-menu-open').forEach(function (nav) {
            nav.classList.remove('nav-menu-open');
            const b = nav.querySelector('.nav-threedot-btn');
            if (b) b.setAttribute('aria-expanded', 'false');
          });
        }
      });

      document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape') {
          document.querySelectorAll('.has-threedot.nav-menu-open').forEach(function (nav) {
            nav.classList.remove('nav-menu-open');
            const b = nav.querySelector('.nav-threedot-btn');
            if (b) b.setAttribute('aria-expanded', 'false');
          });
        }
      });
    } catch (e) { }
  }

  function setupGlobalEventListeners() {
    if (dom.homeBtn) {
      dom.homeBtn.addEventListener('click', () => {
        if (!state.isSubmitted && Object.keys(state.userAnswers).length > 0) {
          if (confirm('Leave test and return to Home? Your timer will pause.')) {
            showHomeView();
          }
        } else {
          showHomeView();
        }
      });
    }

    if (dom.homeBrandBtn) {
      dom.homeBrandBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showHomeView();
      });
    }

    dom.catFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        dom.catFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.currentCategoryFilter = btn.getAttribute('data-category') || 'all';
        renderHomePage();
      });
    });

    dom.testSelector.addEventListener('change', (e) => {
      loadTest(e.target.value);
    });

    dom.checkAnswersBtn.addEventListener('click', () => {
      if (!state.isSubmitted) {
        if (confirm('Are you sure you want to finish the test and check your answers?')) {
          submitTest();
        }
      } else {
        dom.scoreModal.classList.add('active');
      }
    });

    dom.flagToggleBtn.addEventListener('click', () => {
      const qNum = state.currentQuestionNumber;
      if (state.flaggedQuestions.has(qNum)) {
        state.flaggedQuestions.delete(qNum);
      } else {
        state.flaggedQuestions.add(qNum);
      }
      updateFlagBtn();
      renderBottomNavBar();
      const qEl = document.getElementById(`question-item-${qNum}`);
      if (qEl) {
        qEl.classList.toggle('flagged', state.flaggedQuestions.has(qNum));
      }
    });

    if (dom.fontSizeBtn) dom.fontSizeBtn.addEventListener('click', cycleFontSize);
    if (dom.themeToggleBtn) dom.themeToggleBtn.addEventListener('click', cycleTheme);

    dom.fullscreenBtn.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => { });
      } else {
        document.exitFullscreen().catch(() => { });
      }
    });

    if (dom.prevBtn) dom.prevBtn.addEventListener('click', goToPrevQuestion);
    if (dom.nextBtn) dom.nextBtn.addEventListener('click', goToNextQuestion);
    if (dom.addTestBtn) dom.addTestBtn.addEventListener('click', () => dom.uploaderModal.classList.add('active'));
    if (dom.homeAddTestBtn) dom.homeAddTestBtn.addEventListener('click', () => dom.uploaderModal.classList.add('active'));

    if (dom.completeTaskBtn) {
      dom.completeTaskBtn.addEventListener('click', toggleCurrentDayComplete);
    }

    if (dom.taskModal) {
      dom.taskModal.addEventListener('click', (e) => {
        if (e.target === dom.taskModal) closeRoadmapModal();
      });
    }

    document.querySelectorAll('.modal-close-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
      });
    });
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }


  // ========================================================================
  // ABRAHAM RIFAT PHOTO PERSISTENCE & AVATAR ENGINE
  // ========================================================================
  function initAvatarSystem() {
    const imgEl = document.getElementById('img');
    const photoBox = document.getElementById('photo');
    if (photoBox) photoBox.classList.add('has');
    if (imgEl && !imgEl.getAttribute('src')) {
      imgEl.src = 'assets/images/airplane_window.jpg';
    }
  }

  // ========================================================================
  // WRITING MASTERCLASS & SIMULATOR ENGINE
  // ========================================================================
  state.currentWritingTab = 'hub';
  state.currentTask2Filter = 'all';
  state.currentTask1Filter = 'all';
  state.writingSimTimer = null;
  state.writingSimTimeRemaining = 40 * 60; // 40 mins default
  state.writingSimRunning = false;

  function showWritingView(tab) {
    stopTimer();
    hideAllViews();
    if (window.location.pathname === '/writing-practice') {
      try { window.history.pushState(null, '', '/'); } catch (e) { }
    }
    const v = document.getElementById('writing-view');
    if (v) {
      v.classList.add('active-view');
      v.setAttribute('data-tab', tab || 'hub');
    }
    switchWritingTab(tab || 'hub');
    window.scrollTo(0, 0);
  }

  function showWritingPracticeView() {
    stopTimer();
    hideAllViews();
    const v = document.getElementById('writing-practice-view');
    if (v) v.classList.add('active-view');
    if (window.location.pathname !== '/writing-practice') {
      try {
        window.history.pushState(null, '', '/writing-practice');
      } catch (e) { }
    }
    window.scrollTo(0, 0);
    if (window.ieltsWritingPractice) {
      if (typeof window.ieltsWritingPractice.showPracticeNotepad === 'function') {
        window.ieltsWritingPractice.showPracticeNotepad();
      }
      if (typeof window.ieltsWritingPractice.restoreDraft === 'function') {
        window.ieltsWritingPractice.restoreDraft();
      }
    }
  }

  function showWritingProgressView() {
    stopTimer();
    hideAllViews();
    const v = document.getElementById('writing-practice-view');
    if (v) v.classList.add('active-view');
    window.scrollTo(0, 0);
    if (window.ieltsWritingPractice && typeof window.ieltsWritingPractice.showProgressView === 'function') {
      window.ieltsWritingPractice.showProgressView();
    }
  }

  function switchWritingTab(tab) {
    state.currentWritingTab = tab;

    const writingView = document.getElementById('writing-view');
    if (writingView) {
      writingView.setAttribute('data-tab', tab);
    }

    // Update tab button active states
    document.querySelectorAll('.writing-mode-tabs .mode-tab-btn').forEach(function (b) {
      const target = b.id.replace('btn-tab-', '');
      b.classList.toggle('active', target === tab);
    });

    // Update secondary nav links
    document.querySelectorAll('#writing-view .writing-nav-link').forEach(function (l) {
      const text = l.textContent.trim().toLowerCase();
      if (tab === 'hub') {
        l.classList.toggle('active', text.includes('hub'));
      } else if (tab === 'simulator') {
        l.classList.toggle('active', text.includes('simulator'));
      } else {
        l.classList.remove('active');
      }
    });

    const sections = {
      hub: document.getElementById('writing-hub-container') || document.getElementById('writing-hub-section'),
      task2: document.getElementById('writing-task2-container') || document.getElementById('writing-task2-section'),
      task1: document.getElementById('writing-task1-container') || document.getElementById('writing-task1-section'),
      simulator: document.getElementById('writing-simulator-container') || document.getElementById('writing-sim-section')
    };

    Object.keys(sections).forEach(function (k) {
      if (sections[k]) {
        if (k === tab) {
          sections[k].style.setProperty('display', (k === 'simulator' ? 'flex' : 'block'), 'important');
        } else {
          sections[k].style.setProperty('display', 'none', 'important');
        }
      }
    });

    // Update secondary nav back button text and title
    const backBtn = document.getElementById('writing-nav-back-btn');
    if (backBtn) {
      const span = backBtn.querySelector('span') || backBtn;
      if (tab === 'hub') {
        span.innerHTML = '&larr; Back to Home';
        backBtn.setAttribute('title', 'Return to IELTS Warrior Home');
      } else {
        span.innerHTML = '&larr; Back to Writing Hub';
        backBtn.setAttribute('title', 'Return to Writing Masterclass Hub');
      }
    }

    if (tab === 'task2') renderWritingTask2(state.currentTask2Filter || 'all');
    if (tab === 'task1') renderWritingTask1(state.currentTask1Filter || 'all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  let pendingWritingSessionExit = null;

  function requestWritingSessionExit(mode) {
    pendingWritingSessionExit = mode;
    const modal = document.getElementById('writing-session-exit-modal');
    if (!modal) {
      confirmWritingSessionExit();
      return;
    }
    const ey = document.getElementById('ws-exit-eyebrow');
    const ti = document.getElementById('ws-exit-title');
    const desc = document.getElementById('ws-exit-desc');
    if (mode === 'simulator') {
      if (ey) ey.textContent = 'WRITING SIMULATOR';
      if (ti) ti.textContent = 'Leave Writing Simulator?';
      if (desc) desc.textContent = 'Your essay draft is kept in your browser. Do you want to continue writing or exit?';
    } else {
      if (ey) ey.textContent = 'WRITING PRACTICE';
      if (ti) ti.textContent = 'Leave Writing Practice?';
      if (desc) desc.textContent = 'Your draft and progress are saved automatically. Do you want to continue writing or exit?';
    }
    modal.hidden = false;
  }

  function cancelWritingSessionExit() {
    const modal = document.getElementById('writing-session-exit-modal');
    if (modal) modal.hidden = true;
    pendingWritingSessionExit = null;
  }

  function confirmWritingSessionExit() {
    const modal = document.getElementById('writing-session-exit-modal');
    if (modal) modal.hidden = true;
    const mode = pendingWritingSessionExit;
    pendingWritingSessionExit = null;
    if (mode === 'simulator') {
      switchWritingTab('hub');
      return;
    }
    if (window.ieltsWritingPractice && typeof window.ieltsWritingPractice.stepBack === 'function') {
      const handled = window.ieltsWritingPractice.stepBack();
      if (handled) return;
    }
    goBackOneStep('card-writing-home');
  }

  function handleWritingNavBack() {
    if (state.currentWritingTab === 'simulator') {
      requestWritingSessionExit('simulator');
      return;
    }
    if (state.currentWritingTab && state.currentWritingTab !== 'hub') {
      switchWritingTab('hub');
      return;
    }
    goBackOneStep('card-writing-home');
  }

  function filterWritingTask2(cat) {
    state.currentTask2Filter = cat;
    document.querySelectorAll('#t2-filter-bar .cat-filter-btn').forEach(function (b) {
      const onclickAttr = b.getAttribute('onclick') || '';
      if (cat === 'all') {
        b.classList.toggle('active', onclickAttr.includes("'all'"));
      } else {
        b.classList.toggle('active', onclickAttr.toLowerCase().includes(cat.toLowerCase()));
      }
    });
    renderWritingTask2(cat);
  }

  function getWritingDoneSet(key) {
    try { return new Set(JSON.parse(localStorage.getItem(key) || '[]')); } catch (e) { return new Set(); }
  }
  function markWritingDone(key, id) {
    try {
      const s = getWritingDoneSet(key);
      s.add(id);
      localStorage.setItem(key, JSON.stringify([...s]));
    } catch (e) { }
  }
  function toggleWritingDone(key, id) {
    try {
      const s = getWritingDoneSet(key);
      const nowDone = !s.has(id);
      if (nowDone) s.add(id);
      else s.delete(id);
      localStorage.setItem(key, JSON.stringify([...s]));
      return nowDone;
    } catch (e) { return false; }
  }
  function syncWritingDoneBtn(btn, key, id, onToggle) {
    if (!btn) return;
    function apply(isDone) {
      btn.classList.toggle('is-done', isDone);
      btn.setAttribute('aria-pressed', isDone ? 'true' : 'false');
      btn.innerHTML = isDone ? '&#10003; Done' : '&#10003; Mark Done';
    }
    apply(getWritingDoneSet(key).has(id));
    btn.onclick = function () {
      const nowDone = toggleWritingDone(key, id);
      apply(nowDone);
      if (typeof onToggle === 'function') onToggle(nowDone);
    };
  }

  function renderWritingTask2(cat) {
    const grid = document.getElementById('task2-grid') || document.getElementById('writing-task2-grid');
    const wData = (typeof WRITING_DATA !== 'undefined') ? WRITING_DATA : (window.WRITING_DATA || null);
    if (!grid || !wData) return;

    const allItems = wData.task2 || WRITING_DATA.task2Essays || [];
    let items = allItems;
    if (cat && cat !== 'all') {
      items = allItems.filter(function (e) {
        return (e.type && e.type.toLowerCase() === cat.toLowerCase()) ||
          (e.topic && e.topic.toLowerCase() === cat.toLowerCase());
      });
    }

    const doneSet = getWritingDoneSet('ielts_t2_completed_v1');
    const doneCount = allItems.filter(e => doneSet.has(e.id)).length;
    const total = allItems.length || 79;
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
    const pctEl = document.getElementById('t2-progress-pct');
    const barEl = document.getElementById('t2-progress-bar');
    const txtEl = document.getElementById('t2-progress-text');
    if (pctEl) pctEl.textContent = pct + '%';
    if (barEl) barEl.style.width = pct + '%';
    if (txtEl) txtEl.textContent = doneCount + ' of ' + total + ' essays done';

    let html = '';
    items.forEach(function (essay, idx) {
      const isDone = doneSet.has(essay.id);
      html += '<button type="button" aria-pressed="' + (isDone ? 'true' : 'false') + '" onclick="window.ieltsApp.openWritingModal(\'' + essay.id + '\')" title="' + (idx + 1) + '. ' + escapeHtml(essay.title || essay.topic || 'Task 2 Essay') + ' (' + escapeHtml(essay.type || 'Task 2') + ')">' + (idx + 1) + '</button>';
    });

    grid.innerHTML = html || '<p style="grid-column:1/-1; padding:40px; color:#cbd5e1; text-align:center;">No essays found.</p>';
  }

  function filterWritingTask1(type) {
    state.currentTask1Filter = type;
    document.querySelectorAll('#t1-filter-bar .cat-filter-btn').forEach(function (b) {
      const onclickAttr = b.getAttribute('onclick') || '';
      if (type === 'all') {
        b.classList.toggle('active', onclickAttr.includes("'all'"));
      } else {
        b.classList.toggle('active', onclickAttr.toLowerCase().includes(type.toLowerCase()));
      }
    });
    renderWritingTask1(type);
  }

  function findTask1NewItem(itemId) {
    const d = window.TASK1_NEW_DATA;
    if (!d || !itemId) return null;
    let item = (d.suggestions || []).find(function (s) { return s.id === itemId; });
    if (item) return { kind: 'suggestion', item: item };
    item = (d.questions || []).find(function (q) { return q.id === itemId; });
    if (item) return { kind: 'question', item: item };
    item = (d.practice || []).find(function (p) { return p.id === itemId; });
    if (item) return { kind: 'practice', item: item };
    return null;
  }

  function renderWritingTask1(type) {
    const grid = document.getElementById('task1-grid') || document.getElementById('writing-task1-grid');
    const d = window.TASK1_NEW_DATA;
    if (!grid || !d) return;

    const allItems = [];
    (d.suggestions || []).forEach(function (s) {
      allItems.push({ id: s.id, kind: 'suggestion', badge: 'S' + s.num, label: s.title, sub: 'Suggestion ' + s.num });
    });
    (d.questions || []).forEach(function (q) {
      allItems.push({ id: q.id, kind: 'question', badge: 'Q' + q.num, label: q.title, sub: 'Sample Question ' + q.num });
    });
    (d.practice || []).forEach(function (p) {
      allItems.push({ id: p.id, kind: 'practice', badge: 'P' + p.num, label: p.title, sub: 'Practice ' + p.num });
    });

    let items = allItems;
    if (type && type !== 'all') {
      items = allItems.filter(function (it) {
        return it.kind === type.toLowerCase();
      });
    }

    const doneSet = getWritingDoneSet('ielts_t1_completed_v2');
    const doneCount = allItems.filter(function (r) { return doneSet.has(r.id); }).length;
    const total = allItems.length || 42;
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
    const pctEl = document.getElementById('t1-progress-pct');
    const barEl = document.getElementById('t1-progress-bar');
    const txtEl = document.getElementById('t1-progress-text');
    if (pctEl) pctEl.textContent = pct + '%';
    if (barEl) barEl.style.width = pct + '%';
    if (txtEl) txtEl.textContent = doneCount + ' of ' + total + ' tasks done';

    let html = '';
    items.forEach(function (it, idx) {
      const isDone = doneSet.has(it.id);
      html += '<button type="button" aria-pressed="' + (isDone ? 'true' : 'false') + '" onclick="window.ieltsApp.openWritingModal(\'' + it.id + '\')" title="' + escapeHtml((idx + 1) + '. ' + it.sub + ': ' + it.label) + '">' + (idx + 1) + '</button>';
    });

    grid.innerHTML = html || '<p style="grid-column:1/-1; padding:40px; color:#cbd5e1; text-align:center;">No tasks found.</p>';
  }

  function openWritingModal(itemId) {
    const t1Match = findTask1NewItem(itemId);
    const modal = document.getElementById('writing-modal') || document.getElementById('writing-detail-modal');
    if (!modal) return;

    const navTitleEl = document.getElementById('writing-modal-nav-title');
    const typeEl = document.getElementById('writing-modal-type');
    const titleEl = document.getElementById('writing-modal-title');
    const chartEl = document.getElementById('writing-modal-chart');
    const promptEl = document.getElementById('writing-modal-prompt');
    const wordsEl = document.getElementById('writing-modal-words');
    const essayEl = document.getElementById('writing-modal-essay');
    const rationaleEl = document.getElementById('writing-modal-rationale');
    const rationaleHeading = rationaleEl ? rationaleEl.previousElementSibling : null;
    const vocabContainer = document.getElementById('writing-modal-vocab-container');
    const practiceBtn = document.getElementById('writing-modal-practice-btn');
    const wpBtn = document.getElementById('writing-modal-wp-btn');
    const essayWrap = essayEl ? essayEl.parentElement : null;

    if (t1Match) {
      const kind = t1Match.kind;
      const item = t1Match.item;
      const doneBtn = document.getElementById('writing-modal-done-btn');
      syncWritingDoneBtn(doneBtn, 'ielts_t1_completed_v2', item.id, function () {
        renderWritingTask1(state.currentTask1Filter || 'all');
      });

      if (navTitleEl) {
        navTitleEl.textContent = kind === 'suggestion' ? ('Task 1 · Suggestion ' + item.num) :
          (kind === 'question' ? ('Task 1 · Sample Question ' + item.num) : ('Task 1 · Practice ' + item.num));
      }
      if (typeEl) {
        typeEl.textContent = kind === 'suggestion' ? 'TASK 1 · BAND 9 SUGGESTION & STRUCTURE' :
          (kind === 'question' ? 'TASK 1 · OFFICIAL SAMPLE QUESTION' : 'TASK 1 · GUIDED PRACTICE PROBLEM');
        typeEl.style.background = '';
        typeEl.style.color = '';
      }
      if (titleEl) {
        titleEl.textContent = item.title;
      }
      if (wordsEl) {
        if (kind === 'suggestion' && item.sampleTitle) {
          const wm = item.sampleTitle.match(/\(([^)]+)\)/);
          wordsEl.textContent = wm ? wm[1] : '150+ words target';
        } else {
          wordsEl.textContent = 'Minimum 150 words · 20 minutes';
        }
      }
      if (promptEl) {
        promptEl.innerHTML = '<p class="label">The Question</p><p>' + escapeHtml(item.question) + '</p>';
      }
      if (chartEl) {
        if (item.image) {
          chartEl.innerHTML = '<img class="t1-sheet-img" src="' + item.image + '" alt="' + escapeHtml(item.title) + '">';
          chartEl.style.display = 'block';
        } else {
          chartEl.innerHTML = '';
          chartEl.style.display = 'none';
        }
      }

      if (kind === 'suggestion') {
        if (essayWrap) essayWrap.style.display = '';
        if (essayEl) {
          essayEl.innerHTML = '<div class="t1-sample-box"><div class="t1-sample-head">' + escapeHtml(item.sampleTitle || 'Sample Answer') + '</div>' + item.sampleHtml + '</div>';
        }
        if (rationaleHeading) {
          rationaleHeading.style.display = '';
          rationaleHeading.textContent = 'Words to Write & Sentence Structure';
        }
        if (rationaleEl) {
          rationaleEl.innerHTML =
            (item.wordsTableHtml ? '<div class="t1-words-wrap"><h3 class="t1-subhead">Words to write</h3>' + item.wordsTableHtml + '</div>' : '') +
            (item.structureHtml ? '<div class="t1-struct-wrap"><h3 class="t1-subhead">Sentence structure</h3>' + item.structureHtml + '</div>' : '');
        }
      } else if (kind === 'practice') {
        if (essayWrap) essayWrap.style.display = '';
        if (essayEl) {
          essayEl.innerHTML = '<div class="t1-info-note">Follow the guided paragraph plan below, then click <strong>Practice in Simulator</strong> above to write your response under exam timing.</div>';
        }
        if (rationaleHeading) {
          rationaleHeading.style.display = '';
          rationaleHeading.textContent = 'Guided Paragraph Plan';
        }
        if (rationaleEl) {
          rationaleEl.innerHTML = '<div class="t1-guide-wrap">' + (item.guideHtml || '') + '</div>';
        }
      } else {
        if (essayWrap) essayWrap.style.display = '';
        if (essayEl) {
          essayEl.innerHTML = '<div class="t1-info-note"><strong>Exam Prompt:</strong> Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Click <strong>Practice in Simulator</strong> above to write your response with the 20-minute timer.</div>';
        }
        if (rationaleHeading) rationaleHeading.style.display = 'none';
        if (rationaleEl) rationaleEl.innerHTML = '';
      }

      if (vocabContainer) {
        vocabContainer.innerHTML = '';
        vocabContainer.style.display = 'none';
      }
      if (practiceBtn) {
        practiceBtn.onclick = function () {
          closeWritingModal();
          loadWritingPromptIntoSim(item.id);
        };
      }
      if (wpBtn) {
        wpBtn.onclick = function () {
          const figHtml = item.image
            ? '<img class="t1-sheet-img" src="' + item.image + '" alt="' + escapeHtml(item.title || 'Task 1 Graph') + '">'
            : '';
          sendPromptToWritingPractice(item.question || item.title || '', figHtml);
        };
      }

      modal.style.display = 'block';
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
      const modalContent = modal.querySelector('.modal-content');
      if (modalContent) modalContent.scrollTop = 0;
      return;
    }

    const wData = (typeof WRITING_DATA !== 'undefined') ? WRITING_DATA : (window.WRITING_DATA || null);
    if (!wData) return;
    const task2List = wData.task2 || wData.task2Essays || [];
    const task1List = wData.task1 || wData.task1Reports || [];

    let found = task2List.find(function (e) { return e.id === itemId; });
    let isTask2 = true;
    if (!found) {
      found = task1List.find(function (r) { return r.id === itemId; });
      isTask2 = false;
    }
    if (!found) return;

    if (essayWrap) essayWrap.style.display = '';
    if (rationaleHeading) {
      rationaleHeading.style.display = '';
      rationaleHeading.textContent = 'Why This Achieved Band 9.0 (Scoring Breakdown)';
    }

    if (navTitleEl) {
      navTitleEl.textContent = isTask2 ? 'Task 2' : 'Task 1';
    }
    if (typeEl) {
      typeEl.textContent = (isTask2 ? 'TASK 2' : 'TASK 1') + (found.type ? ' · ' + found.type.toUpperCase() : '') + ' · OFFICIAL BAND 9.0';
      typeEl.style.background = '';
      typeEl.style.color = '';
    }
    if (titleEl) {
      const rawTitle = found.title || found.topic || (isTask2 ? 'IELTS Task 2 Essay' : 'IELTS Task 1 Report');
      const cleanTitle = rawTitle
        .replace(/^Task\s*[12]\s*#\d+\s*:\s*/i, '')
        .replace(/\s*\(Model\s*\d+\)\s*$/i, '')
        .trim();
      titleEl.textContent = cleanTitle || rawTitle;
    }
    if (chartEl) {
      let figureHtml = '';
      if (figureHtml || found.chartDescription) {
        let descHtml = '';
        if (found.chartDescription) {
          descHtml = '<div class="task1-desc-box" style="background:#F7FAF7; padding:14px 18px; border-radius:4px; border:1px solid #C8E6C9; border-left:3px solid #2E7D32; font-size:0.94rem; color:#1A1A1A; line-height:1.55; margin:14px 0 0 0;">' +
            '<p class="label" style="margin:0 0 4px; font-size:11px; font-weight:700; letter-spacing:.04em; text-transform:uppercase; color:#2E7D32;">Visual Data Overview</p>' +
            escapeHtml(found.chartDescription) +
            '</div>';
        }
        chartEl.innerHTML = figureHtml + descHtml;
        chartEl.style.display = 'block';
      } else {
        chartEl.style.display = 'none';
      }
    }
    if (promptEl) {
      promptEl.innerHTML = '<p class="label">Question</p>' +
        '<p>' + escapeHtml(found.prompt) + '</p>';
    }
    if (wordsEl) {
      wordsEl.textContent = (found.wordCount || (isTask2 ? 260 : 185)) + ' words';
    }
    if (essayEl) {
      const rawText = found.modelEssay || found.modelAnswer || '';
      const paragraphs = rawText.split(/\n\s*\n/).filter(function (p) { return p.trim().length > 0; });
      if (paragraphs.length > 1) {
        essayEl.innerHTML = paragraphs.map(function (p, idx) {
          let label = '';
          if (isTask2) {
            if (idx === 0) label = 'Introduction';
            else if (idx === paragraphs.length - 1 && paragraphs.length >= 3) label = 'Conclusion';
            else label = 'Body Paragraph ' + idx;
          } else {
            if (idx === 0) label = 'Introduction';
            else if (idx === 1 && paragraphs.length >= 3) label = 'Overview';
            else label = 'Detail Paragraph ' + (paragraphs.length >= 3 ? idx - 1 : idx);
          }
          return '<p class="part-label">' + label + '</p><p class="text">' + escapeHtml(p.trim()) + '</p>';
        }).join('');
      } else {
        essayEl.innerHTML = '<p class="part-label">Model Answer</p><p class="text" style="white-space:pre-line;">' + escapeHtml(rawText.trim()) + '</p>';
      }
    }
    if (rationaleEl) {
      const rationaleText = found.whyBestScore || found.rationale || 'Task Achievement (Band 9): Fully addresses all parts of the task with well-developed ideas. Coherence & Cohesion: Seamless transitions between paragraphs. Lexical Resource: Natural and sophisticated vocabulary. Grammatical Range & Accuracy: Full flexibility with wide variety of structures.';
      const parts = rationaleText.split(/(?=[A-Z][a-zA-Z\s&]+(?:\(Band\s*9(?:\.0)?\)|\:))/);
      if (parts.length > 1) {
        rationaleEl.innerHTML = parts.map(function (pt) {
          const clean = pt.trim();
          const colonIdx = clean.indexOf(':');
          if (colonIdx > 0 && colonIdx < 60) {
            return '<p class="writing-rationale-item"><strong class="writing-rationale-key">' + escapeHtml(clean.slice(0, colonIdx + 1)) + '</strong> ' + escapeHtml(clean.slice(colonIdx + 1).trim()) + '</p>';
          }
          return '<p class="writing-rationale-item">' + escapeHtml(clean) + '</p>';
        }).join('');
      } else {
        rationaleEl.innerHTML = '<p class="writing-rationale-item">' + escapeHtml(rationaleText) + '</p>';
      }
    }
    if (vocabContainer) {
      if (found.keyVocabulary && found.keyVocabulary.length > 0) {
        let vocabHtml = '<h2>Key Band 9 Vocabulary &amp; Collocations</h2>' +
          '<div class="writing-vocab-pills">';
        found.keyVocabulary.forEach(function (word) {
          vocabHtml += '<span class="writing-vocab-pill">' + escapeHtml(word) + '</span>';
        });
        vocabHtml += '</div>';
        vocabContainer.innerHTML = vocabHtml;
        vocabContainer.style.display = 'block';
      } else {
        vocabContainer.style.display = 'none';
      }
    }
    if (practiceBtn) {
      practiceBtn.onclick = function () {
        closeWritingModal();
        loadWritingPromptIntoSim(found.id);
      };
    }
    if (wpBtn) {
      wpBtn.onclick = function () {
        sendPromptToWritingPractice(found.prompt || found.question || found.topic || found.title || '', '');
      };
    }
    const doneBtnT2 = document.getElementById('writing-modal-done-btn');
    syncWritingDoneBtn(doneBtnT2, isTask2 ? 'ielts_t2_completed_v1' : 'ielts_t1_completed_v2', found.id, function () {
      if (isTask2) renderWritingTask2(state.currentTask2Category || 'all');
      else renderWritingTask1(state.currentTask1Filter || 'all');
    });

    modal.style.display = 'block';
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    const modalContent = modal.querySelector('.modal-content');
    if (modalContent) modalContent.scrollTop = 0;
  }

  let writingModalFontSize = 17;
  function adjustWritingModalFont(delta) {
    writingModalFontSize = Math.min(24, Math.max(14, writingModalFontSize + (delta || 0)));
    const sheet = document.querySelector('#writing-modal .writing-esb-sheet');
    if (sheet) sheet.style.setProperty('--wm-fs', writingModalFontSize + 'px');
  }

  function closeWritingModal() {
    const modal = document.getElementById('writing-modal') || document.getElementById('writing-detail-modal');
    if (modal) {
      modal.style.display = 'none';
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  // Keyboard shortcut: close writing modal with Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      const modal = document.getElementById('writing-modal') || document.getElementById('writing-detail-modal');
      if (modal && (modal.style.display === 'block' || modal.classList.contains('active'))) {
        closeWritingModal();
      }
    }
  });

  function loadWritingPromptIntoSim(itemId) {
    switchWritingTab('simulator');
    let promptTitle = 'Writing Practice Simulator';
    let promptText = '';
    let modelText = '';
    let figureHtml = '';

    const t1Match = findTask1NewItem(itemId);
    if (t1Match) {
      const it = t1Match.item;
      promptTitle = it.title || 'Task 1 Prompt';
      promptText = it.question || '';
      if (it.image) {
        figureHtml = '<div style="margin-top:14px; margin-bottom:14px; overflow-x:auto;"><img class="t1-sheet-img" src="' + it.image + '" alt="' + escapeHtml(promptTitle) + '"></div>';
      }
      if (it.sampleHtml) {
        const tmp = document.createElement('div');
        tmp.innerHTML = it.sampleHtml;
        modelText = tmp.textContent || tmp.innerText || '';
      } else if (it.guideHtml) {
        const tmp = document.createElement('div');
        tmp.innerHTML = it.guideHtml;
        modelText = tmp.textContent || tmp.innerText || '';
      } else {
        modelText = 'Write at least 150 words summarising the main features and making relevant comparisons.';
      }
    } else {
      const wData = (typeof WRITING_DATA !== 'undefined') ? WRITING_DATA : (window.WRITING_DATA || null);
      if (wData) {
        const task2List = wData.task2 || WRITING_DATA.task2Essays || [];
        const task1List = WRITING_DATA.task1 || WRITING_DATA.task1Reports || [];
        const found = task2List.find(function (e) { return e.id === itemId; }) || task1List.find(function (r) { return r.id === itemId; });
        if (found) {
          promptTitle = found.title || found.topic || 'Practice Prompt';
          promptText = found.prompt || '';
          modelText = found.modelEssay || found.modelAnswer || '';
        }
      }
    }

    const titleEl = document.getElementById('sim-prompt-title');
    const promptPanel = document.getElementById('sim-prompt-panel');
    const promptTextEl = document.getElementById('sim-prompt-text');
    const promptFigureEl = document.getElementById('sim-prompt-figure');
    const modelBox = document.getElementById('sim-model-preview');
    const modelInput = document.getElementById('sim-model-input');
    const saveBtn = document.getElementById('sim-save-btn');
    const updateBtn = document.getElementById('sim-update-btn');
    const textArea = document.getElementById('sim-textarea');

    if (titleEl) {
      titleEl.textContent = promptTitle;
    }
    if (promptPanel) {
      const hasPrompt = Boolean(promptText && promptText.trim());
      const hasFig = Boolean(figureHtml && figureHtml.trim());
      if (promptTextEl) {
        promptTextEl.textContent = hasPrompt ? promptText : '';
        promptTextEl.style.display = hasPrompt ? 'block' : 'none';
      }
      if (promptFigureEl) {
        promptFigureEl.innerHTML = hasFig ? figureHtml : '';
        promptFigureEl.style.display = hasFig ? 'block' : 'none';
      }
      promptPanel.style.display = (hasPrompt || hasFig) ? 'block' : 'none';
    }
    if (modelInput) modelInput.style.display = 'none';
    if (modelBox) {
      modelBox.style.display = 'block';
      if (modelText) modelBox.textContent = modelText;
    }
    if (saveBtn) saveBtn.disabled = true;
    if (updateBtn) updateBtn.disabled = false;
    if (textArea) {
      textArea.value = '';
      textArea.focus();
    }
    updateSimWordCount();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const SIM_CUSTOM_MODEL_KEY = 'ielts_sim_custom_model_v1';

  function enableSimModelEdit() {
    const preview = document.getElementById('sim-model-preview');
    const input = document.getElementById('sim-model-input');
    const saveBtn = document.getElementById('sim-save-btn');
    const updateBtn = document.getElementById('sim-update-btn');
    const status = document.getElementById('sim-save-status');
    if (!preview || !input) return;

    const currentText = input.value.trim() || (localStorage.getItem(SIM_CUSTOM_MODEL_KEY) || '');
    if (currentText) {
      input.value = currentText;
    } else {
      const existing = (preview.innerText || '').trim();
      const isDefaultHint = existing.includes('click "Practice in Simulator"') || existing.includes('paste your own writing');
      input.value = isDefaultHint ? '' : existing;
    }
    preview.style.display = 'none';
    input.style.display = 'block';
    input.focus();
    if (saveBtn) saveBtn.disabled = false;
    if (updateBtn) updateBtn.disabled = true;
    if (status) status.textContent = 'Editing...';
  }

  function saveSimModelText() {
    const preview = document.getElementById('sim-model-preview');
    const input = document.getElementById('sim-model-input');
    const saveBtn = document.getElementById('sim-save-btn');
    const updateBtn = document.getElementById('sim-update-btn');
    const status = document.getElementById('sim-save-status');
    if (!preview || !input) return;

    const txt = (input.value || '').trim();
    try {
      if (txt) localStorage.setItem(SIM_CUSTOM_MODEL_KEY, txt);
      else localStorage.removeItem(SIM_CUSTOM_MODEL_KEY);
    } catch (_) {}

    if (txt) {
      preview.textContent = txt;
    } else {
      preview.innerHTML = 'Select an essay prompt from the Task 2 or Task 1 list and click "Practice in Simulator", or click <b>Update</b> above to paste your own writing and press <b>Save</b> to read it here while writing on the left.';
    }
    input.style.display = 'none';
    preview.style.display = 'block';
    if (saveBtn) saveBtn.disabled = true;
    if (updateBtn) updateBtn.disabled = false;
    if (status) {
      status.textContent = txt ? '✓ Saved' : 'Cleared';
      setTimeout(() => { if (status.textContent === '✓ Saved' || status.textContent === 'Cleared') status.textContent = ''; }, 2500);
    }
  }

  function sendPromptToWritingPractice(promptText, figureHtml) {
    closeWritingModal();
    showWritingPracticeView();
    const qArea = document.getElementById('wp-q-textarea');
    if (qArea) {
      qArea.value = (promptText || '').trim();
      qArea.dispatchEvent(new Event('input', { bubbles: true }));
    }
    const figBox = document.getElementById('wp-q-figure');
    if (figBox) {
      if (figureHtml && figureHtml.trim()) {
        figBox.innerHTML =
          '<div class="wp-q-figure-head">' +
          '<span>Task 1 Chart / Diagram</span>' +
          '<button type="button" class="wp-q-figure-remove" onclick="const el=document.getElementById(\'wp-q-figure\'); if(el){el.innerHTML=\'\'; el.style.display=\'none\';}">Remove graph</button>' +
          '</div>' +
          '<div class="wp-q-figure-body">' + figureHtml + '</div>';
        figBox.style.display = 'block';
      } else {
        figBox.innerHTML = '';
        figBox.style.display = 'none';
      }
    }
    const essayArea = document.getElementById('wp-a-textarea') || document.getElementById('wp-textarea') || document.getElementById('wp-essay-textarea');
    if (essayArea) {
      setTimeout(function () { essayArea.focus(); }, 60);
    } else if (qArea) {
      setTimeout(function () { qArea.focus(); }, 60);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function restoreSimCustomModel() {
    try {
      const saved = localStorage.getItem(SIM_CUSTOM_MODEL_KEY);
      const preview = document.getElementById('sim-model-preview');
      const input = document.getElementById('sim-model-input');
      if (saved && preview) {
        preview.textContent = saved;
        if (input) input.value = saved;
      }
    } catch (_) {}
  }

  function clearWritingSimulator() {
    if (state.writingSimRunning && state.writingSimTimer) {
      clearInterval(state.writingSimTimer);
    }
    state.writingSimRunning = false;
    state.writingSimTimeRemaining = (state.currentWritingTab === 'task1') ? 1200 : 2400;
    updateSimTimerDisplay();

    const toggleBtn = document.getElementById('sim-timer-toggle') || document.getElementById('sim-timer-toggle-btn');
    if (toggleBtn) toggleBtn.textContent = 'Start Timer';

    const titleEl = document.getElementById('sim-prompt-title');
    if (titleEl) titleEl.textContent = 'Select a Prompt to Begin Practice';

    const promptPanel = document.getElementById('sim-prompt-panel');
    const promptTextEl = document.getElementById('sim-prompt-text');
    const promptFigureEl = document.getElementById('sim-prompt-figure');
    if (promptTextEl) {
      promptTextEl.textContent = '';
      promptTextEl.style.display = 'none';
    }
    if (promptFigureEl) {
      promptFigureEl.innerHTML = '';
      promptFigureEl.style.display = 'none';
    }
    if (promptPanel) promptPanel.style.display = 'none';

    const textArea = document.getElementById('sim-textarea');
    if (textArea) {
      textArea.value = '';
      textArea.focus();
    }
    updateSimWordCount();

    const preview = document.getElementById('sim-model-preview');
    const input = document.getElementById('sim-model-input');
    const saveBtn = document.getElementById('sim-save-btn');
    const updateBtn = document.getElementById('sim-update-btn');
    const status = document.getElementById('sim-save-status');

    try { localStorage.removeItem(SIM_CUSTOM_MODEL_KEY); } catch (_) {}

    if (input) {
      input.value = '';
      input.style.display = 'none';
    }
    if (preview) {
      preview.innerHTML = 'Select an essay prompt from the Task 2 or Task 1 list and click "Practice in Simulator", or click <b>Update</b> above to paste your own writing and press <b>Save</b> to read it here while writing on the left.';
      preview.style.display = 'block';
    }
    if (saveBtn) saveBtn.disabled = true;
    if (updateBtn) updateBtn.disabled = false;
    if (status) {
      status.textContent = '✓ Cleared';
      setTimeout(function () {
        if (status.textContent === '✓ Cleared') status.textContent = '';
      }, 2200);
    }
  }

  function updateSimWordCount() {
    const textArea = document.getElementById('sim-textarea');
    const countEl = document.getElementById('sim-word-count');
    if (!textArea || !countEl) return;
    const text = textArea.value.trim();
    const count = text ? text.split(/\s+/).length : 0;
    const target = (state.currentWritingTab === 'task1') ? 150 : 250;
    countEl.textContent = 'Words: ' + count + ' / ' + target;
    countEl.style.color = count >= target ? '#16a34a' : '#2563eb';
  }

  function toggleSimTimer() {
    const btn = document.getElementById('sim-timer-toggle') || document.getElementById('sim-timer-toggle-btn');
    if (state.writingSimRunning) {
      clearInterval(state.writingSimTimer);
      state.writingSimRunning = false;
      if (btn) btn.textContent = 'Resume Timer';
    } else {
      state.writingSimRunning = true;
      if (btn) btn.textContent = 'Pause Timer';
      state.writingSimTimer = setInterval(function () {
        if (state.writingSimTimeRemaining > 0) {
          state.writingSimTimeRemaining--;
          updateSimTimerDisplay();
        } else {
          clearInterval(state.writingSimTimer);
          state.writingSimRunning = false;
          if (btn) btn.textContent = 'Time Up!';
          alert('Time is up for your writing practice session!');
        }
      }, 1000);
    }
  }

  function updateSimTimerDisplay() {
    const timerBox = document.getElementById('sim-timer') || document.getElementById('sim-timer-display');
    if (!timerBox) return;
    const m = Math.floor(state.writingSimTimeRemaining / 60);
    const s = state.writingSimTimeRemaining % 60;
    timerBox.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  // ========================================================================
  // SPEAKING & SHADOWING ENGINE
  // ========================================================================
  state.currentShadowingFilter = 'all';
  state.isVoiceRecording = false;

  function showShadowingView() {
    stopTimer();
    hideAllViews();
    const v = document.getElementById('shadowing-view');
    if (v) v.classList.add('active-view');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ==========================================================================
     60-DAY SPEAKING ROUTINE & PER-DAY PRACTICE ENGINE
     ========================================================================== */
  const SPEAKING_60_DONE_KEY = 'ielts_speaking_60_done_v1';
  let speakingRoutineRange = 'all';
  let currentSpeakingDayNum = 1;
  let speakingSheetFontSize = 16;
  let speakingSheetDark = false;
  let speakingAllShown = false;
  let speakingTimerSec = 0;
  let speakingTimerHandle = null;

  function getCompletedSpeakingDays() {
    try {
      const raw = localStorage.getItem(SPEAKING_60_DONE_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function saveCompletedSpeakingDays(arr) {
    try {
      localStorage.setItem(SPEAKING_60_DONE_KEY, JSON.stringify(arr));
    } catch (e) { }
  }

  function stopSpeakingPracticeTimer() {
    if (speakingTimerHandle) {
      clearInterval(speakingTimerHandle);
      speakingTimerHandle = null;
    }
  }

  function formatSpeakingClock(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function showSpeakingRoutineView() {
    stopTimer();
    stopSpeakingPracticeTimer();
    hideAllViews();
    const v = document.getElementById('speaking-routine-view');
    if (v) v.classList.add('active-view');
    renderSpeakingRoutineHub();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function filterSpeakingRoutineRange(range) {
    speakingRoutineRange = range || 'all';
    document.querySelectorAll('#speaking-routine-view .sp60-filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-sp60-range') === speakingRoutineRange);
    });
    renderSpeakingRoutineHub();
  }

  function toggleSpeakingGuide() {
    const panel = document.getElementById('sp60-guide-panel');
    if (!panel) return;
    panel.hidden = !panel.hidden;
  }

  function resumeNextSpeakingDay() {
    const list = window.SPEAKING_60_DATA || [];
    if (!list.length) return;
    const completed = getCompletedSpeakingDays();
    let nextDay = 1;
    for (let i = 1; i <= list.length; i++) {
      if (!completed.includes(i)) {
        nextDay = i;
        break;
      }
    }
    openSpeakingDay(nextDay);
  }

  function renderSpeakingRoutineHub() {
    const calGrid = document.getElementById('speaking-calendar-grid');
    const pctEl = document.getElementById('speaking-progress-pct');
    const barEl = document.getElementById('speaking-progress-bar');
    const textEl = document.getElementById('speaking-progress-text');

    const data = window.SPEAKING_60_DATA || [];
    const completed = getCompletedSpeakingDays();
    const total = data.length || 60;
    const doneCount = completed.filter(d => d >= 1 && d <= total).length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;

    if (pctEl) pctEl.textContent = pct + '%';
    if (barEl) barEl.style.width = pct + '%';
    if (textEl) textEl.textContent = doneCount + ' of ' + total + ' days done';

    if (calGrid) {
      if (!data.length) {
        calGrid.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:32px; color:#b7d0c7;">Speaking routine loading...</div>';
        return;
      }
      const filtered = data.filter(d => {
        if (speakingRoutineRange === '1-20') return d.day >= 1 && d.day <= 20;
        if (speakingRoutineRange === '21-40') return d.day >= 21 && d.day <= 40;
        if (speakingRoutineRange === '41-60') return d.day >= 41 && d.day <= 60;
        return true;
      });
      calGrid.innerHTML = filtered.map(d => {
        const isDone = completed.includes(d.day);
        return '<button type="button" id="sp60-cal-' + d.day + '" aria-pressed="' + (isDone ? 'true' : 'false') + '" title="Day ' + d.day + ': ' + escapeHtml(d.topic) + '" onclick="window.ieltsApp.openSpeakingDay(' + d.day + ')">' + d.day + '</button>';
      }).join('');
    }
  }

  function openSpeakingDay(dayNum) {
    const data = window.SPEAKING_60_DATA || [];
    const dayObj = data.find(d => d.day === Number(dayNum));
    if (!dayObj) return;
    currentSpeakingDayNum = dayObj.day;
    speakingAllShown = false;
    stopSpeakingPracticeTimer();
    speakingTimerSec = 0;

    stopTimer();
    hideAllViews();
    const view = document.getElementById('speaking-day-view');
    if (!view) return;

    const completed = getCompletedSpeakingDays();
    const isDone = completed.includes(dayObj.day);
    const hasPrev = dayObj.day > 1;
    const hasNext = dayObj.day < data.length;

    const p1Html = (dayObj.part1 || []).map(item => {
      const aid = 'sp60-a-' + dayObj.day + '-' + item.num.replace('.', '-');
      return '<div class="sp60-row">' +
        '<div class="sp60-rowtop">' +
        '<div class="sp60-left"><p class="sp60-q"><span class="sp60-qn">' + escapeHtml(item.num) + '</span>' + escapeHtml(item.q) + '</p></div>' +
        '<button class="sp60-btn" type="button" aria-expanded="false" aria-controls="' + aid + '" data-label="answer" onclick="window.ieltsApp.toggleSpeakingAnswer(this)">Show answer</button>' +
        '</div>' +
        '<div class="sp60-ans" id="' + aid + '" hidden><p>' + escapeHtml(item.a) + '</p></div>' +
        '</div>';
    }).join('');

    const p2 = dayObj.part2 || {};
    const p2Id = 'sp60-a-' + dayObj.day + '-2';
    const bulletsHtml = (p2.bullets || []).map(b => '<li>' + escapeHtml(b) + '</li>').join('');
    const modelHtml = (p2.model || []).map(m => '<p>' + escapeHtml(m) + '</p>').join('');
    const p2Html = '<div class="sp60-row">' +
      '<div class="sp60-rowtop">' +
      '<div class="sp60-left">' +
      '<p class="sp60-cp">' + escapeHtml(p2.prompt || '') + '</p>' +
      '<p class="sp60-ys">You should say:</p>' +
      '<ul class="sp60-cue-ul">' + bulletsHtml + '</ul>' +
      '<p class="sp60-note">' + escapeHtml(p2.note || 'One minute to prepare, then speak for one to two minutes.') + '</p>' +
      '</div>' +
      '<button class="sp60-btn" type="button" aria-expanded="false" aria-controls="' + p2Id + '" data-label="model answer" onclick="window.ieltsApp.toggleSpeakingAnswer(this)">Show model answer</button>' +
      '</div>' +
      '<div class="sp60-ans" id="' + p2Id + '" hidden>' + modelHtml + '</div>' +
      '</div>';

    const p3Html = (dayObj.part3 || []).map(item => {
      const aid = 'sp60-a-' + dayObj.day + '-' + item.num.replace('.', '-');
      return '<div class="sp60-row">' +
        '<div class="sp60-rowtop">' +
        '<div class="sp60-left"><p class="sp60-q"><span class="sp60-qn">' + escapeHtml(item.num) + '</span>' + escapeHtml(item.q) + '</p></div>' +
        '<button class="sp60-btn" type="button" aria-expanded="false" aria-controls="' + aid + '" data-label="answer" onclick="window.ieltsApp.toggleSpeakingAnswer(this)">Show answer</button>' +
        '</div>' +
        '<div class="sp60-ans" id="' + aid + '" hidden><p>' + escapeHtml(item.a) + '</p></div>' +
        '</div>';
    }).join('');

    view.innerHTML =
      '<header class="roadmap-global-nav">' +
      '<div class="wrap roadmap-nav-wrap">' +
      '<div class="roadmap-nav-left">' +
      '<button type="button" class="roadmap-nav-back-btn" onclick="window.ieltsApp.showSpeakingRoutineView(); return false;" title="Back to All 60 Days">' +
      '<span>&larr; All 60 Days</span>' +
      '</button>' +
      '</div>' +
      '<div class="sp60-nav-center-title">Day ' + dayObj.day + ' &bull; ' + escapeHtml(dayObj.topic) + '</div>' +
      '<div class="roadmap-nav-right sp60-nav-actions">' +
      '<button type="button" class="sp60-nav-action-btn"' + (hasPrev ? '' : ' disabled') + ' onclick="window.ieltsApp.openSpeakingDay(' + (dayObj.day - 1) + ')">&larr; Prev</button>' +
      '<button type="button" id="sp60-done-toggle" class="sp60-nav-action-btn' + (isDone ? ' is-done' : '') + '" onclick="window.ieltsApp.toggleSpeakingDayDone(' + dayObj.day + ')">' +
      (isDone ? '&#10003; Done' : '&#10003; Mark Done') +
      '</button>' +
      '<button type="button" class="roadmap-nav-start-btn"' + (hasNext ? '' : ' disabled') + ' onclick="window.ieltsApp.openSpeakingDay(' + (dayObj.day + 1) + ')">Next &rarr;</button>' +
      '</div>' +
      '</div>' +
      '</header>' +
      '<main class="sp60-reader-body">' +
      '<article class="sp60-sheet' + (speakingSheetDark ? ' sp60-sheet-dark' : '') + '" id="sp60-sheet-card" style="--sp60-fs:' + speakingSheetFontSize + 'px;">' +
      '<div class="sp60-sheet-topbrand">IELTS Speaking 60-Day Routine</div>' +
      '<span class="sp60-kicker">DAY ' + dayObj.day + ' &bull; BAND 9 MODEL</span>' +
      '<h1>Day ' + dayObj.day + ': ' + escapeHtml(dayObj.topic) + '</h1>' +
      '<p class="sp60-lead">IELTS Speaking, Band 9 practice. Answer aloud first, then check the model answer.</p>' +
      '<div class="sp60-red-rule"></div>' +
      '<div class="sp60-toolbar">' +
      '<div class="sp60-tb-left">' +
      '<button type="button" class="sp60-tb-timer-btn" id="sp60-timer-btn" onclick="window.ieltsApp.toggleSpeakingTimer()">Start timer</button>' +
      '<span class="sp60-tb-clock" id="sp60-timer-clock">0:00</span>' +
      '<button type="button" class="sp60-tb-btn" onclick="window.ieltsApp.resetSpeakingTimer()">Reset</button>' +
      '</div>' +
      '<div class="sp60-tb-right">' +
      '<button type="button" class="sp60-tb-primary" id="sp60-toggle-all-btn" onclick="window.ieltsApp.toggleAllSpeakingAnswers()">Show all answers</button>' +
      '<button type="button" class="sp60-tb-btn" onclick="window.ieltsApp.changeSpeakingFontSize(-1)" title="Decrease text size">A&minus;</button>' +
      '<button type="button" class="sp60-tb-btn" onclick="window.ieltsApp.changeSpeakingFontSize(1)" title="Increase text size">A+</button>' +
      '<button type="button" class="sp60-tb-btn" onclick="window.ieltsApp.toggleSpeakingSheetTheme()">Dark / Light</button>' +
      '</div>' +
      '</div>' +
      '<h2 class="sp60-part-title"><span class="sp60-part-badge"></span>Part 1: Introduction and interview</h2>' +
      '<section class="sp60-sec">' + p1Html + '</section>' +
      '<h2 class="sp60-part-title"><span class="sp60-part-badge"></span>Part 2: Cue card</h2>' +
      '<section class="sp60-sec">' + p2Html + '</section>' +
      '<h2 class="sp60-part-title"><span class="sp60-part-badge"></span>Part 3: Discussion</h2>' +
      '<section class="sp60-sec">' + p3Html + '</section>' +
      '<div class="sp60-sheet-footer-nav">' +
      '<button type="button" class="sp60-tb-btn"' + (hasPrev ? '' : ' disabled') + ' onclick="window.ieltsApp.openSpeakingDay(' + (dayObj.day - 1) + ')">&larr; Prev Day</button>' +
      '<button type="button" id="sp60-done-toggle" class="sp60-done-btn' + (isDone ? ' is-done' : '') + '" onclick="window.ieltsApp.toggleSpeakingDayDone(' + dayObj.day + ')">' +
      (isDone ? '&#10003; Completed' : 'Mark Day Done') +
      '</button>' +
      '<button type="button" class="sp60-tb-btn"' + (hasNext ? '' : ' disabled') + ' onclick="window.ieltsApp.openSpeakingDay(' + (dayObj.day + 1) + ')">Next Day &rarr;</button>' +
      '</div>' +
      '</article>' +
      '</main>' +
      '<footer class="app-global-footer">' +
      '<div class="wrap">' +
      '<span><img src="assets/images/ielts-warrior-logo.png?v=8" alt="IELTS Warrior" class="footer-inline-logo"> &nbsp;Authentic Cambridge Practice</span>' +
      '<span><a href="mailto:ieltswarriors71@gmail.com">ieltswarriors71@gmail.com</a> &nbsp; <a href="tel:+8801805997295">+880 1805997295</a></span>' +
      '<span>&copy; 2026 Abraham Rifat &nbsp;<a class="top" href="#top" onclick="window.scrollTo({top:0, behavior:\'smooth\'}); return false;">&uarr; Top</a></span>' +
      '</div>' +
      '</footer>';

    view.classList.add('active-view');
    window.scrollTo(0, 0);
  }

  function toggleSpeakingTimer() {
    const btn = document.getElementById('sp60-timer-btn');
    const clock = document.getElementById('sp60-timer-clock');
    if (speakingTimerHandle) {
      stopSpeakingPracticeTimer();
      if (btn) {
        btn.textContent = 'Resume timer';
        btn.classList.remove('running');
      }
      return;
    }
    if (btn) {
      btn.textContent = 'Pause timer';
      btn.classList.add('running');
    }
    speakingTimerHandle = setInterval(() => {
      speakingTimerSec += 1;
      if (clock) clock.textContent = formatSpeakingClock(speakingTimerSec);
    }, 1000);
  }

  function resetSpeakingTimer() {
    stopSpeakingPracticeTimer();
    speakingTimerSec = 0;
    const btn = document.getElementById('sp60-timer-btn');
    const clock = document.getElementById('sp60-timer-clock');
    if (btn) {
      btn.textContent = 'Start timer';
      btn.classList.remove('running');
    }
    if (clock) clock.textContent = '0:00';
  }

  function changeSpeakingFontSize(delta) {
    speakingSheetFontSize = Math.min(22, Math.max(13, speakingSheetFontSize + delta));
    const sheet = document.getElementById('sp60-sheet-card');
    if (sheet) sheet.style.setProperty('--sp60-fs', speakingSheetFontSize + 'px');
  }

  function toggleSpeakingSheetTheme() {
    speakingSheetDark = !speakingSheetDark;
    const sheet = document.getElementById('sp60-sheet-card');
    if (sheet) sheet.classList.toggle('sp60-sheet-dark', speakingSheetDark);
  }

  function toggleSpeakingAnswer(btn) {
    if (!btn) return;
    const targetId = btn.getAttribute('aria-controls');
    const box = targetId ? document.getElementById(targetId) : null;
    if (!box) return;
    const isExpanded = btn.getAttribute('aria-expanded') === 'true';
    const nextState = !isExpanded;
    btn.setAttribute('aria-expanded', nextState ? 'true' : 'false');
    box.hidden = !nextState;
    const label = btn.getAttribute('data-label') || 'answer';
    btn.textContent = (nextState ? 'Hide ' : 'Show ') + label;
  }

  function toggleAllSpeakingAnswers(forceShow) {
    const view = document.getElementById('speaking-day-view');
    if (!view) return;
    const show = typeof forceShow === 'boolean' ? forceShow : !speakingAllShown;
    speakingAllShown = show;
    const masterBtn = document.getElementById('sp60-toggle-all-btn');
    if (masterBtn) masterBtn.textContent = show ? 'Hide all answers' : 'Show all answers';
    view.querySelectorAll('.sp60-btn[aria-controls]').forEach(btn => {
      const targetId = btn.getAttribute('aria-controls');
      const box = targetId ? document.getElementById(targetId) : null;
      if (!box) return;
      btn.setAttribute('aria-expanded', show ? 'true' : 'false');
      box.hidden = !show;
      const label = btn.getAttribute('data-label') || 'answer';
      btn.textContent = (show ? 'Hide ' : 'Show ') + label;
    });
  }

  function toggleSpeakingDayDone(dayNum) {
    const n = Number(dayNum || currentSpeakingDayNum);
    let completed = getCompletedSpeakingDays();
    const exists = completed.includes(n);
    if (exists) {
      completed = completed.filter(d => d !== n);
    } else {
      completed.push(n);
    }
    saveCompletedSpeakingDays(completed);

    const btn = document.getElementById('sp60-done-toggle');
    if (btn) {
      const isDone = !exists;
      btn.classList.toggle('is-done', isDone);
      btn.innerHTML = isDone ? '&#10003; Completed' : 'Mark Day Done';
    }
  }

  /* ==========================================================================
     ADMIN ATTENDANCE REGISTER (30 Students x 2 Months [2 Pages x 30 Days])
     ========================================================================== */
  const ATTENDANCE_STORAGE_KEY = 'ielts_admin_attendance_batches_v1';
  let attendanceState = {
    batches: [],
    activeId: null,
    page: 1,
    isEditing: true,
    toast: '',
    modalAction: null
  };

  function makeEmptyMatrix30x30() {
    return Array.from({ length: 30 }, () => Array(30).fill(''));
  }

  function createDefaultBatchObj(num) {
    const today = new Date().toISOString().slice(0, 10);
    return {
      id: 'batch_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
      batchName: 'IELTS Warriors Batch',
      batchNumber: 'Batch #' + String(num || 1).padStart(2, '0'),
      startDate: today,
      endDate: '',
      students: Array(30).fill(''),
      month1: makeEmptyMatrix30x30(),
      month2: makeEmptyMatrix30x30(),
      updatedAt: ''
    };
  }

  function loadAttendanceBatchesFromStorage() {
    try {
      const raw = localStorage.getItem(ATTENDANCE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.batches) && parsed.batches.length) {
          attendanceState.batches = parsed.batches;
          attendanceState.activeId = parsed.activeId || parsed.batches[0].id;
          attendanceState.isEditing = false;
          return;
        }
      }
    } catch (e) { }
    const first = createDefaultBatchObj(1);
    attendanceState.batches = [first];
    attendanceState.activeId = first.id;
    attendanceState.isEditing = true;
  }

  function persistAttendanceBatches() {
    try {
      localStorage.setItem(ATTENDANCE_STORAGE_KEY, JSON.stringify({
        batches: attendanceState.batches,
        activeId: attendanceState.activeId
      }));
    } catch (e) { }
  }

  function getActiveAttendanceBatch() {
    if (!attendanceState.batches.length) loadAttendanceBatchesFromStorage();
    let b = attendanceState.batches.find(item => item.id === attendanceState.activeId);
    if (!b) {
      b = attendanceState.batches[0];
      attendanceState.activeId = b.id;
    }
    return b;
  }

  function openAdminAttendanceView() {
    closeAdminAccessModal();
    stopTimer();
    stopSpeakingPracticeTimer();
    hideAllViews();
    loadAttendanceBatchesFromStorage();
    attendanceState.toast = '';
    const v = document.getElementById('admin-attendance-view');
    if (v) v.classList.add('active-view');
    renderAdminAttendanceView();
    window.scrollTo(0, 0);
  }

  function switchAttendancePage(pageNum) {
    attendanceState.page = pageNum === 2 ? 2 : 1;
    renderAdminAttendanceView();
  }

  function toggleAttendanceEditMode() {
    attendanceState.isEditing = true;
    renderAdminAttendanceView();
  }

  function saveAttendanceBatch() {
    const batch = getActiveAttendanceBatch();
    batch.updatedAt = new Date().toLocaleString();
    persistAttendanceBatches();
    attendanceState.isEditing = false;
    renderAdminAttendanceView();
  }

  function createNewAttendanceBatch() {
    const nextNum = attendanceState.batches.length + 1;
    const nb = createDefaultBatchObj(nextNum);
    attendanceState.batches.push(nb);
    attendanceState.activeId = nb.id;
    attendanceState.page = 1;
    attendanceState.isEditing = true;
    persistAttendanceBatches();
    renderAdminAttendanceView();
  }

  function removeCurrentAttendanceBatch() {
    const cur = getActiveAttendanceBatch();
    attendanceState.batches = attendanceState.batches.filter(b => b.id !== cur.id);
    if (!attendanceState.batches.length) {
      const fresh = createDefaultBatchObj(1);
      attendanceState.batches = [fresh];
      attendanceState.activeId = fresh.id;
      attendanceState.isEditing = true;
    } else {
      attendanceState.activeId = attendanceState.batches[0].id;
      attendanceState.isEditing = false;
    }
    attendanceState.page = 1;
    persistAttendanceBatches();
    renderAdminAttendanceView();
  }

  function openAttendanceConfirmModal(action) {
    attendanceState.modalAction = action === 'remove' ? 'remove' : 'create';
    renderAdminAttendanceView();
  }

  function closeAttendanceConfirmModal() {
    attendanceState.modalAction = null;
    renderAdminAttendanceView();
  }

  function confirmAttendanceModalAction() {
    const act = attendanceState.modalAction;
    attendanceState.modalAction = null;
    if (act === 'create') {
      createNewAttendanceBatch();
    } else if (act === 'remove') {
      removeCurrentAttendanceBatch();
    } else {
      renderAdminAttendanceView();
    }
  }

  function selectAttendanceBatch(batchId) {
    attendanceState.activeId = batchId;
    attendanceState.isEditing = false;
    attendanceState.toast = '';
    renderAdminAttendanceView();
  }

  function updateAttendanceMeta(field, value) {
    const batch = getActiveAttendanceBatch();
    batch[field] = value;
  }

  function updateAttendanceStudentName(idx, value) {
    const batch = getActiveAttendanceBatch();
    if (!batch.students) batch.students = Array(30).fill('');
    batch.students[idx] = value;
  }

  function cycleAttendanceCell(studentIdx, dayIdx) {
    if (!attendanceState.isEditing) return;
    const batch = getActiveAttendanceBatch();
    const key = attendanceState.page === 2 ? 'month2' : 'month1';
    const order = ['', 'P', 'A', 'L'];
    const cur = (batch[key][studentIdx] && batch[key][studentIdx][dayIdx]) || '';
    const next = order[(order.indexOf(cur) + 1) % order.length];
    batch[key][studentIdx][dayIdx] = next;

    const btn = document.getElementById('att-cell-' + studentIdx + '-' + dayIdx);
    if (btn) {
      btn.className = 'att-cell-btn' + (next ? ' val-' + next : '');
      btn.textContent = next || '';
    }
    const rowTotalEl = document.getElementById('att-row-total-' + studentIdx);
    if (rowTotalEl) {
      const pCount = batch[key][studentIdx].filter(v => v === 'P').length;
      rowTotalEl.textContent = pCount;
    }
    const monthTotalEl = document.getElementById('att-month-total-p');
    if (monthTotalEl) {
      let sumP = 0;
      batch[key].forEach(row => { sumP += row.filter(v => v === 'P').length; });
      monthTotalEl.textContent = sumP;
    }
  }

  function renderAdminAttendanceView() {
    const view = document.getElementById('admin-attendance-view');
    if (!view) return;
    const batch = getActiveAttendanceBatch();
    const page = attendanceState.page === 2 ? 2 : 1;
    const dayOffset = page === 2 ? 30 : 0;
    const matrix = page === 2 ? batch.month2 : batch.month1;
    const disabledAttr = attendanceState.isEditing ? '' : ' disabled';

    const batchOptionsHtml = attendanceState.batches.map(b =>
      '<option value="' + escapeHtml(b.id) + '"' + (b.id === batch.id ? ' selected' : '') + '>' +
      escapeHtml((b.batchNumber || 'Batch') + ' — ' + (b.batchName || 'IELTS')) +
      '</option>'
    ).join('');

    let dayHeadersHtml = '';
    for (let d = 1; d <= 30; d++) {
      dayHeadersHtml += '<th class="att-day-cell">' + (d + dayOffset) + '</th>';
    }

    let totalPresentMonth = 0;
    let rowsHtml = '';
    for (let r = 0; r < 30; r++) {
      const rowData = matrix[r] || Array(30).fill('');
      const rowP = rowData.filter(v => v === 'P').length;
      totalPresentMonth += rowP;
      let cellsHtml = '';
      for (let c = 0; c < 30; c++) {
        const val = rowData[c] || '';
        cellsHtml += '<td class="att-day-cell">' +
          '<button type="button" id="att-cell-' + r + '-' + c + '" class="att-cell-btn' + (val ? ' val-' + val : '') + '"' + disabledAttr +
          ' onclick="window.ieltsApp.cycleAttendanceCell(' + r + ',' + c + ')" title="Day ' + (c + 1 + dayOffset) + '">' +
          escapeHtml(val) +
          '</button>' +
          '</td>';
      }
      rowsHtml += '<tr>' +
        '<td class="col-sl">' + String(r + 1).padStart(2, '0') + '</td>' +
        '<td class="col-name">' +
        '<input type="text" class="att-name-input" placeholder="Student ' + String(r + 1).padStart(2, '0') + ' Name" value="' + escapeHtml((batch.students && batch.students[r]) || '') + '"' + disabledAttr +
        ' oninput="window.ieltsApp.updateAttendanceStudentName(' + r + ', this.value)">' +
        '</td>' +
        cellsHtml +
        '<td class="col-total" id="att-row-total-' + r + '">' + rowP + '</td>' +
        '</tr>';
    }

    view.innerHTML =
      '<header class="att-topbar">' +
      '<div class="att-topbar-inner">' +
      '<div class="att-tb-group">' +
      '<button type="button" class="att-btn" onclick="window.ieltsApp.showHomeView()">&larr; Home</button>' +
      '<button type="button" class="att-btn" onclick="window.ieltsApp.openAdminAccessModal()">Gmail Access</button>' +
      '<select class="att-batch-select" onchange="window.ieltsApp.selectAttendanceBatch(this.value)" title="Select Saved Batch">' + batchOptionsHtml + '</select>' +
      '<button type="button" class="att-btn" onclick="window.ieltsApp.openAttendanceConfirmModal(\'create\')">+ New Batch</button>' +
      '<button type="button" class="att-btn danger-outline" onclick="window.ieltsApp.openAttendanceConfirmModal(\'remove\')">Remove Batch</button>' +
      '</div>' +
      '<div class="att-tb-group">' +
      '<button type="button" class="att-btn' + (page === 1 ? ' active' : '') + '" onclick="window.ieltsApp.switchAttendancePage(1)">Page 1: Month 1 (Days 1&ndash;30)</button>' +
      '<button type="button" class="att-btn' + (page === 2 ? ' active' : '') + '" onclick="window.ieltsApp.switchAttendancePage(2)">Page 2: Month 2 (Days 31&ndash;60)</button>' +
      '</div>' +
      '</div>' +
      '</header>' +
      '<main class="att-page-wrap">' +
      '<section class="att-sheet">' +
      '<div class="att-sheet-head">' +
      '<div class="att-brand-box">' +
      '<img src="assets/images/ielts-warrior-logo-green.png?v=8" alt="IELTS Warriors" class="att-brand-logo">' +
      '<div class="att-brand-text">' +
      '<h1>Student Attendance Register</h1>' +
      '<p>2-Month Official Batch Record &bull; 30 Students</p>' +
      '</div>' +
      '</div>' +
      '<div class="att-head-badges">' +
      '<button type="button" class="att-btn crimson" onclick="window.ieltsApp.toggleAttendanceEditMode()">Update</button>' +
      '<button type="button" class="att-btn save-btn" onclick="window.ieltsApp.saveAttendanceBatch()">Save</button>' +
      '<button type="button" class="att-btn" onclick="window.print()">Print / PDF</button>' +
      '</div>' +
      '</div>' +
      '<div class="att-meta-grid">' +
      '<div class="att-meta-field">' +
      '<label for="att-batch-name">Batch Name</label>' +
      '<input type="text" id="att-batch-name" value="' + escapeHtml(batch.batchName || '') + '"' + disabledAttr + ' oninput="window.ieltsApp.updateAttendanceMeta(\'batchName\', this.value)">' +
      '</div>' +
      '<div class="att-meta-field">' +
      '<label for="att-batch-number">Batch Number</label>' +
      '<input type="text" id="att-batch-number" value="' + escapeHtml(batch.batchNumber || '') + '"' + disabledAttr + ' oninput="window.ieltsApp.updateAttendanceMeta(\'batchNumber\', this.value)">' +
      '</div>' +
      '<div class="att-meta-field">' +
      '<label for="att-start-date">Starting Date</label>' +
      '<input type="date" id="att-start-date" value="' + escapeHtml(batch.startDate || '') + '"' + disabledAttr + ' oninput="window.ieltsApp.updateAttendanceMeta(\'startDate\', this.value)">' +
      '</div>' +
      '<div class="att-meta-field">' +
      '<label for="att-end-date">Ending Date</label>' +
      '<input type="date" id="att-end-date" value="' + escapeHtml(batch.endDate || '') + '"' + disabledAttr + ' oninput="window.ieltsApp.updateAttendanceMeta(\'endDate\', this.value)">' +
      '</div>' +
      '</div>' +
      '<div class="att-legend">' +
      '<span><strong>Tip:</strong> Click any day box in Editing Mode to mark attendance (or click <strong>Update</strong> to edit saved records).</span>' +
      '<div class="att-legend-pills">' +
      '<span class="att-pill"><i class="att-dot p">P</i> Present</span>' +
      '<span class="att-pill"><i class="att-dot a">A</i> Absent</span>' +
      '<span class="att-pill"><i class="att-dot l">L</i> Late</span>' +
      '</div>' +
      '</div>' +
      '<div class="att-table-wrap">' +
      '<table class="att-table">' +
      '<thead><tr><th class="col-sl">SL</th><th class="col-name" style="padding-left:9px;">Student Name</th>' + dayHeadersHtml + '<th class="col-total">Total P</th></tr></thead>' +
      '<tbody>' + rowsHtml + '</tbody>' +
      '</table>' +
      '</div>' +
      '<div class="att-sheet-foot">' +
      '<div class="att-summary-box">' +
      '<div><strong>Total Seats:</strong> 30 Students &nbsp;|&nbsp; <strong>Month ' + page + ' Total Present Marks:</strong> <span id="att-month-total-p">' + totalPresentMonth + '</span></div>' +
      '<div><strong>Last Saved:</strong> ' + (batch.updatedAt ? escapeHtml(batch.updatedAt) : 'Not saved yet') + '</div>' +
      '</div>' +
      '<div class="att-auth-block">' +
      '<div class="att-sig-wrap">' +
      '<img src="assets/images/admin-signature.png?v=2" alt="Authorized Signature" class="att-sig-img">' +
      '<div class="att-sig-line">Authorized Signature</div>' +
      '</div>' +
      '<div class="att-seal-wrap">' +
      '<img src="assets/images/ielts-warriors-seal.jpg?v=1" alt="IELTS Warriors Official Seal" class="att-seal-img">' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</section>' +
      '</main>' +
      (attendanceState.modalAction ? (
        '<div class="att-modal-overlay" onclick="if(event.target===this) window.ieltsApp.closeAttendanceConfirmModal()">' +
        '<div class="att-modal-card' + (attendanceState.modalAction === 'remove' ? ' is-danger' : '') + '">' +
        '<span class="att-modal-kicker">' + (attendanceState.modalAction === 'remove' ? 'Confirm Removal' : 'New Attendance Register') + '</span>' +
        '<h3>' + (attendanceState.modalAction === 'remove' ? 'Remove Batch Form?' : 'Create New Batch Form?') + '</h3>' +
        '<p>' + (attendanceState.modalAction === 'remove'
          ? 'Are you sure you want to remove <strong>' + escapeHtml((batch.batchNumber || 'Batch') + ' — ' + (batch.batchName || 'IELTS')) + '</strong>? This action cannot be undone.'
          : 'Do you want to create a new 2-month (30 students) attendance form?') + '</p>' +
        '<div class="att-modal-actions">' +
        '<button type="button" class="att-modal-btn exit" onclick="window.ieltsApp.closeAttendanceConfirmModal()">Exit</button>' +
        '<button type="button" class="att-modal-btn ' + (attendanceState.modalAction === 'remove' ? 'remove' : 'create') + '" onclick="window.ieltsApp.confirmAttendanceModalAction()">' +
        (attendanceState.modalAction === 'remove' ? 'Remove' : 'Create') +
        '</button>' +
        '</div>' +
        '</div>' +
        '</div>'
      ) : '');
  }

  function filterShadowing(type) {
    state.currentShadowingFilter = type;
    renderShadowingGrid(type);
  }

  function renderShadowingGrid(type) { }

  function speakShadowingLine(lineText) {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(lineText);
      u.lang = 'en-GB';
      u.rate = 0.95;
      window.speechSynthesis.speak(u);
    } else {
      alert('Speech synthesis is not supported in this browser.');
    }
  }

  function toggleVoiceRecording() {
    state.isVoiceRecording = !state.isVoiceRecording;
    alert(state.isVoiceRecording ? 'Microphone recording started. Speak clearly.' : 'Recording stopped.');
  }

  // ========================================================================
  // TED TALKS & BBC PODCASTS ENGINE
  // ========================================================================
  function showPodcastView() {
    stopTimer();
    hideAllViews();
    const v = document.getElementById('podcast-view');
    if (v) v.classList.add('active-view');
    filterMediaCards('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function switchPodcastTab(tab) {
    filterMediaCards(tab === 'ted' ? 'ted' : (tab === 'bbc' ? 'bbc' : 'all'));
  }

  function filterMediaCards(channel) {
    channel = channel || 'all';
    ['all', 'bbc', 'ted'].forEach(function (ch) {
      const btn = document.getElementById('btn-tab-media-' + ch);
      if (btn) btn.classList.toggle('active', ch === channel);
    });
    const cardBbc = document.getElementById('media-card-bbc');
    const cardTed = document.getElementById('media-card-ted');
    if (cardBbc) cardBbc.style.setProperty('display', (channel === 'all' || channel === 'bbc') ? 'flex' : 'none', 'important');
    if (cardTed) cardTed.style.setProperty('display', (channel === 'all' || channel === 'ted') ? 'flex' : 'none', 'important');
  }

  function renderTedGrid() { }
  function renderBbcGrid() { }
  function checkMediaQuiz(qId, optIdx) { }

  // ========================================================================
  // 60-DAY ROUTINE VIEW CALLER
  // ========================================================================
  function showRoadmapView() {
    stopTimer();
    hideAllViews();
    const v = document.getElementById('roadmap-view');
    if (v) v.classList.add('active-view');
    renderRoadmapCalendar('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ========================================================================
  // EDITORIAL READING SELECTION & SKILLS SELECTION VIEWS
  // ========================================================================
  let currentReadingMainMode = 'trainer';

  function switchReadingMainMode(mode) {
    currentReadingMainMode = mode || 'trainer';
    const trainerBtn = document.getElementById('btn-reading-mode-trainer');
    const scannedBtn = document.getElementById('btn-reading-mode-scanned');
    const trainerRoot = document.getElementById('reading-trainer-root');
    const scannedRoot = document.getElementById('reading-scanned-papers-root');
    const backBtn = document.getElementById('reading-nav-back-btn');

    if (trainerBtn) trainerBtn.classList.toggle('active', currentReadingMainMode === 'trainer');
    if (scannedBtn) scannedBtn.classList.toggle('active', currentReadingMainMode === 'scanned');

    if (currentReadingMainMode === 'trainer') {
      if (trainerRoot) trainerRoot.style.display = 'block';
      if (scannedRoot) scannedRoot.style.display = 'none';
      if (window.ReadingTrainer && window.ReadingTrainer.init) {
        window.ReadingTrainer.init();
      }
      if (window.ReadingTrainer && window.ReadingTrainer.syncHeaderBackBtn) {
        window.ReadingTrainer.syncHeaderBackBtn();
      }
    } else {
      if (trainerRoot) trainerRoot.style.display = 'none';
      if (scannedRoot) scannedRoot.style.display = 'block';
      if (backBtn) {
        const span = backBtn.querySelector('span') || backBtn;
        span.innerHTML = '&larr; Back to Trainer';
        backBtn.setAttribute('title', 'Back to Type & Topic Trainer');
      }
    }
  }

  function handleReadingBack() {
    if (currentReadingMainMode === 'trainer') {
      if (window.ReadingTrainer && typeof window.ReadingTrainer.stepBack === 'function') {
        const handled = window.ReadingTrainer.stepBack();
        if (handled) return;
      }
      goBackOneStep('card-reading-home');
    } else if (currentReadingMainMode === 'scanned') {
      switchReadingMainMode('trainer');
    } else {
      goBackOneStep('card-reading-home');
    }
  }

  function goBackOneStep(fallbackHomeCardId) {
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => { });
    }
    stopTimer();
    const currentActive = document.querySelector('.view-screen.active-view');
    const currentId = currentActive ? currentActive.id : null;
    while (viewHistoryStack.length && viewHistoryStack[viewHistoryStack.length - 1] === currentId) {
      viewHistoryStack.pop();
    }
    const prevId = viewHistoryStack.pop();
    if (!prevId || prevId === 'home-view') {
      isGoingBack = true;
      showHomeView(fallbackHomeCardId);
      isGoingBack = false;
      return;
    }
    isGoingBack = true;
    hideAllViews();
    const target = document.getElementById(prevId);
    if (target) {
      target.classList.add('active-view');
      target.style.display = '';
    }
    isGoingBack = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleRealReadingBack() {
    goBackOneStep('card-reading-home');
  }

  function handleReadingFrameBack() {
    const iframe = document.getElementById('reading-test-iframe');
    // If embedded reading/moktadir app is on a sub-page (#practice, #progress, #guide), step back 1 step inside it first
    try {
      if (iframe && iframe.contentWindow && iframe.src && iframe.src.includes('reading/moktadir')) {
        const iwHash = iframe.contentWindow.location.hash || '';
        if (iwHash.startsWith('#practice/') || iwHash === '#progress' || iwHash === '#guide') {
          if (iwHash.startsWith('#practice/')) {
            iframe.contentWindow.postMessage({ type: 'moktadir-back' }, '*');
          } else {
            iframe.contentWindow.location.hash = '#library';
          }
          return;
        }
      }
    } catch (_) {
      // Cross-origin or unavailable; fall through to closing frame
    }
    stopTimer();
    const origin = state.lastReadingOriginView || 'reading-selection';
    if (iframe) {
      iframe.src = 'about:blank';
    }
    const frameView = document.getElementById('reading-test-frame-view');
    if (frameView) {
      const hdr = frameView.querySelector('.reading-frame-header');
      if (hdr) hdr.style.removeProperty('display');
      frameView.classList.remove('no-outer-nav');
    }
    hideAllViews();
    if (origin === 'ielts-real-reading-list-view' && document.getElementById('ielts-real-reading-list-view')) {
      document.getElementById('ielts-real-reading-list-view').classList.add('active-view');
    } else if (origin === 'reading-selection' && document.getElementById('reading-selection-view')) {
      document.getElementById('reading-selection-view').classList.add('active-view');
    } else {
      showHomeView(state.lastFrameFallbackCard || 'card-reading-home');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Listen for iframe mode changes from reading/moktadir so only 1 navbar shows inside a test
  window.addEventListener('message', function (ev) {
    if (!ev || !ev.data || ev.data.type !== 'moktadir-frame-mode') return;
    const frameView = document.getElementById('reading-test-frame-view');
    if (!frameView) return;
    const hdr = frameView.querySelector('.reading-frame-header');
    if (ev.data.inExam) {
      if (hdr) hdr.style.display = 'none';
      frameView.classList.add('no-outer-nav');
    } else {
      if (hdr) hdr.style.removeProperty('display');
      frameView.classList.remove('no-outer-nav');
    }
  });

  function openMoktadirReading(originView) {
    stopTimer();
    hideAllViews();
    state.lastFrameFallbackCard = 'card-reading-home';
    state.lastReadingOriginView = originView || 'reading-selection';
    const frameView = document.getElementById('reading-test-frame-view');
    const iframe = document.getElementById('reading-test-iframe');
    const titleEl = document.getElementById('reading-frame-active-title');
    const backSpan = frameView ? frameView.querySelector('.home-nav-btn span') : null;
    if (backSpan) backSpan.innerHTML = '&larr; Back to Reading Practice';
    const newTabBtn = document.getElementById('reading-frame-newtab-btn');

    if (titleEl) {
      titleEl.innerHTML = 'IELTS Warriors Reading Practice &bull; 16 Passages &bull; 5 Question Types';
    }
    // newTabBtn removed per user request
    if (iframe) {
      iframe.src = 'reading/moktadir/index.html';
    }
    if (frameView) {
      const hdr = frameView.querySelector('.reading-frame-header');
      if (hdr) hdr.style.removeProperty('display');
      frameView.classList.remove('no-outer-nav');
      frameView.classList.add('active-view');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openCustomReadingMock(num) {
    stopTimer();
    hideAllViews();
    state.lastFrameFallbackCard = 'card-reading-home';
    state.lastReadingOriginView = 'ielts-real-reading-list-view';
    const frameView = document.getElementById('reading-test-frame-view');
    const iframe = document.getElementById('reading-test-iframe');
    const titleEl = document.getElementById('reading-frame-active-title');
    const backSpan = frameView ? frameView.querySelector('.home-nav-btn span') : null;
    const n = num || 1;
    const mockTitles = {
      1: 'Robert Louis Stevenson (Passage 3)',
      2: 'Margaret Mahy (Passage 3)',
      3: 'Whale Culture (Passage 3)',
      4: 'Rebranding Art Museums (Passage 3)',
      5: 'Herbal Medicines (Passage 2)',
      6: 'The Origin & Development of Applause (Passage 2)',
      7: 'Does Class Size Matter? (Passage 3)',
      8: 'Tunnelling Under the Thames (Passage 1)'
    };
    if (backSpan) backSpan.innerHTML = '&larr; Back to Reading Mock Tests';
    if (titleEl) titleEl.textContent = 'Mock Test ' + String(n).padStart(2, '0') + ': ' + (mockTitles[n] || 'Academic Reading (Passage 3)');
    if (iframe) iframe.src = 'assets/reading_mocks/mock_test_' + n + '.html?v=9';
    if (frameView) {
      const hdr = frameView.querySelector('.reading-frame-header');
      if (hdr) hdr.style.setProperty('display', 'none', 'important');
      frameView.classList.add('no-outer-nav');
      frameView.classList.add('active-view');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }


  function handleWritingPracticeBack() {
    requestWritingSessionExit('practice');
  }

  function toggleReadingFrameFullscreen() {
    const frameView = document.getElementById('reading-test-frame-view');
    if (!document.fullscreenElement) {
      if (frameView && frameView.requestFullscreen) {
        frameView.requestFullscreen();
      } else if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  }

  function showReadingSelection() {
    stopTimer();
    hideAllViews();
    const v = document.getElementById('reading-selection-view');
    if (v) v.classList.add('active-view');
    switchReadingMainMode('trainer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showReadingSkills(passageId) {
    if (passageId) {
      showReaderView(passageId);
    } else {
      showReadingSkillsSelection();
    }
  }

  function showReadingSkillsSelection() {
    stopTimer();
    hideAllViews();
    const v = document.getElementById('reading-skills-selection-view');
    if (v) v.classList.add('active-view');
    ['all', 'initial', 'easy', 'medium', 'hard'].forEach(function (l) {
      const btn = document.getElementById('btn-rs-' + l);
      if (btn) btn.classList.toggle('active', l === 'all');
    });
    renderReadingSkillsCards('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function filterReadingSkillsCards(level) {
    ['all', 'initial', 'easy', 'medium', 'hard'].forEach(function (l) {
      const btn = document.getElementById('btn-rs-' + l);
      if (btn) btn.classList.toggle('active', l === level);
    });
    renderReadingSkillsCards(level);
  }

  function toggleReadingSkillsGuide() {
    stopTimer();
    hideAllViews();
    const view = document.getElementById('reading-skills-guide-view');
    const panel = document.getElementById('rs-guide-panel');
    if (panel) {
      renderReadingSkillsGuidePanel(panel);
      panel.style.display = 'block';
    }
    if (view) view.classList.add('active-view');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderReadingSkillsGuidePanel(panel) {
    if (window.ReadingSkillsGuideUI && typeof window.ReadingSkillsGuideUI.render === 'function') {
      window.ReadingSkillsGuideUI.render(panel);
      return;
    }
    if (typeof READING_SKILLS_GUIDE === 'undefined') {
      panel.innerHTML = '<p>Guide data not loaded.</p>';
      return;
    }
    const g = READING_SKILLS_GUIDE;
    panel.innerHTML = `
      <div class="rs-guide-card">
        <div class="rs-guide-head">
          <div>
            <h3>How to use this Reading Skill Builder</h3>
            <p>40 passages across 4 Band levels (5.5, 6–6.5, 7, 8) built on the 12 reading paragraph structures.</p>
          </div>
          <button class="home-nav-btn" onclick="window.ieltsApp.goBackOneStep('card-reading-skills-home')" style="padding:6px 14px; font-size:0.85rem;">✕ Close</button>
        </div>
        <ol class="rs-how-list">
          ${(g.howToUse || []).map(step => `<li>${escapeHtml(step)}</li>`).join('')}
        </ol>

        <h4 class="rs-sub-title">The 12 Reading Paragraph Structures</h4>
        <div class="r-table-scroll">
          <table class="r-structure-map-table">
            <thead>
              <tr>
                <th style="width:22%;">Structure</th>
                <th style="width:34%;">Look for</th>
                <th style="width:44%;">Why it matters in IELTS</th>
              </tr>
            </thead>
            <tbody>
              ${(g.structures || []).map(s => `
                <tr>
                  <td style="font-weight:700; color:#0e332d;">${escapeHtml(s.name)}</td>
                  <td><span class="r-clue-chip">${escapeHtml(s.lookFor)}</span></td>
                  <td>${escapeHtml(s.whyItMatters)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <h4 class="rs-sub-title" style="margin-top:24px;">Structure Index: Where to Practise Each One</h4>
        <p style="font-size:0.88rem; color:var(--muted); margin:0 0 12px 0;">Weak at one structure? Click any badge (e.g. <strong>12C</strong> = Passage 12, Paragraph C) to jump straight to that paragraph!</p>
        <div class="rs-index-grid">
          ${(g.structureIndex || []).map(item => `
            <div class="rs-index-row">
              <div class="rs-index-name">${escapeHtml(item.structure)}</div>
              <div class="rs-index-chips">
                ${(item.refs || []).map(ref => `
                  <button class="rs-struct-chip" onclick="window.ieltsApp.openReadingSkillByRef('${escapeHtml(ref)}')">${escapeHtml(ref)}</button>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function openReadingSkillByRef(ref) {
    const m = String(ref || '').match(/^(\d+)([A-H])$/i);
    if (!m) return;
    const num = parseInt(m[1], 10);
    const letter = m[2].toUpperCase();
    const passages = (typeof READING_SKILLS_PASSAGES !== 'undefined') ? READING_SKILLS_PASSAGES : (state.readingPassages || []);
    const target = passages.find(p => p.number === num);
    if (!target) return;
    showReaderView(target.id);
    setTimeout(function () {
      const el = document.getElementById('r-para-' + letter);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
  }

  function renderReadingSkillsCards(level) {
    const grid = document.getElementById('reading-skills-selection-grid');
    const passages = (typeof READING_SKILLS_PASSAGES !== 'undefined') ? READING_SKILLS_PASSAGES : (state.readingPassages || []);
    if (!grid || !passages || passages.length === 0) return;
    level = level || 'all';
    state.currentDifficultyFilter = level;
    const filtered = level === 'all' ? passages : passages.filter(function (p) { return p.level === level; });

    const doneCount = passages.filter(function (p) {
      return localStorage.getItem('ielts_reading_complete_' + p.id) === '1';
    }).length;
    const total = passages.length || 40;
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
    const pctEl = document.getElementById('rs-progress-pct');
    const barEl = document.getElementById('rs-progress-bar');
    const txtEl = document.getElementById('rs-progress-text');
    if (pctEl) pctEl.textContent = pct + '%';
    if (barEl) barEl.style.width = pct + '%';
    if (txtEl) txtEl.textContent = doneCount + ' of ' + total + ' passages done';

    let html = '';
    filtered.forEach(function (p, idx) {
      const pNum = p.number || (idx + 1);
      const bandTxt = 'Band ' + (p.band || '5.5');
      const isComplete = localStorage.getItem('ielts_reading_complete_' + p.id) === '1';
      html += '<button type="button" aria-pressed="' + (isComplete ? 'true' : 'false') + '" onclick="window.ieltsApp.showReaderView(\'' + p.id + '\')" title="Passage ' + pNum + ' (' + escapeHtml(bandTxt) + '): ' + escapeHtml(p.title) + '">' + pNum + '</button>';
    });
    grid.innerHTML = html || '<p style="grid-column:1/-1; color:#cbd5e1; padding:40px; text-align:center;">No passages found.</p>';
  }

  function retakeTest() {
    if (confirm('Retake test? All answers will be reset.')) {
      if (dom.scoreModal) dom.scoreModal.classList.remove('active');
      if (state.currentTest) loadTest(state.currentTest.id);
    }
  }

  function startTestFromHome(testId) {
    showExamView(testId);
  }

  function openReadingPassage(passageId) {
    showReaderView(passageId);
  }

  function syncReaderMarkDoneBtn(passageId) {
    const btn = document.getElementById('reader-mark-done-btn');
    if (!btn) return;
    const isDone = passageId && localStorage.getItem('ielts_reading_complete_' + passageId) === '1';
    if (isDone) {
      btn.textContent = '✓ Marked as Done';
      btn.style.background = '#0e332d';
      btn.style.borderColor = '#0e332d';
      btn.style.color = '#ffffff';
      btn.setAttribute('aria-pressed', 'true');
    } else {
      btn.textContent = 'Mark as Done';
      btn.style.background = '#ffffff';
      btn.style.borderColor = '#0e332d';
      btn.style.color = '#0e332d';
      btn.setAttribute('aria-pressed', 'false');
    }
  }

  function toggleCurrentPassageDone() {
    const passage = state.currentReadingPassage;
    if (!passage || !passage.id) return;
    const key = 'ielts_reading_complete_' + passage.id;
    const isDone = localStorage.getItem(key) === '1';
    if (isDone) {
      localStorage.removeItem(key);
      if (typeof showReaderToast === 'function') showReaderToast('Marked as not done');
    } else {
      localStorage.setItem(key, '1');
      if (typeof showReaderToast === 'function') showReaderToast('✓ Passage marked as done!');
    }
    syncReaderMarkDoneBtn(passage.id);
    renderReadingSkillsCards(state.currentDifficultyFilter || 'all');
  }

  function markPassageComplete(passageId) {
    const key = 'ielts_reading_complete_' + passageId;
    localStorage.setItem(key, '1');
    syncReaderMarkDoneBtn(passageId);
    renderReadingSkillsCards(state.currentDifficultyFilter || 'all');
    if (typeof showReaderToast === 'function') showReaderToast('✓ Passage marked as complete!');
  }

  // ========================================================================
  // LISTENING PRACTICE VIEW (USER SPEC: CLEAN CARD LINKING TO YOUTUBE)
  // ========================================================================
  function showListeningView() {
    stopTimer();
    hideAllViews();
    const v = document.getElementById('listening-view');
    if (v) v.classList.add('active-view');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function switchListeningTab(tab) {
    showListeningView();
  }

  function renderListeningMocks() {
    showListeningView();
  }

  function filterListeningDrills() {
    showListeningView();
  }

  function renderListeningDrills() {
    showListeningView();
  }

  function startListeningMock() {
    showListeningView();
  }

  function startListeningDrill() {
    showListeningView();
  }

  function switchListeningExamPart() { }
  function toggleListeningAudio() { }
  function seekListeningAudio() { }
  function setListeningVolume() { }
  function toggleListeningTimer() { }
  function resetListeningTimer() { }
  function recordListeningAnswer() { }
  function scrollToListeningQ() { }
  function toggleListeningFlag() { }
  function submitListeningExam() { }


  // ========================================================================
  // VOCABULARY ENGINE (TOPICS-WISE EXPLORER & 60-DAY ROUTINE)
  // ========================================================================
  state.currentVocabMode = 'topics';
  state.currentVocabCategory = 'all';
  state.vocabSearchQuery = '';
  state.currentVocabFilter = 'all';
  state.currentSelectedVocabDay = 1;

  function getCompletedVocabDays() {
    try {
      const stored = localStorage.getItem('ielts_vocab_completed_days');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  }

  function setCompletedVocabDays(days) {
    try {
      localStorage.setItem('ielts_vocab_completed_days', JSON.stringify(days));
    } catch (e) { }
  }

  let vocabNotesSlidesCache = null;
  let currentVocabNotesFilter = 'all';
  let vocabNoteModalFontSize = 16;

  function getVocabNotesSlides() {
    if (vocabNotesSlidesCache) return vocabNotesSlidesCache;
    const sections = window.VOCAB_NOTES_PACK || [];
    const slides = [];
    let num = 1;

    sections.forEach(function (sec) {
      if (sec.id === 'a') {
        const re = /<h3>([\s\S]*?)<\/h3>\s*(<table>[\s\S]*?<\/table>)/g;
        let m;
        while ((m = re.exec(sec.html)) !== null) {
          const slideLabel = m[1].replace(/<[^>]+>/g, '').trim();
          slides.push({
            num: num++,
            id: 'vn-slide-' + (num - 1),
            category: 'paraphrase',
            eyebrow: 'Reading Paraphrase',
            title: slideLabel,
            html: m[2]
          });
        }
      } else if (sec.id === 'c') {
        const parts = sec.html.split(/<h2>([\s\S]*?)<\/h2>/);
        if (parts[0] && parts[0].trim()) {
          slides.push({
            num: num++,
            id: 'vn-linking-1',
            category: 'connectors',
            eyebrow: 'Academic Linking',
            title: sec.title || 'Linking phrases: Part 1',
            html: parts[0].trim()
          });
        }
        for (let i = 1; i < parts.length; i += 2) {
          const subTitle = parts[i].replace(/<[^>]+>/g, '').trim();
          const subHtml = (parts[i + 1] || '').trim();
          if (subHtml) {
            slides.push({
              num: num++,
              id: 'vn-linking-' + (i + 1),
              category: 'connectors',
              eyebrow: 'Academic Linking',
              title: subTitle,
              html: subHtml
            });
          }
        }
      } else if (sec.id === 'b') {
        slides.push({
          num: num++,
          id: 'vn-connectors',
          category: 'connectors',
          eyebrow: 'Connectors',
          title: sec.title || 'Connectors',
          html: sec.html
        });
      } else {
        slides.push({
          num: num++,
          id: 'vn-' + sec.id,
          category: 'synonyms',
          eyebrow: sec.id === 'e' ? 'Usage Tips' : 'Vocabulary Bank',
          title: sec.title,
          html: sec.html
        });
      }
    });

    vocabNotesSlidesCache = slides;
    return slides;
  }

  function showVocabularyView(mode) {
    stopTimer();
    closeVocabNoteModal();
    closeVocabCheatSheet();
    hideAllViews();
    const targetMode = (mode === 'programme') ? 'programme' : 'hub';
    const v = document.getElementById('vocabulary-view');
    if (v) {
      v.classList.add('active-view');
      v.dataset.vocabMode = targetMode;
    }
    const routineBtn = document.getElementById('vocab-nav-routine');
    const notesBtn = document.getElementById('vocab-nav-notes');
    const backLbl = document.getElementById('vocab-nav-back-label');
    if (routineBtn) routineBtn.classList.toggle('active', targetMode === 'programme');
    if (notesBtn) notesBtn.classList.remove('active');
    if (backLbl) backLbl.innerHTML = targetMode === 'programme' ? '&larr; Back to Vocabulary' : '&larr; Back to Home';
    viewHistoryStack.length = 0;
    document.body.style.overflow = '';
    renderVocabTopicsHub();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleVocabBack() {
    const v = document.getElementById('vocabulary-view');
    if (v && v.dataset.vocabMode === 'programme') {
      showVocabularyView('hub');
      return;
    }
    showHomeView('card-vocab-home');
  }

  function showVocabNotesView() {
    stopTimer();
    closeVocabNoteModal();
    closeVocabCheatSheet();
    hideAllViews();
    const v = document.getElementById('vocab-notes-view');
    if (v) v.classList.add('active-view');
    document.body.style.overflow = '';
    renderVocabNotesGrid(currentVocabNotesFilter || 'all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function backFromVocabNotes() {
    closeVocabNoteModal();
    closeVocabCheatSheet();
    showVocabularyView();
  }

  function showSpellingPracticeView() {
    stopTimer();
    closeVocabNoteModal();
    closeVocabCheatSheet();
    hideAllViews();
    const v = document.getElementById('spelling-practice-view');
    if (v) v.classList.add('active-view');
    document.body.style.overflow = '';
    if (window.spellingPracticeApp && window.spellingPracticeApp.init) {
      window.spellingPracticeApp.init();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function backFromSpellingPractice() {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    viewHistoryStack.length = 0;
    showVocabularyView();
  }

  function filterVocabNotesCategory(cat) {
    currentVocabNotesFilter = cat || 'all';
    document.querySelectorAll('#vocab-notes-view .vn-filter-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-vn-filter') === currentVocabNotesFilter);
    });
    renderVocabNotesGrid(currentVocabNotesFilter);
  }

  function renderVocabNotesGrid(cat) {
    const grid = document.getElementById('vocab-notes-grid');
    if (!grid) return;
    const allSlides = getVocabNotesSlides();
    const filtered = (!cat || cat === 'all') ? allSlides : allSlides.filter(function (s) { return s.category === cat; });
    const doneSet = getWritingDoneSet('ielts_vocab_notes_done_v1');
    const doneCount = allSlides.filter(function (s) { return doneSet.has(s.id); }).length;
    const total = allSlides.length || 28;
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

    const pctEl = document.getElementById('vn-progress-pct');
    const barEl = document.getElementById('vn-progress-bar');
    const txtEl = document.getElementById('vn-progress-text');
    if (pctEl) pctEl.textContent = pct + '%';
    if (barEl) barEl.style.width = pct + '%';
    if (txtEl) txtEl.textContent = doneCount + ' of ' + total + ' slides done';

    grid.innerHTML = filtered.map(function (s, idx) {
      const isDone = doneSet.has(s.id);
      return '<button type="button" aria-pressed="' + (isDone ? 'true' : 'false') + '" onclick="window.ieltsApp.openVocabNoteSlide(' + s.num + ')" title="' + escapeHtml(s.num + '. ' + s.eyebrow + ' — ' + s.title) + '">' + (idx + 1) + '</button>';
    }).join('');
  }

  function resumeNextVocabNoteSlide() {
    const allSlides = getVocabNotesSlides();
    const doneSet = getWritingDoneSet('ielts_vocab_notes_done_v1');
    for (let i = 0; i < allSlides.length; i++) {
      if (!doneSet.has(allSlides[i].id)) {
        openVocabNoteSlide(allSlides[i].num);
        return;
      }
    }
    if (allSlides.length > 0) openVocabNoteSlide(allSlides[0].num);
  }

  function openVocabNoteSlide(num) {
    const allSlides = getVocabNotesSlides();
    const slide = allSlides.find(function (s) { return s.num === num; });
    const modal = document.getElementById('vocab-notes-modal');
    if (!slide || !modal) return;

    const navTitle = document.getElementById('vn-modal-nav-title');
    const eyebrow = document.getElementById('vn-modal-eyebrow');
    const title = document.getElementById('vn-modal-title');
    const body = document.getElementById('vn-modal-body');
    const search = document.getElementById('vn-modal-search');
    const prevBtn = document.getElementById('vn-modal-prev-btn');
    const nextBtn = document.getElementById('vn-modal-next-btn');
    const doneBtn = document.getElementById('vn-modal-done-btn');

    if (navTitle) navTitle.textContent = slide.title + ' (' + slide.num + '/' + allSlides.length + ')';
    if (eyebrow) eyebrow.textContent = slide.eyebrow.toUpperCase() + ' · SLIDE ' + slide.num + ' OF ' + allSlides.length;
    if (title) title.textContent = slide.title;
    if (body) {
      body.innerHTML = slide.html;
      body.style.fontSize = vocabNoteModalFontSize + 'px';
    }
    if (search) {
      search.value = '';
      search.style.display = slide.html.indexOf('tr class="r"') !== -1 ? 'block' : 'none';
    }
    if (prevBtn) {
      prevBtn.disabled = slide.num <= 1;
      prevBtn.onclick = function () { if (slide.num > 1) openVocabNoteSlide(slide.num - 1); };
    }
    if (nextBtn) {
      nextBtn.disabled = slide.num >= allSlides.length;
      nextBtn.onclick = function () { if (slide.num < allSlides.length) openVocabNoteSlide(slide.num + 1); };
    }

    syncWritingDoneBtn(doneBtn, 'ielts_vocab_notes_done_v1', slide.id, function () {
      renderVocabNotesGrid(currentVocabNotesFilter || 'all');
    });

    modal.style.display = 'block';
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    const mc = modal.querySelector('.modal-content');
    if (mc) mc.scrollTop = 0;
  }

  function closeVocabNoteModal() {
    const modal = document.getElementById('vocab-notes-modal');
    if (modal) {
      modal.style.display = 'none';
      modal.classList.remove('active');
    }
    document.body.style.overflow = '';
  }

  function adjustVocabNoteFont(delta) {
    vocabNoteModalFontSize = Math.min(24, Math.max(13, vocabNoteModalFontSize + (delta || 0)));
    const body = document.getElementById('vn-modal-body');
    if (body) body.style.fontSize = vocabNoteModalFontSize + 'px';
  }

  function toggleVocabNotesView(show) {
    if (show) showVocabNotesView();
    else showVocabularyView();
  }

  function filterVocabNotes(query) {
    const q = String(query || '').trim().toLowerCase();
    const container = document.getElementById('vn-modal-body') || document.getElementById('vocab-notes-panel');
    if (!container) return;
    container.querySelectorAll('tr.r').forEach(function (row) {
      row.hidden = q ? row.textContent.toLowerCase().indexOf(q) < 0 : false;
    });
  }

  function scrollToVocabNotesSec(secId) {
    const el = document.getElementById('vn-' + secId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }



  function filterVocabCategory(cat) {
    state.currentVocabCategory = cat;
    document.querySelectorAll('#vocab-filter-bar .cat-filter-btn, #vocab-category-filter-bar .cat-filter-btn').forEach(function (b) {
      const filterAttr = b.getAttribute('data-cat-filter') || b.getAttribute('data-vocab-filter');
      b.classList.toggle('active', filterAttr === cat);
    });
    renderVocabTopicsHub();
  }

  function searchVocab(query) {
    state.vocabSearchQuery = (query || '').trim().toLowerCase();
    renderVocabTopicsHub();
  }

  function resumeNextVocabDay() {
    if (typeof VOCABULARY_DATA === 'undefined' || !Array.isArray(VOCABULARY_DATA)) return;
    const completed = getCompletedVocabDays();
    const totalDays = VOCABULARY_DATA.length;
    let nextDay = 1;
    for (let i = 1; i <= totalDays; i++) {
      if (!completed.includes(i)) {
        nextDay = i;
        break;
      }
    }
    openVocabDayModal(nextDay);
  }

  function renderVocabTopicsHub() {
    const grid = document.getElementById('vocab-calendar-grid') || document.getElementById('vocab-topics-cards-grid');
    if (!grid) return;

    if (typeof VOCABULARY_DATA === 'undefined' || !Array.isArray(VOCABULARY_DATA)) {
      grid.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:40px; color:#64748b;">Vocabulary database loading...</div>';
      return;
    }

    const completed = getCompletedVocabDays();
    const totalDays = VOCABULARY_DATA.length; // 60
    const completedCount = completed.length;
    const pct = totalDays > 0 ? Math.round((completedCount / totalDays) * 100) : 0;

    // Update Floating Routine Progress Card
    const progressText = document.getElementById('vocab-progress-text');
    const progressBar = document.getElementById('vocab-progress-bar');
    const progressPct = document.getElementById('vocab-progress-pct');
    const resumeBtn = document.getElementById('vocab-resume-btn');

    if (progressText) progressText.textContent = completedCount + ' of ' + totalDays + ' days completed';
    if (progressBar) progressBar.style.width = pct + '%';
    if (progressPct) progressPct.textContent = pct + '%';

    let nextDay = 1;
    for (let i = 1; i <= totalDays; i++) {
      if (!completed.includes(i)) {
        nextDay = i;
        break;
      }
    }
    const nextNumStr = (nextDay < 10 ? '0' : '') + nextDay;

    if (resumeBtn) {
      if (completedCount >= totalDays) {
        resumeBtn.innerHTML = '<span>All 60 Days Completed! ✓</span>';
      } else {
        resumeBtn.innerHTML = '<span>Resume Day ' + nextNumStr + ' Routine &rarr;</span>';
      }
    }

    const cat = state.currentVocabCategory || 'all';
    const query = (state.vocabSearchQuery || '').toLowerCase().trim();

    let filteredDays = VOCABULARY_DATA.filter(function (day) {
      if (cat === 'completed') {
        if (!completed.includes(day.day)) return false;
      } else if (cat === 'pending') {
        if (completed.includes(day.day)) return false;
      } else if (cat === 'w1' || cat === 'week1') {
        if (day.day < 1 || day.day > 7) return false;
      } else if (cat === 'w2' || cat === 'week2') {
        if (day.day < 8 || day.day > 14) return false;
      } else if (cat === 'w3' || cat === 'week3') {
        if (day.day < 15 || day.day > 21) return false;
      } else if (cat === 'w4' || cat === 'week4') {
        if (day.day < 22 || day.day > 28) return false;
      } else if (cat === 'w5' || cat === 'week5') {
        if (day.day < 29 || day.day > 35) return false;
      } else if (cat === 'w6' || cat === 'week6') {
        if (day.day < 36 || day.day > 42) return false;
      } else if (cat === 'w7' || cat === 'week7') {
        if (day.day < 43 || day.day > 49) return false;
      } else if (cat === 'w8' || cat === 'week8') {
        if (day.day < 50 || day.day > 60) return false;
      } else if (cat !== 'all') {
        if (day.category !== cat) return false;
      }

      if (!query) return true;

      if ((day.theme || '').toLowerCase().includes(query)) return true;
      if ((day.category || '').toLowerCase().includes(query)) return true;

      const wordMatch = (day.words || []).some(function (w) {
        return (w.word && w.word.toLowerCase().includes(query)) ||
          (w.definition && w.definition.toLowerCase().includes(query)) ||
          (w.synonyms && w.synonyms.some(function (s) { return s.toLowerCase().includes(query); }));
      });
      if (wordMatch) return true;

      const phrasalMatch = (day.phrasalVerbs || []).some(function (p) {
        return (p.verb && p.verb.toLowerCase().includes(query)) ||
          (p.meaning && p.meaning.toLowerCase().includes(query));
      });
      if (phrasalMatch) return true;

      const idiomMatch = (day.idioms || []).some(function (i) {
        return (i.idiom && i.idiom.toLowerCase().includes(query)) ||
          (i.meaning && i.meaning.toLowerCase().includes(query));
      });
      return idiomMatch;
    });

    if (filteredDays.length === 0) {
      grid.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:40px; color:#64748b;">No vocabulary days match this filter.</div>';
      return;
    }

    let html = '';
    filteredDays.forEach(function (day) {
      const isDone = completed.includes(day.day);
      html += '<button type="button" id="vocab-day-' + day.day + '" aria-pressed="' + (isDone ? 'true' : 'false') + '" title="Day ' + day.day + ': ' + escapeHtml(day.theme) + ' (' + escapeHtml(day.category || 'Academic') + ')" onclick="window.ieltsApp.openVocabDayModal(' + day.day + ')">' +
        day.day +
        '</button>';
    });

    grid.innerHTML = html;
  }

  function openVocabDayModal(dayNum) {
    dayNum = parseInt(dayNum, 10) || 1;
    if (dayNum < 1) dayNum = 1;
    if (typeof VOCABULARY_DATA === 'undefined' || !Array.isArray(VOCABULARY_DATA)) {
      console.error('VOCABULARY_DATA is not defined!');
      return;
    }
    if (dayNum > VOCABULARY_DATA.length) dayNum = VOCABULARY_DATA.length;
    state.currentSelectedVocabDay = dayNum;

    const dayData = VOCABULARY_DATA.find(function (d) { return d.day === dayNum; }) || VOCABULARY_DATA[0];
    if (!dayData) return;

    const view = document.getElementById('vocab-day-view');
    if (!view) return;

    stopTimer();
    hideAllViews();
    view.classList.add('active-view');
    view.classList.remove('test');

    const numStr = (dayData.day < 10 ? '0' : '') + dayData.day;
    const totalDays = VOCABULARY_DATA.length;
    const KEY = 'ielts-day-' + numStr;
    const esc = s => escapeHtml(String(s || ''));
    const split = s => Array.isArray(s) ? s.map(x => String(x).trim()).filter(Boolean) : String(s || '').split(',').map(x => x.trim()).filter(Boolean);

    let known = new Set();
    try { known = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch (e) { }
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...known])); } catch (e) { } };

    const speakWord = (t) => {
      if (!('speechSynthesis' in window)) return;
      const u = new SpeechSynthesisUtterance(t);
      u.lang = 'en-GB';
      u.rate = 0.9;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    };

    const words = dayData.words || [];
    const phrasal = dayData.phrasalVerbs || [];
    const idioms = dayData.idioms || [];
    const totalItems = words.length + phrasal.length + idioms.length;

    const completedDays = getCompletedVocabDays();
    const isDayDone = completedDays.includes(dayData.day);

    // Apply saved theme
    try {
      const savedTheme = localStorage.getItem('ielts-theme');
      if (savedTheme === 'dark' || (!savedTheme && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        view.dataset.theme = 'dark';
      } else {
        view.dataset.theme = 'light';
      }
    } catch (e) { }

    let vpFontSize = 15.5;
    view.innerHTML = `
      <header class="roadmap-global-nav">
        <div class="wrap roadmap-nav-wrap">
          <div class="roadmap-nav-left">
            <button type="button" class="roadmap-nav-back-btn" id="vp-back">&larr; All 60 Days</button>
          </div>
          <div class="roadmap-nav-center" style="border:none; background:transparent; padding:0;">
            <span style="font-weight:800; color:#0f172a; font-size:0.95rem;">Day ${numStr} / ${totalDays} &middot; ${esc(dayData.theme || '')}</span>
          </div>
          <div class="roadmap-nav-right" style="display:flex; gap:8px; align-items:center;">
            ${dayData.day > 1 ? `<button type="button" class="roadmap-nav-back-btn" id="vp-prev">&larr; Prev</button>` : ''}
            <button type="button" class="roadmap-nav-back-btn ${isDayDone ? 'on' : ''}" id="vp-complete" style="${isDayDone ? 'background:#0e332d !important;color:#ffffff !important;border-color:#0e332d !important;' : ''}">${isDayDone ? '&#10003; Completed' : '&#10003; Mark Done'}</button>
            ${dayData.day < totalDays ? `<button type="button" class="roadmap-nav-start-btn" id="vp-next">Next &rarr;</button>` : ''}
          </div>
        </div>
      </header>

      <div class="vp-sheet-host">
        <main class="vp-sheet">
          <div class="vp-sheet-head">
            <div>
              <p class="vp-eyebrow">IELTS Reading Word Pack &middot; Day ${numStr} of ${totalDays}</p>
              <h1>${esc(dayData.theme || 'Daily Vocabulary')}</h1>
              <p class="vp-sub">${words.length} words &middot; ${phrasal.length} phrasal verbs &middot; ${idioms.length} idioms</p>
            </div>
            <div class="vp-prog-box">
              <div class="vp-plabel" id="vp-plabel"></div>
              <div class="vp-prog"><i id="vp-bar"></i></div>
            </div>
          </div>

          <div class="esb-toolbar vp-esb-toolbar">
            <div class="vp-tabs" id="vp-tabs">
              <button type="button" class="vp-tab on" data-p="vp-words">Words (${words.length})</button>
              <button type="button" class="vp-tab" data-p="vp-phrasal">Phrasal verbs (${phrasal.length})</button>
              <button type="button" class="vp-tab" data-p="vp-idioms">Idioms (${idioms.length})</button>
              <button type="button" class="vp-tab" data-p="vp-quiz">Quick quiz</button>
            </div>
            <span class="esb-spacer"></span>
            <button type="button" id="vp-fsDown" title="Smaller text">A&minus;</button>
            <button type="button" id="vp-fsUp" title="Bigger text">A+</button>
            <button type="button" id="vp-theme">Dark / Light</button>
          </div>

          <div class="vp-tool" id="vp-tool">
            <input type="search" id="vp-q" placeholder="Search a word, synonym or meaning…">
            <button type="button" class="vp-chip-btn" id="vp-test">Hide Meanings (Test Mode)</button>
            <button type="button" class="vp-chip-btn" id="vp-clear">Reset Progress</button>
          </div>

          <section class="vp-panel on" id="vp-words"><div class="vp-grid"></div></section>
          <section class="vp-panel" id="vp-phrasal"><div class="vp-grid"></div></section>
          <section class="vp-panel" id="vp-idioms"><div class="vp-grid"></div></section>
          <section class="vp-panel" id="vp-quiz"><div class="vp-quiz" id="vp-qbox"></div></section>
          <p class="vp-empty" id="vp-empty">Nothing matches your search.</p>
        </main>
      </div>

      <div id="vp-exit-modal" class="sp-exit-overlay" hidden>
        <div class="sp-exit-card" role="dialog" aria-modal="true" aria-labelledby="vp-exit-title">
          <p class="sp-exit-eyebrow">VOCABULARY &middot; DAY ${numStr}</p>
          <h3 id="vp-exit-title">Leave Day ${numStr}?</h3>
          <p class="sp-exit-desc">Your known words progress is saved automatically. Do you want to continue studying or exit to all 60 days?</p>
          <div class="sp-exit-actions">
            <button type="button" class="sp-btn sp-btn-primary" id="vp-exit-continue">Continue</button>
            <button type="button" class="sp-btn sp-btn-crimson" id="vp-exit-confirm">Exit</button>
          </div>
        </div>
      </div>

      <footer class="app-global-footer">
        <div class="wrap">
          <span><img src="assets/images/ielts-warrior-logo.png?v=8" alt="IELTS Warrior" class="footer-inline-logo">
            &nbsp;Authentic Cambridge Practice</span>
          <span><a href="mailto:ieltswarriors71@gmail.com">ieltswarriors71@gmail.com</a> &nbsp; <a
              href="tel:+8801805997295">+880 1805997295</a></span>
          <span>&copy; 2026 Abraham Rifat &nbsp;<a class="top" href="#top"
              onclick="window.scrollTo({top:0, behavior:'smooth'}); return false;">&uarr; Top</a></span>
        </div>
      </footer>
    `;

    const footBtn = id => `<div class="vp-foot"><button type="button" class="vp-know ${known.has(id) ? 'on' : ''}" data-k="${id}">${known.has(id) ? '✓ I know this' : 'Mark as known'}</button></div>`;

    const updateProgress = () => {
      const bar = view.querySelector('#vp-bar');
      const lbl = view.querySelector('#vp-plabel');
      if (bar) bar.style.width = (totalItems ? (known.size / totalItems * 100) : 0) + '%';
      if (lbl) lbl.textContent = `${known.size} of ${totalItems} marked as known`;
    };

    const buildCards = () => {
      const wGrid = view.querySelector('#vp-words .vp-grid');
      if (wGrid) {
        wGrid.innerHTML = words.map((v, i) => {
          const id = 'w' + i;
          const syns = split(v.synonyms || v.a || '');
          const synsB = split(v.b || '');
          return `
            <article class="vp-card ${known.has(id) ? 'done' : ''}" data-s="${esc((v.word + ' ' + v.definition + ' ' + syns.join(' ') + ' ' + (v.example || '')).toLowerCase())}">
              <span class="vp-num">${i + 1}</span>
              <h3 class="vp-word">${esc(v.word)} <span class="vp-pos">${esc(v.pos || 'n')}</span><button type="button" class="vp-say" data-say="${esc(v.word)}" title="Listen" aria-label="Listen"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg></button></h3>
              <div class="vp-hide">
                <p class="vp-mean">${esc(v.definition || '')}</p>
                ${syns.length ? `<div class="vp-lab">${synsB.length ? 'A1–A2 synonyms' : 'Synonyms'}</div><div class="vp-tags">${syns.map(x => `<button type="button" class="vp-tag t1 vp-tag-say" data-say="${esc(x)}" title="Listen to ${esc(x)}" aria-label="Pronounce ${esc(x)}">${esc(x)}</button>`).join('')}</div>` : ''}
                ${synsB.length ? `<div class="vp-lab">B2–C2 synonyms</div><div class="vp-tags">${synsB.map(x => `<button type="button" class="vp-tag t2 vp-tag-say" data-say="${esc(x)}" title="Listen to ${esc(x)}" aria-label="Pronounce ${esc(x)}">${esc(x)}</button>`).join('')}</div>` : ''}
              </div>
              ${footBtn(id)}
            </article>
          `;
        }).join('');
      }

      const listCard = (arr, pre, keyName) => arr.map((v, i) => {
        const id = pre + i;
        const term = v[keyName] || v.t || '';
        return `
          <article class="vp-card ${known.has(id) ? 'done' : ''}" data-s="${esc((term + ' ' + v.meaning + ' ' + (v.example || '')).toLowerCase())}">
            <span class="vp-num">${i + 1}</span>
            <h3 class="vp-word">${esc(term)}<button type="button" class="vp-say" data-say="${esc(term)}" title="Listen" aria-label="Listen"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg></button></h3>
            <div class="vp-hide">
              <p class="vp-mean">${esc(v.meaning || '')}</p>
              ${v.example ? `<p class="vp-ex">“${esc(v.example)}” <button type="button" class="vp-say" data-say="${esc(v.example)}" title="Listen" aria-label="Listen" style="width:24px;height:24px;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg></button></p>` : ''}
            </div>
            ${footBtn(id)}
          </article>
        `;
      }).join('');

      const pGrid = view.querySelector('#vp-phrasal .vp-grid');
      if (pGrid) pGrid.innerHTML = listCard(phrasal, 'p', 'verb');
      const iGrid = view.querySelector('#vp-idioms .vp-grid');
      if (iGrid) iGrid.innerHTML = listCard(idioms, 'i', 'idiom');
      updateProgress();
    };

    const filterCards = () => {
      const qEl = view.querySelector('#vp-q');
      const q = qEl ? qEl.value.trim().toLowerCase() : '';
      let shown = 0;
      view.querySelectorAll('.vp-panel.on .vp-card').forEach(c => {
        const ok = !q || (c.dataset.s || '').includes(q);
        c.style.display = ok ? '' : 'none';
        if (ok) shown++;
      });
      const emptyEl = view.querySelector('#vp-empty');
      if (emptyEl) {
        emptyEl.style.display = shown ? 'none' : (view.querySelector('.vp-panel.on .vp-card') ? 'block' : 'none');
      }
    };

    // Font size & Theme controls
    const sheetEl = view.querySelector('.vp-sheet');
    const fsDownBtn = view.querySelector('#vp-fsDown');
    const fsUpBtn = view.querySelector('#vp-fsUp');
    if (fsDownBtn) fsDownBtn.onclick = () => {
      vpFontSize = Math.max(13, vpFontSize - 1.5);
      if (sheetEl) sheetEl.style.fontSize = vpFontSize + 'px';
    };
    if (fsUpBtn) fsUpBtn.onclick = () => {
      vpFontSize = Math.min(21, vpFontSize + 1.5);
      if (sheetEl) sheetEl.style.fontSize = vpFontSize + 'px';
    };

    const themeBtn = view.querySelector('#vp-theme');
    const syncThemeLabel = () => {
      if (themeBtn) themeBtn.textContent = view.dataset.theme === 'dark' ? 'Light Mode' : 'Dark Mode';
    };
    syncThemeLabel();
    if (themeBtn) {
      themeBtn.onclick = () => {
        view.dataset.theme = view.dataset.theme === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem('ielts-theme', view.dataset.theme); } catch (e) { }
        syncThemeLabel();
      };
    }

    // Back / Prev / Next / Complete (with Continue / Exit confirmation popup)
    const vpExitModal = view.querySelector('#vp-exit-modal');
    const vpExitCont = view.querySelector('#vp-exit-continue');
    const vpExitConf = view.querySelector('#vp-exit-confirm');
    const backBtn = view.querySelector('#vp-back');
    if (backBtn) {
      backBtn.onclick = () => {
        if (vpExitModal) vpExitModal.hidden = false;
        else showVocabularyView();
      };
    }
    if (vpExitCont && vpExitModal) {
      vpExitCont.onclick = () => { vpExitModal.hidden = true; };
    }
    if (vpExitConf && vpExitModal) {
      vpExitConf.onclick = () => {
        vpExitModal.hidden = true;
        viewHistoryStack.length = 0;
        showVocabularyView();
      };
    }
    if (vpExitModal) {
      vpExitModal.onclick = (ev) => { if (ev.target === vpExitModal) vpExitModal.hidden = true; };
    }
    const prevBtn = view.querySelector('#vp-prev');
    if (prevBtn) prevBtn.onclick = () => openVocabDayModal(dayData.day - 1);
    const nextBtn = view.querySelector('#vp-next');
    if (nextBtn) nextBtn.onclick = () => openVocabDayModal(dayData.day + 1);
    const compBtn = view.querySelector('#vp-complete');
    if (compBtn) {
      compBtn.onclick = () => {
        toggleVocabDayComplete();
        const doneNow = getCompletedVocabDays().includes(dayData.day);
        compBtn.classList.toggle('on', doneNow);
        compBtn.innerHTML = doneNow ? '&#10003; Completed' : '&#10003; Mark Done';
        compBtn.style.background = doneNow ? '#0e332d' : '';
        compBtn.style.color = doneNow ? '#ffffff' : '';
        compBtn.style.borderColor = doneNow ? '#0e332d' : '';
      };
    }

    // Tabs
    const tabsEl = view.querySelector('#vp-tabs');
    if (tabsEl) {
      tabsEl.onclick = (e) => {
        const t = e.target.closest('.vp-tab');
        if (!t) return;
        view.querySelectorAll('.vp-tab').forEach(x => x.classList.toggle('on', x === t));
        view.querySelectorAll('.vp-panel').forEach(p => p.classList.toggle('on', p.id === t.dataset.p));
        const toolEl = view.querySelector('#vp-tool');
        if (toolEl) toolEl.style.display = t.dataset.p === 'vp-quiz' ? 'none' : '';
        const emptyEl = view.querySelector('#vp-empty');
        if (emptyEl) emptyEl.style.display = 'none';
        const qEl = view.querySelector('#vp-q');
        if (qEl) qEl.value = '';
        filterCards();
      };
    }

    // Search, Test mode, Reset
    const qInput = view.querySelector('#vp-q');
    if (qInput) qInput.oninput = filterCards;
    const testBtn = view.querySelector('#vp-test');
    if (testBtn) {
      testBtn.onclick = () => {
        view.classList.toggle('test');
        testBtn.classList.toggle('on');
        view.querySelectorAll('.vp-card.show').forEach(c => c.classList.remove('show'));
      };
    }
    const clearBtn = view.querySelector('#vp-clear');
    if (clearBtn) {
      clearBtn.onclick = () => {
        known.clear();
        save();
        buildCards();
        filterCards();
      };
    }

    // Card delegated clicks (Speak, Mark as known, Reveal in test mode)
    view.onclick = (e) => {
      const say = e.target.closest('[data-say]');
      if (say) { e.stopPropagation(); return speakWord(say.dataset.say); }
      const k = e.target.closest('[data-k]');
      if (k) {
        e.stopPropagation();
        const id = k.dataset.k;
        known.has(id) ? known.delete(id) : known.add(id);
        save();
        const c = k.closest('.vp-card');
        if (c) c.classList.toggle('done', known.has(id));
        k.classList.toggle('on', known.has(id));
        k.textContent = known.has(id) ? '✓ I know this' : 'Mark as known';
        return updateProgress();
      }
      const card = e.target.closest('.vp-card');
      if (card && view.classList.contains('test')) card.classList.toggle('show');
    };

    // Quick Quiz
    const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
    let order = [], qi = 0, score = 0;
    const startQuiz = () => { order = shuffle(words); qi = 0; score = 0; renderQuiz(); };
    const renderQuiz = () => {
      const box = view.querySelector('#vp-qbox');
      if (!box) return;
      if (!order.length) { box.innerHTML = '<p>No words available for quiz.</p>'; return; }
      if (qi >= order.length) {
        box.innerHTML = `
          <div class="vp-lab">Finished</div>
          <div class="vp-score">${score} / ${order.length}</div>
          <p>${score === order.length ? 'Perfect score! 🎉' : score >= 7 ? 'Very good. Review the missed words once more.' : 'Keep going. Read the cards again and retry.'}</p>
          <button type="button" class="vp-go" id="vp-again">Try again</button>
        `;
        const ag = box.querySelector('#vp-again');
        if (ag) ag.onclick = startQuiz;
        return;
      }
      const w = order[qi];
      const opts = shuffle([w, ...shuffle(words.filter(x => x !== w)).slice(0, 3)]);
      box.innerHTML = `
        <div class="vp-lab">Question ${qi + 1} of ${order.length} &middot; Score ${score}</div>
        <div class="vp-qw">${esc(w.word)}</div>
        <div class="vp-pos" style="display:inline-block">${esc(w.pos || 'n')}</div>
        <p style="color:var(--mute)">Choose the correct meaning</p>
        ${opts.map(o => `<button type="button" class="vp-opt" data-ok="${o === w ? 1 : 0}">${esc(o.definition || '')}</button>`).join('')}
        <button type="button" class="vp-go" id="vp-nx" style="display:none">${qi + 1 === order.length ? 'See result' : 'Next'}</button>
      `;
      box.querySelectorAll('.vp-opt').forEach(b => b.onclick = () => {
        box.querySelectorAll('.vp-opt').forEach(x => { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('ok'); });
        if (b.dataset.ok === '1') score++; else b.classList.add('no');
        const nx = box.querySelector('#vp-nx');
        if (nx) {
          nx.style.display = 'inline-block';
          nx.onclick = () => { qi++; renderQuiz(); };
        }
      });
    };

    buildCards();
    startQuiz();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function closeVocabModal() {
    const modal = document.getElementById('vocab-day-modal');
    if (modal) {
      modal.style.display = 'none';
      modal.classList.remove('active');
      const img = document.getElementById('vocab-cheat-img');
      if (img) { img.style.display = 'none'; img.src = ''; }
    }
  }

  function markVocabIncomplete(dayNum) {
    dayNum = parseInt(dayNum, 10) || 1;
    let completed = getCompletedVocabDays();
    completed = completed.filter(function (d) { return d !== dayNum; });
    setCompletedVocabDays(completed);
    renderVocabTopicsHub();
  }

  function markVocabComplete(dayNum) {
    dayNum = parseInt(dayNum, 10) || 1;
    let completed = getCompletedVocabDays();
    if (!completed.includes(dayNum)) {
      completed.push(dayNum);
    }
    setCompletedVocabDays(completed);
    renderVocabTopicsHub();
  }

  function toggleVocabDayComplete() {
    const dayNum = state.currentSelectedVocabDay || 1;
    let completed = getCompletedVocabDays();
    if (completed.includes(dayNum)) {
      completed = completed.filter(function (d) { return d !== dayNum; });
    } else {
      completed.push(dayNum);
    }
    setCompletedVocabDays(completed);

    openVocabDayModal(dayNum);
    if (state.currentVocabMode === 'topics') renderVocabTopicsHub();
  }

  function navigateVocabModal(offset) {
    let nextDay = (state.currentSelectedVocabDay || 1) + offset;
    if (nextDay < 1) nextDay = 60;
    if (nextDay > 60) nextDay = 1;
    openVocabDayModal(nextDay);
  }

  function openVocabCheatSheet(type) {
    const modal = document.getElementById('vocab-cheat-modal');
    const title = document.getElementById('vocab-cheat-title');
    const img = document.getElementById('vocab-cheat-img');
    if (!modal || !img) return;

    let src = '';
    let name = '';
    if (type === 'phrasals') {
      src = 'assets/images/vocab/academic_phrasal_verbs_100.jpg';
      name = '100 Phrasal Verbs for Academic English Reference Sheet';
    } else if (type === 'idioms') {
      src = 'assets/images/vocab/english_idioms_100.jpg';
      name = '100 English Idioms Reference Sheet';
    } else if (type === 'collocations') {
      src = 'assets/images/vocab/collocations_have_do_make.jpg';
      name = 'Collocations with HAVE, DO, and MAKE Cheat Sheet';
    } else if (type === 'basic_grammar') {
      src = 'assets/images/vocab/basic_grammar_infographic.jpg';
      name = 'Basic English Grammar & Parts of Speech Infographic';
    } else if (type === 'time_prepositions') {
      src = 'assets/images/vocab/prepositions_time_clock.jpg';
      name = 'Prepositions of Time (IN, ON, AT) Clock';
    }

    if (title) title.textContent = name;
    img.src = src;
    img.style.display = 'block';
    modal.style.display = 'flex';
    modal.classList.add('active');
  }

  function closeVocabCheatSheet() {
    const modal = document.getElementById('vocab-cheat-modal');
    if (modal) {
      modal.style.display = 'none';
      modal.classList.remove('active');
    }
  }

  // ========================================================================
  // GRAMMAR PRACTICE LAB ENGINE (5 TOPICS • 10 EXERCISES • 20 QS: 10 DND + 10 GAP)
  // ========================================================================
  state.currentGrammarTopicId = 'subject-verb-agreement';
  state.currentGrammarExerciseNum = 1;
  state.grammarExerciseState = {};
  state.grammarSubmitted = false;

  function getCompletedGrammarTopics() {
    try {
      const data = localStorage.getItem('ielts_grammar_completed_topics');
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCompletedGrammarTopic(topicId) {
    try {
      let list = getCompletedGrammarTopics();
      if (!list.includes(topicId)) {
        list.push(topicId);
        localStorage.setItem('ielts_grammar_completed_topics', JSON.stringify(list));
      }
    } catch (e) { }
  }

  function removeCompletedGrammarTopic(topicId) {
    try {
      let list = getCompletedGrammarTopics();
      list = list.filter(function (id) { return id !== topicId; });
      localStorage.setItem('ielts_grammar_completed_topics', JSON.stringify(list));
    } catch (e) { }
  }

  function toggleGrammarTopicComplete(topicId) {
    const completed = getCompletedGrammarTopics();
    if (completed.includes(topicId)) {
      removeCompletedGrammarTopic(topicId);
    } else {
      saveCompletedGrammarTopic(topicId);
    }
    renderGrammarTopicsHub();
    updateTopicDetailStatus(topicId);
  }

  function toggleCurrentTopicComplete() {
    if (!state.currentGrammarTopicId) return;
    toggleGrammarTopicComplete(state.currentGrammarTopicId);
  }

  function updateTopicDetailStatus(topicId) {
    const completed = getCompletedGrammarTopics();
    const isDone = completed.includes(topicId);
    const pill = document.getElementById('grammar-topic-status-pill');
    const btn = document.getElementById('grammar-topic-toggle-btn');
    if (pill) {
      pill.textContent = isDone ? '✓ Completed' : 'Incomplete';
      pill.style.background = isDone ? '#dcfce7' : '#f1f5f9';
      pill.style.color = isDone ? '#15803d' : '#475569';
    }
    if (btn) {
      btn.textContent = isDone ? 'Mark as Incomplete' : '✓ Mark as Complete';
      btn.className = isDone ? 'btn alt' : 'btn main';
    }
  }

  function showGrammarView(mode) {
    stopTimer();
    hideAllViews();
    const v = document.getElementById('grammar-view');
    const targetMode = (mode === 'programme') ? 'programme' : 'hub';
    if (v) {
      v.classList.add('active-view');
      v.dataset.grammarMode = targetMode;
    }
    const videoView = document.getElementById('grammar-video-resources-view');
    if (videoView) videoView.style.display = 'none';
    if (targetMode === 'programme') {
      returnToGrammarTopics();
      if (v) v.dataset.grammarMode = 'programme';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openGrammarProgramme() {
    showGrammarView('programme');
    try { window.location.hash = '#programme'; } catch (_) {}
  }

  function showDreamJourneyView() {
    stopTimer();
    hideAllViews();
    const v = document.getElementById('dream-journey-view');
    if (v) v.classList.add('active-view');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showStudyAbroadView(countryId) {
    stopTimer();
    hideAllViews();
    const v = document.getElementById('study-abroad-view');
    if (v) v.classList.add('active-view');
    if (window.studyAbroadApp) {
      if (countryId) {
        window.studyAbroadApp.openCountry(countryId);
      } else {
        window.studyAbroadApp.showHome();
      }
      if (typeof window.studyAbroadApp.redraw === 'function') {
        window.studyAbroadApp.redraw();
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function returnToGrammarTopics() {
    const v = document.getElementById('grammar-view');
    const videoView = document.getElementById('grammar-video-resources-view');
    const preApp = document.getElementById('preielts-app');

    if (videoView) videoView.style.display = 'none';
    if (v && v.dataset.grammarMode === 'videos') {
      v.dataset.grammarMode = 'hub';
      if (preApp) preApp.style.display = '';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (preApp) preApp.style.display = 'block';

    if (window.PreIelts && window.PreIelts.init) {
      window.PreIelts.init();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderGrammarTopicsHub() {
    const grid = document.getElementById('grammar-topics-grid');
    if (!grid || typeof GRAMMAR_DATA === 'undefined') return;

    // Palette matching Vocabulary topic cards
    const themePalettes = [
      { c1: '#8b1a2b', c2: '#c0392b', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>' },
      { c1: '#0f3d3a', c2: '#166e66', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-7 7c0 2.5 1.5 4.5 3 6h8c1.5-1.5 3-3.5 3-6a7 7 0 0 0-7-7z"/></svg>' },
      { c1: '#b45309', c2: '#d97706', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>' },
      { c1: '#1e3a8a', c2: '#2563eb', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' },
      { c1: '#7f1d38', c2: '#9f2b48', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>' },
      { c1: '#1b4332', c2: '#2d6a4f', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>' },
      { c1: '#3730a3', c2: '#4f46e5', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="9" x2="15" y2="15"/><line x1="15" y1="9" x2="9" y2="15"/></svg>' },
      { c1: '#9a3412', c2: '#ea580c', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>' }
    ];

    const completed = getCompletedGrammarTopics();
    let html = '';

    (GRAMMAR_DATA.topics || []).forEach(function (topic, idx) {
      const p = themePalettes[idx % themePalettes.length];
      const isDone = completed.includes(topic.id);
      const numStr = (topic.number < 10 ? '0' : '') + topic.number;

      // Matching Vocabulary Topic Card layout exactly
      html += '<article class="topic-card ' + (isDone ? 'is-completed' : '') + '" id="grammar-card-' + topic.id + '" style="--c1:' + p.c1 + '; --c2:' + p.c2 + ';" onclick="window.ieltsApp.openGrammarTopic(\'' + topic.id + '\')">' +
        '<header class="topic-head">' +
        '<span class="topic-num">' + numStr + '</span>' +
        '<h3 class="topic-title">Topic ' + numStr + '</h3>' +
        '<span class="topic-icon">' + p.icon + '</span>' +
        '</header>' +
        '<div class="topic-body">' +
        '<span class="topic-label">' + escapeHtml((topic.category || 'GRAMMAR').toUpperCase()) + '</span>' +
        '<h4>' + escapeHtml(topic.title) + '</h4>' +
        '<p class="keywords">' + escapeHtml(topic.summary) + '</p>' +
        '<div class="tags">' +
        '<span>' + (topic.rules ? topic.rules.length : 4) + ' Easy Rules</span>' +
        '<span>' + (topic.questions ? topic.questions.length : 15) + ' Gap-Fill Qs</span>' +
        '<span style="color:var(--c1); font-weight:800; background:#fef2f2;">' + escapeHtml(topic.level || 'Band 7.0-9.0') + '</span>' +
        '</div>' +
        '<div class="topic-foot">' +
        '<button type="button" class="status ' + (isDone ? 'is-done' : '') + '" onclick="event.stopPropagation(); window.ieltsApp.toggleGrammarTopicComplete(\'' + topic.id + '\')">' +
        (isDone ? '✓ Completed' : 'Incomplete') +
        '</button>' +
        '<a href="#" onclick="event.preventDefault(); event.stopPropagation(); window.ieltsApp.openGrammarTopic(\'' + topic.id + '\')">Study &amp; Practice &rarr;</a>' +
        '</div>' +
        '</div>' +
        '</article>';
    });

    // 9th Special Topic Card: Grammar Video Resources
    const watchedCount = getWatchedGrammarClassCount();
    html += '<article class="topic-card" id="grammar-card-video-resources" style="--c1:#e11d48; --c2:#be123c;" onclick="window.ieltsApp.showGrammarVideoResources()">' +
      '<header class="topic-head">' +
      '<span class="topic-num" style="font-size:22px;">VID</span>' +
      '<h3 class="topic-title">Video Vault</h3>' +
      '<span class="topic-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>' +
      '</header>' +
      '<div class="topic-body">' +
      '<span class="topic-label">VIDEO MASTERCLASSES</span>' +
      '<h4>Grammar Video Resources</h4>' +
      '<p class="keywords">17 Comprehensive video classes with 21 video lectures and 30+ official downloadable lecture PDFs &amp; practice sheets.</p>' +
      '<div class="tags">' +
      '<span>17 Classes</span>' +
      '<span>21 Videos</span>' +
      '<span>30+ PDFs</span>' +
      '<span style="color:#e11d48; font-weight:800; background:#fff1f2;">Full Series</span>' +
      '</div>' +
      '<div class="topic-foot">' +
      '<span style="font-size:0.8rem; font-weight:700; color:' + (watchedCount > 0 ? '#16a34a' : '#64748b') + ';">' + (watchedCount > 0 ? watchedCount + '/17 Watched' : 'Free Access') + '</span>' +
      '<a href="#" onclick="event.preventDefault(); event.stopPropagation(); window.ieltsApp.showGrammarVideoResources()">Watch &amp; Download &rarr;</a>' +
      '</div>' +
      '</div>' +
      '</article>';

    grid.innerHTML = html;
  }

  function openGrammarTopic(topicId) {
    state.currentGrammarTopicId = topicId;
    state.grammarTopicAnswers = {};
    state.grammarTopicSubmitted = false;

    if (typeof GRAMMAR_DATA === 'undefined') return;
    const topic = (GRAMMAR_DATA.topics || []).find(function (t) { return t.id === topicId; });
    if (!topic) return;

    const hub = document.getElementById('grammar-topics-hub');
    const detailView = document.getElementById('grammar-detail-view');
    const headerTitle = document.getElementById('grammar-header-title');
    const backBtn = document.getElementById('grammar-back-nav-btn');

    if (hub) hub.style.display = 'none';
    if (detailView) detailView.style.display = 'block';
    if (headerTitle) headerTitle.textContent = 'Topic ' + topic.number + ': ' + topic.title;
    if (backBtn) backBtn.innerHTML = '<span>&larr; Back to Grammar Hub</span>';

    // Render Banner Box
    const bannerBox = document.getElementById('grammar-topic-banner-box');
    if (bannerBox) {
      bannerBox.innerHTML = '<div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:16px;">' +
        '<div style="max-width:760px;">' +
        '<div style="display:flex; align-items:center; gap:10px; margin-bottom:8px;">' +
        '<span class="pill" style="background:#0e332d; color:#f59e0b; font-weight:800; font-size:0.75rem; padding:4px 12px; border-radius:20px;">' + escapeHtml(topic.category) + '</span>' +
        '<span style="font-size:0.85rem; font-weight:700; color:#2563eb;">' + escapeHtml(topic.level) + '</span>' +
        '</div>' +
        '<h2 style="font-size:1.85rem; font-weight:900; color:#0f172a; margin:0 0 10px;">Topic ' + topic.number + ': ' + escapeHtml(topic.title) + '</h2>' +
        '<p style="font-size:1.02rem; color:#475569; line-height:1.6; margin:0 0 14px;">' + escapeHtml(topic.overview) + '</p>' +
        (topic.ieltsTip ? '<div style="background:#eff6ff; border-left:4px solid #2563eb; padding:12px 18px; border-radius:0 10px 10px 0; font-size:0.92rem; color:#1e40af; line-height:1.5;"><strong>🎯 IELTS Examiner Tip:</strong> ' + escapeHtml(topic.ieltsTip) + '</div>' : '') +
        '</div>' +
        '</div>';
    }

    updateTopicDetailStatus(topic.id);
    renderGrammarTopicRules(topic);
    renderGrammarTopicPractice(topic);
    switchGrammarTab('rules');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function switchGrammarTab(tab) {
    state.grammarActiveTab = tab;
    const btnRules = document.getElementById('btn-grammar-tab-rules');
    const btnPractice = document.getElementById('btn-grammar-tab-practice');
    const rulesContent = document.getElementById('grammar-rules-tab-content');
    const practiceContent = document.getElementById('grammar-practice-tab-content');

    if (btnRules) btnRules.classList.toggle('active', tab === 'rules');
    if (btnPractice) btnPractice.classList.toggle('active', tab === 'practice');

    if (rulesContent) rulesContent.style.display = (tab === 'rules') ? 'block' : 'none';
    if (practiceContent) practiceContent.style.display = (tab === 'practice') ? 'block' : 'none';
  }

  function renderGrammarTopicRules(topic) {
    const container = document.getElementById('grammar-rules-content-body');
    if (!container || !topic) return;

    let html = '';
    (topic.rules || []).forEach(function (r, idx) {
      let examplesHtml = '';
      (r.examples || []).forEach(function (ex) {
        examplesHtml += '<div class="grammar-examples-container">' +
          '<div class="grammar-example-box wrong-box">' +
          '<span class="grammar-example-badge" style="color:#b91c1c;">❌ Common IELTS Error (Band 5.5–6.0)</span>' +
          '<div>' + escapeHtml(ex.wrong) + '</div>' +
          '</div>' +
          '<div class="grammar-example-box correct-box">' +
          '<span class="grammar-example-badge" style="color:#15803d;">✅ High-Scoring Academic Structure (Band 8.0–9.0)</span>' +
          '<div>' + escapeHtml(ex.correct) + '</div>' +
          '</div>' +
          (ex.note ? '<div style="font-size:0.86rem; color:#64748b; font-style:italic; margin-top:4px;">💡 ' + escapeHtml(ex.note) + '</div>' : '') +
          '</div>';
      });

      html += '<div class="grammar-rule-card">' +
        '<div class="grammar-rule-title-row">' +
        '<h3 class="grammar-rule-name">Rule ' + (idx + 1) + ': ' + escapeHtml(r.name) + '</h3>' +
        '<span style="background:#f1f5f9; color:#475569; font-size:0.75rem; font-weight:800; padding:3px 10px; border-radius:12px;">Core Pattern</span>' +
        '</div>' +
        '<p style="font-size:0.96rem; color:#334155; line-height:1.6; margin:0 0 10px;">' + escapeHtml(r.explanation) + '</p>' +
        (r.formula ? '<div class="grammar-formula-box">' + escapeHtml(r.formula) + '</div>' : '') +
        examplesHtml +
        '</div>';
    });

    // Call to action button at the bottom of rules
    html += '<div style="text-align:center; margin:36px 0 20px;">' +
      '<button class="btn main" onclick="window.ieltsApp.switchGrammarTab(\'practice\'); window.scrollTo({top:320, behavior:\'smooth\'});" style="padding:16px 36px; font-size:1.1rem; font-weight:800; border-radius:14px; background:#0e332d; border-color:#0e332d; box-shadow:0 8px 24px rgba(14,51,45,0.25);">' +
      '<span>Proceed to Gap-Fill Practice Questions (' + (topic.questions ? topic.questions.length : 15) + ' Qs) &rarr;</span>' +
      '</button>' +
      '</div>';

    container.innerHTML = html;
  }

  function renderGrammarTopicPractice(topic) {
    const container = document.getElementById('grammar-gap-questions-list');
    const scoreCard = document.getElementById('grammar-practice-score-card');
    const submitBar = document.getElementById('grammar-practice-submit-bar');
    if (!container || !topic) return;

    if (!state.grammarTopicSubmitted && scoreCard) {
      scoreCard.style.display = 'none';
    }
    if (submitBar) {
      submitBar.style.display = 'flex';
    }

    const isSub = !!state.grammarTopicSubmitted;
    let html = '';

    (topic.questions || []).forEach(function (q) {
      const selected = state.grammarTopicAnswers[q.id] || '';
      let resultClass = '';
      let isCorrect = false;

      if (isSub) {
        isCorrect = (selected.toLowerCase() === q.answer.toLowerCase());
        resultClass = isCorrect ? 'result-correct' : 'result-incorrect';
      }

      // Sentence with interactive blank display
      const blankDisplay = '<span class="grammar-blank-display" id="gap-display-' + q.id + '">' + (selected ? escapeHtml(selected) : '______') + '</span>';
      const sentenceHtml = escapeHtml(q.sentence).replace(/___/g, blankDisplay);

      const letters = ['A', 'B', 'C', 'D'];
      let optionsHtml = '<div class="grammar-options-grid">';

      (q.options || []).forEach(function (opt, optIdx) {
        let optClass = 'grammar-option-pill';
        const isOptSelected = (selected === opt);
        const isOptCorrect = (opt.toLowerCase() === q.answer.toLowerCase());

        if (isSub) {
          if (isOptCorrect) {
            optClass += ' correct-ans';
          } else if (isOptSelected && !isOptCorrect) {
            optClass += ' wrong-ans';
          }
        } else {
          if (isOptSelected) optClass += ' selected';
        }

        const clickHandler = !isSub ? 'onclick="window.ieltsApp.selectGrammarGapOption(\'' + q.id + '\', \'' + escapeHtml(opt.replace(/'/g, "\\\'")) + '\')"' : '';

        optionsHtml += '<div class="' + optClass + '" ' + clickHandler + ' id="opt-' + q.id + '-' + optIdx + '">' +
          '<span class="grammar-option-letter">' + (letters[optIdx] || (optIdx + 1)) + '</span>' +
          '<span style="flex:1;">' + escapeHtml(opt) + '</span>' +
          (isSub && isOptCorrect ? '<span style="color:#15803d; font-weight:900;">✓</span>' : '') +
          (isSub && isOptSelected && !isOptCorrect ? '<span style="color:#b91c1c; font-weight:900;">✕</span>' : '') +
          '</div>';
      });
      optionsHtml += '</div>';

      // Explanation card shown only after submission
      let explanationHtml = '';
      if (isSub) {
        explanationHtml = '<div style="margin-top:16px; padding-top:14px; border-top:1px solid #e2e8f0;">' +
          '<div style="font-size:0.92rem; margin-bottom:6px;"><strong>Correct Answer:</strong> <span style="color:#16a34a; font-weight:800;">' + escapeHtml(q.answer) + '</span></div>' +
          (!isCorrect ? '<div style="font-size:0.92rem; margin-bottom:8px;"><strong>Your Selection:</strong> <span style="color:#dc2626; font-weight:700;">' + (selected ? escapeHtml(selected) : '<em>Unattempted</em>') + '</span></div>' : '') +
          '<div class="grammar-explanation-card">' +
          '<div class="grammar-explanation-title">📖 Grammatical Explanation</div>' +
          '<p class="grammar-explanation-text">' + escapeHtml(q.explanation) + '</p>' +
          '</div>' +
          '</div>';
      }

      html += '<div class="grammar-q-card ' + resultClass + '" id="q-card-' + q.id + '">' +
        '<div class="grammar-q-header">' +
        '<span class="grammar-q-badge badge-gap">Question ' + q.number + ' &bull; Gap-Fill</span>' +
        (isSub ? (isCorrect ? '<span style="background:#16a34a; color:#fff; font-size:0.78rem; font-weight:800; padding:4px 12px; border-radius:12px;">✓ Correct (+1)</span>' : '<span style="background:#dc2626; color:#fff; font-size:0.78rem; font-weight:800; padding:4px 12px; border-radius:12px;">✕ Incorrect (0/1)</span>') : '') +
        '</div>' +
        '<div class="grammar-gap-sentence">' + sentenceHtml + '</div>' +
        optionsHtml +
        explanationHtml +
        '</div>';
    });

    container.innerHTML = html;
    updateGrammarGapAnsweredCount(topic);
  }

  function selectGrammarGapOption(qId, optionText) {
    if (state.grammarTopicSubmitted) return;
    state.grammarTopicAnswers[qId] = optionText;

    if (typeof GRAMMAR_DATA === 'undefined') return;
    const topic = (GRAMMAR_DATA.topics || []).find(function (t) { return t.id === state.currentGrammarTopicId; });
    if (!topic) return;

    // Update blank slot in DOM
    const blankEl = document.getElementById('gap-display-' + qId);
    if (blankEl) blankEl.textContent = optionText;

    // Update selected class on pills
    const q = (topic.questions || []).find(function (item) { return item.id === qId; });
    if (q) {
      (q.options || []).forEach(function (opt, optIdx) {
        const pill = document.getElementById('opt-' + qId + '-' + optIdx);
        if (pill) {
          pill.classList.toggle('selected', opt === optionText);
        }
      });
    }

    updateGrammarGapAnsweredCount(topic);
  }

  function updateGrammarGapAnsweredCount(topic) {
    const answeredCount = Object.keys(state.grammarTopicAnswers || {}).length;
    const totalCount = topic && topic.questions ? topic.questions.length : 15;
    const countEl = document.getElementById('grammar-gap-answered-count');
    if (countEl) countEl.textContent = answeredCount;
  }

  function submitCurrentTopicPractice() {
    if (state.grammarTopicSubmitted) return;
    if (typeof GRAMMAR_DATA === 'undefined') return;
    const topic = (GRAMMAR_DATA.topics || []).find(function (t) { return t.id === state.currentGrammarTopicId; });
    if (!topic) return;

    const questions = topic.questions || [];
    const answered = Object.keys(state.grammarTopicAnswers || {}).length;
    if (answered < questions.length) {
      if (typeof confirm === 'function' && !confirm('You have answered ' + answered + ' of ' + questions.length + ' questions. Do you want to submit anyway?')) {
        return;
      }
    }

    let score = 0;
    questions.forEach(function (q) {
      const userAns = (state.grammarTopicAnswers[q.id] || '').trim().toLowerCase();
      if (userAns === q.answer.trim().toLowerCase()) {
        score++;
      }
    });

    state.grammarTopicSubmitted = true;
    const pct = Math.round((score / questions.length) * 100);

    // Auto mark complete if score >= 70%
    if (pct >= 70) {
      saveCompletedGrammarTopic(topic.id);
      updateTopicDetailStatus(topic.id);
    }

    // Render score banner
    const scoreCard = document.getElementById('grammar-practice-score-card');
    if (scoreCard) {
      let bandComment = 'Band 8.5–9.0 Expert Grammatical Command';
      if (pct < 50) bandComment = 'Band 5.5–6.0 Modest Accuracy (Review Rules & Retake)';
      else if (pct < 70) bandComment = 'Band 6.5–7.0 Competent User (Good Foundation)';
      else if (pct < 85) bandComment = 'Band 7.5–8.0 Very Good User';

      scoreCard.innerHTML = '<div class="grammar-score-banner" style="background:linear-gradient(135deg, #0e332d 0%, #164e63 100%);">' +
        '<div>' +
        '<div style="font-size:0.85rem; font-weight:800; text-transform:uppercase; letter-spacing:0.06em; margin-bottom:6px; opacity:0.9;">' + escapeHtml(topic.title) + ' Practice Results</div>' +
        '<h2 style="font-size:2.2rem; font-weight:900; margin:0 0 6px;">Score: ' + score + ' / ' + questions.length + ' (' + pct + '%)</h2>' +
        '<div style="font-size:1.05rem; font-weight:700; color:#67e8f9;">' + bandComment + '</div>' +
        '</div>' +
        '<div style="display:flex; gap:12px; flex-wrap:wrap;">' +
        '<div class="grammar-score-stat-box">' +
        '<div class="grammar-score-num" style="color:#86efac;">' + score + '</div>' +
        '<div class="grammar-score-label">Correct</div>' +
        '</div>' +
        '<div class="grammar-score-stat-box">' +
        '<div class="grammar-score-num" style="color:#fca5a5;">' + (questions.length - score) + '</div>' +
        '<div class="grammar-score-label">Incorrect</div>' +
        '</div>' +
        '<div class="grammar-score-stat-box">' +
        '<div class="grammar-score-num">' + pct + '%</div>' +
        '<div class="grammar-score-label">Accuracy</div>' +
        '</div>' +
        '</div>' +
        '</div>';
      scoreCard.style.display = 'block';
      scoreCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    renderGrammarTopicPractice(topic);
  }

  function resetCurrentTopicPractice() {
    state.grammarTopicAnswers = {};
    state.grammarTopicSubmitted = false;
    if (typeof GRAMMAR_DATA === 'undefined') return;
    const topic = (GRAMMAR_DATA.topics || []).find(function (t) { return t.id === state.currentGrammarTopicId; });
    if (topic) renderGrammarTopicPractice(topic);
  }

  // ========================================================================
  // GRAMMAR VIDEO RESOURCES ENGINE (17 CLASSES • 21 VIDEOS • 30+ PDFS)
  // ========================================================================
  function handleGrammarBackNav() {
    const videoView = document.getElementById('grammar-video-resources-view');
    if (videoView && videoView.style.display !== 'none') {
      returnToGrammarTopics();
    } else {
      goBackOneStep('card-grammar-home');
    }
  }

  function showGrammarVideoResources() {
    stopTimer();
    hideAllViews();
    const v = document.getElementById('grammar-view');
    if (v) {
      v.classList.add('active-view');
      v.dataset.grammarMode = 'videos';
    }

    const videoView = document.getElementById('grammar-video-resources-view');
    const preApp = document.getElementById('preielts-app');

    if (preApp) preApp.style.display = 'none';
    if (videoView) videoView.style.display = 'block';

    renderGrammarVideoCards('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function filterGrammarVideos(filter) {
    ['all', 'foundation', 'core', 'advanced', 'speech'].forEach(function (f) {
      const btn = document.getElementById('btn-gvideo-' + f);
      if (btn) btn.classList.toggle('active', f === filter);
    });
    renderGrammarVideoCards(filter);
  }

  function getWatchedGrammarClassCount() {
    let count = 0;
    for (let i = 1; i <= 17; i++) {
      const id = 'class-' + (i < 10 ? '0' : '') + i;
      if (localStorage.getItem('ielts_gclass_watched_' + id) === '1') {
        count++;
      }
    }
    return count;
  }

  function toggleGrammarClassWatched(classId) {
    const key = 'ielts_gclass_watched_' + classId;
    const isWatched = localStorage.getItem(key) === '1';
    if (isWatched) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, '1');
    }
    const card = document.getElementById('gcard-' + classId);
    const btn = document.getElementById('gbtn-watched-' + classId);
    const nowWatched = !isWatched;
    if (card) {
      if (nowWatched) {
        card.classList.add('is-completed');
      } else {
        card.classList.remove('is-completed');
      }
    }
    if (btn) {
      btn.textContent = nowWatched ? '✓ Watched' : 'Mark Watched';
      btn.className = 'status' + (nowWatched ? ' is-done' : '');
    }
  }

  function renderGrammarVideoCards(filter) {
    const grid = document.getElementById('grammar-video-cards-grid');
    if (!grid || typeof GRAMMAR_DATA === 'undefined') return;

    filter = filter || 'all';
    let classes = GRAMMAR_DATA.videoResources || [];

    if (filter === 'foundation') {
      classes = classes.filter(function (c) { return c.num >= 1 && c.num <= 5; });
    } else if (filter === 'core') {
      classes = classes.filter(function (c) { return c.num >= 6 && c.num <= 9; });
    } else if (filter === 'advanced') {
      classes = classes.filter(function (c) { return c.num >= 10 && c.num <= 14; });
    } else if (filter === 'speech') {
      classes = classes.filter(function (c) { return c.num >= 15 && c.num <= 17; });
    }

    // Website Forest Green & Crimson Red rotating palettes (no yellow/amber/blue)
    const themePalettes = [
      { c1: '#0e332d', c2: '#14463e', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>' },
      { c1: '#be123c', c2: '#9f1239', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-7 7c0 2.5 1.5 4.5 3 6h8c1.5-1.5 3-3.5 3-6a7 7 0 0 0-7-7z"/></svg>' },
      { c1: '#0b2b26', c2: '#0e332d', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="6" r="2"/><circle cx="12" cy="18" r="2"/></svg>' },
      { c1: '#14463e', c2: '#0e332d', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' }
    ];

    let html = '';
    classes.forEach(function (item, idx) {
      const p = themePalettes[idx % themePalettes.length];
      const isWatched = localStorage.getItem('ielts_gclass_watched_' + item.id) === '1';
      const numStr = (item.num < 10 ? '0' : '') + item.num;
      const vCount = (item.videos || []).length;
      const pCount = (item.pdfs || []).length;

      // Video items styled
      let videosHtml = '';
      (item.videos || []).forEach(function (v) {
        videosHtml += '<a href="' + v.url + '" target="_blank" rel="noopener noreferrer" class="gclass-item-link gclass-video-link" title="Watch on YouTube" onclick="event.stopPropagation();">' +
          '<span class="gclass-icon-tag">' +
          '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" style="color:#e11d48; flex-shrink:0;"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>' +
          '<span>' + escapeHtml(v.title) + '</span>' +
          '</span>' +
          '<span class="gclass-action-pill">Watch &nearr;</span>' +
          '</a>';
      });

      // PDF items styled
      let pdfsHtml = '';
      (item.pdfs || []).forEach(function (pdf) {
        pdfsHtml += '<a href="' + pdf.url + '" target="_blank" rel="noopener noreferrer" class="gclass-item-link gclass-pdf-link" title="Open PDF in Google Drive" onclick="event.stopPropagation();">' +
          '<span class="gclass-icon-tag">' +
          '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" style="color:#16a34a; flex-shrink:0;"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>' +
          '<span>' + escapeHtml(pdf.title) + '</span>' +
          '</span>' +
          '<span class="gclass-action-pill">PDF &nearr;</span>' +
          '</a>';
      });

      const firstVideoUrl = (item.videos && item.videos.length > 0) ? item.videos[0].url : '#';

      html += '<article class="topic-card ' + (isWatched ? 'is-completed' : '') + '" id="gcard-' + item.id + '" style="--c1:' + p.c1 + '; --c2:' + p.c2 + ';">' +
        '<header class="topic-head">' +
        '<span class="topic-num">' + numStr + '</span>' +
        '<h3 class="topic-title">Class ' + numStr + '</h3>' +
        '<span class="topic-icon">' + p.icon + '</span>' +
        '</header>' +
        '<div class="topic-body">' +
        '<span class="topic-label">' + escapeHtml((item.category || 'GRAMMAR').toUpperCase()) + '</span>' +
        '<h4>' + escapeHtml(item.title) + '</h4>' +
        '<p class="keywords">' + escapeHtml(item.summary) + '</p>' +
        '<div class="tags">' +
        '<span>🎥 ' + vCount + (vCount === 1 ? ' Video' : ' Videos') + '</span>' +
        '<span>📄 ' + pCount + (pCount === 1 ? ' PDF' : ' PDFs') + '</span>' +
        '<span style="color:var(--c1); font-weight:800; background:#fef2f2;">' + (item.duration || 'Full Lecture') + '</span>' +
        '</div>' +
        '<div class="gclass-links-list" style="margin:6px 0 16px 0;">' +
        videosHtml +
        pdfsHtml +
        '</div>' +
        '<div class="topic-foot">' +
        '<button type="button" class="status ' + (isWatched ? 'is-done' : '') + '" id="gbtn-watched-' + item.id + '" onclick="event.stopPropagation(); window.ieltsApp.toggleGrammarClassWatched(\'' + item.id + '\')">' +
        (isWatched ? '✓ Watched' : 'Mark Watched') +
        '</button>' +
        '<a href="' + firstVideoUrl + '" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();">Watch First &rarr;</a>' +
        '</div>' +
        '</div>' +
        '</article>';
    });

    grid.innerHTML = html || '<div style="grid-column:1/-1; text-align:center; padding:48px; color:#64748b;">No classes found for this category.</div>';
  }

  // ========================================================================
  // CAMBRIDGE OFFICIAL GUIDE CATALOG & MODAL ENGINE
  // ========================================================================
  const CAMBRIDGE_TEST_DETAILS = {
    7: {
      title: 'The Official Cambridge Guide to IELTS - Academic Reading Test 7',
      book: 'The Official Cambridge Guide to IELTS for Academic & General Training',
      authors: 'Pauline Cullen, Amanda French, Vanessa Jakeman',
      publisher: 'Cambridge University Press (ISBN: 978-1-107-62069-8)',
      passages: [
        {
          num: 'Passage 1',
          title: 'The Great Fire of London',
          qRange: 'Questions 1–13',
          qTypes: 'True / False / Not Given (Q1–8), Note Completion (Q9–13)'
        },
        {
          num: 'Passage 2',
          title: 'The Myth of the Multitasker',
          qRange: 'Questions 14–26',
          qTypes: 'Locating Information in Paragraphs (Q14–19), Sentence Completion (Q20–26)'
        },
        {
          num: 'Passage 3',
          title: 'What is Exploration?',
          qRange: 'Questions 27–40',
          qTypes: 'Multiple Choice (Q27–32), Summary Completion with Box (Q33–37), Yes / No / Not Given (Q38–40)'
        }
      ],
      notice: 'In strict compliance with publisher copyright guidelines and educational fair use standards, practice questions and full texts for Cambridge Guide Tests 7 & 8 are to be referenced from the official printed volume. Practice Tests 1 through 6 are available in our interactive CD-IELTS simulator.'
    },
    8: {
      title: 'The Official Cambridge Guide to IELTS - Academic Reading Test 8',
      book: 'The Official Cambridge Guide to IELTS for Academic & General Training',
      authors: 'Pauline Cullen, Amanda French, Vanessa Jakeman',
      publisher: 'Cambridge University Press (ISBN: 978-1-107-62069-8)',
      passages: [
        {
          num: 'Passage 1',
          title: 'Ancient Chinese Chariots',
          qRange: 'Questions 1–13',
          qTypes: 'Short-Answer Questions (Q1–5), Diagram Label Completion (Q6–10), True / False / Not Given (Q11–13)'
        },
        {
          num: 'Passage 2',
          title: 'The Meaning and Power of Smell',
          qRange: 'Questions 14–26',
          qTypes: 'Matching Headings (Q14–19), Summary Completion (Q20–24), Multiple Choice (Q25–26)'
        },
        {
          num: 'Passage 3',
          title: 'The Psychology of Innovation',
          qRange: 'Questions 27–40',
          qTypes: 'Multiple Choice (Q27–31), Matching Features / Researchers (Q32–36), Yes / No / Not Given (Q37–40)'
        }
      ],
      notice: 'In strict compliance with publisher copyright guidelines and educational fair use standards, practice questions and full texts for Cambridge Guide Tests 7 & 8 are to be referenced from the official printed volume. Practice Tests 1 through 6 are available in our interactive CD-IELTS simulator.'
    }
  };

  function openCambridgeModal(testNum) {
    const modal = document.getElementById('cambridge-ref-modal');
    if (!modal) return;
    const detail = CAMBRIDGE_TEST_DETAILS[testNum] || CAMBRIDGE_TEST_DETAILS[7];
    const titleEl = document.getElementById('cambridge-modal-title');
    const bodyEl = document.getElementById('cambridge-modal-body');

    if (titleEl) titleEl.textContent = detail.title;
    if (bodyEl) {
      let passHtml = '';
      detail.passages.forEach(function (p) {
        passHtml += '<div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:10px; padding:14px; margin-bottom:12px;">' +
          '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">' +
          '<span style="background:#eff6ff; color:#1d4ed8; font-weight:800; font-size:0.78rem; padding:3px 8px; border-radius:4px;">' + p.num + '</span>' +
          '<span style="font-weight:700; color:#64748b; font-size:0.84rem;">' + p.qRange + '</span>' +
          '</div>' +
          '<h4 style="margin:0 0 6px; font-size:1.05rem; font-weight:800; color:#0f172a;">' + p.title + '</h4>' +
          '<p style="margin:0; font-size:0.88rem; color:#475569;"><strong>Question Types:</strong> ' + p.qTypes + '</p>' +
          '</div>';
      });

      bodyEl.innerHTML = '<div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:16px; margin-bottom:18px;">' +
        '<div style="font-size:0.8rem; font-weight:800; color:#2563eb; text-transform:uppercase; letter-spacing:0.05em; margin-bottom:4px;">Official Publication Source</div>' +
        '<div style="font-size:1rem; font-weight:800; color:#0f172a; margin-bottom:4px;">' + detail.book + '</div>' +
        '<div style="font-size:0.86rem; color:#475569;"><strong>Authors:</strong> ' + detail.authors + '</div>' +
        '<div style="font-size:0.86rem; color:#475569;"><strong>Publisher:</strong> ' + detail.publisher + '</div>' +
        '</div>' +
        '<h4 style="font-size:1rem; font-weight:800; color:#0f172a; margin:0 0 10px;">Test Structure &amp; Breakdown:</h4>' +
        passHtml +
        '<div style="background:#fffbeb; border-left:4px solid #f59e0b; padding:12px 16px; border-radius:0 8px 8px 0; margin-top:16px; font-size:0.85rem; color:#92400e; line-height:1.5;">' +
        '<strong>Fair Use Citation Notice:</strong> ' + detail.notice +
        '</div>';
    }

    modal.style.display = 'flex';
    modal.classList.add('active');
  }

  function closeCambridgeModal() {
    const modal = document.getElementById('cambridge-ref-modal');
    if (modal) {
      modal.style.display = 'none';
      modal.classList.remove('active');
    }
  }

  // ========================================================================
  // WINDOW API (ALL USER ACTIONS & NAVIGATION)
  // ========================================================================

  // YouTube Resources Modal Handlers
  function openYouTubeResourcesModal() {
    const modal = document.getElementById('youtube-resources-modal');
    if (modal) {
      modal.style.display = 'flex';
      modal.classList.add('active');
    }
  }

  function closeYouTubeResourcesModal() {
    const modal = document.getElementById('youtube-resources-modal');
    if (modal) {
      modal.style.display = 'none';
      modal.classList.remove('active');
    }
  }


  // --- Task 1 Visual Lightbox Zoom ---
  function openTask1Lightbox(src, alt) {
    const overlay = document.getElementById('task1-lightbox-overlay');
    const img = document.getElementById('task1-lightbox-img');
    const cap = document.getElementById('task1-lightbox-caption');
    if (!overlay || !img) return;
    img.src = src;
    img.alt = alt || 'IELTS Task 1 Visual Chart';
    if (cap) cap.textContent = alt || '';
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox(e) {
    if (e && e.target && e.target.classList && e.target.classList.contains('task1-lightbox-img')) {
      return;
    }
    const overlay = document.getElementById('task1-lightbox-overlay');
    const img = document.getElementById('task1-lightbox-img');
    if (overlay) {
      overlay.classList.remove('active');
      if (img) img.src = '';
      document.body.style.overflow = '';
    }
  }

  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.keyCode === 27) {
      closeLightbox();
    }
  });

  // Delegated click on any task 1 figure image
  document.addEventListener('click', function (e) {
    const img = e.target.closest('.task1-question-image, .task1-img-container img, .chart-box img');
    if (img) {
      e.preventDefault();
      e.stopPropagation();
      openTask1Lightbox(img.src, img.alt || img.title || 'IELTS Task 1 Visual Chart');
    }
  });


  // =========================================================================
  // COMMUNITY REACH & FEEDBACK SECTION (Image Replica & Supabase Engine)
  // =========================================================================
  const SUPABASE_CONFIG = {
    url: 'https://ipumroknrrqhzvxtwxrz.supabase.co',
    key: 'sb_publishable_LDzwcTQEn-36g-OWA9qKfg_00zg21hb'
  };

  let feedbackComments = [];
  let isTickerPaused = false;
  let currentVisitorCount = 14860;

  const AVATAR_COLORS = [
    '#f59e0b', '#ec4899', '#3b82f6', '#10b981', '#8b5cf6',
    '#f97316', '#14b8a6', '#6366f1', '#d97706', '#06b6d4'
  ];

  function getAvatarColor(name) {
    if (!name) return AVATAR_COLORS[0];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
  }

  async function initFeedbackSection() {
    const track = document.getElementById('feedback-ticker-track');
    if (!track) return;

    // 1. Try to fetch comments from Supabase cloud first
    let loadedFromSupabase = false;
    try {
      const spResp = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/comments?select=*&order=id.desc`, {
        headers: {
          'apikey': SUPABASE_CONFIG.key,
          'Authorization': `Bearer ${SUPABASE_CONFIG.key}`
        }
      });
      if (spResp.ok) {
        const spData = await spResp.json();
        if (Array.isArray(spData) && spData.length > 0) {
          feedbackComments = spData;
          loadedFromSupabase = true;
        }
      }
    } catch (err) {
      console.log('Supabase sync info:', err.message);
    }

    // 2. Fallback to local server API /api/comments
    if (!loadedFromSupabase) {
      try {
        const commResp = await fetch('/api/comments');
        if (commResp.ok) {
          const data = await commResp.json();
          if (Array.isArray(data) && data.length > 0) {
            feedbackComments = data;
          }
        }
      } catch (e) { }
    }

    // 3. Fallback to localStorage or bundled community benchmarks
    if (!feedbackComments || feedbackComments.length === 0) {
      try {
        const saved = localStorage.getItem('ielts_community_comments');
        if (saved) {
          feedbackComments = JSON.parse(saved);
        }
      } catch (err) { }
    }

    if (!feedbackComments || feedbackComments.length === 0) {
      feedbackComments = [
        { id: 1, name: "Imran", rating: 5, text: "Delivered the authentic Cambridge test feel. Boosted my Reading score to 7.5!", color: "#f59e0b" },
        { id: 2, name: "Mitu", rating: 5, text: "Great interface! The 60-day vocabulary routine with phrasal verbs is gold.", color: "#ec4899" },
        { id: 3, name: "Rafiq H.", rating: 5, text: "The Band 9 Writing Task 1 & 2 models with examiner rationale are unbeatable.", color: "#3b82f6" },
        { id: 4, name: "Sadia", rating: 5, text: "Timed Reading simulator with instant band calculation saved my exam prep.", color: "#10b981" },
        { id: 5, name: "Tanvir A.", rating: 4, text: "Smooth UI and distraction-free essay reader. Highly recommended for IELTS warriors!", color: "#8b5cf6" },
        { id: 6, name: "Farhana", rating: 5, text: "Engnovate & Mini-IELTS practice cards make daily drills so easy to access.", color: "#f97316" },
        { id: 7, name: "Nabil", rating: 5, text: "From Band 6.0 to 7.0 in Writing! The Liz models and vocabulary breakdown worked.", color: "#14b8a6" }
      ];
    }

    // 4. Load visitor count
    try {
      const isNewSession = !sessionStorage.getItem('ielts_session_counted');
      const reachResp = await fetch('/api/reach', {
        method: isNewSession ? 'POST' : 'GET'
      });
      if (reachResp.ok) {
        const data = await reachResp.json();
        currentVisitorCount = data.count || 14860;
      }
      if (isNewSession) {
        sessionStorage.setItem('ielts_session_counted', '1');
      }
    } catch (e) {
      let localCount = parseInt(localStorage.getItem('ielts_visitor_count') || '14860', 10);
      if (!sessionStorage.getItem('ielts_session_counted')) {
        localCount += 1;
        localStorage.setItem('ielts_visitor_count', localCount);
        sessionStorage.setItem('ielts_session_counted', '1');
      }
      currentVisitorCount = localCount;
    }

    updateFeedbackMetrics();
    renderFeedbackTicker();
  }

  function updateFeedbackMetrics() {
    const commentCountEl = document.getElementById('metric-comment-count');
    const avgRatingEl = document.getElementById('metric-avg-rating');
    const visitorCountEl = document.getElementById('metric-visitor-count');

    if (commentCountEl) {
      commentCountEl.textContent = feedbackComments.length;
    }
    if (avgRatingEl) {
      const sum = feedbackComments.reduce((acc, c) => acc + (Number(c.rating) || 5), 0);
      const avg = feedbackComments.length ? (sum / feedbackComments.length).toFixed(1) : '5.0';
      avgRatingEl.textContent = avg;
    }
    if (visitorCountEl) {
      visitorCountEl.textContent = currentVisitorCount.toLocaleString('en-US');
    }
  }

  function renderFeedbackTicker() {
    const track = document.getElementById('feedback-ticker-track');
    if (!track) return;

    const pillsHtml = feedbackComments.map(c => {
      const initial = (c.name || 'U').charAt(0).toUpperCase();
      const color = c.color || getAvatarColor(c.name);
      const rating = c.rating || 5;
      return `<div class="feedback-comment-pill">
        <span class="feedback-pill-avatar" style="background:${color}">${escapeHtml(initial)}</span>
        <span class="feedback-pill-name">${escapeHtml(c.name)}</span>
        <span class="feedback-pill-rating">★ ${rating}</span>
        <span class="feedback-pill-text">${escapeHtml(c.text)}</span>
      </div>`;
    }).join('');

    // Duplicate list 2 times to ensure seamless infinite marquee scrolling
    track.innerHTML = pillsHtml + pillsHtml;
  }

  function toggleCommentTicker() {
    const track = document.getElementById('feedback-ticker-track');
    const textEl = document.getElementById('ticker-playback-text');
    const iconEl = document.getElementById('ticker-playback-icon');
    if (!track) return;

    isTickerPaused = !isTickerPaused;
    if (isTickerPaused) {
      track.classList.add('paused');
      if (textEl) textEl.textContent = 'Play';
      if (iconEl) iconEl.textContent = '▶';
    } else {
      track.classList.remove('paused');
      if (textEl) textEl.textContent = 'Pause';
      if (iconEl) iconEl.textContent = '❚❚';
    }
  }

  function setFeedbackRating(val) {
    const ratingInput = document.getElementById('fb-rating');
    if (ratingInput) ratingInput.value = val;

    const stars = document.querySelectorAll('#feedback-star-picker .star-btn');
    stars.forEach((s, idx) => {
      if (idx < val) {
        s.classList.add('active');
      } else {
        s.classList.remove('active');
      }
    });
  }

  function handleCommentCharCount(textarea) {
    const countEl = document.getElementById('fb-char-count');
    if (!countEl || !textarea) return;
    const len = textarea.value.length;
    countEl.textContent = len;
    if (len >= 110) {
      countEl.style.color = '#f59e0b';
      countEl.style.fontWeight = '700';
    } else {
      countEl.style.color = '#cbd5e1';
      countEl.style.fontWeight = 'normal';
    }
  }

  async function submitFeedbackComment(e) {
    if (e && e.preventDefault) e.preventDefault();

    const nameInput = document.getElementById('fb-name');
    const emailInput = document.getElementById('fb-email');
    const ratingInput = document.getElementById('fb-rating');
    const commentInput = document.getElementById('fb-comment');
    const statusMsg = document.getElementById('fb-status-msg');

    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const rating = ratingInput ? parseInt(ratingInput.value, 10) || 5 : 5;
    const text = commentInput ? commentInput.value.trim() : '';

    if (!name || !text) {
      alert('Please enter your name and comment.');
      return;
    }

    const newComment = {
      id: Date.now(),
      name: name,
      email: email,
      rating: rating,
      text: text,
      date: new Date().toISOString().split('T')[0],
      color: getAvatarColor(name)
    };

    feedbackComments.unshift(newComment);

    try {
      localStorage.setItem('ielts_community_comments', JSON.stringify(feedbackComments));
    } catch (err) { }

    updateFeedbackMetrics();
    renderFeedbackTicker();

    // 1. Sync to Supabase Cloud Database
    try {
      fetch(`${SUPABASE_CONFIG.url}/rest/v1/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': SUPABASE_CONFIG.key,
          'Authorization': `Bearer ${SUPABASE_CONFIG.key}`,
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({
          name: newComment.name,
          email: newComment.email,
          rating: newComment.rating,
          text: newComment.text,
          color: newComment.color
        })
      }).catch(function (err) { console.log('Supabase sync note:', err.message); });
    } catch (err) { }

    // 2. Sync to local backend server
    try {
      fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newComment)
      }).catch(function (err) { console.log('Comment post sync:', err); });
    } catch (err) { }

    if (nameInput) nameInput.value = '';
    if (emailInput) emailInput.value = '';
    if (commentInput) commentInput.value = '';
    const countEl = document.getElementById('fb-char-count');
    if (countEl) countEl.textContent = '0';
    setFeedbackRating(5);

    if (statusMsg) {
      statusMsg.className = 'feedback-status-msg success';
      statusMsg.innerHTML = `&#10003; Thank you, <strong>${escapeHtml(name)}</strong>! Your review has been published.`;
      statusMsg.style.display = 'block';
      setTimeout(() => {
        statusMsg.style.display = 'none';
      }, 5000);
    }
  }


  // =========================================================================
  // SUPABASE AUTHENTICATION SYSTEM (Google OAuth + Email/Password + Password Reset)
  // =========================================================================
  let supabaseClient = null;
  let currentUser = null;
  let currentAuthMode = 'signin'; // 'signin', 'signup', 'forgot', 'update_password'

  function getSupabaseClient() {
    if (!supabaseClient) {
      const sup = (typeof window !== 'undefined' && window.supabase) || (typeof supabase !== 'undefined' ? supabase : null);
      if (sup && sup.createClient) {
        try {
          supabaseClient = sup.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.key, {
            auth: {
              persistSession: true,
              autoRefreshToken: true,
              detectSessionInUrl: true,
              flowType: 'implicit'
            }
          });
        } catch (e) {
          console.warn('Supabase client init note:', e.message);
        }
      }
    }
    return supabaseClient;
  }

  const ADMIN_EMAILS = [
    'hrrifat92@gmail.com',
    'rifatmiah1992003@gmail.com',
    'abrahamrifat000@gmail.com'
  ];
  let currentAccessInfo = null;
  let gateAuthMode = 'login';

  function switchGateAuthMode(mode) {
    gateAuthMode = mode === 'register' ? 'register' : 'login';
    const tabLogin = document.getElementById('ag-tab-login');
    const tabReg = document.getElementById('ag-tab-register');
    const btn = document.getElementById('ag-submit-btn');
    const pwInput = document.getElementById('ag-password');
    const msgEl = document.getElementById('ag-form-msg');
    if (tabLogin) tabLogin.classList.toggle('active', gateAuthMode === 'login');
    if (tabReg) tabReg.classList.toggle('active', gateAuthMode === 'register');
    if (btn) btn.textContent = gateAuthMode === 'register' ? 'Register with Gmail' : 'Log In';
    if (pwInput) pwInput.setAttribute('autocomplete', gateAuthMode === 'register' ? 'new-password' : 'current-password');
    if (msgEl) msgEl.style.display = 'none';
  }

  function showGateFormMsg(text, isErr) {
    const el = document.getElementById('ag-form-msg');
    if (!el) return;
    el.textContent = text;
    el.className = 'ag-form-msg ' + (isErr ? 'err' : 'ok');
    el.style.display = 'block';
  }

  async function handleGateAuthSubmit(event) {
    if (event) event.preventDefault();
    const sp = getSupabaseClient();
    if (!sp) {
      showGateFormMsg('Authentication service is unavailable. Please refresh.', true);
      return;
    }
    const emailEl = document.getElementById('ag-email');
    const pwEl = document.getElementById('ag-password');
    const btn = document.getElementById('ag-submit-btn');
    const email = (emailEl ? emailEl.value : '').trim().toLowerCase();
    const password = pwEl ? pwEl.value : '';

    if (!email || !email.includes('@')) {
      showGateFormMsg('Please enter a valid Gmail address.', true);
      return;
    }
    if (!password || !password.trim() || password.length < 6) {
      showGateFormMsg('Password is required (at least 6 characters).', true);
      return;
    }

    if (btn) btn.disabled = true;
    try {
      if (gateAuthMode === 'register') {
        const { data, error } = await sp.auth.signUp({ email, password });
        if (error) throw error;
        if (data && data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
          showGateFormMsg('This Gmail is already registered. Please switch to Log In (or use Forgot Password).', true);
        } else if (data && data.session && data.user) {
          currentUser = data.user;
          await verifyUserAccessGate();
        } else {
          showGateFormMsg('Registration successful! Please check your Gmail inbox (and Spam) to confirm, or switch to Log In.', false);
        }
      } else {
        const { data, error } = await sp.auth.signInWithPassword({ email, password });
        if (error) throw error;
        if (data && data.user) {
          currentUser = data.user;
          await verifyUserAccessGate();
        }
      }
    } catch (err) {
      showGateFormMsg(err.message || 'Authentication failed.', true);
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  function isAdminEmail(email) {
    return !!email && ADMIN_EMAILS.indexOf(String(email).trim().toLowerCase()) !== -1;
  }

  function setAccessGateState(mode, opts) {
    const overlay = document.getElementById('access-gate-overlay');
    if (!overlay) return;
    if (mode === 'granted') {
      overlay.style.display = 'none';
      document.body.style.overflow = '';
      return;
    }
    overlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    const loadingEl = document.getElementById('ag-state-loading');
    const loginEl = document.getElementById('ag-state-login');
    const deniedEl = document.getElementById('ag-state-denied');
    if (loadingEl) loadingEl.style.display = mode === 'loading' ? 'block' : 'none';
    if (loginEl) loginEl.style.display = mode === 'login' ? 'block' : 'none';
    if (deniedEl) deniedEl.style.display = mode === 'denied' ? 'block' : 'none';

    if (mode === 'denied' && opts) {
      const badgeEl = document.getElementById('ag-denied-badge');
      const titleEl = document.getElementById('ag-denied-title');
      const emailEl = document.getElementById('ag-denied-email');
      const msgEl = document.getElementById('ag-denied-msg');
      if (badgeEl) badgeEl.textContent = opts.badge || 'Permission Required';
      if (titleEl) titleEl.textContent = opts.title || 'Access Not Active';
      if (emailEl) emailEl.textContent = opts.email || '';
      if (msgEl) msgEl.textContent = opts.message || 'Your Gmail account does not have active access.';
    }
  }

  async function verifyUserAccessGate() {
    if (!currentUser || !currentUser.email) {
      currentAccessInfo = null;
      setAccessGateState('login');
      renderNavAuthState();
      return false;
    }

    const email = String(currentUser.email).trim().toLowerCase();
    if (isAdminEmail(email)) {
      currentAccessInfo = { isAdmin: true, email };
      setAccessGateState('granted');
      renderNavAuthState();
      return true;
    }

    setAccessGateState('loading');
    const sp = getSupabaseClient();
    if (!sp) {
      currentAccessInfo = null;
      setAccessGateState('denied', {
        badge: 'Connection Error',
        title: 'Unable to Verify Access',
        email: email,
        message: 'Could not reach the authentication server. Please refresh and try again.'
      });
      return false;
    }

    try {
      const { data, error } = await sp
        .from('user_access')
        .select('email, expires_at, is_active')
        .ilike('email', email)
        .maybeSingle();

      if (error) throw error;

      if (!data) {
        currentAccessInfo = null;
        setAccessGateState('denied', {
          badge: 'Permission Required',
          title: 'Account Not Permitted',
          email: email,
          message: 'This Gmail account does not have permission yet. Ask the admin to add your Gmail for access.'
        });
        renderNavAuthState();
        return false;
      }

      if (data.is_active === false) {
        currentAccessInfo = null;
        setAccessGateState('denied', {
          badge: 'Access Paused',
          title: 'Access Temporarily Paused',
          email: email,
          message: 'Your access has been paused by the admin. Please contact the admin to reactivate it.'
        });
        renderNavAuthState();
        return false;
      }

      const expMs = new Date(data.expires_at).getTime();
      const nowMs = Date.now();
      if (!expMs || expMs <= nowMs) {
        currentAccessInfo = null;
        const expDateStr = expMs ? new Date(expMs).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
        setAccessGateState('denied', {
          badge: 'Access Expired',
          title: 'Your Access Period Ended',
          email: email,
          message: (expDateStr ? 'Your permission expired on ' + expDateStr + '. ' : '') + 'Contact the admin to extend your Gmail access.'
        });
        renderNavAuthState();
        return false;
      }

      const daysLeft = Math.max(1, Math.ceil((expMs - nowMs) / 86400000));
      currentAccessInfo = { isAdmin: false, email, expiresAt: data.expires_at, daysLeft };
      setAccessGateState('granted');
      renderNavAuthState();
      // Best-effort last login timestamp update (if column/policy exists)
      sp.from('user_access').update({ last_login_at: new Date().toISOString() }).ilike('email', email).then(function () { }, function () { });
      return true;
    } catch (err) {
      console.warn('Access verification error:', err.message);
      currentAccessInfo = null;
      setAccessGateState('denied', {
        badge: 'Verification Error',
        title: 'Could Not Verify Permission',
        email: email,
        message: 'Unable to check your access status right now. Please click Check Again.'
      });
      return false;
    }
  }

  function showAdminStatus(msg, isError) {
    const el = document.getElementById('adm-status');
    if (!el) return;
    el.textContent = msg;
    el.className = 'adm-status ' + (isError ? 'err' : 'ok');
    el.style.display = 'block';
  }

  function openAdminAccessModal() {
    if (!currentUser || !isAdminEmail(currentUser.email)) return;
    const modal = document.getElementById('admin-access-modal');
    if (!modal) return;
    const statusEl = document.getElementById('adm-status');
    if (statusEl) statusEl.style.display = 'none';
    modal.style.display = 'flex';
    modal.classList.add('active');
    loadAdminAccessList();
  }

  function closeAdminAccessModal() {
    const modal = document.getElementById('admin-access-modal');
    if (!modal) return;
    modal.style.display = 'none';
    modal.classList.remove('active');
  }

  let pendingAdminConfirmFn = null;

  function closeAdminConfirmModal() {
    const el = document.getElementById('adm-confirm-modal');
    if (el) el.remove();
    pendingAdminConfirmFn = null;
  }

  function showAdminConfirmModal(opts) {
    closeAdminConfirmModal();
    pendingAdminConfirmFn = opts.onConfirm || null;
    const overlay = document.createElement('div');
    overlay.id = 'adm-confirm-modal';
    overlay.className = 'att-modal-overlay';
    overlay.style.zIndex = '10900';
    overlay.onclick = function (e) {
      if (e.target === overlay) closeAdminConfirmModal();
    };
    overlay.innerHTML =
      '<div class="att-modal-card' + (opts.isDanger ? ' is-danger' : '') + '">' +
      '<span class="att-modal-kicker">' + escapeHtml(opts.kicker || 'Confirm Action') + '</span>' +
      '<h3>' + escapeHtml(opts.title || 'Are you sure?') + '</h3>' +
      '<p>' + (opts.htmlMessage || '') + '</p>' +
      '<div class="att-modal-actions">' +
      '<button type="button" class="att-modal-btn exit" id="adm-cfm-exit">Exit</button>' +
      '<button type="button" class="att-modal-btn ' + (opts.isDanger ? 'remove' : 'create') + '" id="adm-cfm-ok">' + escapeHtml(opts.confirmLabel || 'Confirm') + '</button>' +
      '</div>' +
      '</div>';
    document.body.appendChild(overlay);
    const exitBtn = document.getElementById('adm-cfm-exit');
    const okBtn = document.getElementById('adm-cfm-ok');
    if (exitBtn) exitBtn.onclick = closeAdminConfirmModal;
    if (okBtn) {
      okBtn.onclick = function () {
        const fn = pendingAdminConfirmFn;
        closeAdminConfirmModal();
        if (typeof fn === 'function') fn();
      };
    }
  }

  async function grantUserAccess(event) {
    if (event) event.preventDefault();
    const sp = getSupabaseClient();
    if (!sp || !currentUser || !isAdminEmail(currentUser.email)) return;

    const emailInput = document.getElementById('adm-email');
    const daysInput = document.getElementById('adm-days');
    const noteInput = document.getElementById('adm-note');
    const submitBtn = document.getElementById('adm-submit-btn');

    const targetEmail = (emailInput ? emailInput.value : '').trim().toLowerCase();
    const days = parseInt(daysInput ? daysInput.value : '30', 10);
    const note = (noteInput ? noteInput.value : '').trim();

    if (!targetEmail || !targetEmail.includes('@')) {
      showAdminStatus('Please enter a valid Gmail address.', true);
      return;
    }
    if (!days || days < 1) {
      showAdminStatus('Please enter at least 1 day.', true);
      return;
    }

    showAdminConfirmModal({
      kicker: 'Gmail Access Permission',
      title: 'Grant Permission?',
      htmlMessage: 'Grant access to <strong>' + escapeHtml(targetEmail) + '</strong> for <strong>' + days + ' days</strong>?',
      confirmLabel: 'Grant Permission',
      isDanger: false,
      onConfirm: async function () {
        if (submitBtn) submitBtn.disabled = true;
        try {
          const expiresAt = new Date(Date.now() + days * 86400000).toISOString();
          const { error } = await sp.from('user_access').upsert({
            email: targetEmail,
            expires_at: expiresAt,
            is_active: true,
            note: note || null,
            updated_at: new Date().toISOString()
          }, { onConflict: 'email' });

          if (error) throw error;
          showAdminStatus('Granted ' + days + ' day(s) access to ' + targetEmail + '.', false);
          if (emailInput) emailInput.value = '';
          if (noteInput) noteInput.value = '';
          await loadAdminAccessList();
        } catch (err) {
          showAdminStatus('Error: ' + err.message, true);
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      }
    });
  }

  async function loadAdminAccessList() {
    const listEl = document.getElementById('adm-list');
    const sp = getSupabaseClient();
    if (!listEl || !sp) return;
    listEl.innerHTML = '<p class="adm-empty">Loading accounts&hellip;</p>';

    try {
      // Automatically delete expired accounts from database & list
      await sp.from('user_access').delete().lte('expires_at', new Date().toISOString());

      const { data, error } = await sp
        .from('user_access')
        .select('*')
        .order('updated_at', { ascending: false });

      if (error) throw error;
      if (!data || data.length === 0) {
        listEl.innerHTML = '<p class="adm-empty">No active permitted Gmail accounts.</p>';
        return;
      }

      const now = Date.now();
      listEl.innerHTML = data.map(function (row) {
        const expMs = new Date(row.expires_at).getTime();
        const expDate = new Date(expMs).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
        const active = row.is_active !== false && expMs > now;
        const daysLeft = active ? Math.max(1, Math.ceil((expMs - now) / 86400000)) : 0;
        const statusText = row.is_active === false
          ? '<span style="color:#be123c; font-weight:700;">Paused</span>'
          : '<span style="color:#2E7D32; font-weight:700;">Active (' + daysLeft + 'd left)</span>';
        const lastLoginStr = row.last_login_at
          ? ' &middot; Last login: ' + new Date(row.last_login_at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
          : '';
        const safeEmail = escapeHtml(row.email);
        const safeNote = row.note ? ' &middot; ' + escapeHtml(row.note) : '';
        return '<div class="adm-item">' +
          '<div>' +
          '<div class="adm-item-email">' + safeEmail + '</div>' +
          '<div class="adm-item-meta">' + statusText + ' &middot; Until ' + expDate + lastLoginStr + safeNote + '</div>' +
          '</div>' +
          '<div class="adm-item-actions">' +
          '<button type="button" class="adm-mini-btn" onclick="window.ieltsApp.extendUserAccessRow(\'' + safeEmail + '\', 7)">+7d</button>' +
          '<button type="button" class="adm-mini-btn" onclick="window.ieltsApp.extendUserAccessRow(\'' + safeEmail + '\', 30)">+30d</button>' +
          '<button type="button" class="adm-mini-btn" onclick="window.ieltsApp.toggleUserAccessRow(\'' + safeEmail + '\', ' + (row.is_active === false ? 'true' : 'false') + ')">' + (row.is_active === false ? 'Activate' : 'Pause') + '</button>' +
          '<button type="button" class="adm-mini-btn danger" onclick="window.ieltsApp.deleteUserAccessRow(\'' + safeEmail + '\')">Remove</button>' +
          '</div>' +
          '</div>';
      }).join('');
    } catch (err) {
      listEl.innerHTML = '<p class="adm-empty" style="color:#be123c;">Error loading list: ' + escapeHtml(err.message) + '</p>';
    }
  }

  async function extendUserAccessRow(email, extraDays) {
    const sp = getSupabaseClient();
    if (!sp || !currentUser || !isAdminEmail(currentUser.email)) return;
    try {
      const { data } = await sp.from('user_access').select('expires_at').eq('email', email).maybeSingle();
      const baseMs = Math.max(Date.now(), data && data.expires_at ? new Date(data.expires_at).getTime() : Date.now());
      const nextExp = new Date(baseMs + extraDays * 86400000).toISOString();
      const { error } = await sp.from('user_access').update({
        expires_at: nextExp,
        is_active: true,
        updated_at: new Date().toISOString()
      }).eq('email', email);
      if (error) throw error;
      showAdminStatus('Extended ' + email + ' by +' + extraDays + ' days.', false);
      await loadAdminAccessList();
    } catch (err) {
      showAdminStatus('Error: ' + err.message, true);
    }
  }

  async function toggleUserAccessRow(email, makeActive) {
    const sp = getSupabaseClient();
    if (!sp || !currentUser || !isAdminEmail(currentUser.email)) return;
    try {
      const { error } = await sp.from('user_access').update({
        is_active: !!makeActive,
        updated_at: new Date().toISOString()
      }).eq('email', email);
      if (error) throw error;
      showAdminStatus((makeActive ? 'Activated ' : 'Paused ') + email + '.', false);
      await loadAdminAccessList();
    } catch (err) {
      showAdminStatus('Error: ' + err.message, true);
    }
  }

  async function deleteUserAccessRow(email) {
    const sp = getSupabaseClient();
    if (!sp || !currentUser || !isAdminEmail(currentUser.email)) return;
    showAdminConfirmModal({
      kicker: 'Confirm Removal',
      title: 'Remove Gmail Permission?',
      htmlMessage: 'Are you sure you want to remove access for <strong>' + escapeHtml(email) + '</strong>?',
      confirmLabel: 'Remove',
      isDanger: true,
      onConfirm: async function () {
        try {
          const { error } = await sp.from('user_access').delete().eq('email', email);
          if (error) throw error;
          showAdminStatus('Removed ' + email + '.', false);
          await loadAdminAccessList();
        } catch (err) {
          showAdminStatus('Error: ' + err.message, true);
        }
      }
    });
  }

  async function initAuth() {
    setAccessGateState('loading');
    const sp = getSupabaseClient();
    if (!sp) {
      try {
        const saved = localStorage.getItem('ielts_cached_user');
        if (saved) {
          currentUser = JSON.parse(saved);
          renderNavAuthState();
        }
      } catch (e) { }
      await verifyUserAccessGate();
      return;
    }

    try {
      // 1. Check for password recovery or magic link tokens in hash
      const hash = window.location.hash || '';
      if (hash.includes('type=recovery') || hash.includes('type=magiclink')) {
        setTimeout(() => {
          openAuthModal('update_password');
        }, 400);
      }

      // 2. Get existing session
      const { data: { session }, error } = await sp.auth.getSession();
      if (session && session.user) {
        currentUser = session.user;
        localStorage.setItem('ielts_cached_user', JSON.stringify({
          id: currentUser.id,
          email: currentUser.email,
          user_metadata: currentUser.user_metadata
        }));
      } else {
        currentUser = null;
        localStorage.removeItem('ielts_cached_user');
      }
      await verifyUserAccessGate();

      // 3. Real-time auth state listener (OAuth redirects, logins, logouts, password recovery)
      sp.auth.onAuthStateChange(async (event, session) => {
        if (event === 'PASSWORD_RECOVERY') {
          openAuthModal('update_password');
          return;
        }

        if (session && session.user) {
          currentUser = session.user;
          localStorage.setItem('ielts_cached_user', JSON.stringify({
            id: currentUser.id,
            email: currentUser.email,
            user_metadata: currentUser.user_metadata
          }));
          // Only close the auth modal if it is actually open — NEVER kick user back to home on tab switch / minimize / TOKEN_REFRESHED
          const authModalEl = document.getElementById('auth-modal');
          if (authModalEl && authModalEl.classList.contains('active')) {
            closeAuthModal(false);
          }
        } else if (event === 'SIGNED_OUT') {
          currentUser = null;
          currentAccessInfo = null;
          localStorage.removeItem('ielts_cached_user');
        }
        await verifyUserAccessGate();
      });
    } catch (err) {
      console.warn('Auth init check:', err.message);
      await verifyUserAccessGate();
    }
  }

  function renderNavAuthState() {
    const slots = document.querySelectorAll('.nav-auth-slot');
    if (!slots || slots.length === 0) return;

    slots.forEach(slot => {
      if (currentUser) {
        const email = currentUser.email || 'Candidate';
        const meta = currentUser.user_metadata || {};
        const fullName = meta.full_name || meta.name || email.split('@')[0];
        const avatarUrl = meta.avatar_url || meta.picture || '';
        const initial = fullName.charAt(0).toUpperCase();
        const adminBtnHtml = isAdminEmail(email)
          ? '<button type="button" class="nav-admin-btn" onclick="window.ieltsApp.openAdminAccessModal()" title="Manage Gmail Access">Admin</button>'
          : (currentAccessInfo && currentAccessInfo.daysLeft
            ? `<span class="nav-days-pill" title="Remaining access">${currentAccessInfo.daysLeft}d left</span>`
            : '');

        slot.innerHTML = `
          <div class="nav-user-chip" title="${email}">
            ${avatarUrl
            ? `<img class="nav-user-avatar" src="${avatarUrl}" alt="${fullName}" referrerpolicy="no-referrer">`
            : `<span class="nav-user-initial">${initial}</span>`}
            <span class="nav-user-name">${fullName}</span>
            ${adminBtnHtml}
            <button type="button" class="nav-signout-btn" onclick="window.ieltsApp.signOut()" title="Sign Out">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            </button>
          </div>
        `;
      } else {
        slot.innerHTML = `
          <button type="button" class="nav-auth-btn" onclick="window.ieltsApp.openAuthModal('signin');">
            <svg class="nav-auth-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" width="16" height="16"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <span>Sign In</span>
          </button>
        `;
      }
    });
  }

  function openAuthModal(mode = 'signin') {
    currentAuthMode = mode;
    const modal = document.getElementById('auth-modal');
    if (!modal) return;
    updateAuthModalUI();
    clearAuthStatus();
    modal.classList.add('active');
    modal.style.setProperty('display', 'flex', 'important');
    document.body.style.overflow = 'hidden';
  }

  function closeAuthModal(goHome = false) {
    const modal = document.getElementById('auth-modal');
    if (modal) {
      modal.classList.remove('active');
      modal.style.setProperty('display', 'none', 'important');
      document.body.style.overflow = '';
      clearAuthStatus();
    }
    if (goHome) {
      showHomeView();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function switchAuthTab(mode) {
    currentAuthMode = mode;
    updateAuthModalUI();
    clearAuthStatus();
  }

  function toggleAuthMode() {
    if (currentAuthMode === 'signin') {
      switchAuthTab('signup');
    } else {
      switchAuthTab('signin');
    }
  }

  function updateAuthModalUI() {
    const isSignIn = currentAuthMode === 'signin';
    const isSignUp = currentAuthMode === 'signup';
    const isForgot = currentAuthMode === 'forgot';
    const isUpdatePw = currentAuthMode === 'update_password';

    const title = document.getElementById('auth-modal-title');
    const subtitle = document.getElementById('auth-modal-subtitle');
    const tabRow = document.getElementById('auth-tab-row');
    const tabSignIn = document.getElementById('auth-tab-signin');
    const tabSignUp = document.getElementById('auth-tab-signup');
    const googleBtn = document.getElementById('auth-google-btn');
    const divider = document.getElementById('auth-divider');
    const nameField = document.getElementById('auth-name-field');
    const emailField = document.getElementById('auth-email-field');
    const pwField = document.getElementById('auth-pw-field');
    const pwLabel = document.getElementById('auth-pw-label');
    const submitBtn = document.getElementById('auth-submit-btn');
    const togglePrompt = document.getElementById('auth-toggle-prompt');
    const toggleAction = document.getElementById('auth-toggle-action');
    const forgotLink = document.getElementById('auth-forgot-link');
    const optionsRow = document.getElementById('auth-options-row');

    // Section Visibilities (use !important so theme CSS cannot override)
    if (tabRow) tabRow.style.setProperty('display', isSignIn ? 'flex' : 'none', 'important');
    if (googleBtn) googleBtn.style.setProperty('display', isSignIn ? 'flex' : 'none', 'important');
    if (divider) divider.style.setProperty('display', isSignIn ? 'flex' : 'none', 'important');
    if (nameField) nameField.style.setProperty('display', isSignUp ? 'block' : 'none', 'important');
    if (emailField) emailField.style.setProperty('display', isUpdatePw ? 'none' : 'block', 'important');
    if (pwField) pwField.style.setProperty('display', isForgot ? 'none' : 'block', 'important');
    if (forgotLink) forgotLink.style.setProperty('display', isSignIn ? 'inline-block' : 'none', 'important');
    if (optionsRow) optionsRow.style.setProperty('display', isSignIn ? 'flex' : 'none', 'important');

    if (tabSignIn) tabSignIn.classList.toggle('active', isSignIn);
    if (tabSignUp) tabSignUp.classList.toggle('active', isSignUp);

    if (isSignIn) {
      if (title) title.textContent = 'Login';
      if (subtitle) subtitle.textContent = "Prepare & Practice with confidence";
      if (pwLabel) pwLabel.textContent = 'Password';
      if (submitBtn) submitBtn.innerHTML = '<span>Log In</span>';
      if (togglePrompt) togglePrompt.textContent = "Don't have an account?";
      if (toggleAction) {
        toggleAction.textContent = 'Create an account';
        toggleAction.onclick = () => switchAuthTab('signup');
      }
    } else if (isSignUp) {
      if (title) title.textContent = 'Create Account';
      if (subtitle) subtitle.textContent = 'Join IELTS Warrior to start your full Cambridge preparation.';
      if (pwLabel) pwLabel.textContent = 'Create Password';
      if (submitBtn) submitBtn.innerHTML = '<span>Create Account</span>';
      if (togglePrompt) togglePrompt.textContent = 'Already have an account?';
      if (toggleAction) {
        toggleAction.textContent = 'Log In';
        toggleAction.onclick = () => switchAuthTab('signin');
      }
    } else if (isForgot) {
      if (title) title.textContent = 'Reset Password';
      if (subtitle) subtitle.textContent = "Enter your registered email and we'll send you a password reset link.";
      if (submitBtn) submitBtn.innerHTML = '<span>Send Password Reset Link</span>';
      if (togglePrompt) togglePrompt.textContent = 'Remembered your password?';
      if (toggleAction) {
        toggleAction.textContent = 'Back to Log In';
        toggleAction.onclick = () => switchAuthTab('signin');
      }
    } else if (isUpdatePw) {
      if (title) title.textContent = 'Create New Password';
      if (subtitle) subtitle.textContent = 'Enter your new password below to secure your account.';
      if (pwLabel) pwLabel.textContent = 'New Password';
      if (submitBtn) submitBtn.innerHTML = '<span>Save New Password</span>';
      if (togglePrompt) togglePrompt.textContent = 'Need help?';
      if (toggleAction) {
        toggleAction.textContent = 'Back to Home';
        toggleAction.onclick = () => closeAuthModal();
      }
    }
  }

  function setAuthStatus(msg, type = 'error') {
    const el = document.getElementById('auth-status-msg');
    if (!el) return;
    el.textContent = msg;
    el.className = 'auth-status-msg ' + type;
    el.style.display = 'block';
  }

  function clearAuthStatus() {
    const el = document.getElementById('auth-status-msg');
    if (el) {
      el.textContent = '';
      el.style.display = 'none';
      el.className = 'auth-status-msg';
    }
  }

  function togglePasswordVisibility(inputId, btn) {
    const input = document.getElementById(inputId);
    if (!input) return;
    if (input.type === 'password') {
      input.type = 'text';
      btn.textContent = '🔒';
    } else {
      input.type = 'password';
      btn.textContent = '👁';
    }
  }

  async function signInWithGoogle() {
    clearAuthStatus();
    const sp = getSupabaseClient();
    if (!sp) {
      setAuthStatus('Authentication client is initializing. Please refresh and try again.', 'error');
      return;
    }

    try {
      setAuthStatus('Connecting to Google...', 'info');
      const { data, error } = await sp.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin + window.location.pathname
        }
      });
      if (error) {
        setAuthStatus(error.message, 'error');
        return;
      }
      // Guaranteed browser redirection to Google Consent
      if (data && data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      setAuthStatus(err.message || 'Failed to connect to Google.', 'error');
    }
  }

  async function handleAuthSubmit(e) {
    if (e && e.preventDefault) e.preventDefault();
    clearAuthStatus();

    const sp = getSupabaseClient();
    if (!sp) {
      setAuthStatus('Authentication client is initializing. Please refresh.', 'error');
      return;
    }

    const emailEl = document.getElementById('auth-input-email');
    const pwEl = document.getElementById('auth-input-password');
    const nameEl = document.getElementById('auth-input-name');

    const email = emailEl ? emailEl.value.trim() : '';
    const password = pwEl ? pwEl.value : '';
    const name = nameEl ? nameEl.value.trim() : '';

    const submitBtn = document.getElementById('auth-submit-btn');

    // Case 1: Forgot Password Mode
    if (currentAuthMode === 'forgot') {
      if (!email) {
        setAuthStatus('Please enter your email address.', 'error');
        if (emailEl) emailEl.focus();
        return;
      }
      if (submitBtn) { submitBtn.disabled = true; submitBtn.classList.add('loading'); }
      try {
        const { data, error } = await sp.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin + window.location.pathname
        });
        if (error) {
          setAuthStatus(error.message, 'error');
        } else {
          setAuthStatus('A password reset link has been sent to ' + email + '. Please check your inbox and spam folder.', 'success');
        }
      } catch (err) {
        setAuthStatus(err.message || 'Failed to send reset link.', 'error');
      } finally {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.classList.remove('loading'); }
      }
      return;
    }

    // Case 2: Update New Password Mode (from email recovery link)
    if (currentAuthMode === 'update_password') {
      if (!password || password.length < 6) {
        setAuthStatus('Please enter a new password (at least 6 characters).', 'error');
        if (pwEl) pwEl.focus();
        return;
      }
      if (submitBtn) { submitBtn.disabled = true; submitBtn.classList.add('loading'); }
      try {
        const { data, error } = await sp.auth.updateUser({ password: password });
        if (error) {
          setAuthStatus(error.message, 'error');
        } else {
          setAuthStatus('Password updated successfully! Welcome back.', 'success');
          setTimeout(() => {
            closeAuthModal();
            if (window.history && window.history.replaceState) {
              window.history.replaceState(null, '', window.location.pathname);
            }
          }, 1200);
        }
      } catch (err) {
        setAuthStatus(err.message || 'Failed to update password.', 'error');
      } finally {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.classList.remove('loading'); }
      }
      return;
    }

    // Case 3: Sign In or Sign Up Mode
    if (!email) {
      setAuthStatus('Please enter your email address.', 'error');
      if (emailEl) emailEl.focus();
      return;
    }
    if (!password) {
      setAuthStatus('Please enter your password.', 'error');
      if (pwEl) pwEl.focus();
      return;
    }
    if (password.length < 6) {
      setAuthStatus('Password must be at least 6 characters.', 'error');
      if (pwEl) pwEl.focus();
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add('loading');
    }

    try {
      if (currentAuthMode === 'signin') {
        const { data, error } = await sp.auth.signInWithPassword({
          email: email,
          password: password
        });

        if (error) {
          setAuthStatus(error.message || 'Invalid email or password.', 'error');
        } else if (data && data.user) {
          currentUser = data.user;
          localStorage.setItem('ielts_cached_user', JSON.stringify({
            id: currentUser.id,
            email: currentUser.email,
            user_metadata: currentUser.user_metadata
          }));
          renderNavAuthState();
          setAuthStatus('Signed in successfully! Welcome back.', 'success');
          setTimeout(() => {
            closeAuthModal();
          }, 800);
        }
      } else {
        // Sign Up Mode
        const { data, error } = await sp.auth.signUp({
          email: email,
          password: password,
          options: {
            emailRedirectTo: window.location.origin + window.location.pathname,
            data: {
              full_name: name || email.split('@')[0]
            }
          }
        });

        if (error) {
          setAuthStatus(error.message, 'error');
        } else if (data && data.user) {
          currentUser = data.user;
          localStorage.setItem('ielts_cached_user', JSON.stringify({
            id: currentUser.id,
            email: currentUser.email,
            user_metadata: currentUser.user_metadata
          }));
          renderNavAuthState();
          setAuthStatus('Account created and signed in successfully! Welcome to IELTS Warrior.', 'success');
          setTimeout(() => {
            closeAuthModal();
          }, 900);
        }
      }
    } catch (err) {
      setAuthStatus(err.message || 'Authentication error. Please try again.', 'error');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
      }
    }
  }

  async function signOut() {
    const sp = getSupabaseClient();
    try {
      if (sp) {
        await sp.auth.signOut();
      }
    } catch (e) {
      console.warn('Sign out note:', e.message);
    }
    currentUser = null;
    localStorage.removeItem('ielts_cached_user');
    renderNavAuthState();
  }

  function handleForgotPassword(e) {
    if (e && e.preventDefault) e.preventDefault();
    switchAuthTab('forgot');
  }

  /* ========================================================================
     IELTS ESSAY SKILL BUILDER (60 MODEL ESSAYS + SHEET READER)
     ======================================================================== */
  let currentEsbBand = 'all';
  let currentEsbNum = 1;
  let esbTimerSec = 0;
  let esbTimerInt = null;
  let esbFontSize = 17;
  let esbShowSignals = true;
  let esbDarkMode = false;

  function getCompletedEsbEssays() {
    try {
      return JSON.parse(localStorage.getItem('ielts_esb_completed_v1') || '[]');
    } catch (e) {
      return [];
    }
  }

  function saveCompletedEsbEssays(arr) {
    try {
      localStorage.setItem('ielts_esb_completed_v1', JSON.stringify(arr));
    } catch (e) { }
  }

  function escEsb(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function showEssaySkillBuilder() {
    stopTimer();
    hideAllViews();
    const v = document.getElementById('essay-skill-builder-view');
    if (v) v.classList.add('active-view');
    renderEssaySkillBuilderHub();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function filterEssaySkillBuilder(band) {
    currentEsbBand = band || 'all';
    document.querySelectorAll('#essay-skill-builder-view .esb-filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-esb-band') === currentEsbBand);
    });
    renderEssaySkillBuilderHub();
  }

  function toggleEssayGuide() {
    const origin = window.location.origin;
    const guideHtml = '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
      '<title>How to Use · IELTS Essay Skill Builder</title>' +
      '<style>*{box-sizing:border-box;}' +
      'body{margin:0;min-height:100vh;display:flex;flex-direction:column;background:#0a1f1b;color:#1A1A1A;font-family:Calibri,Carlito,"Segoe UI",Arial,sans-serif;font-size:17px;line-height:1.6;}' +
      '.guide-nav{position:sticky;top:0;z-index:100;background:#fff;border-bottom:1px solid #d6e3de;height:72px;display:flex;align-items:center;box-shadow:0 1px 3px rgba(0,0,0,.05);}' +
      '.guide-nav-wrap{max-width:1140px;width:100%;margin:0 auto;padding:0 24px;display:flex;align-items:center;justify-content:space-between;gap:16px;}' +
      '.guide-back{display:inline-flex;align-items:center;gap:6px;background:#fff;color:#0f172a;border:1px solid #d1d5db;border-radius:8px;padding:8px 18px;font-weight:700;font-size:0.9rem;cursor:pointer;text-decoration:none;}' +
      '.guide-back:hover{background:#f8fafc;border-color:#9ca3af;}' +
      '.guide-nav-title{font-weight:800;color:#0e332d;font-size:0.98rem;}' +
      '.sheet-wrap{flex:1;padding:28px 16px 48px;}' +
      '.sheet{max-width:860px;margin:0 auto;padding:36px 48px 56px;background:#fff;border-radius:6px;box-shadow:0 1px 3px rgba(0,0,0,.08);}' +
      '.eyebrow{margin:0;font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#2E7D32;}' +
      'h1{margin:4px 0 8px;font-size:30px;line-height:1.2;color:#1A1A1A;}' +
      'hr{border:0;border-top:2px solid #2E7D32;margin:0 0 22px;}' +
      'h2{margin:28px 0 8px;font-size:20px;color:#2E7D32;}' +
      'ol,ul{padding-left:22px;} li{margin-bottom:8px;}' +
      'table{width:100%;border-collapse:collapse;margin:14px 0 22px;font-size:15px;}' +
      'th{background:#2E7D32;color:#fff;text-align:left;padding:8px 12px;border:1px solid #2E7D32;}' +
      'td{padding:8px 12px;border:1px solid #DADADA;vertical-align:top;}' +
      'tbody tr:nth-child(even) td{background:#FAFAFA;}' +
      'td:first-child{font-weight:700;background:#E8F5E9;color:#1A1A1A;width:28%;}' +
      '.app-global-footer{margin-top:auto;background:#0a2722;color:#a9c7bd;font-size:1rem;font-weight:600;line-height:1.5;width:100%;border-top:1px solid rgba(255,255,255,.08);}' +
      '.app-global-footer .wrap{max-width:1140px;margin:0 auto;padding:28px 24px;min-height:88px;display:flex;gap:12px 28px;flex-wrap:wrap;align-items:center;justify-content:space-between;}' +
      '.app-global-footer a{color:#a9c7bd;text-decoration:none;} .app-global-footer a:hover{color:#fff;}' +
      '.footer-inline-logo{height:24px;width:auto;vertical-align:middle;}' +
      '@media(max-width:640px){.sheet-wrap{padding:0;}.sheet{padding:22px 16px 40px;border-radius:0;}}' +
      '</style></head><body id="top">' +
      '<header class="guide-nav"><div class="guide-nav-wrap">' +
      '<button type="button" class="guide-back" onclick="window.close()">&larr; Close Tab</button>' +
      '<span class="guide-nav-title">How to Use &middot; IELTS Essay Skill Builder</span>' +
      '<span style="width:100px;"></span>' +
      '</div></header>' +
      '<div class="sheet-wrap"><main class="sheet">' +
      '<p class="eyebrow">IELTS Writing Task 2 &middot; 60 Model Essays</p>' +
      '<h1>How to use the Essay Skill Builder</h1><hr>' +
      '<h2>How to use this book</h2><ol>' +
      '<li>Read the question and the essay once. Underline the sentence that answers the question.</li>' +
      '<li>Study the Sentence Growth ladders. Each line adds ONE thing to the line above. The new words are coloured and underlined. Say each line aloud.</li>' +
      '<li>Copy the whole essay by hand, slowly. Copying trains your hand and eye to see correct grammar and spelling.</li>' +
      '<li>Read the Grammar Focus and Common Mistakes. Ask: do I make this mistake in my own writing?</li>' +
      '<li>Cover the essay and write the five spelling words from memory. Check, and repeat any you missed tomorrow.</li>' +
      '<li>One essay a day. After 60 days, take a new question and write your own essay using the same ladders and phrases.</li>' +
      '</ol>' +
      '<h2>The sentence growth method</h2>' +
      '<p>A short, correct sentence is the seed. Grow it by adding one piece at a time. Always check the grammar after each addition.</p>' +
      '<table><thead><tr><th>Add this</th><th>What it does</th><th>Example</th></tr></thead><tbody>' +
      '<tr><td>+ who / where / when</td><td>Add details about the noun or the time.</td><td>Students learn. &rarr; Students who live far away learn at home.</td></tr>' +
      '<tr><td>+ reason (because, since)</td><td>Say why.</td><td>... learn at home because they save travel time.</td></tr>' +
      '<tr><td>+ contrast (although, but, however)</td><td>Show the other side.</td><td>Although it is cheap, it can feel lonely.</td></tr>' +
      '<tr><td>+ example (for example, such as)</td><td>Make the idea real.</td><td>For example, a student in a village can join a city class.</td></tr>' +
      '<tr><td>+ result (so, which means, as a result)</td><td>Show the effect.</td><td>... which means they have more time to study.</td></tr>' +
      '<tr><td>+ participle / relative clause</td><td>Join two ideas smoothly.</td><td>Parents, worried about safety, often limit phone time.</td></tr>' +
      '</tbody></table>' +
      '<h2>Essay structure used in every model</h2><ul>' +
      '<li><strong>Introduction:</strong> Paraphrase the question + give your answer or outline (2&ndash;3 sentences).</li>' +
      '<li><strong>Body paragraph 1:</strong> Main idea + explanation + example.</li>' +
      '<li><strong>Body paragraph 2:</strong> Second idea (or the other view) + explanation + example.</li>' +
      '<li><strong>Conclusion:</strong> Restate your opinion in new words. Add no new idea.</li>' +
      '</ul></main></div>' +
      '<footer class="app-global-footer"><div class="wrap">' +
      '<span><img src="' + origin + '/assets/images/ielts-warrior-logo.png?v=3" alt="IELTS Warrior" class="footer-inline-logo"> &nbsp;Authentic Cambridge Practice</span>' +
      '<span><a href="mailto:ieltswarriors71@gmail.com">ieltswarriors71@gmail.com</a> &nbsp; <a href="tel:+8801805997295">+880 1805997295</a></span>' +
      '<span>&copy; 2026 Abraham Rifat &nbsp;<a class="top" href="#top" onclick="window.scrollTo({top:0,behavior:\x27smooth\x27});return false;">&uarr; Top</a></span>' +
      '</div></footer></body></html>';

    const w = window.open('', '_blank');
    if (w) {
      w.document.open();
      w.document.write(guideHtml);
      w.document.close();
    }
  }

  function renderEssaySkillBuilderHub() {
    const data = window.ESSAY_SKILL_BUILDER_DATA || [];
    const grid = document.getElementById('esb-calendar-grid');
    const completed = getCompletedEsbEssays();

    // Update meter
    const pct = data.length ? Math.round((completed.length / data.length) * 100) : 0;
    const pctEl = document.getElementById('esb-progress-pct');
    const barEl = document.getElementById('esb-progress-bar');
    const txtEl = document.getElementById('esb-progress-text');
    if (pctEl) pctEl.textContent = pct + '%';
    if (barEl) barEl.style.width = pct + '%';
    if (txtEl) txtEl.textContent = completed.length + ' of ' + data.length + ' essays done';

    if (grid) {
      grid.innerHTML = data.map(e => {
        const isDone = completed.includes(e.num);
        const dim = currentEsbBand !== 'all' && e.band !== currentEsbBand ? 'style="opacity:0.28;"' : '';
        return '<button type="button" aria-pressed="' + (isDone ? 'true' : 'false') + '" title="Essay ' + e.num + ' · Band ' + e.band + ' · ' + escEsb(e.title) + '" ' + dim + ' onclick="window.ieltsApp.openEssayBuilderSheet(' + e.num + ')">' + e.num + '</button>';
      }).join('');
    }
  }

  function resumeNextEssayBuilder() {
    const data = window.ESSAY_SKILL_BUILDER_DATA || [];
    const completed = getCompletedEsbEssays();
    let nextNum = 1;
    for (let i = 1; i <= data.length; i++) {
      if (!completed.includes(i)) { nextNum = i; break; }
    }
    openEssayBuilderSheet(nextNum);
  }

  function toggleEssayBuilderDone(num) {
    const completed = getCompletedEsbEssays();
    const idx = completed.indexOf(num);
    if (idx === -1) completed.push(num);
    else completed.splice(idx, 1);
    saveCompletedEsbEssays(completed);
    updateEssayDetailNav(num);
  }

  function updateEssayDetailNav(num) {
    const data = window.ESSAY_SKILL_BUILDER_DATA || [];
    const e = data.find(item => item.num === num);
    const completed = getCompletedEsbEssays();
    const isDone = completed.includes(num);

    const titleEl = document.getElementById('esb-detail-nav-title');
    if (titleEl && e) titleEl.textContent = 'Essay ' + e.num + ' · Band ' + e.band + ' · ' + e.type;

    const prevBtn = document.getElementById('esb-prev-btn');
    const nextBtn = document.getElementById('esb-next-btn');
    const markBtn = document.getElementById('esb-mark-btn');

    if (prevBtn) {
      prevBtn.disabled = num <= 1;
      prevBtn.onclick = () => { if (num > 1) openEssayBuilderSheet(num - 1); };
    }
    if (nextBtn) {
      nextBtn.disabled = num >= data.length;
      nextBtn.onclick = () => { if (num < data.length) openEssayBuilderSheet(num + 1); };
    }
    if (markBtn) {
      markBtn.innerHTML = isDone ? '&#10003; Completed' : '&#10003; Mark Done';
      markBtn.style.background = isDone ? '#f0b429' : '#ffffff';
      markBtn.style.color = isDone ? '#13264a' : '#0f172a';
      markBtn.onclick = () => toggleEssayBuilderDone(num);
    }
  }

  function openEssayBuilderSheet(num) {
    const data = window.ESSAY_SKILL_BUILDER_DATA || [];
    const e = data.find(item => item.num === num);
    if (!e) return;
    currentEsbNum = num;

    stopTimer();
    hideAllViews();
    const v = document.getElementById('essay-builder-detail-view');
    if (v) v.classList.add('active-view');

    updateEssayDetailNav(num);

    const host = document.getElementById('esb-sheet-host');
    if (host) {
      host.className = 'esb-sheet-host ' + e.bandClass;
      const laddersHtml = e.ladders.map(ld =>
        '<table class="tbl ladder"><thead><tr><th>' + escEsb(ld.heading) + '</th><th>Sentence</th></tr></thead><tbody>' +
        ld.rows.map(r => '<tr><td>' + escEsb(r.label) + '</td><td>' + r.html + '</td></tr>').join('') +
        '</tbody></table>'
      ).join('');

      const grammarHtml = e.grammar.map(g =>
        '<tr><td>' + escEsb(g.point) + '</td><td>' + escEsb(g.fromEssay) + '</td><td>' + escEsb(g.tip) + '</td></tr>'
      ).join('');

      const mistakesHtml = e.mistakes.map(m =>
        '<tr><td>' + escEsb(m.wrong) + '</td><td>' + escEsb(m.correct) + '</td><td>' + escEsb(m.why) + '</td></tr>'
      ).join('');

      const spellingHtml = e.spelling.map(s =>
        '<tr><td>' + escEsb(s.word) + '</td><td>' + escEsb(s.trick) + '</td></tr>'
      ).join('');

      const phrasesHtml = e.phrases.map(p => '<li>' + escEsb(p) + '</li>').join('');

      host.innerHTML =
        '<main class="sheet">' +
        '<p class="running-head">IELTS Essay Skill Builder</p>' +
        '<header>' +
        '<p class="eyebrow">Essay ' + e.num + ' &nbsp;&middot;&nbsp; Band ' + escEsb(e.band) + ' &nbsp;&middot;&nbsp; ' + escEsb(e.type) + '</p>' +
        '<h1>' + escEsb(e.title) + '</h1>' +
        '<p class="words">' + e.words + ' words</p>' +
        '<hr class="rule">' +
        '</header>' +
        '<div class="esb-toolbar">' +
        '<button type="button" id="esb-tStart">Start timer</button>' +
        '<span class="esb-timer" id="esb-clock">0:00</span>' +
        '<button type="button" id="esb-tReset">Reset</button>' +
        '<span class="esb-spacer"></span>' +
        '<button type="button" id="esb-sig" class="on">Hide signal words</button>' +
        '<button type="button" id="esb-fsDown" title="Smaller text">A&minus;</button>' +
        '<button type="button" id="esb-fsUp" title="Bigger text">A+</button>' +
        '<button type="button" id="esb-theme">Dark / Light</button>' +
        '</div>' +
        '<section class="question">' +
        '<p class="label">Question</p>' +
        '<p>' + escEsb(e.question) + '</p>' +
        '</section>' +
        '<section class="essay">' +
        '<p class="part-label">Introduction</p><p class="text">' + escEsb(e.intro) + '</p>' +
        '<p class="part-label">Body paragraph 1</p><p class="text">' + escEsb(e.body1) + '</p>' +
        '<p class="part-label">Body paragraph 2</p><p class="text">' + escEsb(e.body2) + '</p>' +
        '<p class="part-label">Conclusion</p><p class="text">' + escEsb(e.conclusion) + '</p>' +
        '</section>' +
        '<section>' +
        '<h2>Sentence Growth: how one idea becomes a full sentence</h2>' +
        '<p class="hint">Each line keeps the line above and adds the coloured, underlined words.</p>' +
        laddersHtml +
        '</section>' +
        '<section><h2>Grammar Focus</h2><table class="tbl grammar"><thead><tr><th>Point</th><th>From the essay</th><th>Tip</th></tr></thead><tbody>' + grammarHtml + '</tbody></table></section>' +
        '<section><h2>Common Mistakes</h2><table class="tbl mistakes"><thead><tr><th>Wrong</th><th>Correct</th><th>Why</th></tr></thead><tbody>' + mistakesHtml + '</tbody></table></section>' +
        '<section><h2>Spelling Watch</h2><table class="tbl spelling"><thead><tr><th>Word</th><th>Memory trick</th></tr></thead><tbody>' + spellingHtml + '</tbody></table></section>' +
        '<section><h2>Reusable Phrases</h2><ul class="phrases">' + phrasesHtml + '</ul></section>' +
        '</main>';
    }
    // Reset/init toolbar state on essay open
    if (esbTimerInt) { clearInterval(esbTimerInt); esbTimerInt = null; }
    esbTimerSec = 0;
    const tStartBtn = document.getElementById('esb-tStart');
    const tResetBtn = document.getElementById('esb-tReset');
    const clockEl = document.getElementById('esb-clock');
    const sigBtn = document.getElementById('esb-sig');
    const fsDownBtn = document.getElementById('esb-fsDown');
    const fsUpBtn = document.getElementById('esb-fsUp');
    const themeBtn = document.getElementById('esb-theme');
    const sheetEl = host ? host.querySelector('.sheet') : null;

    function fmtEsbTime(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return m + ':' + (s < 10 ? '0' : '') + s;
    }

    if (host) {
      host.classList.toggle('esb-hide-signals', !esbShowSignals);
      host.classList.toggle('esb-dark', esbDarkMode);
    }
    if (sheetEl) sheetEl.style.fontSize = esbFontSize + 'px';
    if (sigBtn) {
      sigBtn.classList.toggle('on', esbShowSignals);
      sigBtn.textContent = esbShowSignals ? 'Hide signal words' : 'Show signal words';
    }

    if (tStartBtn && clockEl) {
      tStartBtn.onclick = () => {
        if (esbTimerInt) {
          clearInterval(esbTimerInt);
          esbTimerInt = null;
          tStartBtn.textContent = 'Start timer';
        } else {
          tStartBtn.textContent = 'Pause';
          esbTimerInt = setInterval(() => {
            esbTimerSec++;
            clockEl.textContent = fmtEsbTime(esbTimerSec);
          }, 1000);
        }
      };
    }
    if (tResetBtn && clockEl && tStartBtn) {
      tResetBtn.onclick = () => {
        if (esbTimerInt) { clearInterval(esbTimerInt); esbTimerInt = null; }
        esbTimerSec = 0;
        clockEl.textContent = '0:00';
        tStartBtn.textContent = 'Start timer';
      };
    }
    if (sigBtn && host) {
      sigBtn.onclick = () => {
        esbShowSignals = !esbShowSignals;
        host.classList.toggle('esb-hide-signals', !esbShowSignals);
        sigBtn.classList.toggle('on', esbShowSignals);
        sigBtn.textContent = esbShowSignals ? 'Hide signal words' : 'Show signal words';
      };
    }
    if (fsDownBtn && sheetEl) {
      fsDownBtn.onclick = () => {
        esbFontSize = Math.max(14, esbFontSize - 1);
        sheetEl.style.fontSize = esbFontSize + 'px';
      };
    }
    if (fsUpBtn && sheetEl) {
      fsUpBtn.onclick = () => {
        esbFontSize = Math.min(24, esbFontSize + 1);
        sheetEl.style.fontSize = esbFontSize + 'px';
      };
    }
    if (themeBtn && host) {
      themeBtn.onclick = () => {
        esbDarkMode = !esbDarkMode;
        host.classList.toggle('esb-dark', esbDarkMode);
      };
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }


  /* ========================================================================
     LINKING WORDS FOR IELTS WRITING (10-CHAPTER HUB & DETAIL READER)
     ======================================================================== */
  let currentLwChapterNum = 1;
  let lwFontSize = 16.5;
  let lwDarkMode = false;
  let lwRefMode = 'chapters';
  let lwTimerSec = 0;
  let lwTimerInt = null;

  function fmtLwTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function getCompletedLwChapters() {
    try {
      return JSON.parse(localStorage.getItem('ielts_lw_completed_v1') || '[]');
    } catch (e) {
      return [];
    }
  }

  function saveCompletedLwChapters(arr) {
    try {
      localStorage.setItem('ielts_lw_completed_v1', JSON.stringify(arr));
    } catch (e) { }
  }

  function showLinkingWordsView() {
    stopTimer();
    hideAllViews();
    const v = document.getElementById('linking-words-view');
    if (v) v.classList.add('active-view');
    lwRefMode = 'chapters';
    renderLinkingWordsHub();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function getCompletedSfFormulas() {
    try { return JSON.parse(localStorage.getItem('ielts_sf_completed_v1') || '[]'); } catch (e) { return []; }
  }
  function saveCompletedSfFormulas(arr) {
    try { localStorage.setItem('ielts_sf_completed_v1', JSON.stringify(arr)); } catch (e) { }
  }

  function renderSentenceFormulasGrid() {
    const grid = document.getElementById('lw-calendar-grid');
    if (!grid || typeof SENTENCE_FORMULAS_DATA === 'undefined') return;
    const completed = getCompletedSfFormulas();
    const formulas = SENTENCE_FORMULAS_DATA || [];
    const total = formulas.length || 10;
    const doneCount = completed.length;
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

    const pctEl = document.getElementById('lw-progress-pct');
    const barEl = document.getElementById('lw-progress-bar');
    const txtEl = document.getElementById('lw-progress-text');
    const descEl = document.querySelector('#linking-words-view .esb-meter-desc');
    const titleEl = document.querySelector('#linking-words-view .plan .head h2');
    const ctaSpan = document.querySelector('#linking-words-view .roadmap-nav-start-btn span');
    if (pctEl) pctEl.textContent = pct + '%';
    if (barEl) barEl.style.width = pct + '%';
    if (txtEl) txtEl.textContent = doneCount + ' of ' + total + ' formulas done';
    if (titleEl) titleEl.textContent = '10 Sentence Formulas for IELTS Writing (Band 7.5–8)';
    if (descEl) descEl.textContent = 'Long, correct sentences for Band 7.5 to 8. Every formula includes its structure, A1–A2 meaning, how to use it, 10 examples, and 10 put-the-pieces-in-order practice items with answer key.';
    if (ctaSpan) ctaSpan.innerHTML = 'Next Formula &rarr;';

    grid.innerHTML = formulas.map(function (f) {
      const isDone = completed.includes(f.num);
      return '<button type="button" aria-pressed="' + (isDone ? 'true' : 'false') + '" title="Formula ' + f.num + ': ' + escEsb(f.title) + '" onclick="window.ieltsApp.openSentenceFormula(' + f.num + ')">' +
        '<span class="lw-num">' + f.num + '</span>' +
        '<span class="lw-lbl">' + escEsb(f.title) + '</span>' +
        '</button>';
    }).join('');
  }

  let writingNotesFontSize = 17;

  function showWritingNotesView() {
    stopTimer();
    hideAllViews();
    const v = document.getElementById('writing-notes-view');
    if (v) v.classList.add('active-view');
    document.body.style.overflow = '';

    const sections = window.LINKING_NOTES_PACK || [];
    const bodyEl = document.getElementById('wn-sheet-body');
    if (bodyEl) {
      bodyEl.innerHTML = sections.map(function (s, idx) {
        const numStr = (idx + 1 < 10 ? '0' : '') + (idx + 1);
        return '<section class="wn-sec" id="wn-sec-' + s.id + '">' +
          '<h2 class="wn-sec-title"><span class="wn-sec-num">' + numStr + '</span>' + escapeHtml(s.title) + '</h2>' +
          '<div class="wn-sec-content">' + s.html + '</div>' +
          '</section>';
      }).join('');
      bodyEl.style.fontSize = writingNotesFontSize + 'px';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function backFromWritingNotes() {
    viewHistoryStack.length = 0;
    showLinkingWordsView();
  }

  function scrollToWritingNoteSec(id, btn) {
    document.querySelectorAll('#wn-nav-pills .wn-pill-btn').forEach(function (b) {
      b.classList.toggle('active', b === btn);
    });
    const el = document.getElementById('wn-sec-' + id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function adjustWritingNotesFont(delta) {
    writingNotesFontSize = Math.min(24, Math.max(14, writingNotesFontSize + (delta || 0)));
    const bodyEl = document.getElementById('wn-sheet-body');
    if (bodyEl) bodyEl.style.fontSize = writingNotesFontSize + 'px';
  }

  let lwRefFontSize = 17;

  function adjustLwRefFont(bodyId, delta) {
    lwRefFontSize = Math.min(24, Math.max(13, lwRefFontSize + (delta || 0)));
    const el = document.getElementById(bodyId);
    if (el) el.style.fontSize = lwRefFontSize + 'px';
  }

  function showLwTrapsView() {
    stopTimer();
    hideAllViews();
    const v = document.getElementById('lw-traps-view');
    if (v) v.classList.add('active-view');
    document.body.style.overflow = '';
    const bodyEl = document.getElementById('lw-traps-body');
    if (bodyEl && typeof LINKING_WORDS_DATA !== 'undefined') {
      const traps = LINKING_WORDS_DATA.traps || [];
      bodyEl.innerHTML = traps.map(function (t, idx) {
        const num = (idx + 1 < 10 ? '0' : '') + (idx + 1);
        return '<div class="lw-trap-item">' +
          '<span class="lw-trap-num">TRAP ' + num + '</span>' +
          '<div class="lw-trap-bad">&#10007; <s>' + escEsb(t.bad) + '</s></div>' +
          '<div class="lw-trap-good">&#10003; ' + escEsb(t.good) + '</div>' +
          '</div>';
      }).join('');
      bodyEl.style.fontSize = lwRefFontSize + 'px';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showLwSheetView() {
    stopTimer();
    hideAllViews();
    const v = document.getElementById('lw-sheet-view');
    if (v) v.classList.add('active-view');
    document.body.style.overflow = '';
    const bodyEl = document.getElementById('lw-sheet-body');
    if (bodyEl && typeof LINKING_WORDS_DATA !== 'undefined') {
      const rowsHtml = (LINKING_WORDS_DATA.cheatSheet || []).map(function (r) {
        return '<tr><td>' + escEsb(r.job) + '</td><td>' + escEsb(r.newSentence) + '</td><td>' + escEsb(r.insideSentence) + '</td><td>' + escEsb(r.nounOrIng) + '</td></tr>';
      }).join('');
      bodyEl.innerHTML = '<table class="lw-page-table"><thead><tr><th>Job</th><th>New sentence + comma</th><th>Inside a sentence</th><th>Noun phrase or -ing</th></tr></thead><tbody>' + rowsHtml + '</tbody></table>';
      bodyEl.style.fontSize = lwRefFontSize + 'px';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function toggleLinkingWordsRef(mode) {
    if (mode === 'notes') {
      showWritingNotesView();
      return;
    }
    if (mode === 'traps') {
      showLwTrapsView();
      return;
    }
    if (mode === 'sheet') {
      showLwSheetView();
      return;
    }
    lwRefMode = mode || 'chapters';
    document.querySelectorAll('#linking-words-view .lw-nav-btn').forEach(function (b) {
      b.classList.toggle('active', b.id === 'lw-nav-' + lwRefMode);
    });
    const gridEl = document.getElementById('lw-hub-grid');
    const panelEl = document.getElementById('lw-ref-panel');
    if (!panelEl || typeof LINKING_WORDS_DATA === 'undefined') return;

    if (lwRefMode === 'chapters') {
      if (gridEl) gridEl.style.display = '';
      panelEl.style.display = 'none';
      const titleEl = document.querySelector('#linking-words-view .plan .head h2');
      const descEl = document.querySelector('#linking-words-view .esb-meter-desc');
      const ctaSpan = document.querySelector('#linking-words-view .roadmap-nav-start-btn span');
      if (titleEl) titleEl.textContent = 'Linking Words for IELTS Writing';
      if (descEl) descEl.textContent = 'Ten focused chapters covering adding, comparing, contrast, concession, clarifying, cause, result, examples, order and conclusions. Every chapter includes rules, easy & long examples, common mistakes, a 2-question check and a practice bank.';
      if (ctaSpan) ctaSpan.innerHTML = 'Next Chapter &rarr;';
      renderLinkingWordsChaptersOnly();
      return;
    }

    if (lwRefMode === 'formulas') {
      if (gridEl) gridEl.style.display = '';
      panelEl.style.display = 'none';
      renderSentenceFormulasGrid();
      return;
    }

    if (gridEl) gridEl.style.display = 'none';
    panelEl.style.display = 'block';

    if (lwRefMode === 'traps') {
      const trapsHtml = (LINKING_WORDS_DATA.traps || []).map(function (t) {
        return '<div class="lw-mist"><div class="bad"><s>' + escEsb(t.bad) + '</s></div><div class="good">' + escEsb(t.good) + '</div></div>';
      }).join('');
      panelEl.innerHTML = '<h3>Four traps that cost marks</h3><p class="lw-ref-sub">A comma cannot join two full sentences, and one connecting word per idea is enough.</p>' + trapsHtml;
    } else if (lwRefMode === 'sheet') {
      const rowsHtml = (LINKING_WORDS_DATA.cheatSheet || []).map(function (r) {
        return '<tr><td>' + escEsb(r.job) + '</td><td>' + escEsb(r.newSentence) + '</td><td>' + escEsb(r.insideSentence) + '</td><td>' + escEsb(r.nounOrIng) + '</td></tr>';
      }).join('');
      panelEl.innerHTML = '<h3>Linking Words Cheat Sheet</h3><p class="lw-ref-sub">Quick reference by job and punctuation position.</p><div style="overflow-x:auto;"><table class="lw-sheet-tbl"><thead><tr><th>Job</th><th>New sentence + comma</th><th>Inside a sentence</th><th>Noun phrase or -ing</th></tr></thead><tbody>' + rowsHtml + '</tbody></table></div>';
    } else if (lwRefMode === 'notes') {
      const titleEl = document.querySelector('#linking-words-view .plan .head h2');
      if (titleEl) titleEl.textContent = 'IELTS Writing Notes: Linking Words';
      const sections = window.LINKING_NOTES_PACK || [];
      const navHtml = sections.map(function (s) {
        return '<button type="button" class="notes-jump-pill" onclick="const el=document.getElementById(\'ln-' + s.id + '\'); if(el) el.scrollIntoView({behavior:\'smooth\',block:\'start\'});">' + escapeHtml(s.title) + '</button>';
      }).join('');
      const secsHtml = sections.map(function (s) {
        return '<section class="notes-card-sec lw-notes-sec" id="ln-' + s.id + '"><h4>' + escapeHtml(s.title) + '</h4>' + s.html + '</section>';
      }).join('');
      panelEl.innerHTML =
        '<h3>IELTS Writing Notes: Linking Words</h3>' +
        '<p class="lw-ref-sub">Essential rules, contrast, concession, conclusions, punctuation &amp; 7 common mistakes.</p>' +
        '<div class="notes-jump-row" style="margin-bottom:16px;">' + navHtml + '</div>' +
        '<div class="lw-notes-stack">' + secsHtml + '</div>';
    }
  }

  function renderLinkingWordsChaptersOnly() {
    const grid = document.getElementById('lw-calendar-grid');
    if (!grid || typeof LINKING_WORDS_DATA === 'undefined') return;
    const completed = getCompletedLwChapters();
    const chapters = LINKING_WORDS_DATA.chapters || [];
    const total = chapters.length || 10;
    const doneCount = completed.length;
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

    const pctEl = document.getElementById('lw-progress-pct');
    const barEl = document.getElementById('lw-progress-bar');
    const txtEl = document.getElementById('lw-progress-text');
    if (pctEl) pctEl.textContent = pct + '%';
    if (barEl) barEl.style.width = pct + '%';
    if (txtEl) txtEl.textContent = doneCount + ' of ' + total + ' chapters done';

    grid.innerHTML = chapters.map(function (c) {
      const isDone = completed.includes(c.num);
      return '<button type="button" aria-pressed="' + (isDone ? 'true' : 'false') + '" title="Chapter ' + c.num + ': ' + escEsb(c.title) + '" onclick="window.ieltsApp.openLinkingWordsChapter(' + c.num + ')">' +
        '<span class="lw-num">' + c.num + '</span>' +
        '<span class="lw-lbl">' + escEsb(c.title) + '</span>' +
        '</button>';
    }).join('');
  }

  function renderLinkingWordsHub() {
    toggleLinkingWordsRef(lwRefMode);
  }

  function resumeNextLinkingChapter() {
    if (lwRefMode === 'formulas') {
      const completed = getCompletedSfFormulas();
      for (let i = 1; i <= 10; i++) {
        if (!completed.includes(i)) { openSentenceFormula(i); return; }
      }
      openSentenceFormula(1);
      return;
    }
    const completed = getCompletedLwChapters();
    for (let i = 1; i <= 10; i++) {
      if (!completed.includes(i)) {
        openLinkingWordsChapter(i);
        return;
      }
    }
    openLinkingWordsChapter(1);
  }

  function toggleSentenceFormulaDone(num) {
    const completed = getCompletedSfFormulas();
    const idx = completed.indexOf(num);
    if (idx === -1) completed.push(num);
    else completed.splice(idx, 1);
    saveCompletedSfFormulas(completed);
    updateSfDetailNav(num);
    if (lwRefMode === 'formulas') renderSentenceFormulasGrid();
  }

  function updateSfDetailNav(num) {
    const f = (typeof SENTENCE_FORMULAS_DATA !== 'undefined' ? SENTENCE_FORMULAS_DATA : []).find(function (x) { return x.num === num; });
    const titleEl = document.getElementById('lw-detail-nav-title');
    if (titleEl) titleEl.textContent = 'Formula ' + num + (f ? ' · ' + f.title : '');
    const backSpan = document.querySelector('#linking-words-detail-view .roadmap-nav-left .roadmap-nav-back-btn span');
    if (backSpan) backSpan.innerHTML = '&larr; All 10 Formulas';
    const prevBtn = document.getElementById('lw-prev-btn');
    const nextBtn = document.getElementById('lw-next-btn');
    const markBtn = document.getElementById('lw-mark-btn');
    if (prevBtn) {
      prevBtn.disabled = num <= 1;
      prevBtn.onclick = function () { if (num > 1) openSentenceFormula(num - 1); };
    }
    if (nextBtn) {
      nextBtn.disabled = num >= 10;
      nextBtn.onclick = function () { if (num < 10) openSentenceFormula(num + 1); };
    }
    if (markBtn) {
      const done = getCompletedSfFormulas().includes(num);
      markBtn.innerHTML = done ? '&#10003; Completed' : '&#10003; Mark Done';
      markBtn.style.background = done ? '#0e332d' : '';
      markBtn.style.color = done ? '#ffffff' : '';
      markBtn.onclick = function () { toggleSentenceFormulaDone(num); };
    }
  }

  function openSentenceFormula(num) {
    if (typeof SENTENCE_FORMULAS_DATA === 'undefined') return;
    const f = SENTENCE_FORMULAS_DATA.find(function (x) { return x.num === num; });
    if (!f) return;
    lwRefMode = 'formulas';
    stopTimer();
    hideAllViews();
    const v = document.getElementById('linking-words-detail-view');
    if (v) v.classList.add('active-view');
    updateSfDetailNav(num);

    const host = document.getElementById('lw-sheet-host');
    if (!host) return;
    host.className = 'esb-sheet-host band-55' + (lwDarkMode ? ' esb-dark' : '');

    const structHtml = (f.structures || []).map(function (st) { return '<p>' + st + '</p>'; }).join('');
    const howHtml = (f.howToUse || []).map(function (h) { return '<li>' + escEsb(h) + '</li>'; }).join('');
    const exHtml = (f.examples || []).map(function (ex) { return '<li>' + ex + '</li>'; }).join('');
    const pracHtml = (f.practice || []).map(function (pr) {
      const chips = (pr.pieces || []).map(function (pc) {
        return '<button type="button" class="piece sf-piece" data-piece="' + escEsb(pc) + '">' + escEsb(pc) + '</button>';
      }).join('');
      return '<li>' +
        '<div class="pieces sf-pieces">' + chips + '</div>' +
        '<div class="sf-input-row">' +
        '<input type="text" class="sf-answer-input" placeholder="Click pieces or write the full sentence here...">' +
        '<button type="button" class="sf-clear-btn">Clear</button>' +
        '</div>' +
        '</li>';
    }).join('');
    const keyHtml = (f.practice || []).map(function (pr) {
      return '<li>' + pr.answer + '</li>';
    }).join('');

    host.innerHTML =
      '<main class="sheet sf-book" style="font-size:' + lwFontSize + 'px;">' +
      '<div class="esb-toolbar">' +
      '<button type="button" id="lw-tStart">Start timer</button>' +
      '<span class="esb-timer" id="lw-clock">' + fmtLwTime(lwTimerSec) + '</span>' +
      '<button type="button" id="lw-tReset">Reset</button>' +
      '<span class="esb-spacer"></span>' +
      '<button type="button" id="lw-fsDown" title="Smaller text">A&minus;</button>' +
      '<button type="button" id="lw-fsUp" title="Bigger text">A+</button>' +
      '<button type="button" id="lw-theme">Dark / Light</button>' +
      '</div>' +
      '<h1 class="sf-book-title">10 Sentence Formulas</h1>' +
      '<p class="sf-book-sub">for IELTS Writing Band 7.5 to 8</p>' +
      '<p class="sf-book-tag">Long, correct sentences. Structure, meaning, examples and practice.</p>' +
      '<details class="sf-how-book"><summary>How to use this book</summary><ol>' +
      '<li>Read the formula and the meaning. The explanation uses simple English (A1-A2).</li>' +
      '<li>Read the 10 examples. The <span class="r">red words</span> are the formula. Copy the shape, not the topic.</li>' +
      '<li>Do the practice. Put the pieces in the right order and write the full sentence on the line.</li>' +
      '<li>Check your answers in the <a href="#sf-answer-key">Answer key</a> at the bottom.</li>' +
      '<li>In your essay, use one or two formulas in each paragraph. Do not use all of them in one paragraph.</li>' +
      '</ol></details>' +
      '<section class="sf-formula-sec">' +
      '<h2>Formula ' + f.num + ': ' + escEsb(f.title) + '</h2>' +
      '<h3>Structure</h3>' +
      '<div class="sf-box">' + structHtml + '</div>' +
      '<h3>What does it mean? (A1-A2)</h3>' +
      '<p>' + escEsb(f.meaning) + '</p>' +
      '<h3>How to use it</h3>' +
      '<ol>' + howHtml + '</ol>' +
      '<h3>10 examples</h3>' +
      '<ol class="sf-ex-list">' + exHtml + '</ol>' +
      '<h3>Practice ' + f.num + ': put the pieces in order</h3>' +
      '<p class="sf-hint">Use the formula. Join the pieces to make one long sentence. Start with a capital letter and end with a full stop.</p>' +
      '<ol class="sf-prac-list">' + pracHtml + '</ol>' +
      '</section>' +
      '<section class="sf-key" id="sf-answer-key">' +
      '<h2>Answer key</h2>' +
      '<h3>Practice ' + f.num + '</h3>' +
      '<ol>' + keyHtml + '</ol>' +
      '</section>' +
      '</main>' +
      (attendanceState.modalAction ? (
        '<div class="att-modal-overlay" onclick="if(event.target===this) window.ieltsApp.closeAttendanceConfirmModal()">' +
        '<div class="att-modal-card' + (attendanceState.modalAction === 'remove' ? ' is-danger' : '') + '">' +
        '<span class="att-modal-kicker">' + (attendanceState.modalAction === 'remove' ? 'Confirm Removal' : 'New Attendance Register') + '</span>' +
        '<h3>' + (attendanceState.modalAction === 'remove' ? 'Remove Batch Form?' : 'Create New Batch Form?') + '</h3>' +
        '<p>' + (attendanceState.modalAction === 'remove'
          ? 'Are you sure you want to remove <strong>' + escapeHtml((batch.batchNumber || 'Batch') + ' — ' + (batch.batchName || 'IELTS')) + '</strong>? This action cannot be undone.'
          : 'Do you want to create a new 2-month (30 students) attendance form?') + '</p>' +
        '<div class="att-modal-actions">' +
        '<button type="button" class="att-modal-btn exit" onclick="window.ieltsApp.closeAttendanceConfirmModal()">Exit</button>' +
        '<button type="button" class="att-modal-btn ' + (attendanceState.modalAction === 'remove' ? 'remove' : 'create') + '" onclick="window.ieltsApp.confirmAttendanceModalAction()">' +
        (attendanceState.modalAction === 'remove' ? 'Remove' : 'Create') +
        '</button>' +
        '</div>' +
        '</div>' +
        '</div>'
      ) : '');

    host.querySelectorAll('.sf-piece').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const li = btn.closest('li');
        const input = li ? li.querySelector('.sf-answer-input') : null;
        if (!input) return;
        const val = btn.getAttribute('data-piece') || '';
        input.value = input.value ? (input.value.trim() + ' ' + val) : (val.charAt(0).toUpperCase() + val.slice(1));
        btn.classList.add('used');
      });
    });

    host.querySelectorAll('.sf-clear-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const li = btn.closest('li');
        if (!li) return;
        const input = li.querySelector('.sf-answer-input');
        if (input) input.value = '';
        li.querySelectorAll('.sf-piece.used').forEach(function (p) { p.classList.remove('used'); });
      });
    });

    const sheetEl = host.querySelector('.sheet');
    const tStartBtn = host.querySelector('#lw-tStart');
    const tClock = host.querySelector('#lw-clock');
    const tResetBtn = host.querySelector('#lw-tReset');
    if (lwTimerInt) { clearInterval(lwTimerInt); lwTimerInt = null; }
    if (tStartBtn && tClock) {
      tStartBtn.onclick = function () {
        if (lwTimerInt) {
          clearInterval(lwTimerInt); lwTimerInt = null; tStartBtn.textContent = 'Start timer';
        } else {
          tStartBtn.textContent = 'Pause timer';
          lwTimerInt = setInterval(function () { lwTimerSec += 1; tClock.textContent = fmtLwTime(lwTimerSec); }, 1000);
        }
      };
    }
    if (tResetBtn && tClock) {
      tResetBtn.onclick = function () {
        if (lwTimerInt) { clearInterval(lwTimerInt); lwTimerInt = null; }
        lwTimerSec = 0; tClock.textContent = '0:00';
        if (tStartBtn) tStartBtn.textContent = 'Start timer';
      };
    }
    const fsDown = host.querySelector('#lw-fsDown');
    const fsUp = host.querySelector('#lw-fsUp');
    const themeBtn = host.querySelector('#lw-theme');
    if (fsDown) fsDown.onclick = function () { lwFontSize = Math.max(13, lwFontSize - 1.5); if (sheetEl) sheetEl.style.fontSize = lwFontSize + 'px'; };
    if (fsUp) fsUp.onclick = function () { lwFontSize = Math.min(22, lwFontSize + 1.5); if (sheetEl) sheetEl.style.fontSize = lwFontSize + 'px'; };
    if (themeBtn) themeBtn.onclick = function () { lwDarkMode = !lwDarkMode; host.classList.toggle('esb-dark', lwDarkMode); };

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function toggleLinkingWordsDone(num) {
    const completed = getCompletedLwChapters();
    const idx = completed.indexOf(num);
    if (idx === -1) completed.push(num);
    else completed.splice(idx, 1);
    saveCompletedLwChapters(completed);
    updateLwDetailNav(num);
    renderLinkingWordsHub();
  }

  function updateLwDetailNav(num) {
    const c = (typeof LINKING_WORDS_DATA !== 'undefined' && LINKING_WORDS_DATA.chapters || []).find(function (x) { return x.num === num; });
    const titleEl = document.getElementById('lw-detail-nav-title');
    if (titleEl) titleEl.textContent = 'Chapter ' + num + (c ? ' · ' + c.title : '');
    const backSpan = document.querySelector('#linking-words-detail-view .roadmap-nav-left .roadmap-nav-back-btn span');
    if (backSpan) backSpan.innerHTML = '&larr; All 10 Chapters';
    const prevBtn = document.getElementById('lw-prev-btn');
    const nextBtn = document.getElementById('lw-next-btn');
    const markBtn = document.getElementById('lw-mark-btn');
    if (prevBtn) {
      prevBtn.disabled = num <= 1;
      prevBtn.onclick = function () { if (num > 1) openLinkingWordsChapter(num - 1); };
    }
    if (nextBtn) {
      nextBtn.disabled = num >= 10;
      nextBtn.onclick = function () { if (num < 10) openLinkingWordsChapter(num + 1); };
    }
    if (markBtn) {
      const done = getCompletedLwChapters().includes(num);
      markBtn.innerHTML = done ? '&#10003; Completed' : '&#10003; Mark Done';
      markBtn.style.background = done ? '#0e332d' : '';
      markBtn.style.color = done ? '#ffffff' : '';
      markBtn.onclick = function () { toggleLinkingWordsDone(num); };
    }
  }

  function openLinkingWordsChapter(num) {
    if (typeof LINKING_WORDS_DATA === 'undefined') return;
    const c = (LINKING_WORDS_DATA.chapters || []).find(function (x) { return x.num === num; });
    if (!c) return;
    currentLwChapterNum = num;
    stopTimer();
    hideAllViews();
    const v = document.getElementById('linking-words-detail-view');
    if (v) v.classList.add('active-view');
    updateLwDetailNav(num);

    const host = document.getElementById('lw-sheet-host');
    if (!host) return;
    host.className = 'esb-sheet-host band-55' + (lwDarkMode ? ' esb-dark' : '');

    const rulesHtml = (c.rules || []).map(function (r) { return '<li>' + escEsb(r) + '</li>'; }).join('');
    const examplesHtml = (c.examples || []).map(function (ex) {
      return '<div class="lw-pair"><h4>' + escEsb(ex.linker) + '</h4><p><em>easy</em>' + escEsb(ex.easy) + '</p><p><em>long</em>' + escEsb(ex.long) + '</p></div>';
    }).join('');
    const quizHtml = (c.quiz || []).map(function (q, qIdx) {
      const opts = (q.options || []).map(function (o, oIdx) {
        return '<button type="button" class="lw-quiz-opt" data-q="' + qIdx + '" data-o="' + oIdx + '" data-ans="' + q.answerIdx + '">' + escEsb(o) + '</button>';
      }).join('');
      return '<div class="lw-quiz-card"><p style="margin:0;font-weight:600;">' + escEsb(q.prompt) + '</p><div class="lw-quiz-opts">' + opts + '</div></div>';
    }).join('');
    const expandHtml = ((c.bank && c.bank.expand) || []).map(function (x) {
      return '<div class="lw-bank-ex"><b>' + escEsb(x.short) + '</b><br>' + escEsb(x.expanded) + '</div>';
    }).join('');
    const problemsHtml = ((c.bank && c.bank.problems) || []).map(function (p) {
      return '<li>' + escEsb(p.prompt) + '<details><summary>Show Answer</summary><p>' + escEsb(p.answer) + '</p></details></li>';
    }).join('');

    host.innerHTML =
      '<main class="sheet" style="font-size:' + lwFontSize + 'px;">' +
      '<header style="border-bottom:2px solid #0e332d; padding-bottom:16px; margin-bottom:20px;">' +
      '<p style="margin:0 0 6px; font-size:0.8rem; font-weight:800; letter-spacing:0.12em; text-transform:uppercase; color:#8c1c2b;">Chapter ' + c.num + ' of 10</p>' +
      '<h1 style="margin:0 0 6px; font-size:2rem; font-weight:800; color:#0e332d;">' + escEsb(c.title) + '</h1>' +
      '<p style="margin:0; color:#475569;">' + escEsb(c.job) + '</p>' +
      '</header>' +
      '<div class="esb-toolbar">' +
      '<button type="button" id="lw-tStart">Start timer</button>' +
      '<span class="esb-timer" id="lw-clock">' + fmtLwTime(lwTimerSec) + '</span>' +
      '<button type="button" id="lw-tReset">Reset</button>' +
      '<span class="esb-spacer"></span>' +
      '<button type="button" id="lw-fsDown" title="Smaller text">A&minus;</button>' +
      '<button type="button" id="lw-fsUp" title="Bigger text">A+</button>' +
      '<button type="button" id="lw-theme">Dark / Light</button>' +
      '</div>' +
      '<section><h2>Rules</h2><ul class="lw-rules">' + rulesHtml + '</ul></section>' +
      '<section><h2>Linkers with examples</h2>' + examplesHtml + '</section>' +
      '<section><h2>Common mistake</h2><div class="lw-mist"><div class="bad"><s>' + escEsb(c.mistake.bad) + '</s></div><div class="good">' + escEsb(c.mistake.good) + '</div></div></section>' +
      '<section><h2>Check yourself</h2>' + quizHtml + '</section>' +
      '<section style="margin-top:28px;"><h2>Practice bank &mdash; Expand the sentence</h2>' + expandHtml + '<h3 style="margin-top:20px;">Practice problems</h3><ol class="lw-bank-list">' + problemsHtml + '</ol></section>' +
      '</main>';

    host.querySelectorAll('.lw-quiz-opt').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const card = btn.closest('.lw-quiz-card');
        if (!card) return;
        const ans = parseInt(btn.getAttribute('data-ans'), 10);
        const picked = parseInt(btn.getAttribute('data-o'), 10);
        const all = card.querySelectorAll('.lw-quiz-opt');
        all.forEach(function (b) { b.disabled = true; });
        if (picked === ans) {
          btn.classList.add('ok');
        } else {
          btn.classList.add('no');
          if (all[ans]) all[ans].classList.add('ok');
        }
      });
    });

    const sheetEl = host.querySelector('.sheet');
    const tStartBtn = host.querySelector('#lw-tStart');
    const tClock = host.querySelector('#lw-clock');
    const tResetBtn = host.querySelector('#lw-tReset');
    if (lwTimerInt) { clearInterval(lwTimerInt); lwTimerInt = null; }
    if (tStartBtn && tClock) {
      tStartBtn.onclick = function () {
        if (lwTimerInt) {
          clearInterval(lwTimerInt);
          lwTimerInt = null;
          tStartBtn.textContent = 'Start timer';
        } else {
          tStartBtn.textContent = 'Pause timer';
          lwTimerInt = setInterval(function () {
            lwTimerSec += 1;
            tClock.textContent = fmtLwTime(lwTimerSec);
          }, 1000);
        }
      };
    }
    if (tResetBtn && tClock) {
      tResetBtn.onclick = function () {
        if (lwTimerInt) { clearInterval(lwTimerInt); lwTimerInt = null; }
        lwTimerSec = 0;
        tClock.textContent = '0:00';
        if (tStartBtn) tStartBtn.textContent = 'Start timer';
      };
    }
    const fsDown = host.querySelector('#lw-fsDown');
    const fsUp = host.querySelector('#lw-fsUp');
    const themeBtn = host.querySelector('#lw-theme');
    if (fsDown) fsDown.onclick = function () {
      lwFontSize = Math.max(13, lwFontSize - 1.5);
      if (sheetEl) sheetEl.style.fontSize = lwFontSize + 'px';
    };
    if (fsUp) fsUp.onclick = function () {
      lwFontSize = Math.min(22, lwFontSize + 1.5);
      if (sheetEl) sheetEl.style.fontSize = lwFontSize + 'px';
    };
    if (themeBtn) themeBtn.onclick = function () {
      lwDarkMode = !lwDarkMode;
      host.classList.toggle('esb-dark', lwDarkMode);
    };

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }


  window.ieltsApp = {
    // Supabase Authentication
    verifyUserAccessGate,
    switchGateAuthMode,
    handleGateAuthSubmit,
    openAdminAccessModal,
    openAdminAttendanceView,
    switchAttendancePage,
    toggleAttendanceEditMode,
    saveAttendanceBatch,
    createNewAttendanceBatch,
    removeCurrentAttendanceBatch,
    openAttendanceConfirmModal,
    closeAttendanceConfirmModal,
    confirmAttendanceModalAction,
    selectAttendanceBatch,
    updateAttendanceMeta,
    updateAttendanceStudentName,
    cycleAttendanceCell,
    closeAdminAccessModal,
    grantUserAccess,
    loadAdminAccessList,
    extendUserAccessRow,
    toggleUserAccessRow,
    deleteUserAccessRow,
    openAuthModal,
    closeAuthModal,
    switchAuthTab,
    toggleAuthMode,
    togglePasswordVisibility,
    signInWithGoogle,
    handleAuthSubmit,
    signOut,
    handleForgotPassword,

    // Community Reach & Feedback
    initFeedbackSection,
    toggleCommentTicker,
    setFeedbackRating,
    handleCommentCharCount,
    submitFeedbackComment,

    navigateToHomeSection,
    openYouTubeResourcesModal,
    closeYouTubeResourcesModal,
    toggleMobileMenu,
    closeMobileMenu,
    // Cambridge Guide Reference Modal
    openCambridgeModal,
    closeCambridgeModal,

    // Navigation Views
    showHomeView,
    showIeltsPracticeView,
    showIeltsPractice,
    showPracticePortals,
    showRealTestHub,
    showRealReadingListView,
    showIeltsWarriorsReadingView: showRealReadingListView,
    showRealListeningListView,
    goBackFromRealListening,
    showExamView,
    showReaderView,
    showWritingView,
    showWritingPracticeView,
    showWritingProgressView,
    showListeningView,
    showShadowingView,
    showSpeakingRoutineView,
    filterSpeakingRoutineRange,
    toggleSpeakingGuide,
    openSpeakingDay,
    resumeNextSpeakingDay,
    toggleSpeakingDayDone,
    toggleSpeakingAnswer,
    toggleAllSpeakingAnswers,
    toggleSpeakingTimer,
    resetSpeakingTimer,
    changeSpeakingFontSize,
    toggleSpeakingSheetTheme,
    showPodcastView,
    showRoadmapView,
    showVocabularyView,
    handleVocabBack,
    showGrammarView,
    openGrammarProgramme,
    showStudyAbroadView,
    showDreamJourneyView,
    showReadingSelection,
    switchReadingMainMode,
    goBackOneStep,
    handleRealReadingBack,
    handleReadingBack,
    handleReadingFrameBack,
    openMoktadirReading,
    openCustomReadingMock,
    handleWritingPracticeBack,
    handleWritingNavBack,
    toggleReadingFrameFullscreen,
    showReadingSkillsSelection,
    showReadingSkills,

    // Home Mode & Filters
    switchHomeMode,
    filterReadingSkills,
    filterReadingSkillsCards,
    renderReadingSkillsCards,
    toggleReadingSkillsGuide,
    openReadingSkillByRef,
    markPassageComplete,
    toggleCurrentPassageDone,
    filterRoadmap,
    openRoadmapDayModal,
    closeRoadmapModal,
    toggleCurrentDayComplete,

    // Reading Exam & Reader Interactivity
    loadTest,
    switchPart,
    setActiveQuestion,
    handleAnswerChange,
    handleMultiChoiceChange,
    selectHeadingForPlacement,
    handleDropZoneClick,
    removePlacedHeading,
    locateEvidence,
    goToPrevQuestion,
    goToNextQuestion,
    applyHighlight,
    clearHighlight,
    clearAllWritingHighlights,
    copySelectedText,
    saveParaNote,
    togglePassageAudio,
    copyPassageText,
    showReaderToast,
    cycleFontSize,
    adjustExamFontSize,
    cycleTheme,
    submitTest,
    showScoreModal,
    retakeTest,
    startTestFromHome,
    openReadingPassage,
    requestReaderExit,
    requestEsbExit,
    cancelEsbExit,
    confirmEsbExit,
    requestWritingExit,
    cancelWritingExit,
    confirmWritingExit,
    requestWritingSessionExit,
    cancelWritingSessionExit,
    confirmWritingSessionExit,
    cancelReaderExit,
    confirmReaderExit,
    backFromReadingSkillsGuide,

    // Writing Module
    switchWritingTab,
    filterWritingTask2,
    renderWritingTask2,
    filterWritingTask1,
    renderWritingTask1,
    openWritingModal,
    adjustWritingModalFont,
    openTask1Lightbox,
    closeLightbox,
    closeWritingModal,
    loadWritingPromptIntoSim,
    sendPromptToWritingPractice,
    clearWritingSimulator,
    updateSimWordCount,
    enableSimModelEdit,
    saveSimModelText,
    restoreSimCustomModel,
    toggleSimTimer,

    // Shadowing & Podcasts
    filterShadowing,
    speakShadowingLine,
    toggleVoiceRecording,
    switchPodcastTab,
    filterMediaCards,
    checkMediaQuiz,

    // Listening Module
    switchListeningTab,
    renderListeningMocks,
    filterListeningDrills,
    renderListeningDrills,
    startListeningMock,
    startListeningDrill,
    switchListeningExamPart,
    toggleListeningAudio,
    seekListeningAudio,
    setListeningVolume,
    toggleListeningTimer,
    resetListeningTimer,
    recordListeningAnswer,
    scrollToListeningQ,
    toggleListeningFlag,
    submitListeningExam,

    // Vocabulary Topics Engine
    resumeNextVocabDay,
    filterVocabCategory,
    searchVocab,
    renderVocabTopicsHub,
    openVocabDayModal,
    closeVocabModal,
    toggleVocabDayComplete,
    markVocabIncomplete,
    markVocabComplete,
    navigateVocabModal,
    openVocabCheatSheet,
    closeVocabCheatSheet,
    toggleVocabNotesView,
    showVocabNotesView,
    backFromVocabNotes,
    showSpellingPracticeView,
    backFromSpellingPractice,
    filterVocabNotesCategory,
    resumeNextVocabNoteSlide,
    openVocabNoteSlide,
    closeVocabNoteModal,
    adjustVocabNoteFont,
    filterVocabNotes,
    scrollToVocabNotesSec,

    // Grammar Practice Lab Engine
    returnToGrammarTopics,
    renderGrammarTopicsHub,
    openGrammarTopic,
    toggleGrammarTopicComplete,
    toggleCurrentTopicComplete,
    switchGrammarTab,
    selectGrammarGapOption,
    submitCurrentTopicPractice,
    resetCurrentTopicPractice,
    showGrammarVideoResources,
    filterGrammarVideos,
    toggleGrammarClassWatched,
    handleGrammarBackNav,
    // Essay Skill Builder
    showEssaySkillBuilder,
    filterEssaySkillBuilder,
    toggleEssayGuide,
    resumeNextEssayBuilder,
    openEssayBuilderSheet,
    showLinkingWordsView,
    showWritingNotesView,
    showLwTrapsView,
    showLwSheetView,
    adjustLwRefFont,
    backFromWritingNotes,
    scrollToWritingNoteSec,
    adjustWritingNotesFont,
    toggleLinkingWordsRef,
    resumeNextLinkingChapter,
    openLinkingWordsChapter,
    toggleLinkingWordsDone,
    openSentenceFormula,
    toggleSentenceFormulaDone
  };

  // Initialize App on DOMContentLoaded
  document.addEventListener('DOMContentLoaded', init);
})();
