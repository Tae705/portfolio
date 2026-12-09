# portfolio

포트폴리오 홈페이지. `index.html` 을 브라우저로 열면 된다 (빌드 없음).

- 프로젝트 목록은 `index.html` 아래쪽의 `PROJECTS` 에서 고친다. `url` 을 넣으면 목차의 줄을 누를 때 화면 전환 뒤에 그 주소로 이동한다 (지금은 소개 페이지 5개). `demo` 에 시연 서버 주소를 넣으면 연두 불(가동 중)이 켜진다 (지금은 POTAEFRAMEWORK 와 WMS · MES 통합 두 줄에 https://potaeframework-demo.onrender.com/ , HRBANK 줄에 https://hrbank-ex0z.onrender.com/departments , MoNew 줄에 https://monew.onrender.com , Weatherfit 줄에 https://weatherfit-pz2r.onrender.com 이 들어 있다).
- 프로젝트 소개 페이지는 `projects/` 에 있다: `potaeframework.html`, `wms-mes.html`, `weatherfit.html`, `monew.html`, `hrbank.html`, 공통 모양 `project.css`, 캡처 크게 보기 `lightbox.js` (캡처를 누르면 같은 화면 위에 크게 띄우고, X 버튼 · Esc · 바깥 누르기로 닫는다), 화면 캡처 `img/`. 캡처는 시험용 서버(메모리 DB, 시연 데이터)에서 1280×800 으로 찍었다. HRBANK 캡처(`img/hb-*.png`)는 HRBANK 저장소 `feat/vue3-frontend` 브랜치(시연 서버에 올라간 버전)의 `docs/images` 에 있는 것을 그대로 가져왔다 (1440 폭, 예시 데이터). MoNew 캡처(`img/mn-*.png`)도 같은 방식으로 monew 저장소 `feat/vue3-frontend` 브랜치에서 가져왔다 (1280 폭). Weatherfit 캡처(`img/wf-*.png`)도 weatherfit 저장소(예전 L.project, 이름이 바뀜) `feat/vue3-frontend` 브랜치에서 가져왔다 (1440 폭). Weatherfit 의 팀 역할 나눔은 원본 저장소 `dev` 의 폴더별 커밋 기록으로 정리했고, 내 커밋 57건은 같은 브랜치에서 병합 커밋을 뺀 수다. 캡처 크기가 달라도 소개 페이지 목록에서는 16:10 으로 위쪽 기준으로 잘라 같은 크기로 보인다. HRBANK 와 MoNew(예전 M.project, 저장소 이름이 바뀜)는 Weatherfit 과 같은 기본 팀 프로젝트로 소개하고, 나중에 POTAEFRAMEWORK 기준으로 다시 만든 인사 시스템은 따로 줄을 추가할 예정이다. 각 페이지의 `.demo` 부분에 시연 서버(Render 무료 서버, potaeframework 저장소의 `render.yaml`)로 가는 "직접 써 보기" 버튼이 있다. 서버를 내리면 `.demo--off` 를 붙이고 링크를 글자로 바꾼다.
- 탭 아이콘: `favicon.ico`(16·32·48 세 크기를 한 파일에) 와 `apple-touch-icon.png`(180, 휴대폰 홈 화면용). 받은 로고 그림(1254×1254)에서 로고 부분만 정사각형으로 잘라 만들었다. 탭 아이콘(`favicon.ico`)과 이름 옆 로고(`brand.png`)는 검은 바탕을 빼고 글자만 남겼다 (바탕 투명, 테두리 없음). 원래 로고 색은 눈이 부셔서 밝기를 74% 로 낮췄다 (연두 → 올리브빛). 휴대폰 홈 화면용 `apple-touch-icon.png` 은 아이폰이 투명한 곳을 검게 채우므로 검은 바탕 그대로 둔다. 첫 화면과 `projects/` 의 소개 페이지가 모두 같은 파일을 쓴다. 왼쪽 위 이름 옆의 로고는 같은 그림을 96×96 으로 만든 `brand.png` 이다 (24px 로 보이고, 선명한 화면에서도 깨지지 않게 4배로 만들었다).
- 디자인 (2026-12-07 변경): 밝은 바탕에 검은 글자와 연두색 강조. 왼쪽은 소개와 프로젝트 목차, 오른쪽은 가리킨 프로젝트를 보여 주는 검은 상자(무대)이고, 화면은 아래로 스크롤된다. 폭 820px 이하에서는 무대가 위, 소개와 목차가 아래로 쌓인다.
- `index.html` 의 스타일은 예전 규칙(짙은 초록 디자인) 뒤에 새 디자인 규칙을 덧붙여 덮어쓴 상태다. 색·글자 크기를 고칠 때는 `BRUTALIST EDITORIAL` 주석 아래쪽을 고친다. 맨 끝의 "적용하면서 고친 것" 은 받은 디자인 파일을 붙이면서 화면 크기별로 어긋난 곳을 바로잡은 줄이다.

## 사용한 외부 자료

| 자료 | 용도 | 라이선스 |
|---|---|---|
| [GSAP](https://gsap.com) 3.15.1 + SplitText + ScrambleText (`vendor/gsap/`) | 처음 열 때의 움직임, 목차와 무대의 마우스 반응, 로딩 화면, 프로젝트로 이동할 때의 화면 전환 | [Standard "no charge" license](https://gsap.com/standard-license) (무료, 방문자에게 요금을 받는 제품에는 별도 조건) |
| [Pretendard](https://github.com/orioncactus/pretendard) 1.3.9 (CDN) | 글꼴 | SIL Open Font License 1.1 |