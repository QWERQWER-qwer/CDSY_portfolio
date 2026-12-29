# 전민재 포트폴리오 웹사이트

> 외부 프레임워크 없이 **순수 HTML · CSS · JavaScript**만으로 만든 반응형 개인 포트폴리오입니다.  
> **완성 사진 → 순서도 → 과제 목표 6가지(쉬운 비유 + 설명 답변)** 순으로 정리해 평가자와 발표자 모두 쉽게 이해할 수 있도록 구성했습니다.

- **배포 사이트 (GitHub Pages)**: [https://qwerqwer-qwer.github.io/CDSY_portfolio/](https://qwerqwer-qwer.github.io/CDSY_portfolio/)
- **GitHub 저장소**: [https://github.com/QWERQWER-qwer/CDSY_portfolio](https://github.com/QWERQWER-qwer/CDSY_portfolio)
- **연동 API**: `https://api.github.com/users/QWERQWER-qwer/repos`

---

## 목차

1. [사진으로 보는 완성 화면](#1-사진으로-보는-완성-화면)
2. [순서도로 한눈에 보는 동작 원리](#2-순서도로-한눈에-보는-동작-원리)
3. [과제 목표 6가지 (쉬운 비유 & 설명 답변)](#3-과제-목표-6가지-쉬운-비유--설명-답변)
4. [보너스 과제 구현 여부 & 인터랙션 기준값](#4-보너스-과제-구현-여부--인터랙션-기준값)
5. [폴더 구조 · 실행 방법 · 한계](#5-폴더-구조--실행-방법--한계)

---

## 1. 사진으로 보는 완성 화면

### ① 데스크톱 화면 (라이트 모드 · 기술 스택)
![데스크톱 라이트 모드 기술 스택 화면](images/screenshot-desktop-skills.jpg)
- **CSS Grid**로 카드가 3열로 자동 배치되고, 마우스를 올리면 테두리 강조·살짝 떠오름(`hover` + `transition` + `box-shadow`)이 동작합니다.
- `css/styles.css`의 `:root` 변수(`--color-primary`, `--space-lg`, `--radius-md`)를 버튼·배지·카드에 재사용해 스타일을 통일했습니다.

### ② 모바일 반응형 & 햄버거 메뉴
![모바일 반응형 햄버거 메뉴 화면](images/screenshot-mobile.png)
- 화면 폭이 `768px` 미만이면 가로 메뉴가 숨고 **햄버거 버튼(`☰`/`✕`)**이 나타납니다(`classList.toggle('active')`).
- 카드도 1열로 정리되어 모바일에서 가로 스크롤 없이 볼 수 있습니다.

### ③ 다크 모드 & GitHub 프로젝트 자동 연동
![다크 모드와 GitHub API 프로젝트 카드 화면](images/screenshot-dark.jpg)
- `🌙`/`☀️` 버튼으로 테마를 바꾸면 `localStorage`에 저장되어 새로고침해도 유지됩니다.
- GitHub API에서 `QWERQWER-qwer`의 공개 저장소 9개를 최신순으로 자동 불러오며, 스크롤 `300px` 이상에서 오른쪽 아래 **맨 위로 버튼(`↑`)**이 나타납니다.

### ④ 문의 폼 실시간 유효성 검사
![Contact 폼 실시간 유효성 검사 화면](images/screenshot-contact-validation.jpg)
- 이름(2자 이상), 이메일 형식, 메시지(5자 이상)를 입력 즉시 검사해 각 칸 바로 아래(`#name-error`, `#email-error`, `#message-error`)에 빨간 오류 문구를 표시합니다.

---

## 2. 순서도로 한눈에 보는 동작 원리

### ① 전체 동작 흐름 (이벤트 → 상태 → 화면)
```mermaid
flowchart LR
    A["사용자 행동 (클릭, 스크롤, 입력)"] --> B["addEventListener 감지"]
    B --> C["중앙 state 객체 변경"]
    C --> D["render 함수가 화면 갱신"]
```

### ② 반응형(모바일 퍼스트) 화면 확장
```mermaid
flowchart LR
    M["모바일 기본 (768px 미만) - 1열, 햄버거 메뉴"] --> T["태블릿 (768px 이상) - 가로 메뉴, About 2열"]
    T --> D["데스크톱 (1024px 이상) - Hero 2열, Contact 2열"]
```

### ③ 다크 모드 결정 & 유지 (보너스: 시스템 다크 모드 감지)
```mermaid
flowchart TD
    S["사이트 접속"] --> Q1{"localStorage에 저장된 테마가 있나?"}
    Q1 -- "있음" --> Saved["저장된 테마 복원"]
    Q1 -- "없음 (첫 방문)" --> Q2{"OS 시스템이 다크 모드인가?"}
    Q2 -- "예" --> Dark["다크 모드 선택"]
    Q2 -- "아니오" --> Light["라이트 모드 선택"]
    Saved --> Apply["data-theme 속성 + .dark-mode 클래스 동시 반영"]
    Dark --> Apply
    Light --> Apply
```

### ④ GitHub API 비동기 처리 & 4가지 상태 분기
```mermaid
flowchart TD
    Start["페이지 열기 / 다시 시도 클릭"] --> Load["1. 로딩 화면 (스피너 + 불러오는 중)"]
    Load --> Fetch["fetch + async/await 요청"]
    Fetch -- "네트워크 오류 / HTTP 403 등" --> Err["3. 에러 화면 (불러올 수 없음 + 다시 시도 버튼)"]
    Fetch -- "응답 성공" --> Filter["filter 선별 (보관 및 비활성 저장소 제외)"]
    Filter -- "0개" --> Empty["4. 빈 화면 (표시할 프로젝트 없음)"]
    Filter -- "1개 이상" --> Success["2. 성공 화면 (map으로 카드 생성 후 Grid 표시)"]
```

### ⑤ 문의 폼 실시간 유효성 검사
```mermaid
flowchart LR
    Act["입력(input) 또는 제출(submit + preventDefault)"] --> Check{"이름 2자 이상 / 이메일 형식 / 메시지 5자 이상?"}
    Check -- "실패" --> Invalid["각 입력칸 아래 오류 표시 (#name-error 등) + 첫 오류 포커스"]
    Check -- "통과" --> Valid["접수 완료 안내 표시 (#form-status) + 폼 초기화"]
```

---

## 3. 과제 목표 6가지 (쉬운 비유 & 설명 답변)

### 목표 ① HTML 시맨틱 태그를 왜 사용하는가?
- **쉬운 비유 — *"학교 건물 이름표"***: 교실·교무실·화장실 이름표가 붙어 있어야 각 공간의 역할을 바로 알 수 있듯, HTML도 `<div>`만 쌓지 않고 구역별 역할을 이름표 태그로 표현합니다.
- **설계 기준**: 역할이 있는 구역은 시맨틱 태그를 쓰고, `<div>`는 단순 정렬 컨테이너에만 제한했습니다.

| 태그 | 이 프로젝트에서의 역할 ([index.html](index.html)) |
| --- | --- |
| `<header>` / `<nav>` | 상단 고정 바 및 각 섹션 이동 메뉴 (`aria-label="주요 메뉴"`) |
| `<main>` | 페이지 핵심 본문 (문서당 1회 사용, 최상단 `.skip-link` 본문 바로가기 연결) |
| `<section>` | 주제별 구역 분리 (Hero, About, Skills, Projects, Contact) |
| `<article>` | 독립적으로 읽히는 콘텐츠 (자기소개 본문, 기술 카드, GitHub 프로젝트 카드) |
| `<figure>` / `<footer>` | 프로필 사진 영역(`alt` 설명 포함) / 하단 저작권 및 소셜 링크 |
| `<label for>` + `id` | 입력창 이름표 1:1 매칭 (스크린 리더·클릭 접근성 향상) |

> **평가자에게 설명할 답변**  
> "시맨틱 태그는 HTML 요소의 역할을 명확히 드러내기 위해 사용합니다. 저는 상단 메뉴를 `header`와 `nav`로 구성하고, 주요 내용을 `main` 안에서 주제별 `section`과 독립 카드 `article`로 나누었습니다. 최상단 본문 바로가기 링크, 이미지 `alt`, 폼 `label` 매칭을 함께 적용해 코드 가독성과 웹 접근성을 높였습니다."

---

### 목표 ② Flexbox와 Grid의 차이, 그리고 모바일 퍼스트 전략
- **쉬운 비유 — *"기차(Flexbox) vs 바둑판(Grid)"***:
  - **Flexbox (1차원 · 한 줄 정렬)**: 로고는 왼쪽, 메뉴는 오른쪽처럼 한 방향으로 정렬할 때 → `.navbar`, `.hero-cta`, `.project-meta`
  - **CSS Grid (2차원 · 가로·세로 격자)**: 화면 폭에 따라 1→2→3열로 자동 배치되고 모든 카드 너비가 균일해야 할 때 → `.projects-grid`, `.skills-grid`, `.about-meta`
- **Grid 핵심 코드 해석 (`css/styles.css`)**:
  ```css
  grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
  gap: var(--space-lg);
  ```
  - `auto-fit`: 남는 공간에 맞춰 열 개수를 자동 조절 / `minmax(min(280px, 100%), 1fr)`: 최소 `280px`(초소형 화면은 `100%`)을 지키며 남은 폭을 균등 분배.
- **모바일 퍼스트(`min-width`)로 시작한 3가지 이유**:
  1. **적응·콘텐츠 우선**: 가장 좁은 스마트폰(1열)에서 핵심 정보 우선순위를 먼저 확정한 뒤 큰 화면으로 확장합니다.
  2. **성능 및 CSS 덮어쓰기 감소**: 모바일 기기가 데스크톱 다단 규칙을 먼저 계산했다가 다시 취소하는 낭비를 줄입니다.
  3. **진입점 단순화**: 기본 스타일 1곳에 공통 규칙을 두고 `768px`(태블릿)·`1024px`(데스크톱) 두 구간에만 확장 규칙을 적어 관리가 쉽습니다.
- **CSS 변수(`:root`) 재사용**: `--color-primary`를 버튼·로고·언어 배지·포커스 링에 공통 사용해 `[data-theme="dark"], .dark-mode` 한 곳만 바꾸면 전체 테마가 일괄 전환됩니다.

> **평가자에게 설명할 답변**  
> "Flexbox는 한 방향 정렬에 적합해 네비게이션에 사용했고, Grid는 가로·세로를 동시에 관리하기 좋아 프로젝트 카드에 `auto-fit`과 `minmax`로 적용했습니다. 또한 적응 우선·모바일 성능·진입점 단순화를 위해 모바일 기본 스타일에서 `768px`과 `1024px`로 확장하는 모바일 퍼스트로 작성했습니다."

---

### 목표 ③ `querySelector`로 DOM 선택하고 `addEventListener`로 연결하는 흐름
- **쉬운 비유 — *"리모컨과 TV"***:
  1. `querySelector` / `querySelectorAll`: 조작할 TV(HTML 요소)를 찾아 `dom` 객체에 모음 (`<script src="js/app.js" defer>`로 HTML 파싱 후 실행 보장)
  2. `addEventListener`: 리모컨 버튼 클릭·스크롤·입력을 감지
  3. DOM 조작 (`classList.toggle`, `textContent`, `innerHTML`): 화면을 실제로 변경
- **`addEventListener`를 선택한 3가지 이유**:
  1. **관심사 분리**: HTML에 인라인 `onclick`을 쓰지 않아 구조와 동작을 독립 관리합니다.
  2. **다중 리스너·옵션·중복 제어**: 기존 이벤트를 덮어쓰지 않고, 스크롤에 `{ passive: true }` 옵션을 주어 성능을 확보합니다.
  3. **이벤트 위임**: 에러 화면에서 동적으로 생기는 `다시 시도` 버튼(`#retry-projects-btn`)을 상위 고정 박스(`#projects-status`)의 단일 리스너로 처리해 중복 등록을 방지합니다.

```js
// 이벤트 위임 예시 (js/app.js)
dom.projectsStatus.addEventListener('click', (event) => {
  if (event.target.closest('#retry-projects-btn')) fetchProjects();
});
```

> **평가자에게 설명할 답변**  
> "`defer`로 HTML이 준비된 뒤 `querySelector`로 요소를 선택하고, `addEventListener`로 이벤트를 연결했습니다. 인라인 `onclick` 대신 `addEventListener`를 사용하면 HTML과 JS를 분리할 수 있고, 옵션·중복 제어는 물론 동적 재시도 버튼에 이벤트 위임까지 깔끔하게 적용할 수 있습니다."

---

### 목표 ④ 화살표 함수, 구조분해 할당, 배열 메서드(`filter` · `map` · `forEach`), 템플릿 리터럴
- **쉬운 비유 — *"상자에서 꺼내기(구조분해) & 과일 주스 만들기(filter·map)"***:
  - **화살표 함수 (`=>`)**: 이벤트 콜백과 짧은 함수를 간결하게 표현 (`var` 금지, `const`/`let`만 사용)
  - **구조분해 할당**: GitHub 응답 객체 상자에서 필요한 속성만 한 줄로 추출 (`const { name, description, html_url: htmlUrl, language, stargazers_count: stars } = repo;`)
  - **`filter` (골라내기 — 선별 책임)**: 보관(`archived`)·비활성(`disabled`)되거나 필수 정보가 빠진 저장소를 먼저 제외
  - **`map` (변환하기 — 생성 책임)**: 선별된 저장소 배열을 1개씩 HTML 카드 문자열로 변환 후 `join('')`으로 결합
  - **`forEach` (하나씩 작업)**: 앵커 링크·입력 필드에 이벤트를 일괄 등록
  - **템플릿 리터럴 (`` `${변수}` ``)**: 추출한 값을 HTML 카드 문자열에 직관적으로 삽입

```js
// 선별(filter) + 카드 HTML 생성(map) 책임 분리 (js/app.js)
const buildProjectCardsMarkup = (repos) =>
  repos.filter(isDisplayableRepo).map(createProjectCardMarkup).join('');
```

> **평가자에게 설명할 답변**  
> "구조분해 할당으로 GitHub API 객체에서 이름·언어·별 수 등 필요한 값만 꺼내고, `filter`로 표시 가능한 저장소만 선별한 뒤 `map`과 템플릿 리터럴로 HTML 카드를 생성했습니다. 이를 통해 선별과 생성 책임을 분리하고 간결한 선언형 코드를 유지했습니다."

---

### 목표 ⑤ `fetch`와 `async/await`, API 4가지 상태 처리 & 403 레이트 리밋
- **왜 비동기 처리를 쓰나요?**: GitHub 응답을 기다리는 동안 페이지 전체가 멈추지 않고 다크 모드 전환이나 메뉴 클릭이 계속 가능하도록 하기 위함입니다.
- **쉬운 비유 — *"식당 주문 4가지 상태"***:

| 상태 (`state.projects.status`) | 식당 비유 | 이 프로젝트 화면 (`renderProjects()`) |
| --- | --- | --- |
| **로딩 (`loading`)** | 주문하고 음식을 기다리는 중 | 회전 스피너 + `"프로젝트를 불러오는 중..."` |
| **성공 (`success`)** | 음식이 정상적으로 나옴 | 최신 업데이트순 프로젝트 카드 Grid 렌더링 |
| **에러 (`error`)** | 주문 과정에 문제 발생 | `"프로젝트를 불러올 수 없습니다"` + 상세 원인 + **`다시 시도` 버튼** |
| **빈 상태 (`empty`)** | 주문은 됐지만 준비된 음식이 없음 | `"표시할 프로젝트가 없습니다"` 안내 표시 |

- **403 레이트 리밋과 2단계 오류 처리**: GitHub 비인증 요청은 무료 시식 코너처럼 **시간당 60회 제한(레이트 리밋)**이 있습니다. `fetch()`는 403·404 같은 HTTP 오류에서 자동으로 `catch`로 가지 않으므로, **1단계 `if (!response.ok)`**에서 `403` 및 `X-RateLimit-Remaining === '0'`을 확인하고 **2단계 `try/catch`**에서 네트워크 단절 오류를 처리했습니다.

> **평가자에게 설명할 답변**  
> "`fetch`와 `async/await`로 GitHub API를 비동기 호출해 데이터를 기다리는 동안에도 다른 기능이 멈추지 않게 했습니다. `response.ok` 검사로 403 레이트 리밋(시간당 60회 초과)을 구분하고 `try/catch`로 네트워크 오류를 잡아 로딩·성공·에러·빈 상태 4가지 UI와 재시도 버튼을 구현했습니다."

---

### 목표 ⑥ 이벤트 → 상태(`state`) 변경 → DOM 렌더링 (React 흐름의 기초)
- **쉬운 비유 — *"학교 출석부(State)와 출석 현황판(Render)"***:
  - 출석부(`state`)를 안 고치고 현황판(화면)만 여기저기서 수정하면 기록과 화면이 어긋납니다.
  - 모든 이벤트는 중앙 `state` 객체만 수정하고, 화면 변경은 전담 `render*()` 함수만 맡겨 **항상 상태와 화면이 일치**하도록 설계했습니다. (스크롤 시 값이 바뀌지 않으면 불필요한 리렌더도 건너뜁니다.)
- **적용한 4가지 상태 흐름**:
  1. **다크 모드**: 클릭 → `state.theme` 변경 & `localStorage` 저장 → `renderTheme()`가 `data-theme="dark"`와 `.dark-mode` 클래스를 동시 토글
  2. **모바일 메뉴**: 클릭·ESC·바깥 클릭 → `state.isMenuOpen` 변경 → `renderMenu()`가 `.active` 클래스와 `aria-expanded` 갱신
  3. **GitHub API**: 호출·재시도 → `state.projects.status` 변경 → `renderProjects()`가 4가지 상태 화면 전환
  4. **문의 폼**: `input`·`submit`(`event.preventDefault()`) → `state.form` 오류 갱신 → `renderForm()`이 `#name-error` 등 필드별 인라인 오류와 `#form-status` 결과 표시
- **React와의 연결**:

| 순수 JavaScript (이 프로젝트) | React |
| --- | --- |
| 중앙 `state` 객체로 상태 보관 | `useState` 등으로 상태 관리 |
| `addEventListener`로 이벤트 연결 | `onClick`, `onChange` 등으로 연결 |
| 상태 변경 후 `render*()` 직접 호출 | 상태 변경 시 React가 자동 리렌더링 |

> **평가자에게 설명할 답변**  
> "사용자 이벤트가 발생하면 중앙 `state` 객체의 값만 변경하고, 전담 `render` 함수가 그 상태를 읽어 DOM을 갱신하도록 분리했습니다. 다크 모드, 모바일 메뉴, GitHub API, 문의 폼 4곳에 일관되게 적용했으며, 이는 React의 상태 기반 렌더링 원리의 기초가 됩니다."

---

## 4. 보너스 과제 구현 여부 & 인터랙션 기준값

### 보너스 과제 4가지 구현 현황 (정직한 구분)

| 보너스 과제 | 구현 여부 | 비고 |
| --- | :---: | --- |
| **시스템 다크 모드 자동 감지 (`prefers-color-scheme`)** | **구현** | 최초 방문(저장값 없음) 시 OS 다크 모드 자동 적용, 수동 변경 시 `localStorage` 우선 유지 |
| 언어별 프로젝트 필터링 버튼 | 미구현 | 별도 필터 UI 없이 깔끔한 카드 목록으로 구성 *(내부 코드에서는 `filter`로 보관·비활성 저장소 선별)* |
| 타이핑 효과 | 미구현 | 정적 Hero 문구로 구성 |
| 문의 폼 실제 이메일 전송 | 미구현 | 정적 사이트(GitHub Pages)로 클라이언트 검증 + 접수 완료 안내까지만 구현 |

### 필수 인터랙션 6종 커스텀 기준값 (`js/app.js` 상단 상수)

| 인터랙션 | 발동 기준값 | 동작 |
| --- | --- | --- |
| **햄버거 메뉴 토글** | `768px` 미만 `☰` 클릭 | 메뉴 열기/닫기 (`classList.toggle('active')`) |
| **부드러운 스크롤** | 상단 메뉴 클릭 | `event.preventDefault()` 후 부드럽게 섹션 이동 |
| **네비게이션 배경 변화** | 스크롤 **`60px`** 이상 | 헤더에 `.scrolled` 부여 (반투명 배경·구분선 표시) |
| **스크롤 탑 버튼** | 스크롤 **`300px`** 이상 | 우측 하단 `↑` 표시, 클릭 시 최상단 부드럽게 이동 |
| **다크 모드** | `🌙`/`☀️` 클릭 · OS 테마 | `data-theme="dark"` + `.dark-mode` 동시 토글, `localStorage` 유지 |
| **스크롤 애니메이션** | 요소 **`0.2` (20%)** 노출 | `IntersectionObserver`로 헤더·블록·개별 카드 등장 후 `unobserve()` |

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
└── README.md                                 # 프로젝트 안내 및 발표 가이드 문서
```

### 실행 및 검증
```bash
git clone https://github.com/QWERQWER-qwer/CDSY_portfolio.git
cd CDSY_portfolio
```
- **로컬 실행**: VS Code **Live Server**로 `index.html` 실행 (외부 라이브러리·환경변수 불필요)
- **구문·제약 검증**: `node --check js/app.js` 통과(종료 코드 `0`), `var`·인라인 `onclick`·인라인 `style` 0건 확인

### 예외 처리 및 한계
- **예외 처리**: API 오류/403 시 재시도 버튼 표시, `images/profile.jpg` 누락 시 이름 폴백 박스 표시, `localStorage` 차단 시 메모리 상태 동작, 외부 폰트 실패 시 기본 고딕 폰트 대체
- **구현됨**: 반응형 6개 섹션, 다크 모드(`localStorage` + 시스템 감지), 인터랙션 6종, GitHub API 4상태 UI, Contact 폼 실시간 검증, GitHub Pages 배포
- **미구현 (한계)**: 문의 폼 실제 이메일 발송(백엔드 미연동), GitHub 저장소 30개 초과 페이지네이션, 언어 필터 UI·타이핑 효과, 자동 E2E 테스트 및 Lighthouse 수치 측정
