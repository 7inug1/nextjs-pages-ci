# AI 협업 기록

단계마다 목표, 완료 조건, 확인 방법, AI가 틀린 곳을 남긴다.

## 단계 0. 저장소 준비

- 목표: 공개 저장소와 작업 규칙, 비밀값 검사를 갖춘다.
- 확인 방법: 가짜 토큰을 커밋하면 막히는지 실행해 본다.

## 단계 1. 앱과 테스트 (PR 1)

- 목표: 기능 없는 Next.js 첫 화면과 `lint`, `typecheck`, `test`, `build` 네 명령을 갖춘다.
- 완료 조건: 네 명령이 로컬에서 모두 성공하고, 테스트를 먼저 써서 실패를 확인한 뒤 구현한다.
- 확인 방법: 테스트 실패(빨간 불) 확인, 구현 후 네 명령 실행, `.next` 폴더를 지운 상태에서 `typecheck` 재실행.
- AI가 틀린 곳
  - Vitest 설정의 `@` 경로를 `new URL().pathname`으로 만들었더니 폴더 이름의 공백이 `%20`으로 바뀌어 import가 실패했다. `fileURLToPath`로 고쳤다.
  - 레이아웃에 `LayoutProps`(빌드 때 생성되는 타입)를 써서, 빌드 전에 `typecheck`를 돌리면 실패했다. CI는 빌드 전에 검사하므로 직접 타입으로 바꿨다.
- 첫 빨간 불은 설정 오류와 기본 페이지의 CSS 참조 오류였다. 내용 불일치로 실패한 것은 아니므로, 테스트가 기대를 검증한다는 증거는 구현 후 통과로만 확인했다.

## 단계 2. CI 워크플로 (PR 2)

- 목표: PR을 올리면 GitHub 서버에서 린트, 타입 검사, 테스트, 빌드가 자동으로 돈다.
- 완료 조건: PR의 Checks에 초록 체크.
- 확인 방법: PR Checks 화면과 `gh pr checks`.
- 경과: 처음에는 `permissions`, `concurrency`, `timeout-minutes`, 아티팩트 업로드까지 넣은 완성본을 썼다가, 이유를 이해하기 어려워 공식 Node.js 예시 구조의 가장 기본 버전으로 줄였다. 뺀 항목은 이해하며 하나씩 다시 더한다.
- AI가 틀린 곳: 공식 starter workflow의 `@v4`를 그대로 따랐지만 최신은 `checkout` v7, `setup-node` v7이었다. 릴리스를 조회해 v7로 올리고 CI 통과를 확인했다. `ubuntu-latest`를 "재현성이 중요하지 않아 괜찮다"고 설명한 것도 부정확했고, 정확히는 편의와 재현성 사이의 트레이드오프다.

## 단계 3. 정적 내보내기 (PR 3)

- 목표: 서버 없이 파일로 내보내 GitHub Pages에 올릴 수 있게 한다.
- 완료 조건: `npm run build` 뒤 `out/index.html`이 생기고, 로컬 정적 서버로 열면 첫 화면이 보인다.
- 확인 방법: 빌드, `out/` 폴더를 `python3 -m http.server`로 열어 제목 확인, lint와 test 재실행.
- AI가 한 일과 확인: 생성된 설정에 있던 `cacheComponents`, `partialPrefetching`을 확인 없이 지웠다. 되돌려 빌드해 보니 `PPR cannot be enabled in export mode` 오류가 나서, 정적 내보내기와 함께 쓸 수 없어 제거한 것이 맞았다.
- 아직 안 한 것: GitHub Pages의 프로젝트 주소(`/nextjs-pages-ci/`)에서 경로가 맞는지는 4단계에서 `configure-pages`가 설정하는 `basePath`로 확인한다.

## 단계 4. 배포 워크플로 (PR 4)

- 목표: main에 합치면 GitHub Pages에 자동 배포되고 주소가 열린다.
- 완료 조건: build와 deploy 두 잡이 순서대로 초록, `https://7inug1.github.io/nextjs-pages-ci/`에서 첫 화면과 스타일이 보인다.
- 확인 방법: main 합친 뒤 Actions 화면, 배포 주소 열기.
- 설정: 저장소 Pages 배포 방식을 `gh api`로 GitHub Actions(`build_type=workflow`)로 켰다.
- AI가 틀릴 뻔한 곳: 공식 starter workflow는 `static_site_generator: next`로 `basePath`를 자동 주입하지만, `configure-pages`는 설정 파일을 `.js`, `.cjs`, `.mjs`만 인식한다(소스의 `SUPPORTED_FILE_EXTENSIONS` 확인). 우리는 `next.config.ts`라서 그대로 쓰면 맞지 않는다. 그래서 `configure-pages`의 `base_path` 출력값을 환경 변수(`NEXT_PUBLIC_BASE_PATH`)로 넘기고 `next.config.ts`가 읽도록 했다.
- 액션 버전은 릴리스 조회 기준: checkout v7, setup-node v7, configure-pages v6, upload-pages-artifact v5, deploy-pages v5.
- 아직 안 한 것: 실제 배포 실행과 주소 확인(합친 뒤에 한다). 배포 워크플로는 main push에서만 돌아서 PR 단계에서는 실행되지 않는다.

## 단계 5-1. 분석 도구 가져오기 (PR 5)

- 목표: 이전 프로젝트(`ci-failure-analyzer`)의 분석 도구를 서버 없이 명령줄로 쓸 수 있게 `analyzer/`에 둔다.
- 완료 조건: 가져온 테스트 32개 통과, 새로 쓴 `analyze` 함수 테스트 통과, 키 없이 실행하면 실패 안내 글이 나온다, 루트의 lint, typecheck, test, build는 그대로 통과.
- 확인 방법: 테스트를 먼저 쓰고 실패(모듈 없음)를 확인한 뒤 구현. 명령줄로 `fingerprint`와 `analyze`를 직접 실행.
- 설계: 이전에는 로컬 서버(`/fingerprint`, `/analyze`)였지만 공개 저장소라 내 맥 서버를 쓸 수 없다. 같은 로직을 `analyze()` 함수와 명령줄(`cli.ts`)로 옮겼고 서버(express, multer)는 뺐다.
- AI가 틀린 곳: 명령줄 파일에 최상위 `await`를 써서 실행 오류가 났다(CommonJS 형식). `main()` 함수로 감싸 고쳤다.
- 아직 안 한 것: 실제 AI 호출(키 필요), 분석 워크플로(`ci-failure-analyzer.yml`), 일부러 실패시킨 PR에서 댓글 확인.

## 단계 5-2. 분석 워크플로 (PR 6)

- 목표: CI가 실패하면 GitHub 서버에서 AI가 원인을 분석해 PR이면 댓글, main이면 이슈로 남긴다.
- 완료 조건: 일부러 테스트를 깨뜨린 PR에 "CI 실패 분석" 댓글이 달린다. (`workflow_run` 워크플로는 main에 있어야 동작해서 합친 뒤에 확인한다.)
- 이전 파일(`ci-failure-analyzer.yml`)에서 바꾼 것: 내 맥 러너 대신 `ubuntu-latest`, 서버 호출(`curl`) 대신 명령줄(`fingerprint`, `analyze`), 분석 도구는 main의 것만 받음, 같은 저장소의 PR만 분석(fork PR 제외).
- `ci.yml`에 테스트 결과 파일(`report.xml`) 업로드를 되살렸다. 분석이 이 파일을 읽는다.
- 확인한 것: YAML 문법, 키 없이 명령줄 실행(실패 안내 글 생성).
- 아직 안 한 것: 실제 AI 호출과 PR 댓글(키는 등록 완료). 합친 뒤 실패 PR로 확인한다.

## 단계 7. 서버 렌더링 전환 (PR 9)

- 목표: TTFB 과제를 위해 요청마다 서버가 페이지를 그리게 한다.
- 이유: 정적 내보내기는 빌드할 때 HTML을 미리 다 만들어서, 페이지의 fetch가 빌드 때 한 번만 돈다. 그러면 외부 자원 지연을 늘려도 TTFB가 변하지 않아 과제의 측정이 성립하지 않는다.
- 바꾼 것: `next.config.ts`에서 `output: "export"`, `images.unoptimized`, `basePath` 제거. GitHub Pages는 서버 코드를 못 돌려서 `deploy.yml`(Pages 배포) 삭제. 첫 화면과 메타 설명 문구를 EC2 기준으로.
- 완료 조건: lint, typecheck, test, build 통과, 빌드 로그에 `out/` 대신 `.next/`, `next start`로 띄운 첫 화면 200.
- 확인 방법: 문구 테스트를 먼저 바꿔 실패 확인 후 구현. 로컬에서 `next build` 후 `next start`, curl로 확인.
- 아직 안 한 것: EC2 서버를 `next start` 상시 실행과 nginx 리버스 프록시로 바꾸기, GitHub 저장소 설정의 Pages 사이트 내리기(지금은 마지막 배포본이 남아 있음).


## 단계 8. TTFB 실험용 mock 서버 (PR 10)

- 목표: 응답 시간을 원하는 만큼 늦출 수 있는 가짜 외부 자원을 만든다.
- 설계: `mock/server.mjs`, Node 기본 `http`만 사용(설치 없음). `GET /data?delay=500&name=a`면 500ms 뒤 `{ name, delay }`. `cache-control: no-store`. `npm run mock`으로 4000번 포트(`MOCK_PORT`로 변경 가능).
- 이유: 실제 HTTP 왕복이 일어나 외부 API 호출과 비슷하고, 지연을 만드는 쪽이 Next.js 서버(측정 대상) 밖에 있어 측정값에 섞이지 않는다. 같은 앱의 Route Handler를 다시 부르는 방식은 피했다.
- 완료 조건: 테스트 4개(지연, 지연 없음, 잘못된 delay는 400, 다른 주소는 404) 통과, 직접 실행해 500ms 지연 확인.
- 확인 방법: 테스트를 먼저 쓰고 실패(모듈 없음)를 확인한 뒤 구현. `npm run mock` 후 curl로 TTFB 약 0.51초 확인.

## 단계 9. TTFB 측정과 개선 실험 (과제 1, 과제 2)

- 목표: 외부 자원 지연이 TTFB를 얼마나 늘리는지 재고(과제 1), 데이터를 기다리지 않고 화면을 먼저 보내는 방법을 비교한다(과제 2).
- 바꾼 것: 서버 측정 함수 `lib/measure.ts`(`server-only`), 과제 1 실험 페이지 `app/task1/`(지연, 순차, 병렬, allSettled, Preload와 비교군, React cache, TTFB 표시 칸), 과제 2 실험 페이지 `app/task2/`(기준, loading.tsx, Suspense, Promise와 use, 브라우저 fetch 대조군, 좋아요와 정렬 예시), 대조군을 위해 mock 서버에 CORS 헤더 추가.
- 완료 조건: 실험마다 `next build` 후 `next start`에서 워밍업 3회 뒤 20회, p50과 p75. 테스트 통과.
- 확인 방법: 측정 함수, TTFB 표시 칸, 좋아요와 정렬 예시, mock CORS는 테스트를 먼저 쓰고 실패를 확인한 뒤 구현. 측정은 브라우저(Navigation Timing), 서버 측정 함수 로그, curl 세 곳.
- 아직 안 한 것: 과제 1 STEP 5의 의존 관계 실험.
- 정리: 첫 화면(`app/page.tsx`)에 쌓였던 과제 2 실험 코드는 `app/task2/`로 옮기고 원래대로 되돌렸다.

## Form 측정 작업: 저장 시 import 정리

- 목표: VS Code에서 파일을 저장할 때 사용하지 않는 import를 자동으로 정리한다.
- 완료 조건: 프로젝트 설정에 `source.organizeImports` 저장 동작이 켜져 있다.
- 확인 방법: 설정이 없을 때 검사 실패를 확인하고, 설정을 추가한 뒤 같은 검사 통과를 확인했다. VS Code에서 실제 저장 동작은 아직 확인하지 않았다.

## Form 과제 2: 40개 필드 반복 마크업

- 목표: 사용자가 상태 관리 실습에 집중하도록 40개 필드의 반복 마크업을 준비한다.
- 완료 조건: Input 12개, Textarea 4개, radio 6개 그룹, checkbox 12개, select 6개가 각각 측정 훅과 2ms 렌더 비용을 가진 컴포넌트로 표시된다.
- 확인 방법: 필드 구조 테스트를 먼저 작성해 모듈 없음으로 실패 확인 후 구현. 전체 테스트 22개, typecheck, 변경 파일 lint 통과. 브라우저의 `/form/task2/before`에서 필드 40개 표시 확인.
- 아직 안 한 것: 페이지의 통합 상태 연결과 After 상태 분리. 이 부분은 사용자가 직접 구현한다.

## Form 과제 2 Before: 페이지 상태 객체

- 목표: Before 페이지에서 40개 필드 값을 하나의 `useState` 객체로 관리한다.
- 완료 조건: 모든 필드가 페이지 상태로 제어되고, 이름 입력 시 40개 필드 컴포넌트가 다시 렌더된다.
- 확인 방법: 이름 입력 후 40개 측정 로그를 기대하는 테스트를 먼저 작성해 실패 확인. 구현 후 전체 테스트 23개, typecheck, 변경 파일 lint 통과. Ego Lite에서 이름 입력과 40개 필드 표시 확인.
- 아직 안 한 것: 과제 2 After 상태 분리와 반복 측정.

## Form 과제 2: Before 코드 가독성 정리

- 목표: Before 상태 코드와 필드 렌더 조건문을 더 쉽게 읽도록 정리한다.
- 완료 조건: Before 페이지의 상태 선언이 짧아지고, 필드 유형별 렌더 분기가 눈에 보인다.
- 확인 방법: 기존 동작 테스트 23개, typecheck, 변경 파일 lint 통과. Ego Lite에서 필드 40개와 이름 입력 확인.

## Form 과제 2 Before: 필드별 시간 재측정

- 목표: 40개 필드의 시간이 서로 겹치지 않도록 각 필드 함수의 실행 시간을 재고, 화면에 반영된 렌더만 기록한다.
- 완료 조건: 자기소개와 이름 20자 입력에서 매회 필드 40개가 글자마다 렌더되며, 키 입력당 필드 렌더 시간 합계를 구할 수 있다.
- 확인 방법: 새 시간 로그가 없는 실패 테스트와 커밋되지 않은 렌더에서 로그가 남는 실패 테스트를 먼저 확인. 수정 후 전체 테스트 24개, typecheck, 변경 파일 lint 통과. Ego Lite, CPU 4배 지연에서 각 시나리오 5회 측정 후 첫 회 제외. 자기소개 중앙값 98.86ms, 이름 중앙값 95.53ms. 두 시나리오 모두 다른 필드 렌더 780회/20자.
- 아직 안 한 것: After 구현 및 동일 조건 최종 비교, 콘솔 출력 화면 캡처.

## Form 과제 2 After: 필드별 상태와 비교 측정

- 목표: 각 필드가 자기 값을 관리해 타이핑할 때 그 필드만 다시 렌더되게 한다.
- 완료 조건: 자기소개와 이름 각각 20자 입력에서 After는 키 입력당 1개, Before는 40개 필드가 렌더된다.
- 확인 방법: After에 이름 입력창이 없는 실패 테스트를 먼저 확인한 뒤 구현. 전체 테스트 25개, typecheck, 변경 파일 lint 통과. Ego Lite 개발 서버에서 CPU 4배 지연, 시나리오별 버전당 5회 측정하고 첫 회를 버린 나머지 중앙값 기록.
- 결과: 자기소개 Before 95.36ms/키, After 2.47ms/키. 이름 Before 97.22ms/키, After 2.43ms/키. 다른 필드 렌더 횟수 합은 Before 780회, After 0회.
- 아직 안 한 것: 제출용 콘솔 캡처와 프로덕션 빌드 기준 최종 측정. 공통 useRenderMeter의 기존 lint 오류도 남아 있다.

## Form 과제 2 최종 코드 측정 갱신

- 상태 구조 정리: Before는 페이지 useState 하나, After는 각 LocalFormField의 useState를 사용한다. 공통 FormField는 값을 받아 표시한다.
- 동일 코드 상태의 개발 서버 3001번, Ego Lite CPU 4배 지연으로 Before/After의 자기소개와 이름 시나리오를 각각 5회 측정했다. 첫 회를 버리고 나머지 4회의 중앙값을 사용했다.
- 자기소개: Before 40개/키, 99.28ms/키, 다른 필드 렌더 780회; After 1개/키, 2.38ms/키, 다른 필드 렌더 0회.
- 이름: Before 40개/키, 96.20ms/키, 다른 필드 렌더 780회; After 1개/키, 2.42ms/키, 다른 필드 렌더 0회.
- 최종 확인: 전체 lint, typecheck, 테스트 25개 통과. 브라우저에서 두 화면 입력을 실행했다.
- 남은 제출 작업: 콘솔 출력 캡처, 결과표 파일과 회고 작성, 필요 시 프로덕션 빌드 기준 재측정.

## Form 리렌더 측정 결과 문서와 출력 캡처

- 목표: 세 결과표, 측정 방식 한 줄, 회고 세 줄, 브라우저 측정기 출력 화면 캡처를 제출 가능한 형태로 정리한다.
- 완료 조건: `docs/form-rerender-results.md`와 여섯 조건의 PNG 캡처 및 JSON 원본 로그가 있다.
- 확인 방법: 브라우저에서 각 조건에 20자를 입력해 로그를 수집하고, 캡처 화면을 확인했다. 여섯 JSON의 입력값과 렌더 로그 수, PNG 존재 여부를 검사하고 `git diff --check` 통과.
- 참고: PNG는 수집한 콘솔 로그의 처음과 끝을 브라우저에 읽기 쉽게 표시한 화면이다. 각 회차의 전체 로그는 같은 이름의 JSON에 있다. 결과표의 시간은 별도의 5회 반복 측정 중앙값이다.

## 폼 리렌더 HTML 보고서

- 목표: 결과표와 여섯 측정기 출력 캡처를 브라우저에서 읽고 A4로 인쇄하기 쉬운 독립 HTML 보고서로 만든다.
- 완료 조건: `docs/form-rerender-results.html`에 측정 결과, 조건, 방식, 회고와 모든 캡처 링크가 보인다.
- 확인 방법: HTML 파일과 수치·이미지 링크를 확인하는 테스트를 먼저 작성해 파일 없음으로 실패 확인 후 구현. 전체 테스트 26개, typecheck, lint 통과. Ego Lite에서 데스크톱과 390px 모바일 너비, 이미지 6장 로딩, 가로 넘침 없음 확인. A4 인쇄 미리보기 PDF 6쪽에서 수치와 캡처 확인.
