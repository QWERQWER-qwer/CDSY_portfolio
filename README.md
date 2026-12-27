# 전민재 포트폴리오 (Vanilla HTML · CSS · JS)

외부 프레임워크 없이 순수 HTML5, CSS3, JavaScript(ES6+)만으로 GitHub 공개 저장소를 자동 불러오고 반응형·다크 모드·폼 검증을 제공하는 정적 개인 포트폴리오 웹사이트다.

---

## 1. 왜 만들었는가

- **해결하려는 문제 1 (정적 포트폴리오의 수동 갱신 불편)**: 프로젝트를 추가할 때마다 HTML 카드 코드를 직접 복사·수정해야 하는 번거로움을 없애기 위해 GitHub REST API에서 공개 저장소 목록을 자동 조회하도록 구성했다.
- **해결하려는 문제 2 (프레임워크 추상화 이전의 기본기 검증)**: React·Bootstrap 같은 도구 없이 시맨틱 마크업, 모바일 퍼스트 반응형 레이아웃, 상태 기반 DOM 렌더링, 비동기 4가지 상태 처리를 직접 구현해 동작 원리를 검증한다. *(외부 라이브러리 금지, `var` 금지, 인라인 `onclick`/`style` 금지는 과제 제약으로 지정됨)*

---

## 2. 배포 및 미리보기

- **배포 URL**: `⟨확인 필요: GitHub Pages 배포 주소⟩`
- **GitHub 프로필**: [https://github.com/QWERQWER-qwer](https://github.com/QWERQWER-qwer)
- **연동 API**: `https://api.github.com/users/QWERQWER-qwer/repos`

### 사용 기술

| 구분 | 사용 기술 |
| --- | --- |
| **Markup** | HTML5 시맨틱 태그 (`header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `footer`, `address`) |
| **Styling** | CSS3 변수(`:root`, `[data-theme="dark"]`), Flexbox, CSS Grid, 모바일 퍼스트 미디어 쿼리(`768px`, `1024px`) |
| **Script** | Vanilla JavaScript (ES6+), `defer`, 중앙 `state` 기반 DOM 렌더링, `IntersectionObserver`, `localStorage`, `matchMedia` |
| **API / Deploy** | GitHub REST API (`fetch`, `async/await`, `try/catch`), GitHub Pages |

| 데스크톱 (라이트 모드 · Skills) | 모바일 (반응형 · 햄버거 메뉴) |
| --- | --- |
| ![데스크톱 라이트 모드 화면](images/screenshot-desktop-skills.jpg) | ![모바일 반응형 햄버거 메뉴 화면](images/screenshot-mobile.png) |

| 데스크톱 (다크 모드 · GitHub API) | Contact 폼 유효성 검사 |
| --- | --- |
| ![다크 모드 GitHub 프로젝트 목록 화면](images/screenshot-dark.jpg) | ![Contact 폼 유효성 검사 오류 화면](images/screenshot-contact-validation.jpg) |

---

## 3. 실행 및 사용법

별도의 빌드 단계나 환경변수가 필요 없다.

### 3-1. 실행 순서

1. 저장소를 내려받는다.
   ```bash
   git clone ⟨확인 필요: GitHub 저장소 URL⟩
   cd ⟨확인 필요: 저장소 폴더명⟩
   ```
2. `index.html`을 브라우저로 열거나 로컬 정적 서버로 실행한다.
   - 방법 A: 탐색기에서 `index.html` 더블클릭
   - 방법 B: VS Code **Live Server** 확장으로 `index.html` 실행 *(권장 — 상대 경로 및 리로드 테스트 용이)*
   - 프로필 이미지를 바꾸려면 `images/profile.jpg` 파일을 교체한다. (파일이 없을 경우 폴백 박스가 표시된다.)

### 3-2. 제약 조건·구문 자체 검증 명령

현재 코드 기준으로 아래 명령을 실행해 `js/main.js` 구문 오류 없음을 확인했다.

```powershell
node --check js/main.js
# 출력: (오류 없음, 종료 코드 0)
```

> 로컬 브라우저에서 데스크톱/모바일 뷰포트, 다크 모드 전환, GitHub API(`QWERQWER-qwer`) 저장소 9개 렌더링, 햄버거 메뉴 토글, Contact 폼 유효성 검사의 정상 동작을 스크린샷으로 확인했다. (테스트 브라우저 버전: `⟨확인 필요⟩`)

---

## 4. 프로젝트 구조

```text
.
├── index.html          # 시맨틱 마크업 기반 6개 섹션 (Hero, About, Skills, Projects, Contact, Footer)
├── css/
│   └── style.css       # CSS 변수(:root, [data-theme="dark"]), 모바일 퍼스트 반응형(768px, 1024px)
├── js/
│   └── main.js         # 중앙 state 객체 기반 렌더링, 인터랙션 6종 + 보너스, 폼 검증, GitHub API 연동
├── images/             # 프로필 이미지(profile.jpg) 및 README 스크린샷 4종
└── README.md           # 프로젝트 사용법 및 설계 기준 문서
```

---

## 5. 핵심 설계 결정 (판단 기준 → 선택)

과제 핵심 목표 6가지와 보너스 기능에 대해 **지정된 제약**과 **직접 선택한 설계 기준**을 구분해 정리한다.

### 5-1. 시맨틱 태그 설계 기준

- **판단 기준**: 요소가 "단순 레이아웃 묶음인가" 아니면 "문서 구역·독립 콘텐츠·탐색 역할을 갖는가"로 태그를 구분한다.
- **선택 결과** ([index.html](index.html)):
  - 페이지 뼈대: `<header>`(상단), `<nav>`(주요 메뉴), `<main>`(본문 1회), `<section>`(Hero/About/Skills/Projects/Contact), `<footer>`(저작권·링크)
  - 독립 단위·보조 정보: `<article>`(기술 카드, 프로젝트 카드, 자기소개 본문), `<aside>`(Hero 요약, Contact 안내), `<figure>`/`<figcaption>`(프로필 이미지 + 폴백), `<address>`(연락처 링크)
  - `<div>`는 `.container`, 그리드 래퍼, `<dl>` 항목 묶음, `.form-group`처럼 의미 없는 레이아웃 컨테이너에만 제한했다.
- **대안**: 모든 구역을 `<div>`로 구성하는 방식. 구조 파악과 스크린 리더 랜드마크 탐색이 불가능해져 배제했다. *(시맨틱 태그 사용 및 `div` 남용 금지는 과제 요구사항으로 지정됨)*

### 5-2. Flexbox vs CSS Grid 선택 기준

- **판단 기준**: 정렬 축이 **1차원(한 줄/한 열)**인가, **2차원(행과 열이 화면 폭에 따라 동시 가변)**인가로 선택한다.

| 적용 위치 | 판단 기준 대입 | 선택 | 대안 및 제외 이유 |
| --- | --- | --- | --- |
| `.navbar`, `.hero-cta`, `.project-meta` | 좌우 양끝 배치 또는 한 줄 간격 정렬(1차원) | **Flexbox** (`display: flex`) | Grid로도 가능하나 요소 개수 변화에 따른 `justify-content: space-between` 처리가 Flexbox보다 번거로움 |
| `.projects-grid`, `.skills-grid` | 카드 최소 폭(`280px`/`260px`)을 유지하며 열 수가 자동 증감(2차원) | **CSS Grid** (`repeat(auto-fit, minmax(280px, 1fr))`) | Flexbox `flex-wrap`은 마지막 행 카드 너비가 비대칭으로 늘어나는 문제가 있음 |

*(네비게이션 Flexbox, 프로젝트 카드 Grid `repeat(auto-fit, minmax(...))`, 브레이크포인트 `768px`·`1024px`는 과제 요구사항으로 지정됨)*

### 5-3. DOM 선택, 이벤트 연결 및 ES6+ 문법

- **로딩 및 이벤트 분리**: `<script src="js/main.js" defer></script>`로 HTML 파싱 완료 후 실행되도록 보장했다. DOM 참조는 [js/main.js](js/main.js) 상단 `dom` 객체에 `querySelector` / `querySelectorAll`로 모았고, 모든 이벤트는 `bindEvents()`에서 `addEventListener`로만 연결했다. *(인라인 `onclick` 금지 및 `defer`는 지정됨)*
- **ES6+ 문법 선택 이유**:
  - `const`/`let`: 함수 스코프 호이스팅과 재선언 버그를 막기 위해 `var`를 배제하고 재할당이 없는 참조는 `const`로 고정했다. *(`var` 금지는 지정됨)*
  - 구조분해 할당 + 템플릿 리터럴: GitHub API 응답 객체에서 `name`, `description`, `html_url`, `language`, `stargazers_count`, `forks_count`, `updated_at`만 추출해 카드 마크업을 조합한다.
  - 배열 메서드(`map`, `forEach`, `filter`): `items.map(createProjectCardMarkup).join('')`으로 카드 목록 문자열을 생성하고, `fieldNames.filter(...)`로 유효성 오류가 난 첫 입력 필드를 찾아 포커스를 이동한다.

### 5-4. 이벤트 → 상태(State) → 렌더링(DOM) 흐름

- **판단 기준**: 여러 UI 요소(아이콘, ARIA 속성, CSS 클래스, 메시지 문구)가 하나의 이벤트에 동시 반응할 때 DOM을 여기저기서 직접 수정하면 상태 불일치가 생긴다. 모든 변경이 단일 `state` 객체를 거쳐 전용 `render*()` 함수에서만 DOM을 갱신하도록 분리했다.
- **대안**: 각 이벤트 핸들러 안에서 DOM 속성을 직접 변경하는 방식. 초기 코드는 짧지만, ESC 키·화면 리사이즈·링크 클릭처럼 같은 메뉴를 닫는 경로가 늘어날수록 `aria-expanded`나 `.active` 누락 위험이 커져 배제했다.

| 영역 | 이벤트 | `state` 변경 | `render` 함수 (DOM 반영) |
| --- | --- | --- | --- |
| 다크 모드 | `#theme-toggle` 클릭, OS 테마 `change` | `state.theme` 변경 + `localStorage` 저장 | `renderTheme()` → `data-theme`, 아이콘, `aria-pressed` 갱신 |
| 메뉴 & 스크롤 UI | `#menu-toggle` 클릭, `scroll`, `resize`, `Escape` | `isMenuOpen`, `isNavScrolled`, `isScrollTopVisible` | `renderMenu()`, `renderScrollUI()` → `classList.toggle()` |
| GitHub 프로젝트 | 초기 로드, `#retry-projects-btn` 클릭 | `state.projects` (`status`, `items`, `error*`) | `renderProjects()` → 로딩/성공/에러/빈 상태 전환 |
| Contact 폼 | `input`, `submit`(`preventDefault()`) | `state.form` (`values`, `errors`, `touched`, `submitStatus`) | `renderForm()` → 필드별 오류 문구, `.is-invalid`/`.is-valid`, 상태 배너 |

### 5-5. 보너스 기능: 시스템 다크 모드 자동 감지

- **판단 기준**: 사용자가 직접 선택한 테마가 있으면 존중하되, 최초 방문자는 OS 설정과 어긋난 화면(밝은 화면 번쩍임 등)을 보지 않아야 한다.
- **우선순위 구현** ([js/main.js](js/main.js)):
  1. `localStorage.getItem('minjae-portfolio-theme')`에 `'dark'` 또는 `'light'`가 있으면 그 값을 적용한다.
  2. 저장값이 없으면 `window.matchMedia('(prefers-color-scheme: dark)').matches`로 OS 다크 모드를 감지해 초기 `state.theme`에 반영한다.
  3. 저장값이 없는 상태에서 OS 테마가 바뀌면 `change` 리스너로 자동 동기화한다.

### 5-6. GitHub API 비동기 처리 및 4가지 상태 UI

- **방식**: `fetch` + `async/await` + `try/catch`로 `https://api.github.com/users/QWERQWER-qwer/repos`를 호출하고, 응답 배열을 `updated_at` 내림차순으로 정렬해 필터링 없이 렌더링한다. *(엔드포인트, 4가지 상태 UI, 필터 미포함은 지정됨)*
- **대안**: `Promise.then().catch()` 체이닝. 응답 상태 분기(403 레이트 리밋, 빈 배열, JSON 파싱 오류)가 중첩돼 가독성이 떨어지므로 `async/await`를 선택했다.

### 5-7. 커스텀 기준값 (모두 [js/main.js](js/main.js) 상단 상수로 관리)

| 항목 | 상수 | 기준값 | 출처 / 이유 |
| --- | --- | --- | --- |
| 네비게이션 배경 전환 | `NAV_SCROLL_THRESHOLD` | `60px` | 과제 기준값 지정됨. 헤더 높이(`4.25rem` ≈ `68px`)에 맞춰 스크롤 시작 직후 배경·구분선을 부여해 메뉴 가독성을 확보 |
| 스크롤 탑 버튼 표시 | `SCROLL_TOP_THRESHOLD` | `300px` | 과제 기준값 지정됨. Hero 최상단에서는 버튼을 숨기고 본문 스크롤 구간부터 노출 |
| 스크롤 애니메이션 발동 | `REVEAL_THRESHOLD` | `0.2` | 과제 기준값 지정됨. `IntersectionObserver`가 섹션 20% 노출 시 `.visible`을 추가하고 `unobserve()`로 중복 감시 종료 |

---

## 6. 예외 처리 및 한계

### 6-1. 안 될 때 어떻게 동작하는가

| 상황 | 동작 |
| --- | --- |
| GitHub API 응답 대기 중 | 회전 스피너 + `"프로젝트를 불러오는 중..."` 표시 |
| HTTP 403 또는 `X-RateLimit-Remaining === '0'` (비인증 요청 시간당 60회 초과) | `"프로젝트를 불러올 수 없습니다"` + 레이트 리밋 초과 안내 + `다시 시도` 버튼 표시 |
| 오프라인·네트워크 오류 또는 기타 HTTP 오류 | `"프로젝트를 불러올 수 없습니다"` + 오류 상세 문구 + `다시 시도` 버튼 표시 |
| 공개 저장소가 0개인 경우 | `"표시할 프로젝트가 없습니다"` 표시 |
| `images/profile.jpg` 파일이 없을 때 | `img`의 `error` 이벤트에서 `.profile-frame`에 `.is-fallback` 클래스를 추가해 깨진 이미지 아이콘 대신 이름/경로 폴백 박스 표시 |
| `localStorage` 사용 불가(시크릿 모드 등) | `try/catch`로 예외를 삼키고 현재 세션 메모리 상태만으로 다크 모드 토글 동작 |
| `IntersectionObserver` 미지원 브라우저 | 즉시 모든 `.reveal` 요소에 `.visible`을 부여해 콘텐츠가 숨겨지지 않게 처리 |
| 외부 폰트(Google Fonts) 로드 실패 | 시스템 폰트(`-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `sans-serif`)로 대체 |
| Contact 폼 유효성 실패 | `event.preventDefault()`로 제출 차단, 각 필드 하단에 오류 메시지 출력 후 첫 번째 오류 입력창으로 포커스 이동 |

### 6-2. 구현 / 미구현 구분 (현재 한계)

**구현됨**
- 시맨틱 HTML5 6개 섹션, 모바일 퍼스트 반응형(`768px`, `1024px`), 다크 모드(`localStorage` + `prefers-color-scheme`)
- 필수 인터랙션 6종 (햄버거 메뉴 토글, 부드러운 스크롤, `300px` 스크롤 탑 버튼, `60px` 헤더 배경 전환, 다크 모드, `IntersectionObserver` `0.2`)
- Contact 폼 실시간/제출 검증 (필수값, 이름 2자 이상, 이메일 정규식, 메시지 5자 이상)
- GitHub API 4가지 상태 UI (`loading`, `success`, `error` + 403 처리 + 재시도, `empty`) 및 `escapeHtml` 기반 XSS 이스케이프
- 프로필 이미지(`images/profile.jpg`) 및 README 동작 검증 스크린샷 4종

**미구현 (한계)**
- **Contact 폼 실제 메일/서버 전송**: 백엔드나 이메일 서비스(Formspree, EmailJS 등)가 연결되어 있지 않다. 유효성 통과 시 브라우저 화면에 접수 완료 문구만 출력하고 폼을 초기화한다.
- **GitHub 저장소 30개 초과 페이지네이션**: GitHub API 기본값(최대 30개) 1페이지만 조회한다.
- **프로젝트 언어/검색 필터링**: 과제 요구에 따라 의도적으로 제외했다.
- **자동 E2E 테스트 및 성능/접근성 수치 측정**: `node --check` 구문 검증, 정적 제약 조건 검사, 수동 브라우저 캡처 확인만 완료했으며, Lighthouse 점수나 모바일 실기기 테스트 수치는 아직 측정하지 않았다.
