# 전민재 포트폴리오 (Vanilla HTML · CSS · JS)

외부 프레임워크 없이 순수 HTML5, CSS3, JavaScript(ES6+)만으로 GitHub 공개 저장소를 자동 불러오고 반응형·다크 모드·폼 검증을 제공하는 정적 개인 포트폴리오 웹사이트다.

---

## 1. 왜 만들었는가

- **수동 갱신 불편 해소**: 정적 포트폴리오에서 새 프로젝트를 올릴 때마다 HTML 카드 코드를 직접 수정해야 하는 번거로움을 없애기 위해 GitHub REST API(`QWERQWER-qwer`)에서 공개 저장소를 자동 조회해 렌더링한다.
- **프레임워크 이전의 웹 기본기 검증**: React·Bootstrap 같은 추상화 도구 없이 시맨틱 마크업, 모바일 퍼스트 반응형 레이아웃, 단일 `state` 기반 DOM 렌더링, 비동기 4가지 상태 처리를 직접 구현했다. *(외부 라이브러리 금지, `var` 금지, 인라인 `onclick`/`style` 금지는 과제 제약으로 지정됨)*

---

## 2. 배포 및 사용 기술

- **GitHub 저장소**: [https://github.com/QWERQWER-qwer/CDSY_portfolio](https://github.com/QWERQWER-qwer/CDSY_portfolio)
- **GitHub Pages 배포 URL**: [https://qwerqwer-qwer.github.io/CDSY_portfolio/](https://qwerqwer-qwer.github.io/CDSY_portfolio/) *(Pages 활성화 후 접속 확인 필요)*
- **연동 API**: `https://api.github.com/users/QWERQWER-qwer/repos`

| 구분 | 사용 기술 |
| --- | --- |
| **Markup** | HTML5 시맨틱 태그 (`header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `figcaption`, `footer`, `address`) |
| **Styling** | CSS3 변수(`:root`, `[data-theme="dark"]`), Flexbox, CSS Grid, 모바일 퍼스트 미디어 쿼리(`768px`, `1024px`) |
| **Script** | Vanilla JavaScript (ES6+), `defer`, 중앙 `state` 기반 DOM 렌더링, `IntersectionObserver`, `localStorage`, `matchMedia` |
| **API / Deploy** | GitHub REST API (`fetch`, `async/await`, `try/catch`), GitHub Pages |

---

## 3. 실행 및 사용법

빌드 과정이나 환경변수(`.env`) 설정 없이 바로 실행할 수 있다.

### 3-1. 로컬 실행 순서

```bash
git clone https://github.com/QWERQWER-qwer/CDSY_portfolio.git
cd CDSY_portfolio
```

1. VS Code에서 `CDSY_portfolio` 폴더를 연다.
2. **Live Server** 확장으로 `index.html`을 실행하거나, 탐색기에서 `index.html`을 브라우저로 직접 연다.
3. 프로필 이미지를 교체하려면 `images/profile.jpg`를 덮어쓴다. (파일이 없어도 `error` 이벤트에서 폴백 박스로 자동 전환된다.)

### 3-2. 검증 결과

```powershell
node --check js/main.js
# 출력: 오류 없음 (종료 코드 0)
```

- 정적 제약 검사: `js/main.js` 내 `var` 0건, `index.html` 및 JS 템플릿 내 인라인 `on*` 핸들러 0건, 인라인 `style="..."` 0건 확인.
- 브라우저 동작 확인: 아래 4장의 스크린샷으로 데스크톱/모바일 반응형, 햄버거 메뉴, 다크 모드, GitHub API 저장소 9개 렌더링, Contact 폼 유효성 검사의 정상 동작을 확인했다.

---

## 4. 화면 미리보기

| 데스크톱 · 라이트 모드 (Skills 3열 Grid & hover) | 모바일 · 반응형 (햄버거 메뉴 펼침 & 1열 카드) |
| --- | --- |
| ![데스크톱 라이트 모드 Skills 화면](images/screenshot-desktop-skills.jpg) | ![모바일 반응형 햄버거 메뉴 화면](images/screenshot-mobile.png) |

| 데스크톱 · 다크 모드 (GitHub API 저장소 9개 렌더링) | Contact 폼 실시간 유효성 검사 (필수값 · 이메일 형식) |
| --- | --- |
| ![다크 모드 GitHub 프로젝트 목록 화면](images/screenshot-dark.jpg) | ![Contact 폼 유효성 검사 오류 화면](images/screenshot-contact-validation.jpg) |

---

## 5. 프로젝트 구조

```text
CDSY_portfolio/
├── index.html                                # 시맨틱 마크업 기반 6개 섹션 (Hero, About, Skills, Projects, Contact, Footer)
├── css/
│   └── style.css                             # CSS 변수(:root, [data-theme="dark"]), 모바일 퍼스트 반응형(768px, 1024px)
├── js/
│   └── main.js                               # 중앙 state 객체 기반 렌더링, 인터랙션 6종 + 보너스, 폼 검증, GitHub API 연동
├── images/
│   ├── profile.jpg                           # About 섹션 프로필 이미지
│   ├── screenshot-desktop-skills.jpg         # 데스크톱 라이트 모드 캡처
│   ├── screenshot-mobile.png                 # 모바일 반응형 햄버거 메뉴 캡처
│   ├── screenshot-dark.jpg                   # 다크 모드 + GitHub API 카드 캡처
│   └── screenshot-contact-validation.jpg     # Contact 폼 유효성 검사 캡처
└── README.md                                 # 프로젝트 사용법 및 설계 기준 문서
```

---

## 6. 과제 목표 6가지 (발표·설명 가이드)

과제 목표 6가지를 실제 구현 코드와 연결해 바로 읽고 설명할 수 있도록 정리했다.

---

### 목표 ① HTML에서 시맨틱 태그를 왜 사용하는지, 어떤 기준으로 구조를 설계했는가

> **한눈에 설명하기**
> 모든 영역을 `<div>`로 감싸면 코드는 보이지만 각 구역의 역할을 기계(브라우저·스크린 리더·검색엔진)와 다른 개발자가 알 수 없습니다. 그래서 **"콘텐츠의 역할이 분명한 구역은 시맨틱 태그, 순수 레이아웃 정렬 묶음만 `<div>`"**라는 기준으로 [index.html](index.html)을 설계했습니다.

- **적용한 시맨틱 구조**:
  - 페이지 뼈대: `<header>`(상단 고정 바), `<nav>`(주요 섹션 이동 메뉴), `<main>`(핵심 본문 1회), `<section>`(Hero·About·Skills·Projects·Contact 구역 분리), `<footer>`(저작권·소셜 링크)
  - 독립 단위·보조 정보: `<article>`(자기소개 본문, 기술 카드, GitHub 프로젝트 카드), `<aside>`(Hero 요약, Contact 안내), `<figure>`/`<figcaption>`(프로필 이미지 + 폴백), `<address>`(연락처 링크)
  - `<div>` 제한 범위: `.container`, 그리드 래퍼, `<dl>` 항목 묶음, `.form-group` 등 의미 없는 레이아웃 컨테이너에만 사용
- **대안 배제 이유**: `<div>`만으로 구성하면 스크린 리더 랜드마크 탐색과 문서 구조 파악이 불가능해진다. *(시맨틱 태그 사용 및 `div` 남용 금지는 과제 요구사항으로 지정됨)*

---

### 목표 ② CSS에서 Flexbox와 Grid의 차이, 언제 각각을 선택해야 하는가

> **한눈에 설명하기**
> **Flexbox는 1차원(가로 또는 세로 한 줄)** 정렬에 강하고, **CSS Grid는 2차원(행과 열이 화면 크기에 따라 동시에 변하는 격자)** 배치에 강합니다. 이 기준에 따라 한 줄짜리 네비게이션은 Flexbox로, 카드 열 개수가 자동 조절되는 프로젝트·스킬 목록은 Grid로 구현했습니다.

| 적용 위치 | 정렬 특성 (판단 기준) | 선택 | 대안 및 제외 이유 |
| --- | --- | --- | --- |
| `.navbar`, `.hero-cta`, `.project-meta` | 로고 왼쪽·메뉴 오른쪽처럼 한 축 간격 정렬 (1차원) | **Flexbox** (`display: flex`) | 요소 수가 변할 때 `justify-content: space-between` 처리가 Grid보다 단순함 |
| `.projects-grid`, `.skills-grid` | 최소 카드 폭을 유지하며 열 수가 자동 증감 (2차원) | **CSS Grid** (`repeat(auto-fit, minmax(min(280px, 100%), 1fr))`) | Flexbox `flex-wrap`은 마지막 행 카드 너비가 비대칭으로 늘어나는 문제가 있음 |

```css
/* 1차원 정렬: 로고 왼쪽, 메뉴·버튼 오른쪽 */
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* 2차원 격자: 화면 폭에 따라 1열 → 2열 → 3열 자동 전환 */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
  gap: var(--space-lg);
}
```

*(네비게이션 Flexbox, 프로젝트 카드 Grid `auto-fit`/`minmax`, 브레이크포인트 `768px`·`1024px`는 과제 요구사항으로 지정됨)*

---

### 목표 ③ `querySelector`로 DOM을 선택하고 `addEventListener`로 이벤트를 연결하는 흐름

> **한눈에 설명하기**
> HTML에 `onclick`을 직접 쓰면 구조(HTML)와 동작(JS)이 뒤섞여 유지보수가 어려워집니다. 그래서 `<script src="js/main.js" defer>`로 HTML이 모두 준비된 뒤 스크립트를 실행하고, **`dom` 객체에 필요한 요소를 먼저 선택해 둔 다음 `bindEvents()`에서 이벤트를 일괄 연결**하는 흐름으로 작성했습니다.

1. **실행 시점 보장**: `index.html`에서 `defer` 속성으로 `js/main.js`를 연결해 DOM 요소가 생성된 뒤에 선택자가 실행되도록 한다.
2. **DOM 선택 집중화**: 단일 요소는 `document.querySelector()`, 여러 요소는 `document.querySelectorAll()`로 [js/main.js](js/main.js) 상단 `dom` 객체에 모아 중복 탐색을 줄인다.
3. **이벤트 연결 분리**: `bindEvents()` 안에서 `click`, `scroll`, `input`, `submit`, `keydown`, `resize` 이벤트를 `addEventListener`로 연결한다.

```js
// 1) DOM 선택
const dom = {
  themeToggle: document.querySelector('#theme-toggle'),
  menuToggle: document.querySelector('#menu-toggle'),
  anchorLinks: document.querySelectorAll('a[href^="#"]'),
  contactForm: document.querySelector('#contact-form'),
};

// 2) 이벤트 연결 (HTML 인라인 onclick 미사용)
const bindEvents = () => {
  dom.themeToggle.addEventListener('click', handleThemeToggle);
  dom.menuToggle.addEventListener('click', handleMenuToggle);
  dom.contactForm.addEventListener('submit', handleFormSubmit);
};
```

---

### 목표 ④ 화살표 함수, 구조분해 할당, 배열 메서드(`map`/`filter`/`forEach`)가 왜 필요하고 어떻게 사용하는가

> **한눈에 설명하기**
> 기존 `var`와 인덱스 기반 `for`문은 코드가 길어지고 변수가 의도치 않게 바뀌는 실수가 잦습니다. **ES6+ 문법과 배열 메서드를 쓰면 "데이터를 어떻게 변환·선별하는지" 의도가 한 줄로 명확히 드러나고**, 부수 효과를 줄일 수 있습니다.

- **`const` / `let` (`var` 금지)**: 블록 스코프를 지켜 호이스팅·재선언 버그를 막고, 재할당이 없는 참조는 `const`로 고정했다.
- **화살표 함수 (`=>`)**: 이벤트 핸들러와 콜백 함수를 간결하게 작성한다.
- **구조분해 할당 + 템플릿 리터럴**: GitHub API가 반환한 큰 객체에서 필요한 필드만 이름 그대로 꺼내 카드 HTML 문자열에 바로 삽입한다.
- **배열 메서드 활용**:
  - `map`: GitHub 저장소 배열을 HTML 카드 문자열 배열로 1:1 변환 (`items.map(createProjectCardMarkup).join('')`)
  - `filter`: Contact 폼 제출 시 오류가 존재하는 필드만 골라내 첫 번째 오류 입력창에 포커스 이동
  - `forEach`: 여러 앵커 링크·폼 입력창·스크롤 관찰 대상에 동작을 일괄 적용

```js
// 구조분해 할당: repo 객체에서 필요한 속성만 추출
const { name, description, html_url: htmlUrl, language, stargazers_count: stars } = repo;

// map: 저장소 배열 → 카드 HTML 문자열 목록 변환
dom.projectsGrid.innerHTML = items.map(createProjectCardMarkup).join('');

// filter: 유효성 에러가 난 필드만 선별해 첫 번째 오류 칸으로 포커스 이동
const invalidFields = fieldNames.filter((fieldName) => Boolean(state.form.errors[fieldName]));
if (invalidFields.length > 0) {
  dom.formFields[invalidFields[0]].focus();
}
```

---

### 목표 ⑤ `fetch`와 `async/await`로 비동기 데이터를 가져오고 로딩/성공/실패 상태를 UI로 어떻게 표현했는가

> **한눈에 설명하기**
> 외부 API 요청은 응답이 언제 올지 알 수 없는 비동기 작업입니다. `fetch`와 `async/await`를 쓰면 비동기 순서를 위에서 아래로 읽기 쉽게 작성할 수 있고, `try/catch`와 `response.ok` 검사로 네트워크 오류부터 GitHub 403 레이트 리밋(시간당 60회 초과)까지 빠짐없이 잡아 **로딩·성공·에러·빈 상태 4가지 화면**으로 사용자에게 현재 상황을 정확히 알려줍니다.

- **대안(`Promise.then().catch()`) 대신 `async/await`를 선택한 이유**: 403 레이트 리밋 체크, 빈 배열 체크, JSON 파싱 분기가 중첩될 때 `.then()` 체인보다 `async/await` + `try/catch`가 예외 흐름을 추적하기 훨씬 명확하다.
- **4가지 UI 상태 전환 흐름** (`fetchProjects()`):
  1. **로딩 (`loading`)**: 요청 직전 회전 스피너 + `"프로젝트를 불러오는 중..."` 표시
  2. **에러 (`error`)**: `!response.ok`(HTTP 403 / `X-RateLimit-Remaining === '0'` 포함) 또는 `catch`(네트워크 단절) 시 `"프로젝트를 불러올 수 없습니다"` + 상세 원인 + **`다시 시도` 버튼** 렌더링
  3. **빈 상태 (`empty`)**: 응답 배열 길이가 `0`이면 `"표시할 프로젝트가 없습니다"` 표시
  4. **성공 (`success`)**: `updated_at` 최신순 정렬 후 프로젝트 카드 Grid 렌더링

```js
const fetchProjects = async () => {
  setProjectsState({ status: 'loading', errorMessage: '', errorDetail: '' });

  try {
    const response = await fetch(GITHUB_API_URL);
    if (!response.ok) {
      const isRateLimited = response.status === 403 || response.headers.get('X-RateLimit-Remaining') === '0';
      setProjectsState({
        status: 'error',
        items: [],
        errorMessage: '프로젝트를 불러올 수 없습니다',
        errorDetail: isRateLimited
          ? 'GitHub API 요청 한도(시간당 60회)를 초과했습니다. 잠시 후 다시 시도해 주세요.'
          : `GitHub API 요청 중 오류가 발생했습니다. (HTTP ${response.status})`,
      });
      return;
    }

    const repos = await response.json();
    if (!Array.isArray(repos) || repos.length === 0) {
      setProjectsState({ status: 'empty', items: [] });
      return;
    }

    setProjectsState({ status: 'success', items: sortedRepos });
  } catch {
    setProjectsState({
      status: 'error',
      items: [],
      errorMessage: '프로젝트를 불러올 수 없습니다',
      errorDetail: '네트워크 연결 상태를 확인한 뒤 다시 시도해 주세요.',
    });
  }
};
```

---

### 목표 ⑥ "하나의 기능"을 만들기 위해 이벤트 → 상태 변경 → DOM 업데이트가 어떻게 연결되는가 (React 흐름의 기초)

> **한눈에 설명하기**
> 예를 들어 모바일 메뉴는 햄버거 버튼 클릭, 메뉴 링크 클릭, ESC 키, 바깥 영역 클릭, 화면 리사이즈 등 여러 경로로 닫힙니다. 각 이벤트에서 DOM 클래스와 ARIA 속성을 제각각 고치면 상태가 꼬입니다. 대신 **이벤트는 오직 중앙 `state` 객체만 바꾸고, 화면 수정은 전담 `render*()` 함수만 맡기는 단방향 흐름**으로 만들었습니다. 이것이 바로 React에서 `state`가 바뀌면 컴포넌트가 다시 렌더링되는 원리의 기초입니다.

```text
[사용자 이벤트] ──▶ [state 객체 변경] ──▶ [render*() 함수가 state를 읽어 DOM 업데이트]
```

| 기능 영역 | 1. 사용자 이벤트 | 2. 상태(`state`) 변경 | 3. 화면(`DOM`) 업데이트 |
| --- | --- | --- | --- |
| **다크 모드** | `#theme-toggle` 클릭, OS 테마 `change` | `state.theme` 변경 + `localStorage` 저장 | `renderTheme()` → `data-theme`, 아이콘(`🌙`/`☀️`), `aria-pressed` 갱신 |
| **메뉴 & 스크롤 UI** | `#menu-toggle` 클릭, `scroll`, `resize`, `Escape`, 바깥 클릭 | `isMenuOpen`, `isNavScrolled`, `isScrollTopVisible` 갱신 | `renderMenu()`, `renderScrollUI()` → `classList.toggle()` 반영 |
| **GitHub 프로젝트** | 초기 로드, `#retry-projects-btn` 클릭 | `state.projects` (`status`, `items`, `error*`) 갱신 | `renderProjects()` → 로딩/성공/에러/빈 상태 전환 |
| **Contact 폼** | `input`, `submit`(`event.preventDefault()`) | `state.form` (`values`, `errors`, `touched`, `submitStatus`) 갱신 | `renderForm()` → 필드별 오류 문구, 테두리 색상, 성공 배너 표시 |

```js
// 예시: 다크 모드 단방향 흐름 (이벤트 → 상태 변경 → 렌더링)
const handleThemeToggle = () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark'; // 1) 상태 변경
  saveTheme(state.theme);                                  // 2) 영속 저장
  renderTheme();                                           // 3) DOM 렌더링
};
```

---

### 보너스 기능: 시스템 다크 모드 자동 감지

- **판단 기준**: 사용자가 직접 저장한 테마를 최우선으로 유지하되, 최초 접속자는 OS 설정과 맞는 테마를 즉시 보게 한다.
- **우선순위** ([js/main.js](js/main.js)):
  1. `localStorage.getItem('minjae-portfolio-theme')`에 `'dark'`/`'light'`가 있으면 복원한다.
  2. 저장값이 없으면 `window.matchMedia('(prefers-color-scheme: dark)').matches`로 시스템 설정을 감지해 적용한다.
  3. 수동 저장값이 없는 상태에서 OS 테마가 바뀌면 `change` 이벤트로 실시간 동기화한다.

---

### 커스텀 기준값 ([js/main.js](js/main.js) 상단 상수)

| 항목 | 상수 | 기준값 | 출처 / 이유 |
| --- | --- | --- | --- |
| 네비게이션 배경 전환 | `NAV_SCROLL_THRESHOLD` | `60px` | 과제 기준값 지정됨. 헤더 높이(`4.25rem` ≈ `68px`)에 맞춰 스크롤 직후 배경·구분선을 표시해 메뉴 가독성 확보 |
| 스크롤 탑 버튼 표시 | `SCROLL_TOP_THRESHOLD` | `300px` | 과제 기준값 지정됨. Hero 최상단에서는 버튼을 숨기고 본문 스크롤 구간부터 노출 |
| 스크롤 애니메이션 발동 | `REVEAL_THRESHOLD` | `0.2` | 과제 기준값 지정됨. 섹션 헤더·콘텐츠 블록·개별 `.project-card` 단위로 `IntersectionObserver`를 걸어 모바일에서 긴 프로젝트 목록이 미노출되는 문제를 방지 |

---

## 7. 예외 처리 및 한계

### 7-1. 안 될 때 어떻게 동작하는가

| 상황 | 동작 |
| --- | --- |
| GitHub API 응답 대기 중 | 회전 스피너 + `"프로젝트를 불러오는 중..."` 표시 |
| HTTP 403 또는 `X-RateLimit-Remaining === '0'` (비인증 요청 시간당 60회 초과) | `"프로젝트를 불러올 수 없습니다"` + 레이트 리밋 초과 안내 + `다시 시도` 버튼 표시 |
| 오프라인·네트워크 오류 또는 기타 HTTP 오류 | `"프로젝트를 불러올 수 없습니다"` + 오류 상세 문구 + `다시 시도` 버튼 표시 |
| 공개 저장소가 0개인 경우 | `"표시할 프로젝트가 없습니다"` 표시 |
| `images/profile.jpg` 누락·로드 실패 시 | `error` 이벤트에서 `.is-fallback` 클래스를 추가해 깨진 이미지 대신 이름/경로 폴백 박스 표시 |
| `localStorage` 차단 환경(시크릿 모드 등) | `try/catch`로 예외 무시 후 현재 세션 메모리 상태로만 테마 유지 |
| `IntersectionObserver` 미지원 브라우저 | 모든 `.reveal` 요소에 즉시 `.visible` 부여 |
| Google Fonts 로드 실패 시 | 시스템 폰트(`-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `sans-serif`)로 대체 |
| Contact 폼 유효성 실패 시 | `event.preventDefault()`로 제출 차단, 필드 하단 오류 출력 후 첫 오류 필드로 포커스 이동 |

### 7-2. 구현 / 미구현 구분

**구현됨**
- 시맨틱 HTML5 6개 섹션, 모바일 퍼스트 반응형(`768px`, `1024px`), 다크 모드(`localStorage` + `prefers-color-scheme`)
- 필수 인터랙션 6종 (햄버거 메뉴 토글, 부드러운 스크롤, `300px` 스크롤 탑 버튼, `60px` 헤더 배경 전환, 다크 모드, `IntersectionObserver` `0.2`)
- Contact 폼 실시간/제출 검증 (필수값, 이름 2자 이상, 이메일 정규식, 메시지 5자 이상)
- GitHub API 4가지 상태 UI (`loading`, `success`, `error` + 403 처리 + 재시도, `empty`) 및 `escapeHtml` 기반 XSS 이스케이프
- 프로필 이미지([images/profile.jpg](images/profile.jpg)) 및 동작 검증 스크린샷 4종

**미구현 (한계)**
- **Contact 폼 실제 메일/서버 전송**: 백엔드나 이메일 API(Formspree, EmailJS 등)가 연결되어 있지 않다. 유효성 통과 시 브라우저 화면에 접수 완료 문구만 출력하고 폼을 초기화한다.
- **GitHub 저장소 30개 초과 페이지네이션**: GitHub API 기본값(최대 30개) 1페이지만 조회한다.
- **프로젝트 언어/검색 필터링**: 과제 요구에 따라 의도적으로 제외했다.
- **자동 E2E 테스트 및 성능/접근성 수치 측정**: `node --check` 구문 검증, 정적 제약 조건 검사, 수동 브라우저 캡처 확인만 완료했으며 Lighthouse 점수나 실기기 자동 테스트는 아직 수행하지 않았다.
