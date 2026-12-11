# 코디세이 올인원 1-1: 나를 소개하는 웹페이지 처음부터 만들기

순수 HTML, CSS, JavaScript만으로 반응형 포트폴리오 웹사이트를 처음부터 끝까지 만드는 올인원 1-1 미션 문서입니다. 미션 원문(Markdown)을 그대로 올려 두었습니다.

## 포트폴리오 결과물

- [공개 포트폴리오 웹사이트](https://puffycripsy.github.io/AllinOne-1-1/)
- [웹페이지 소스](docs/index.html)
- [실행 방법 및 제출용 스크린샷](docs/README.md)

웹페이지를 로컬에서 보려면 `docs/index.html`을 Live Server로 여세요.

## 미션 문서

- [올인원 1-1: 나를 소개하는 웹페이지 처음부터 만들기](AllinOne_1-1_나를_소개하는_웹페이지_처음부터_만들기.md)

## 미션 요약

- **핵심 목표**: "사용자 이벤트 → 상태 변경 → DOM 업데이트" 흐름을 결과물로 체득하기 (React 학습의 기초)
- **최종 결과물**: Hero·About·Skills·Projects·Contact·Footer 섹션을 갖춘 반응형 포트폴리오 웹사이트 1개
- **인터랙션**: 다크 모드 토글(로컬스토리지로 유지), 햄버거 메뉴, 부드러운 스크롤, 스크롤 탑 버튼, 스크롤 애니메이션(Intersection Observer), 폼 유효성 검사
- **외부 API**: GitHub API(`https://api.github.com/users/{아이디}/repos`)로 저장소 목록을 가져와 Projects 섹션에 렌더링, 로딩·성공·에러·빈 상태 UI 처리
- **배포**: GitHub Pages
- **제약 사항**: React·Vue·jQuery·Bootstrap·Tailwind 등 외부 라이브러리 사용 금지 (아이콘·웹 폰트는 허용), `var` 대신 `const`/`let`, 인라인 스타일과 `onclick` 속성 금지
