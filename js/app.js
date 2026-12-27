'use strict';

/* ==========================================================================
   1. 상수 정의 (Custom Thresholds & Config)
   ========================================================================== */
const GITHUB_API_URL = 'https://api.github.com/users/QWERQWER-qwer/repos';
const THEME_STORAGE_KEY = 'minjae-portfolio-theme';
const NAV_SCROLL_THRESHOLD = 60;
const SCROLL_TOP_THRESHOLD = 300;
const REVEAL_THRESHOLD = 0.2;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ==========================================================================
   2. 중앙 상태 객체 (Single Source of Truth)
      모든 주요 UI는 "이벤트 -> 상태(state) 변경 -> 렌더링(render)" 순서로 동작
   ========================================================================== */
const state = {
  theme: 'light', // 'light' | 'dark'
  isMenuOpen: false,
  isNavScrolled: false,
  isScrollTopVisible: false,
  projects: {
    status: 'idle', // 'idle' | 'loading' | 'success' | 'error' | 'empty'
    items: [],
    errorMessage: '',
    errorDetail: '',
  },
  form: {
    values: {
      name: '',
      email: '',
      message: '',
    },
    errors: {
      name: '',
      email: '',
      message: '',
    },
    touched: {
      name: false,
      email: false,
      message: false,
    },
    submitStatus: 'idle', // 'idle' | 'success' | 'error'
    submitMessage: '',
  },
};

/* ==========================================================================
   3. DOM 요소 선택 (querySelector & querySelectorAll)
   ========================================================================== */
const dom = {
  root: document.documentElement,
  body: document.body,
  header: document.querySelector('#site-header'),
  navMenu: document.querySelector('#nav-menu'),
  menuToggle: document.querySelector('#menu-toggle'),
  themeToggle: document.querySelector('#theme-toggle'),
  themeIcon: document.querySelector('#theme-icon'),
  scrollTopBtn: document.querySelector('#scroll-top-btn'),
  anchorLinks: document.querySelectorAll('a[href^="#"]'),
  revealElements: document.querySelectorAll('.reveal'),
  profileFrame: document.querySelector('#profile-frame'),
  profileImage: document.querySelector('#profile-image'),
  projectsStatus: document.querySelector('#projects-status'),
  projectsGrid: document.querySelector('#projects-grid'),
  contactForm: document.querySelector('#contact-form'),
  formStatus: document.querySelector('#form-status'),
  currentYear: document.querySelector('#current-year'),
  formFields: {
    name: document.querySelector('#contact-name'),
    email: document.querySelector('#contact-email'),
    message: document.querySelector('#contact-message'),
  },
  formErrors: {
    name: document.querySelector('#name-error'),
    email: document.querySelector('#email-error'),
    message: document.querySelector('#message-error'),
  },
};

/* ==========================================================================
   4. 유틸리티 함수 (HTML 이스케이프 & 날짜 포맷)
   ========================================================================== */
const escapeHtml = (rawText) => {
  const text = String(rawText ?? '');
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
};

const formatUpdatedDate = (isoDate) => {
  if (!isoDate) return '날짜 정보 없음';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '날짜 정보 없음';

  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
};

/* ==========================================================================
   5. 렌더링 함수 (State -> DOM)
   ========================================================================== */

// 5-1. 다크 모드 렌더링 (data-theme 속성 + dark-mode 클래스 동시 동기화)
const renderTheme = () => {
  const isDark = state.theme === 'dark';

  if (isDark) {
    dom.root.setAttribute('data-theme', 'dark');
  } else {
    dom.root.removeAttribute('data-theme');
  }

  dom.root.classList.toggle('dark-mode', isDark);
  dom.body.classList.toggle('dark-mode', isDark);

  dom.themeIcon.textContent = isDark ? '☀️' : '🌙';
  dom.themeToggle.setAttribute('aria-pressed', String(isDark));
  dom.themeToggle.setAttribute(
    'aria-label',
    isDark ? '라이트 모드로 전환' : '다크 모드로 전환'
  );
};

// 5-2. 모바일 햄버거 메뉴 렌더링
const renderMenu = () => {
  dom.navMenu.classList.toggle('active', state.isMenuOpen);
  dom.menuToggle.classList.toggle('active', state.isMenuOpen);
  dom.menuToggle.setAttribute('aria-expanded', String(state.isMenuOpen));
  dom.menuToggle.setAttribute(
    'aria-label',
    state.isMenuOpen ? '메뉴 닫기' : '메뉴 열기'
  );
};

// 5-3. 스크롤 연동 UI (네비게이션 배경 + 스크롤 탑 버튼) 렌더링
const renderScrollUI = () => {
  dom.header.classList.toggle('scrolled', state.isNavScrolled);
  dom.scrollTopBtn.classList.toggle('visible', state.isScrollTopVisible);
};

// 5-4. GitHub 프로젝트 4가지 상태(로딩/성공/에러/빈 상태) 렌더링
const createProjectCardMarkup = (repo) => {
  const {
    name,
    description,
    html_url: htmlUrl,
    homepage,
    language,
    stargazers_count: stars,
    forks_count: forks,
    updated_at: updatedAt,
  } = repo;

  const safeName = escapeHtml(name);
  const safeDescription = escapeHtml(
    description || '저장소 설명이 아직 작성되지 않았습니다.'
  );
  const safeLanguage = escapeHtml(language || 'Etc');
  const safeHtmlUrl = escapeHtml(htmlUrl);
  const formattedDate = escapeHtml(formatUpdatedDate(updatedAt));

  const trimmedHomepage = typeof homepage === 'string' ? homepage.trim() : '';
  const hasValidHomepage = /^https?:\/\//i.test(trimmedHomepage);
  const demoLinkMarkup = hasValidHomepage
    ? `<a href="${escapeHtml(trimmedHomepage)}" target="_blank" rel="noopener noreferrer" class="project-link">Live Demo</a>`
    : '';

  return `
    <article class="project-card reveal">
      <div class="project-card-body">
        <header class="project-card-top">
          <h3 class="project-name">${safeName}</h3>
          <span class="project-language">${safeLanguage}</span>
        </header>
        <p class="project-description">${safeDescription}</p>
      </div>
      <footer class="project-card-footer">
        <div class="project-meta">
          <span>★ ${stars}</span>
          <span>Fork ${forks}</span>
          <span>업데이트 ${formattedDate}</span>
        </div>
        <div class="project-links">
          <a href="${safeHtmlUrl}" target="_blank" rel="noopener noreferrer" class="project-link">GitHub 저장소</a>
          ${demoLinkMarkup}
        </div>
      </footer>
    </article>
  `;
};

const isDisplayableRepo = (repo) =>
  Boolean(repo && repo.name && repo.html_url) && !repo.archived && !repo.disabled;

const buildProjectCardsMarkup = (repos) =>
  repos.filter(isDisplayableRepo).map(createProjectCardMarkup).join('');

const renderProjects = () => {
  const { status, items, errorMessage, errorDetail } = state.projects;

  if (status === 'loading') {
    dom.projectsGrid.innerHTML = '';
    dom.projectsStatus.innerHTML = `
      <div class="state-box">
        <span class="spinner" aria-hidden="true"></span>
        <p class="state-title">프로젝트를 불러오는 중...</p>
        <p class="state-detail">GitHub 저장소 정보를 가져오고 있습니다.</p>
      </div>
    `;
    return;
  }

  if (status === 'error') {
    dom.projectsGrid.innerHTML = '';
    dom.projectsStatus.innerHTML = `
      <div class="state-box">
        <p class="state-title">${escapeHtml(errorMessage)}</p>
        <p class="state-detail">${escapeHtml(errorDetail)}</p>
        <button type="button" id="retry-projects-btn" class="btn btn-primary">다시 시도</button>
      </div>
    `;
    return;
  }

  if (status === 'empty') {
    dom.projectsGrid.innerHTML = '';
    dom.projectsStatus.innerHTML = `
      <div class="state-box">
        <p class="state-title">표시할 프로젝트가 없습니다</p>
        <p class="state-detail">현재 공개된 GitHub 저장소가 없습니다.</p>
      </div>
    `;
    return;
  }

  if (status === 'success') {
    dom.projectsStatus.innerHTML = '';
    dom.projectsGrid.innerHTML = buildProjectCardsMarkup(items);
    observeRevealElements(dom.projectsGrid.querySelectorAll('.reveal'));
  }
};

// 5-5. Contact 폼 유효성 검사 및 결과 렌더링
const renderForm = () => {
  const { values, errors, touched, submitStatus, submitMessage } = state.form;
  const fieldNames = Object.keys(dom.formFields);

  fieldNames.forEach((fieldName) => {
    const inputEl = dom.formFields[fieldName];
    const errorEl = dom.formErrors[fieldName];
    const errorMessage = errors[fieldName];
    const isTouched = touched[fieldName];

    if (inputEl.value !== values[fieldName]) {
      inputEl.value = values[fieldName];
    }

    if (isTouched && errorMessage) {
      errorEl.textContent = errorMessage;
      inputEl.classList.add('is-invalid');
      inputEl.classList.remove('is-valid');
      inputEl.setAttribute('aria-invalid', 'true');
    } else if (isTouched && !errorMessage) {
      errorEl.textContent = '';
      inputEl.classList.remove('is-invalid');
      inputEl.classList.add('is-valid');
      inputEl.setAttribute('aria-invalid', 'false');
    } else {
      errorEl.textContent = '';
      inputEl.classList.remove('is-invalid', 'is-valid');
      inputEl.removeAttribute('aria-invalid');
    }
  });

  dom.formStatus.textContent = submitMessage;
  dom.formStatus.classList.remove('is-success', 'is-error');

  if (submitStatus === 'success') {
    dom.formStatus.classList.add('is-success');
  } else if (submitStatus === 'error') {
    dom.formStatus.classList.add('is-error');
  }
};

/* ==========================================================================
   6. 상태 변경 로직 (Actions)
   ========================================================================== */

// 6-1. 다크 모드 초기화(localStorage + 시스템 prefers-color-scheme 보너스) 및 토글
const getSavedTheme = () => {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'dark' || saved === 'light' ? saved : null;
  } catch {
    return null;
  }
};

const saveTheme = (theme) => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // 프라이빗 브라우징 등 저장 불가 환경에서는 메모리 상태만 유지
  }
};

const initTheme = () => {
  const savedTheme = getSavedTheme();
  const prefersDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  state.theme = savedTheme ?? (prefersDarkQuery.matches ? 'dark' : 'light');
  renderTheme();

  prefersDarkQuery.addEventListener('change', ({ matches }) => {
    if (!getSavedTheme()) {
      state.theme = matches ? 'dark' : 'light';
      renderTheme();
    }
  });
};

const handleThemeToggle = () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  saveTheme(state.theme);
  renderTheme();
};

// 6-2. 햄버거 메뉴 상태 전환
const setMenuOpen = (nextOpen) => {
  state.isMenuOpen = nextOpen;
  renderMenu();
};

const handleMenuToggle = () => {
  setMenuOpen(!state.isMenuOpen);
};

// 6-3. 스크롤 위치 기반 상태 전환 (네비게이션 60px, 스크롤 탑 300px)
const handleScroll = () => {
  const currentY = window.scrollY;
  const nextNavScrolled = currentY >= NAV_SCROLL_THRESHOLD;
  const nextScrollTopVisible = currentY >= SCROLL_TOP_THRESHOLD;

  if (
    state.isNavScrolled !== nextNavScrolled ||
    state.isScrollTopVisible !== nextScrollTopVisible
  ) {
    state.isNavScrolled = nextNavScrolled;
    state.isScrollTopVisible = nextScrollTopVisible;
    renderScrollUI();
  }
};

const handleScrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// 6-4. 부드러운 스크롤 (앵커 이동 + 모바일 메뉴 자동 닫기)
const initSmoothScroll = () => {
  dom.anchorLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetSection = document.querySelector(targetId);
      if (!targetSection) return;

      event.preventDefault();
      targetSection.scrollIntoView({ behavior: 'smooth' });

      if (state.isMenuOpen) {
        setMenuOpen(false);
      }
    });
  });
};

// 6-5. 스크롤 애니메이션 (Intersection Observer, threshold: 0.2)
let revealObserver = null;

const observeRevealElements = (elements) => {
  if (!elements || elements.length === 0) return;

  if (!revealObserver) {
    elements.forEach((element) => element.classList.add('visible'));
    return;
  }

  elements.forEach((element) => revealObserver.observe(element));
};

const initScrollReveal = () => {
  if (!('IntersectionObserver' in window)) {
    dom.revealElements.forEach((element) => element.classList.add('visible'));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: REVEAL_THRESHOLD }
  );

  observeRevealElements(dom.revealElements);
};

// 6-6. 프로필 이미지 폴백 처리 (images/profile.jpg 준비 전에도 깔끔한 화면 유지)
const initProfileImageFallback = () => {
  if (!dom.profileImage || !dom.profileFrame) return;

  const showFallback = () => {
    dom.profileFrame.classList.add('is-fallback');
  };

  dom.profileImage.addEventListener('error', showFallback);

  if (dom.profileImage.complete && dom.profileImage.naturalWidth === 0) {
    showFallback();
  }
};

// 6-7. GitHub API 비동기 호출 (fetch + async/await + try/catch)
const setProjectsState = (nextProjectsState) => {
  state.projects = {
    ...state.projects,
    ...nextProjectsState,
  };
  renderProjects();
};

const fetchProjects = async () => {
  setProjectsState({
    status: 'loading',
    errorMessage: '',
    errorDetail: '',
  });

  try {
    const response = await fetch(GITHUB_API_URL, {
      headers: {
        Accept: 'application/vnd.github+json',
      },
    });

    if (!response.ok) {
      const remaining = response.headers.get('X-RateLimit-Remaining');
      const isRateLimited = response.status === 403 || remaining === '0';

      const detail = isRateLimited
        ? 'GitHub API 요청 한도(시간당 60회)를 초과했습니다. 잠시 후 다시 시도해 주세요.'
        : `GitHub API 요청 중 오류가 발생했습니다. (HTTP ${response.status})`;

      setProjectsState({
        status: 'error',
        items: [],
        errorMessage: '프로젝트를 불러올 수 없습니다',
        errorDetail: detail,
      });
      return;
    }

    const repos = await response.json();
    const displayableRepos = Array.isArray(repos) ? repos.filter(isDisplayableRepo) : [];

    if (displayableRepos.length === 0) {
      setProjectsState({
        status: 'empty',
        items: [],
      });
      return;
    }

    const sortedRepos = [...displayableRepos].sort(
      (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    );

    setProjectsState({
      status: 'success',
      items: sortedRepos,
    });
  } catch {
    setProjectsState({
      status: 'error',
      items: [],
      errorMessage: '프로젝트를 불러올 수 없습니다',
      errorDetail: '네트워크 연결 상태를 확인한 뒤 다시 시도해 주세요.',
    });
  }
};

// 6-8. Contact 폼 유효성 검증 및 제출 처리
const validateField = (fieldName, value) => {
  const trimmed = value.trim();

  if (fieldName === 'name') {
    if (!trimmed) return '이름을 입력해 주세요.';
    if (trimmed.length < 2) return '이름은 2글자 이상 입력해 주세요.';
    return '';
  }

  if (fieldName === 'email') {
    if (!trimmed) return '이메일을 입력해 주세요.';
    if (!EMAIL_PATTERN.test(trimmed)) return '올바른 이메일 형식을 입력해 주세요. (예: name@example.com)';
    return '';
  }

  if (fieldName === 'message') {
    if (!trimmed) return '메시지를 입력해 주세요.';
    if (trimmed.length < 5) return '메시지는 5글자 이상 작성해 주세요.';
    return '';
  }

  return '';
};

const handleFieldInput = (event) => {
  const { name, value } = event.target;

  state.form.values[name] = value;
  state.form.touched[name] = true;
  state.form.errors[name] = validateField(name, value);

  if (state.form.submitStatus !== 'idle') {
    state.form.submitStatus = 'idle';
    state.form.submitMessage = '';
  }

  renderForm();
};

const handleFormSubmit = (event) => {
  event.preventDefault();

  const fieldNames = Object.keys(dom.formFields);

  fieldNames.forEach((fieldName) => {
    const currentValue = dom.formFields[fieldName].value;
    state.form.values[fieldName] = currentValue;
    state.form.touched[fieldName] = true;
    state.form.errors[fieldName] = validateField(fieldName, currentValue);
  });

  const invalidFields = fieldNames.filter((fieldName) => Boolean(state.form.errors[fieldName]));

  if (invalidFields.length > 0) {
    state.form.submitStatus = 'error';
    state.form.submitMessage = '입력하지 않았거나 형식이 올바르지 않은 항목을 확인해 주세요.';
    renderForm();
    dom.formFields[invalidFields[0]].focus();
    return;
  }

  const senderName = state.form.values.name.trim();

  state.form.values = { name: '', email: '', message: '' };
  state.form.errors = { name: '', email: '', message: '' };
  state.form.touched = { name: false, email: false, message: false };
  state.form.submitStatus = 'success';
  state.form.submitMessage = `${senderName}님, 메시지가 성공적으로 접수되었습니다. 확인 후 답변드리겠습니다!`;

  renderForm();
};

/* ==========================================================================
   7. 이벤트 리스너 연결 및 앱 초기화
   ========================================================================== */
const bindEvents = () => {
  dom.themeToggle.addEventListener('click', handleThemeToggle);
  dom.menuToggle.addEventListener('click', handleMenuToggle);
  dom.scrollTopBtn.addEventListener('click', handleScrollToTop);
  window.addEventListener('scroll', handleScroll, { passive: true });

  // 이벤트 위임: 동적 생성되는 재시도 버튼 클릭을 상위 고정 컨테이너에서 단일 리스너로 처리
  dom.projectsStatus.addEventListener('click', (event) => {
    const retryBtn = event.target.closest('#retry-projects-btn');
    if (retryBtn) {
      fetchProjects();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && state.isMenuOpen) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('click', (event) => {
    if (!state.isMenuOpen) return;
    const isInsideMenu = dom.navMenu.contains(event.target);
    const isToggleBtn = dom.menuToggle.contains(event.target);
    if (!isInsideMenu && !isToggleBtn) {
      setMenuOpen(false);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && state.isMenuOpen) {
      setMenuOpen(false);
    }
  });

  Object.values(dom.formFields).forEach((fieldEl) => {
    fieldEl.addEventListener('input', handleFieldInput);
  });

  dom.contactForm.addEventListener('submit', handleFormSubmit);
};

const initApp = () => {
  if (dom.currentYear) {
    dom.currentYear.textContent = String(new Date().getFullYear());
  }

  initTheme();
  initSmoothScroll();
  initScrollReveal();
  initProfileImageFallback();
  bindEvents();
  handleScroll();
  fetchProjects();
};

initApp();
