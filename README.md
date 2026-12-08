# 코디세이 올인원 1-1: 나를 소개하는 웹페이지 처음부터 만들기

순수 HTML, CSS, JavaScript만으로 반응형 포트폴리오 웹사이트를 처음부터 끝까지 만드는 올인원 1-1 미션 문서입니다. 미션 원문(Markdown)을 그대로 올려 두었습니다.

## 미션 문서

- [올인원 1-1: 나를 소개하는 웹페이지 처음부터 만들기](AllinOne_1-1_나를_소개하는_웹페이지_처음부터_만들기.md)

## 미션 요약

- **핵심 목표**: "사용자 이벤트 → 상태 변경 → DOM 업데이트" 흐름을 결과물로 체득하기 (React 학습의 기초)
- **최종 결과물**: Hero·About·Skills·Projects·Contact·Footer 섹션을 갖춘 반응형 포트폴리오 웹사이트 1개
- **인터랙션**: 다크 모드 토글(로컬스토리지로 유지), 햄버거 메뉴, 부드러운 스크롤, 스크롤 탑 버튼, 스크롤 애니메이션(Intersection Observer), 폼 유효성 검사
- **외부 API**: GitHub API(`https://api.github.com/users/{아이디}/repos`)로 저장소 목록을 가져와 Projects 섹션에 렌더링, 로딩·성공·에러·빈 상태 UI 처리
- **배포**: GitHub Pages
- **제약 사항**: React·Vue·jQuery·Bootstrap·Tailwind 등 외부 라이브러리 사용 금지 (아이콘·웹 폰트는 허용), `var` 대신 `const`/`let`, 인라인 스타일과 `onclick` 속성 금지

## 미션 진행 체크리스트

미션 원문의 필수 요구사항을 작업 순서대로 정리했습니다. 브라우저에서 동작을 확인한 뒤 체크합니다.

### 1. 프로젝트 준비

- [ ] `index.html`, `css/style.css`, `js/`, `images/`로 파일과 폴더를 나눈다.
- [ ] HTML에서 외부 CSS와 JavaScript 파일을 연결한다. JavaScript에는 `defer`를 붙인다.
- [ ] VS Code의 Live Server로 열어 수정 사항이 최신 Chrome에 반영되는지 확인한다.
- [ ] 순수 HTML·CSS·JavaScript만 사용한다. 프레임워크와 외부 라이브러리는 쓰지 않는다(아이콘·웹 폰트는 허용). 인라인 `style`, `onclick`, `var` 대신 외부 CSS, `addEventListener`, `const`/`let`을 사용한다.

### 2. HTML: 페이지 뼈대 만들기

- [ ] `header`, `nav`, `main`, `section`, `article`, `footer`를 역할에 맞게 사용하고, 내비게이션의 앵커 링크를 각 섹션에 연결한다.
- [ ] **Hero**에 인사말과 이동 버튼(CTA), **About**에 자기소개와 프로필 이미지, **Skills**에 기술 목록을 넣는다.
- [ ] **Projects**에 GitHub 저장소 카드 영역, **Contact**에 이름·이메일·메시지 입력 폼, **Footer**에 저작권과 소셜 링크를 넣는다.
- [ ] 모든 이미지에 의미 있는 `alt`를 작성하고, 각 입력 항목의 `label for`와 입력 요소의 `id`를 맞춘다.

### 3. CSS: 모바일부터 반응형으로 만들기

- [ ] `:root`에서 색상·폰트·간격을 변수로 정하고, `[data-theme="dark"]`에 다크 모드용 변수를 정의한다.
- [ ] 내비게이션은 Flexbox로 로고를 왼쪽, 메뉴를 오른쪽에 배치한다. Projects 카드에는 Grid의 `auto-fit`과 `minmax()`를 사용한다.
- [ ] 모바일을 기본으로 작성하고 768px(태블릿), 1024px(데스크톱) 기준으로 레이아웃을 조정한다. 모바일에서는 기본 메뉴를 숨기고 햄버거 버튼을 표시한다.
- [ ] 버튼과 카드에 `hover`·`transition`을 적용하고, 카드에 `box-shadow`를 적용한다.

### 4. JavaScript: 화면 동작 만들기

- [ ] `querySelector`·`querySelectorAll`로 요소를 찾고, `textContent`·`innerHTML`로 내용을 변경한다. `classList.add()`·`remove()`·`toggle()`로 클래스를 다룬다.
- [ ] `click`, `submit`, `scroll`, `input` 이벤트를 연결하고, 기본 동작을 막아야 할 곳에 `event.preventDefault()`를 사용한다.
- [ ] 모바일 햄버거 버튼을 누를 때마다 `classList.toggle('active')`로 메뉴를 열고 닫는다.
- [ ] 내비게이션 링크를 누르면 해당 섹션으로 부드럽게 스크롤한다.
- [ ] 300px 이상 스크롤하면 맨 위로 가기 버튼을 표시하고, 클릭하면 페이지 맨 위로 이동한다.
- [ ] 60px 이상 스크롤하면 내비게이션 배경색이 바뀐다.
- [ ] 다크 모드 버튼을 누르면 테마가 바뀌고, `localStorage`에 저장한 설정이 새로고침 후에도 유지된다.
- [ ] `IntersectionObserver`로 스크롤 애니메이션을 구현한다. 임계값은 `0.2` 이상 권장이다. 스크롤 기준값이나 임계값을 바꾸면 실제 사용한 값을 README에 기록한다.
- [ ] 문의 폼의 이름·이메일·메시지 필수값과 이메일 형식을 검증하고, 잘못된 필드 가까이에 오류 메시지를 표시한다.
- [ ] 폼 제출 시 기본 동작을 막고, 유효한 입력에는 성공 메시지를 표시한다. 실제 이메일 전송은 선택 과제다.

### 5. GitHub API: Projects 카드 만들기

- [ ] `fetch`, `async/await`, `try/catch`로 `https://api.github.com/users/PuffyCripsy/repos`를 호출하고, 실패한 HTTP 응답도 처리한다.
- [ ] 화살표 함수, 템플릿 리터럴, 구조분해 할당을 사용한다. `map()`으로 저장소 데이터를 카드로 바꾸고, 배열 순회에 `forEach()`를 활용한다.
- [ ] **로딩:** 요청 중 스피너 또는 “로딩 중…”을 표시한다.
- [ ] **성공:** 가져온 저장소 목록을 카드로 표시한다.
- [ ] **실패:** “프로젝트를 불러올 수 없습니다”와 재시도 버튼을 표시한다. 호출 한도 초과 등으로 `403`이 와도 같은 오류 화면을 표시한다.
- [ ] **빈 목록:** “표시할 프로젝트가 없습니다”를 보여준다.
- [ ] 다크 모드·API 요청·폼 검증 등 최소 3가지에서 **사용자 이벤트 → 상태 변경 → 화면 업데이트** 흐름을 확인한다.

> 테스트할 때는 짧은 시간에 반복 새로고침하지 않는다. 인증 없이 호출하면 공개 저장소만 조회되므로, 비공개 저장소를 표시하려고 토큰을 프론트엔드에 넣지 않는다.

### 6. 배포·제출

- [ ] GitHub Pages로 배포하고, 외부에서 접속 가능한 배포 URL을 확인한다.
- [ ] 배포 URL을 최신 Chrome에서 열어 데스크톱·태블릿·모바일 레이아웃, 메뉴·테마·스크롤, GitHub API 상태, 폼 검증을 확인한다.
- [ ] README에 프로젝트 설명, 사용 기술, 배포 URL과 제출용 스크린샷을 넣는다.
- [ ] 제출물에 **GitHub 저장소 URL**, **GitHub Pages URL**, **데스크톱·모바일·다크 모드 스크린샷**을 포함한다.

> 배포 전에 `Settings → Pages`에서 현재 저장소로 배포할 수 있는지 확인한다. [GitHub 공식 안내](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)에 따르면 GitHub Free는 공개 저장소에서 Pages를 지원한다.

### 7. 시연 전 설명 연습

- [ ] 시맨틱 태그를 쓴 이유와 섹션을 나눈 기준, Flexbox와 Grid를 각각 선택한 이유를 설명할 수 있다.
- [ ] DOM 요소 선택과 이벤트 연결, 화살표 함수·구조분해 할당·배열 메서드 사용을 실제 코드로 설명할 수 있다.
- [ ] GitHub 데이터를 비동기로 가져와 상태별 화면을 표시하는 방법과, 한 기능의 이벤트 → 상태 → 화면 흐름을 설명할 수 있다.

### 보너스 과제 (선택)

- [ ] `filter()`와 언어별 버튼으로 Projects 카드를 필터링한다.
- [ ] Hero 문구에 타이핑 효과를 넣는다.
- [ ] Formspree 또는 EmailJS로 문의 폼을 실제 전송한다.
- [ ] `prefers-color-scheme`으로 시스템 다크 모드 설정을 감지한다.
