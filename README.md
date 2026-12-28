# 전민재 포트폴리오 웹사이트

> 외부 프레임워크 없이 **순수 HTML · CSS · JavaScript**만으로 만든 반응형 개인 포트폴리오입니다.  
> **사진**과 **순서도**만으로 평가자와 발표자 모두 1분 안에 구조와 동작을 이해할 수 있도록 정리했습니다.

- **배포 사이트 (GitHub Pages)**: [https://qwerqwer-qwer.github.io/CDSY_portfolio/](https://qwerqwer-qwer.github.io/CDSY_portfolio/)
- **GitHub 저장소**: [https://github.com/QWERQWER-qwer/CDSY_portfolio](https://github.com/QWERQWER-qwer/CDSY_portfolio)
- **연동 API**: `https://api.github.com/users/QWERQWER-qwer/repos`

---

## 목차

1. [사진으로 보는 완성 화면](#1-사진으로-보는-완성-화면)
2. [순서도로 한눈에 보는 동작 원리](#2-순서도로-한눈에-보는-동작-원리)
3. [시맨틱 태그 & 인터랙션 기준값 요약](#3-시맨틱-태그--인터랙션-기준값-요약)
4. [어려운 용어 한 줄 사전](#4-어려운-용어-한-줄-사전)
5. [폴더 구조 · 실행 방법 · 한계](#5-폴더-구조--실행-방법--한계)

---

## 1. 사진으로 보는 완성 화면

### ① 데스크톱 화면 (라이트 모드 · 기술 스택)
![데스크톱 라이트 모드 기술 스택 화면](images/screenshot-desktop-skills.jpg)
- **CSS Grid**로 카드가 3열로 자동 정렬되고, 마우스를 올리면 테두리 강조·살짝 떠오름(`hover` + `transition` + `box-shadow`)이 동작합니다.
- `css/styles.css`의 `:root` 변수(`--color-primary`, `--space-lg`, `--radius-md`)를 버튼·배지·카드에 재사용해 디자인을 통일했습니다.

### ② 모바일 반응형 & 햄버거 메뉴
![모바일 반응형 햄버거 메뉴 화면](images/screenshot-mobile.png)
- 화면 폭이 `768px` 미만이면 가로 메뉴가 숨고 **햄버거 버튼(`☰`/`✕`)**이 나타납니다(`classList.toggle('active')`).
- 프로젝트 카드도 1열로 정리되어 모바일에서 가로 스크롤 없이 볼 수 있습니다.

### ③ 다크 모드 & GitHub 프로젝트 자동 연동
![다크 모드와 GitHub API 프로젝트 카드 화면](images/screenshot-dark.jpg)
- `🌙`/`☀️` 버튼으로 테마를 바꾸면 `localStorage`에 저장되어 새로고침해도 유지됩니다.
- GitHub API에서 `QWERQWER-qwer`의 공개 저장소 9개를 최신순으로 자동 불러오며, 스크롤 `300px` 이상에서 오른쪽 아래 **맨 위로 버튼(`↑`)**이 나타납니다.

### ④ 문의 폼 실시간 유효성 검사
![Contact 폼 실시간 유효성 검사 화면](images/screenshot-contact-validation.jpg)
- 이름(2자 이상), 이메일 형식, 메시지(5자 이상)를 입력 즉시 검사해 각 칸 아래(`#name-error`, `#email-error`, `#message-error`)에 오류를 표시합니다.

---

## 2. 순서도로 한눈에 보는 동작 원리

### ① 전체 동작 구조: 이벤트 → 상태(`state`) → 화면(`render`)

```mermaid
flowchart LR
    A["사용자 행동 (클릭, 스크롤, 입력)"] --> B["addEventListener 감지"]
    B --> C["중앙 state 객체 변경"]
    C --> D["render 함수가 화면 갱신"]
```

- **왜 이렇게 나누었나요?**: 버튼 클릭·`ESC` 키·바깥 클릭·화면 크기 변경처럼 여러 경로가 같은 화면을 바꿀 때, 모든 입력이 **`state` 한 곳만 수정**하고 **`render*()` 함수만 화면을 고치면** 상태가 꼬이지 않습니다. (React 상태-렌더링 흐름의 기초이며, 스크롤 시 값이 바뀌지 않으면 불필요한 재렌더를 건너뜁니다.)
- **`addEventListener`를 선택한 3가지 이유**:
  1. **HTML/JS 분리**: HTML에 `onclick`을 쓰지 않아 구조와 동작을 독립 관리합니다.
  2. **다중 리스너·옵션·중복 제어**: 기존 이벤트를 덮어쓰지 않고 `{ passive: true }` 같은 성능 옵션을 제어합니다.
  3. **이벤트 위임**: 동적 생성되는 에러 화면의 `다시 시도` 버튼(`#retry-projects-btn`)을 상위 고정 박스(`#projects-status`)의 **단일 리스너**로 처리해 중복 등록을 막습니다.

---

### ② 반응형(모바일 퍼스트) 확장 & Flexbox vs Grid

```mermaid
flowchart LR
    M["모바일 기본 (768px 미만) - 1열, 햄버거 메뉴"] --> T["태블릿 (768px 이상) - 가로 메뉴, About 2열"]
    T --> D["데스크톱 (1024px 이상) - Hero 2열, Contact 2열"]
```

- **모바일 퍼스트(`min-width`)로 시작한 3가지 이유**:
  1. **적응·콘텐츠 우선**: 가장 좁은 스마트폰(1열)에서 핵심 정보 우선순위를 먼저 확정한 뒤 큰 화면으로 확장합니다.
  2. **성능 및 덮어쓰기 감소**: 모바일 기기가 데스크톱 다단 CSS를 계산했다가 다시 취소하는 낭비를 줄입니다.
  3. **진입점 단순화**: 기본 스타일 1곳에 공통 규칙을 두고 `768px`·`1024px` 두 확장 구간만 관리합니다.
- **Flexbox vs Grid 선택 기준**:
  - **Flexbox (1차원 · 한 줄 기차)**: 로고 왼쪽·메뉴 오른쪽처럼 한 방향 정렬 → `.navbar`, `.hero-cta`, `.project-meta`
  - **CSS Grid (2차원 · 바둑판)**: 화면 폭에 따라 열 수가 1→2→3열로 변하고 모든 칸 너비가 일정해야 할 때 → `.projects-grid`, `.skills-grid`, `.about-meta`

---

### ③ 다크 모드 결정 & 유지 흐름 (보너스: 시스템 설정 자동 감지)

```mermaid
flowchart TD
    S["사이트 접속"] --> Q1{"localStorage에 저장된 테마가 있나?"}
    Q1 -- "있음" --> Saved["저장된 테마 복원"]
    Q1 -- "없음 (첫 방문)" --> Q2{"OS 시스템이 다크 모드인가?"}
    Q2 -- "예" --> Dark["다크 모드 선택"]
    Q2 -- "아니오" --> Light["라이트 모드 선택"]
    Saved --> Apply["data-theme 속성 + .dark-mode 클래스 동시 적용"]
    Dark --> Apply
    Light --> Apply
```

- **일원화된 테마 관리**: `renderTheme()`에서 `data-theme="dark"` 속성과 `classList.toggle('dark-mode', isDark)` 클래스를 함께 전환해 CSS 변수(`[data-theme="dark"], .dark-mode`)와 아이콘·`aria-pressed`가 항상 일치합니다.

---

### ④ GitHub API 비동기 처리 & 4가지 상태 화면

```mermaid
flowchart TD
    Start["페이지 열기 / 다시 시도 클릭"] --> Load["1. 로딩 화면 (스피너 + 불러오는 중)"]
    Load --> Fetch["fetch + async/await 요청"]
    Fetch -- "네트워크 오류 / HTTP 403 등" --> Err["3. 에러 화면 (불러올 수 없음 + 다시 시도 버튼)"]
    Fetch -- "응답 성공" --> Filter["filter 선별 (보관 및 비활성 저장소 제외)"]
    Filter -- "0개" --> Empty["4. 빈 화면 (표시할 프로젝트 없음)"]
    Filter -- "1개 이상" --> Success["2. 성공 화면 (map으로 카드 생성 후 Grid 표시)"]
```

- **오류 처리 2단계**: `if (!response.ok)`에서 HTTP 상태 코드와 **403 레이트 리밋(시간당 60회 초과)**을 먼저 구분하고, `try/catch`로 오프라인·네트워크 단절을 잡습니다.
- **배열 메서드 책임 분리 (`filter` + `map`)**:
  ```js
  // 선별(filter) 후 카드 HTML 생성(map)
  const buildProjectCardsMarkup = (repos) =>
    repos.filter(isDisplayableRepo).map(createProjectCardMarkup).join('');
  ```

---

### ⑤ 문의 폼 실시간 유효성 검사 흐름

```mermaid
flowchart LR
    Act["입력(input) 또는 제출(submit + preventDefault)"] --> Check{"이름 2자 이상 / 이메일 형식 / 메시지 5자 이상?"}
    Check -- "실패" --> Invalid["각 입력칸 아래 오류 표시 (#name-error 등) + 첫 오류 포커스"]
    Check -- "통과" --> Valid["접수 완료 안내 표시 (#form-status) + 폼 초기화"]
```

---

## 3. 시맨틱 태그 & 인터랙션 기준값 요약

### 시맨틱 태그 설계 기준 — *"이름표가 붙은 서랍장"*
- **기준**: 역할이 있는 구역은 시맨틱 태그(`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<figure>`, `<footer>`)를 쓰고, `<div>`는 단순 레이아웃 묶음에만 제한했습니다.
- **접근성 효과**: 최상단 `본문 바로가기(.skip-link)`와 랜드마크 태그, 폼 `<label for>`-`id` 매칭 덕분에 키보드와 스크린 리더 사용자가 페이지 구조를 정확히 탐색할 수 있습니다.

### 필수 인터랙션 6종 기준값 (`js/app.js` 상단 상수)

| 인터랙션 | 발동 기준 | 동작 |
| --- | --- | --- |
| **햄버거 메뉴** | `768px` 미만 `☰` 클릭 | 메뉴 열기/닫기 (`classList.toggle('active')`) |
| **부드러운 스크롤** | 상단 메뉴 클릭 | `event.preventDefault()` 후 부드럽게 섹션 이동 |
| **헤더 배경 변화** | 스크롤 **`60px`** 이상 | 헤더에 `.scrolled` 클래스 부여 (배경·구분선 표시) |
| **맨 위로 버튼** | 스크롤 **`300px`** 이상 | 우측 하단 `↑` 버튼 표시, 클릭 시 최상단 이동 |
| **다크 모드** | `🌙`/`☀️` 클릭 · OS 테마 | `data-theme` + `.dark-mode` 동시 토글, `localStorage` 유지 |
| **스크롤 애니메이션** | 요소 **`20%` (`0.2`)** 노출 | `IntersectionObserver`로 카드·제목이 부드럽게 등장 |

---

## 4. 어려운 용어 한 줄 사전

| 용어 | 쉬운 뜻 |
| --- | --- |
| **시맨틱 태그** | `<div>` 대신 `<header>`, `<nav>`, `<section>`처럼 **역할이 보이는 이름표 태그** |
| **모바일 퍼스트** | 작은 스마트폰 화면부터 먼저 만들고 큰 화면 규칙을 차례로 덧붙이는 설계 방식 |
| **DOM** | 브라우저가 HTML을 JavaScript로 조종할 수 있게 만들어 둔 **화면 조종판** |
| **이벤트 위임** | 자식 버튼마다 클릭 감지기를 달지 않고 **부모 박스에 하나만 달아** 대신 처리하는 기법 |
| **State(상태)** | 다크 모드 여부, 메뉴 열림, 로딩 상태 등을 모아 두는 **현재 상황 메모장** |
| **비동기 (`fetch`, `async/await`)** | 서버 응답을 기다리는 동안 화면이 멈추지 않게 하면서 위에서 아래로 읽기 쉽게 쓰는 방식 |
| **403 레이트 리밋** | GitHub가 비로그인 요청을 **시간당 60회**로 제한해 초과 시 일시 거절(`403`)하는 상태 |
| **`localStorage`** | 새로고침하거나 창을 닫아도 테마 같은 설정을 기억하는 **브라우저 개인 보관함** |
| **`IntersectionObserver`** | 스크롤할 때 특정 요소가 화면에 들어왔는지 자동으로 감지해 주는 브라우저 기능 |

---

## 5. 폴더 구조 · 실행 방법 · 한계

### 폴더 구조 (과제 지정 파일명 매핑)
```text
CDSY_portfolio/
├── index.html                                # 시맨틱 마크업 6개 섹션 (defer로 js/app.js 연결)
├── css/
│   └── styles.css                            # :root 변수, 다크 모드, 모바일 퍼스트(768px, 1024px)
├── js/
│   └── app.js                                # 상태 기반 렌더링, 이벤트 위임, API 4상태, 폼 검증
├── images/
│   ├── profile.jpg                           # About 프로필 이미지
│   ├── screenshot-desktop-skills.jpg         # 데스크톱 라이트 모드 캡처
│   ├── screenshot-mobile.png                 # 모바일 반응형 + 햄버거 메뉴 캡처
│   ├── screenshot-dark.jpg                   # 다크 모드 + GitHub 프로젝트 캡처
│   └── screenshot-contact-validation.jpg     # 문의 폼 오류 검사 캡처
└── README.md                                 # 프로젝트 안내 문서
```

### 실행 및 검증
```bash
git clone https://github.com/QWERQWER-qwer/CDSY_portfolio.git
cd CDSY_portfolio
```
- **로컬 실행**: VS Code **Live Server**로 `index.html` 실행 (외부 라이브러리·환경변수 불필요)
- **구문·제약 검증**: `node --check js/app.js` 통과(종료 코드 `0`), `var`·인라인 `onclick`·인라인 `style` 0건 확인

### 예외 처리 및 현재 한계
- **예외 처리**: API 오류/403 시 재시도 버튼 표시, `images/profile.jpg` 누락 시 이름 폴백 박스 표시, `localStorage` 차단 시 메모리 상태로 동작, 외부 폰트 실패 시 기본 고딕 폰트 대체
- **구현됨**: 반응형 6개 섹션, 다크 모드(`localStorage` + 시스템 감지), 인터랙션 6종, GitHub API 4상태 UI, Contact 폼 검증, GitHub Pages 배포
- **미구현 (한계)**: 문의 폼 실제 이메일 발송(백엔드 미연동), GitHub 저장소 30개 초과 페이지네이션, 언어 필터 UI(과제 조건에 따라 제외), 자동 E2E 테스트 및 Lighthouse 수치 측정
