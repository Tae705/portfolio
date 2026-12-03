# 포트폴리오 작업 안내 (다음 세션용)

- 작성일: 2026-12-02
- 상태: **준비만 끝남. 포트폴리오 페이지와 DB 재구성은 아직 시작 안 함**
- 용도: 새 Claude 세션에서 "PORTFOLIO_작업안내.md 대로 포트폴리오 진행해줘"라고 하면 이 문서만 보고 바로 이어서 할 수 있게 정리한 것

## 1. 목표

예전에 팀으로 진행한 Java 프로젝트 3개를 이력서용 포트폴리오로 정리해, 인사 담당자가 외부에서 볼 수 있는 웹 페이지로 공개한다. 비용은 쓰지 않는다(하루 방문 1~2명 예상).

## 2. 이미 끝난 것

| 항목 | 상태 |
|---|---|
| Git | 2.56.1 설치됨 (`C:\Program Files\Git\cmd\git.exe`) |
| GitHub CLI | `gh` 2.106.0, 계정 `Tae705`로 로그인됨 (권한: repo, read:org, gist). `gh auth setup-git`으로 git도 같은 로그인 사용 |
| 커밋 작성자 | 이름 `Tae705`, 이메일 `232515294+Tae705@users.noreply.github.com` (개인 이메일 비공개용 noreply 주소) |
| 포트폴리오 저장소 | https://github.com/Tae705/portfolio, **비공개(Private)**, 로컬 `C:\Users\T\portfolio`, README만 있음 |

## 3. 정리할 프로젝트 (2026-12-02 GitHub에서 확인)

세 저장소 모두 팀 저장소를 내 계정으로 복사(fork)한 것이고 공개 상태다. 언어는 Java(Spring, Gradle), 화면은 HTML.

| 저장소 | 설명 | 원본 팀 저장소 | 기본 브랜치 | 파일 수 | 커밋 기여 (내 커밋) | 주요 구성 |
|---|---|---|---|---|---|---|
| [F.project](https://github.com/Tae705/F.project) | 초급 프로젝트 | HR-Bank-Team/sb07-HRBank-team02 | main | 134 | 6명 중 5번째 (32) | `build.gradle`, `src/main/resources/schema.sql` |
| [M.project](https://github.com/Tae705/M.project) | 중급 프로젝트 | sb07-monew-team3/sb07-monew-team03 | main | 238 | 4명 중 4번째 (43) | Dockerfile, docker-compose, Prometheus·Loki·Promtail 설정, `.github`(CI 추정), `application-*.yml` |
| [L.project](https://github.com/Tae705/L.project) | 고급 프로젝트 | SB-WeatherFit/sb07-WeatherFit-team02 | **dev** | 437 | 5명 중 4번째 (89) | Dockerfile, docker-compose(멀티), nginx, Elasticsearch, `schema.sql`, `init-db.sh`, `application-dev/docker/prod.yml` |

프로젝트 이름의 실제 주제(HR Bank, monew, WeatherFit)는 원본 저장소 이름에서 추정한 것이다. README를 읽고 확인한다.

## 4. 알려진 제약

- **팀 프로젝트다.** 포트폴리오에는 내가 맡은 부분을 구분해서 적어야 한다. 내 커밋은 `git log --author` 또는 `gh api repos/Tae705/<repo>/commits?author=Tae705`로 뽑는다. 팀원의 작업을 내 것처럼 쓰지 않는다.
- **DB가 연결되어 있지 않고 비밀번호도 없다.** 예전 DB(클라우드 등)는 사용할 수 없다고 보고, 시연이 필요하면 **새로 만든다.** 원래 DB 비밀번호를 찾거나 추측하지 않는다.
- **무료로 한다.** GitHub Pages는 무료 계정에서 **공개 저장소만** 된다. 비공개 저장소로 Pages를 쓰려면 유료(GitHub Pro)가 필요하다.
- **Pages는 화면 파일만 올라간다.** Spring 서버나 DB는 Pages에서 돌릴 수 없다. 백엔드는 스크린샷, 시연 영상·GIF, 아키텍처 그림, 코드 링크로 보여 준다.
- 공개 전에 각 저장소의 `application*.yml`, `docker-compose*.yml`, `.env`류에 **비밀번호나 키가 커밋되어 있는지** 확인한다. 있으면 포트폴리오에 링크하기 전에 사용자에게 알린다(이미 공개 저장소다).

## 5. 진행 순서 (Claude가 할 일)

1. **자료 읽기**: 세 저장소의 README, `build.gradle`(기술 스택), `schema.sql`·엔티티(DB 구조), `.github/workflows`(CI/CD), docker 설정을 읽는다. 저장소는 `C:\Users\T\portfolio` 밖의 별도 폴더(예: `C:\Users\T\portfolio-src\`)에 `gh repo clone`으로 받는다. L.project는 `dev` 브랜치가 기본이다.
2. **내 기여 정리**: 저장소별로 내 커밋 목록을 뽑아 내가 만든 기능을 요약하고, **사용자에게 확인받는다.**
3. **비밀정보 점검**: 4장의 파일에서 비밀번호, 키, 접속 주소를 찾아 결과를 보고한다(값은 옮겨 적지 않는다).
4. **DB 재구성 방법 결정 (사용자와 상의)**:
   - 시연용이면 각 프로젝트의 `schema.sql`로 로컬 Docker DB를 새로 띄워 실행하고, 화면을 캡처하거나 녹화한다.
   - 상시 시연이 필요하면 무료 호스팅을 검토한다. 무료 범위와 제한을 확인하고, 유료가 되는 조건은 미리 알린다.
5. **포트폴리오 페이지 만들기**: `C:\Users\T\portfolio`에 `index.html`(정적 페이지)을 만든다. 프로젝트마다 다음을 넣는다.
   - 한 줄 요약, 기간, 인원
   - 내 역할과 맡은 기능
   - 기술 스택
   - 아키텍처 그림
   - 문제 해결 사례
   - 스크린샷
   - 저장소 링크
6. **미리보기**: 이 PC 브라우저나 Claude 아티팩트로 확인하고 사용자에게 다듬을 점을 받는다.
7. **공개 (사용자 허락 후)**: `portfolio` 저장소를 공개로 바꾸고 GitHub Pages를 켠다. 주소는 `https://tae705.github.io/portfolio/`다. 커밋과 push, 저장소 공개 전환은 하기 전에 한 번 더 묻는다.

## 6. 사용자에게 받을 것

- 지원 직무 (개발, MES·생산관리, IT 운영 등): 어떤 프로젝트와 기술을 앞에 둘지 결정
- 프로젝트별 기간, 내 역할, 성과 (기억나는 범위)
- 스크린샷이나 발표 자료가 있으면 파일 위치
- 포트폴리오에 넣을 연락처 (넣을지 말지, 넣는다면 어떤 것)

## 7. 하지 말 것

- 팀원 이름과 아이디를 동의 없이 포트폴리오에 싣지 않는다(저장소 링크로 충분).
- 원본 팀 저장소(HR-Bank-Team 등)에 push하거나 이슈·PR을 만들지 않는다.
- 비밀번호, 토큰, 키를 문서·스크립트·채팅에 옮겨 적지 않는다.
- 사용자 허락 없이 저장소를 공개로 바꾸거나 Pages를 켜지 않는다.
