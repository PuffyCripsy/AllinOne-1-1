# 코디세이 올인원 1-1: 나를 소개하는 웹페이지 처음부터 만들기

PuffyCripsy의 자기소개, 기술 스택, GitHub 프로젝트를 한 페이지에서 볼 수 있는 반응형 포트폴리오입니다. 코디세이 올인원 1-1 미션으로 만들었으며, 사용자 입력과 API 응답에 따라 화면이 어떻게 바뀌는지 순수 HTML, CSS, JavaScript로 구현했습니다.

**[배포된 포트폴리오 열기](https://puffycripsy.github.io/AllinOne-1-1/)**

**[과제 목표 문답 학습 페이지 열기](https://puffycripsy.github.io/AllinOne-1-1/study_goals.html)**

## 사용 기술

| 기술 | 적용 내용 |
| --- | --- |
| HTML | 시맨틱 태그로 페이지 영역 구분, 섹션 앵커, 폼 레이블과 이미지 대체 텍스트 |
| CSS | 모바일 우선 설계, 768px·1024px 분기점, Flexbox 메뉴, Grid 프로젝트 카드, 테마 변수 |
| JavaScript | DOM 이벤트, 폼 유효성 검사, Fetch API, IntersectionObserver, localStorage |
| GitHub Pages | `main` 브랜치의 `/docs`에서 정적 사이트 배포 |

## 주요 기능

- **탐색과 스크롤** · 모바일 햄버거 메뉴와 섹션 이동을 제공하고, 스크롤 60px부터 메뉴 배경을 바꾸며 300px부터 맨 위로 가기 버튼을 표시합니다. 섹션 등장 효과의 관찰 임계값은 `0.2`입니다.
- **다크 모드와 한·영 전환** · 버튼을 누르면 테마 또는 언어 상태가 바뀌고, CSS와 화면 문구에 반영됩니다. 선택값은 `localStorage`에 저장됩니다.
- **GitHub 프로젝트** · `fetch`와 `async/await`로 공개 저장소를 가져옵니다. 로딩, 카드 목록, 빈 목록, 실패와 재시도 상태를 표시합니다. 호출 제한 응답(`403`)은 실패 상태로 처리합니다.
- **문의 폼** · 이름, 이메일, 메시지의 필수값과 이메일 형식을 확인합니다. 오류는 해당 입력란 옆에 표시하고, 유효한 제출에는 확인 메시지를 표시합니다. 이메일 발송은 데모 범위 밖입니다.

## 실행과 수정

1. 저장소를 복제하거나 ZIP을 내려받습니다.
2. VS Code에서 저장소 폴더를 열고, Live Server로 [`docs/index.html`](docs/index.html)을 실행합니다.
3. [`docs/js/translations.js`](docs/js/translations.js)에서 화면 문구를, [`docs/js/project-descriptions.js`](docs/js/project-descriptions.js)에서 프로젝트별 한·영 설명을 수정할 수 있습니다.

## 시연 예시

| 사용자 이벤트 | 상태 변화 | 화면 반영 |
| --- | --- | --- |
| 다크 모드 버튼 클릭 | 테마 전환 후 선택값 저장 | `data-theme`에 맞는 CSS 변수 적용 |
| 프로젝트 재시도 클릭 | 로딩에서 성공·빈 목록·실패로 변경 | 프로젝트 카드 또는 상태 메시지 표시 |
| 이메일 입력 또는 폼 제출 | 입력값의 유효 여부 재계산 | 해당 필드의 오류 또는 제출 확인 메시지 표시 |

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| [![데스크톱 화면](docs/screenshots/desktop.png)](docs/screenshots/desktop.png) | [![모바일 화면](docs/screenshots/mobile.png)](docs/screenshots/mobile.png) | [![다크 모드 화면](docs/screenshots/dark.png)](docs/screenshots/dark.png) |

## 미션 문서

- [올인원 1-1: 나를 소개하는 웹페이지 처음부터 만들기](AllinOne_1-1_나를_소개하는_웹페이지_처음부터_만들기.md)
- [미션 체크리스트](CHECKLIST.md)

## 미션 요약

- **핵심 목표**: "사용자 이벤트 → 상태 변경 → DOM 업데이트" 흐름을 결과물로 체득하기 (React 학습의 기초)
- **최종 결과물**: Hero·About·Skills·Projects·Contact·Footer 섹션을 갖춘 반응형 포트폴리오 웹사이트 1개
- **인터랙션**: 다크 모드 토글(로컬스토리지로 유지), 햄버거 메뉴, 부드러운 스크롤, 스크롤 탑 버튼, 스크롤 애니메이션(Intersection Observer), 폼 유효성 검사
- **외부 API**: GitHub API(`https://api.github.com/users/{아이디}/repos`)로 저장소 목록을 가져와 Projects 섹션에 렌더링, 로딩·성공·에러·빈 상태 UI 처리
- **배포**: GitHub Pages
- **제약 사항**: React·Vue·jQuery·Bootstrap·Tailwind 등 외부 라이브러리 사용 금지 (아이콘·웹 폰트는 허용), `var` 대신 `const`/`let`, 인라인 스타일과 `onclick` 속성 금지

## 보너스 과제 구현

- 프로젝트 목록에서 GitHub가 반환한 주 언어를 선택하면 `filter()`로 해당 카드만 표시합니다. 전체 버튼으로 복원하며 한·영 전환 중에도 선택을 유지합니다.
- 첫 화면의 소개 문장은 처음 열거나 언어를 바꿀 때 약 1.5초 동안 한 글자씩 나타납니다. 동작 줄이기 설정에서는 바로 표시됩니다.
