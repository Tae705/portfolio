# portfolio

포트폴리오 홈페이지. `index.html` 을 브라우저로 열면 된다 (빌드 없음).

- 프로젝트 목록과 서버 주소는 `index.html` 아래쪽의 `PROJECTS` 에서 고친다. `url` 을 넣으면 초록 불(가동 중)이 켜지고, 목차의 줄을 누르면 화면 전환 뒤에 그 주소로 이동한다.
- 디자인 (2026-12-07 변경): 밝은 바탕에 검은 글자와 연두색 강조. 왼쪽은 소개와 프로젝트 목차, 오른쪽은 가리킨 프로젝트를 보여 주는 검은 상자(무대)이고, 화면은 아래로 스크롤된다. 폭 820px 이하에서는 무대가 위, 소개와 목차가 아래로 쌓인다.
- `index.html` 의 스타일은 예전 규칙(짙은 초록 디자인) 뒤에 새 디자인 규칙을 덧붙여 덮어쓴 상태다. 색·글자 크기를 고칠 때는 `BRUTALIST EDITORIAL` 주석 아래쪽을 고친다. 맨 끝의 "적용하면서 고친 것" 은 받은 디자인 파일을 붙이면서 화면 크기별로 어긋난 곳을 바로잡은 줄이다.

## 사용한 외부 자료

| 자료 | 용도 | 라이선스 |
|---|---|---|
| [GSAP](https://gsap.com) 3.15.1 + SplitText + ScrambleText (`vendor/gsap/`) | 처음 열 때의 움직임, 목차와 무대의 마우스 반응, 로딩 화면, 프로젝트로 이동할 때의 화면 전환 | [Standard "no charge" license](https://gsap.com/standard-license) (무료, 방문자에게 요금을 받는 제품에는 별도 조건) |
| [Pretendard](https://github.com/orioncactus/pretendard) 1.3.9 (CDN) | 글꼴 | SIL Open Font License 1.1 |