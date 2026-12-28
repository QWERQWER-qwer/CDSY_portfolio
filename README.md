# 전민재 포트폴리오 웹사이트

> 외부 프레임워크 없이 **순수 HTML · CSS · JavaScript**만으로 만든 반응형 개인 포트폴리오입니다.  
> GitHub 공개 저장소를 자동으로 불러오고, 모바일 화면 대응·다크 모드·실시간 문의 폼 검사까지 한 번에 확인할 수 있습니다.

- **배포 사이트 (GitHub Pages)**: [https://qwerqwer-qwer.github.io/CDSY_portfolio/](https://qwerqwer-qwer.github.io/CDSY_portfolio/)
- **GitHub 저장소**: [https://github.com/QWERQWER-qwer/CDSY_portfolio](https://github.com/QWERQWER-qwer/CDSY_portfolio)
- **연동 API**: `https://api.github.com/users/QWERQWER-qwer/repos`

---

## 목차

1. [사진으로 보는 주요 기능](#1-사진으로-보는-주요-기능)
2. [폴더 구조와 사용 기술](#2-폴더-구조와-사용-기술)
3. [쉬운 말로 정리한 핵심 원리 6가지](#3-쉬운-말로-정리한-핵심-원리-6가지)
4. [어려운 용어 한 줄 사전](#4-어려운-용어-한-줄-사전)
5. [실행 방법과 예외·한계](#5-실행-방법과-예외한계)

---

## 1. 사진으로 보는 주요 기능

### ① 데스크톱 화면 & 기술 스택 (라이트 모드)

![데스크톱 라이트 모드 기술 스택 화면](images/screenshot-desktop-skills.jpg)

- **카드 자동 정렬 (CSS Grid)**: 화면이 넓으면 3열, 좁아지면 2열·1열로 카드가 알아서 줄을 맞춥니다.
- **마우스 반응 효과**: 카드에 마우스를 올리면 테두리가 파랗게 강조되고 살짝 떠오릅니다(`hover` + `transition` + `box-shadow`).
- **색상·간격 통일 (CSS 변수)**: `css/styles.css` 맨 위 `:root`에 대표 색상(`--color-primary`)과 여백(`--space-lg`)을 한 번만 정의해 버튼·배지·카드에 재사용했습니다.

---

### ② 모바일 반응형 & 햄버거 메뉴

![모바일 반응형 햄버거 메뉴 화면](images/screenshot-mobile.png)

- **화면 크기에 맞춘 변신**: 스마트폰 크기(`768px` 미만)에서는 상단 가로 메뉴가 숨고 오른쪽 위에 **햄버거 버튼(`☰`)**이 나타납니다.
- **메뉴 열고 닫기**: 버튼을 누르면 `✕`로 바뀌며 메뉴가 펼쳐지고(`classList.toggle('active')`), 링크 클릭·바깥 클릭·`ESC` 키·화면 확대 시 자동으로 닫힙니다.
- **한 줄 카드 배치**: 프로젝트 카드도 1열로 정리되어 가로 스크롤 없이 읽기 편합니다.

---

### ③ 다크 모드 & GitHub 프로젝트 자동 불러오기

![다크 모드와 GitHub API 프로젝트 카드 화면](images/screenshot-dark.jpg)

- **다크 모드 전환 & 기억**: 오른쪽 위 달(`🌙`)/해(`☀️`) 버튼을 누르면 어두운 화면으로 바뀌고, 브라우저 저장소(`localStorage`)에 기억해 새로고침해도 유지됩니다.
  - 처음 방문한 사람은 **컴퓨터/폰의 시스템 다크 모드 설정**(`prefers-color-scheme`)을 자동으로 감지해 적용합니다.
  - 코드에서는 `data-theme="dark"` 속성과 `.dark-mode` 클래스를 **동시에 전환**해 테마가 항상 일치하도록 관리합니다.
- **GitHub 저장소 자동 표시**: 새 프로젝트를 GitHub에 올릴 때마다 HTML을 고치지 않아도, `fetch`로 `QWERQWER-qwer`의 공개 저장소(9개)를 최신순으로 자동 불러옵니다.
- **맨 위로 버튼 & 헤더 변화**: 스크롤을 `60px` 내리면 상단 바 배경이 생기고, `300px` 이상 내리면 오른쪽 아래 파란 **맨 위로 버튼(`↑`)**이 나타납니다.

---

### ④ 문의 폼 실시간 유효성 검사

![Contact 폼 실시간 유효성 검사 화면](images/screenshot-contact-validation.jpg)

- **입력하자마자 검사**: 이름(2자 이상), 이메일(`@` 포함 형식), 메시지(5자 이상)를 입력할 때마다 실시간으로 확인합니다.
- **입력칸 바로 아래 안내**: 조건이 틀리면 입력창 테두리가 빨갛게 바뀌고, 바로 아래(`#name-error`, `#email-error`, `#message-error`)에 오류 문구가 뜹니다.
- **새로고침 방지**: `메시지 보내기`를 눌러도 `event.preventDefault()`로 페이지가 새로고침되지 않으며, 모든 칸이 맞으면 `#form-status`에 접수 완료 안내가 뜹니다.

---

## 2. 폴더 구조와 사용 기술

과제에서 지정한 파일 이름(`index.html`, `css/styles.css`, `js/app.js`, `images/`)에 맞춰 역할별로 분리했습니다.

```text
CDSY_portfolio/
├── index.html                                # 전체 화면 뼈대 (Hero, About, Skills, Projects, Contact, Footer)
├── css/
│   └── styles.css                            # 디자인, 다크 모드 색상 변수, 모바일·태블릿·데스크톱 반응형
├── js/
│   └── app.js                                # 버튼 동작, 상태 관리, 폼 검사, GitHub API 연동
├── images/
│   ├── profile.jpg                           # About 섹션 프로필 이미지
│   ├── screenshot-desktop-skills.jpg         # 데스크톱 라이트 모드 화면
│   ├── screenshot-mobile.png                 # 모바일 반응형 + 햄버거 메뉴 화면
│   ├── screenshot-dark.jpg                   # 다크 모드 + GitHub 프로젝트 화면
│   └── screenshot-contact-validation.jpg     # 문의 폼 오류 검사 화면
└── README.md                                 # 프로젝트 안내 문서
```

| 영역 | 사용한 기술 (외부 라이브러리 미사용) |
| --- | --- |
| **구조 (HTML5)** | 시맨틱 태그(`header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `footer`) |
| **디자인 (CSS3)** | CSS 변수(`:root`, `[data-theme="dark"], .dark-mode`), Flexbox, CSS Grid, 모바일 퍼스트(`768px`, `1024px`) |
| **동작 (JS ES6+)** | `defer`, `const`/`let`, `addEventListener` + 이벤트 위임, 중앙 `state` 렌더링, `fetch`/`async-await`, `IntersectionObserver`, `localStorage` |
| **배포** | GitHub Pages 정적 배포 |

---

## 3. 쉬운 말로 정리한 핵심 원리 6가지

발표나 질문에 바로 답할 수 있도록 **쉬운 비유 + 핵심 이유 + 짧은 코드**로 정리했습니다.

### ① 시맨틱 태그 — *"이름표가 붙은 서랍장"*
- **왜 쓰나요?**: 모든 칸을 `<div>`(이름 없는 상자)로 만들면 사람도 기계(스크린 리더·검색엔진)도 어디가 메뉴이고 어디가 본문인지 모릅니다.
- **설계 기준**: 역할이 있는 구역은 `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`를 쓰고, `<div>`는 단순 정렬 묶음에만 제한했습니다. 최상단 `본문 바로가기(.skip-link)`와 랜드마크 태그 덕분에 키보드·스크린 리더 접근성도 높아집니다.

---

### ② 모바일 퍼스트 & Flexbox vs Grid — *"작은 화면부터 키우기 + 기차 vs 바둑판"*
- **모바일 퍼스트(작은 화면 우선)로 시작한 3가지 이유**:
  1. **적응·콘텐츠 우선**: 좁은 스마트폰(1열)에서 꼭 필요한 내용부터 깔끔히 정리한 뒤 큰 화면으로 확장합니다.
  2. **성능 및 불필요한 덮어쓰기 감소**: 모바일 기기가 데스크톱 다단 스타일을 먼저 계산했다가 다시 취소하는 낭비를 줄입니다.
  3. **진입점 단순화**: 기본 스타일 1곳에 공통 규칙을 두고, `768px`·`1024px` 두 구간에만 확장 규칙을 적어 관리가 쉽습니다.

| 화면 크기 | 구분 | 바뀌는 점 (`css/styles.css`) |
| --- | --- | --- |
| **`768px` 미만** | 모바일 (기본) | 메뉴 숨김 + 햄버거 버튼 표시, 전체 1열 배치 |
| **`768px` 이상** | 태블릿 | 햄버거 숨김 + 상단 가로 메뉴 표시, About 2열, Footer 가로 정렬 |
| **`1024px` 이상** | 데스크톱 | Hero 2열, Contact 2열, 여백·제목 크기 확대 |

- **Flexbox vs Grid 선택 기준**:
  - **Flexbox (한 줄 기차)**: 로고는 왼쪽, 메뉴는 오른쪽처럼 **한 방향(가로 1줄)** 정렬 → `.navbar`, `.hero-cta`, `.project-meta`
  - **CSS Grid (바둑판 진열장)**: 화면 폭에 따라 열 수가 1→2→3열로 바뀌고 모든 행의 칸 너비가 같아야 할 때 → `.projects-grid`, `.skills-grid`, `.about-meta`

---

### ③ DOM 선택과 `addEventListener` — *"리모컨 연결하기"*
- `<script src="js/app.js" defer>`로 HTML이 다 그려진 뒤 JS가 안전하게 실행되도록 했습니다.
- `js/app.js` 상단 `dom` 객체에 `querySelector` / `querySelectorAll`로 요소를 모아 두고 `addEventListener`로 이벤트를 연결했습니다.
- **`addEventListener`를 선택한 3가지 이유**:
  1. **HTML과 JS 분리**: HTML에 `onclick`을 쓰지 않아 구조와 동작을 따로 깔끔하게 관리합니다.
  2. **여러 이벤트·옵션·중복 제어**: 기존 클릭 동작을 덮어쓰지 않고, `scroll`에 `{ passive: true }` 옵션을 주어 스크롤 성능을 지킵니다.
  3. **이벤트 위임**: 에러 화면의 `다시 시도` 버튼(`#retry-projects-btn`)은 나중에 동적으로 생기지만, 상위 고정 박스(`#projects-status`)에 리스너를 **딱 한 번**만 걸어 중복 등록을 막았습니다.

```js
// 이벤트 위임: 동적 생성되는 재시도 버튼을 상위 고정 컨테이너에서 한 번만 처리
dom.projectsStatus.addEventListener('click', (event) => {
  if (event.target.closest('#retry-projects-btn')) fetchProjects();
});
```

---

### ④ ES6+ 문법과 `filter` · `map` — *"골라내고(filter) 찍어내기(map)"*
- 오래된 `var` 대신 안전한 `const`/`let`만 사용했고, 구조분해 할당과 템플릿 리터럴로 카드 HTML을 읽기 쉽게 조립했습니다.
- **카드 변환의 2단계 책임 분리**:
  - **`filter` (선별 책임)**: `isDisplayableRepo`로 보관(`archived`)·비활성(`disabled`)되거나 필수 정보가 빠진 저장소를 먼저 걸러냅니다.
  - **`map` (생성 책임)**: 통과한 저장소 배열을 1개씩 `<article class="project-card">` HTML 문자열로 변환합니다.

```js
// 1단계: 보여줄 저장소만 선별(filter) → 2단계: 카드 HTML 생성(map)
const buildProjectCardsMarkup = (repos) =>
  repos.filter(isDisplayableRepo).map(createProjectCardMarkup).join('');
```

---

### ⑤ `fetch` · `async/await`와 4가지 상태 화면 — *"카페 진동벨"*
- 인터넷으로 GitHub 데이터를 가져오는 동안은 시간이 걸립니다. 손님에게 빈 화면만 보여주지 않고 **지금 어떤 상황인지 4가지 화면**으로 알려줍니다.
- `try/catch`(인터넷 끊김 감지)와 `if (!response.ok)`(HTTP 오류·403 요청 초과 감지) 두 단계로 오류를 잡습니다.

| 상태 | 언제 나타나나요? | 화면에 보이는 내용 (`renderProjects()`) |
| --- | --- | --- |
| **1. 로딩 (`loading`)** | GitHub에 요청을 보낸 직후 | 회전 스피너 + `"프로젝트를 불러오는 중..."` |
| **2. 성공 (`success`)** | 저장소를 정상적으로 받았을 때 | 최신 업데이트순 프로젝트 카드 Grid *(상단 3번 사진)* |
| **3. 에러 (`error`)** | 인터넷 끊김 또는 **403 요청 한도 초과(시간당 60회)** | `"프로젝트를 불러올 수 없습니다"` + 원인 안내 + **`다시 시도` 버튼** |
| **4. 빈 상태 (`empty`)** | 공개 저장소가 0개일 때 | `"표시할 프로젝트가 없습니다"` |

---

### ⑥ 이벤트 → 상태(`state`) → 화면(`render`) 흐름 — *"주방 주문서 방식"*
- 버튼 클릭, `ESC` 키, 스크롤, 폼 입력 때마다 화면 요소를 제각각 고치면 메뉴 상태나 테마 아이콘이 어긋나기 쉽습니다.
- 그래서 **모든 이벤트는 중앙 `state` 객체(주문서)만 수정하고, 화면 변경은 전담 `render*()` 함수만 담당**하도록 분리했습니다. (React의 상태-렌더링 원리와 동일하며, 스크롤 이벤트처럼 상태가 바뀌지 않았을 때는 불필요한 화면 재계산을 건너뜁니다.)

```text
[사용자 행동(클릭·입력·스크롤)] ──▶ [state 값 변경] ──▶ [render*() 함수가 화면 갱신]
```

- **다크 모드**: 클릭 → `state.theme` 변경 & `localStorage` 저장 → `renderTheme()`가 `data-theme="dark"`와 `.dark-mode` 클래스 동시 반영
- **모바일 메뉴**: 클릭·ESC·바깥 클릭 → `state.isMenuOpen` 변경 → `renderMenu()`가 `.active` 클래스와 `aria-expanded` 갱신
- **문의 폼**: 입력·제출 → `state.form` 오류 상태 갱신 → `renderForm()`이 `#name-error` 등 필드 아래 문구와 `.is-invalid` 테두리 갱신

#### 인터랙션 6종 기준값 요약

| 인터랙션 | 발동 조건 (기준값) | 동작 |
| --- | --- | --- |
| **햄버거 메뉴** | `☰` 버튼 클릭 (`768px` 미만) | 메뉴 열기/닫기 (`classList.toggle('active')`) |
| **부드러운 스크롤** | 상단 메뉴 링크 클릭 | 해당 섹션으로 부드럽게 이동 + 모바일 메뉴 닫기 |
| **헤더 배경 변화** | 스크롤 **`60px`** 이상 | 상단 바에 반투명 배경과 구분선 추가 (`.scrolled`) |
| **맨 위로 버튼** | 스크롤 **`300px`** 이상 | 오른쪽 아래 `↑` 버튼 표시, 클릭 시 최상단 이동 |
| **다크 모드** | `🌙`/`☀️` 클릭 또는 OS 테마 | `data-theme` + `.dark-mode` 토글, `localStorage` 유지 |
| **스크롤 등장 효과** | 요소 **`20%` (`0.2`)** 노출 시 | `IntersectionObserver`로 카드·제목이 부드럽게 등장 |

---

## 4. 어려운 용어 한 줄 사전

| 용어 | 쉬운 설명 |
| --- | --- |
| **시맨틱 태그** | `<div>` 대신 `<header>`, `<nav>`, `<section>`처럼 **역할이 드러나는 이름표 태그**를 쓰는 것 |
| **모바일 퍼스트** | 스마트폰 화면 디자인을 먼저 만들고, 태블릿(`768px`)·PC(`1024px`)로 넓어질 때 규칙을 덧붙이는 방식 |
| **DOM** | 브라우저가 HTML 코드를 JavaScript로 다룰 수 있게 트리 구조로 만들어 둔 **화면 조종판** |
| **이벤트 위임** | 자식 버튼마다 클릭 감지기를 달지 않고, **부모 박스에 딱 하나만 달아** 자식 클릭을 대신 처리하는 기법 |
| **State(상태)** | 지금 다크 모드인지, 메뉴가 열렸는지, 로딩 중인지 저장해 두는 **현재 상황 메모장** |
| **비동기 (`fetch`, `async/await`)** | 서버 응답을 기다리는 동안 화면이 멈추지 않게 처리하면서도, 코드는 위에서 아래로 읽기 쉽게 쓰는 방식 |
| **403 레이트 리밋** | GitHub가 로그인 없는 요청을 **시간당 60회**로 제한해, 초과 시 일시적으로 거절(`403`)하는 상태 |
| **`localStorage`** | 페이지를 새로고침하거나 닫았다 열어도 다크 모드 같은 설정을 기억해 두는 **브라우저 개인 보관함** |
| **`IntersectionObserver`** | 사용자가 스크롤해서 특정 카드가 화면에 들어왔는지 브라우저가 자동으로 감지해 주는 기능 |

---

## 5. 실행 방법과 예외·한계

### 로컬 실행 및 GitHub Pages 배포
```bash
git clone https://github.com/QWERQWER-qwer/CDSY_portfolio.git
cd CDSY_portfolio
```
- **로컬 확인**: VS Code에서 폴더를 열고 `index.html`을 **Live Server**로 실행 (또는 브라우저로 직접 열기)
- **GitHub Pages 배포**: GitHub 저장소 → **Settings** → **Pages** → Branch를 **`main` / `(root)`**로 선택 후 **Save** → 약 1~2분 뒤 `https://qwerqwer-qwer.github.io/CDSY_portfolio/` 접속
- **구문 검증**: `node --check js/app.js` 통과(종료 코드 `0`), `var`·인라인 `onclick`·인라인 `style` 0건 확인

### 문제가 생겼을 때 동작 (예외 처리)
- **GitHub API 오류 / 403 한도 초과**: 안내 문구와 `다시 시도` 버튼 표시
- **프로필 사진(`images/profile.jpg`) 누락**: 깨진 아이콘 대신 이름 폴백 박스 자동 표시
- **시크릿 모드(`localStorage` 차단)**: 오류 없이 현재 화면에서만 다크 모드 정상 작동
- **외부 폰트 로드 실패**: PC·모바일 기본 고딕 폰트로 자동 대체

### 현재 구현 범위와 한계
- **구현됨**: 반응형 6개 섹션, 다크 모드(`localStorage` + 시스템 감지), 인터랙션 6종, GitHub API 4가지 상태 UI, Contact 폼 실시간 검증, 프로필 이미지 및 스크린샷 4종
- **미구현 (한계)**:
  - **문의 폼 실제 메일 발송**: 백엔드 서버가 없어 검증 통과 시 화면에 접수 완료 안내만 표시합니다.
  - **30개 초과 저장소 페이지네이션 & 언어 필터 UI**: GitHub 기본 1페이지(최대 30개)를 조회하며, 필터 버튼은 과제 조건에 따라 제외했습니다.
  - **자동 E2E 테스트 / Lighthouse 성능 점수 측정**: 수동 브라우저 확인과 구문·제약 검사만 완료했습니다.
