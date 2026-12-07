# 폼 리렌더 측정 결과

[HTML 보고서 보기](form-rerender-results.html)

입력 상태의 위치가 리렌더 범위와 시간에 미치는 영향을 비교했다. 단일 입력에서는 입력과 무관한 도움말을 분리했고, 40개 필드에서는 상태를 페이지에서 각 필드로 옮겼다.

## 측정 조건

- 입력 문자열: `react-form-perf-test` (20자)
- 브라우저: 동일한 Ego Lite Chromium 세션, CPU 4배 지연(CDP)
- React StrictMode: 비활성화
- 실행: 각 시나리오 5회, 첫 회 제외 후 4회 결과의 중앙값
- 빌드: 각 Before·After 비교는 동일한 개발 서버와 코드 상태에서 수행
- 최초 마운트 렌더는 횟수와 시간에서 제외

## 단일 입력

| 버전 | EmailInput 렌더 횟수 | SlowHelp 렌더 횟수 | 평균 렌더 시간 | 최대 렌더 시간 |
| --- | ---: | ---: | ---: | ---: |
| Before | 20회 | 20회 | 10.58ms | 24.00ms |
| After | 20회 | 0회 | 0.53ms | 1.65ms |

SlowHelp를 입력 상태가 있는 EmailInput 밖으로 옮긴 뒤, 입력 중 SlowHelp 렌더가 0회가 되었고 EmailInput의 평균 시간은 약 95% 줄었다.

## 40개 필드

| 버전 | 입력한 필드 | 키 입력당 리렌더된 필드 | 키 입력당 필드 렌더 시간 합계 | 다른 필드 렌더 횟수 합 |
| --- | --- | ---: | ---: | ---: |
| Before | 자기소개 | 40/40개 | 99.28ms | 780회 |
| After | 자기소개 | 1/40개 | 2.38ms | 0회 |
| Before | 이름 | 40/40개 | 96.20ms | 780회 |
| After | 이름 | 1/40개 | 2.42ms | 0회 |

### 자기소개 입력 시 상태 분리 확인

| 필드 | Before | After |
| --- | --- | --- |
| BioTextarea (입력 중인 필드) | 렌더 | 렌더 |
| Input 12개와 다른 Textarea 3개 | 렌더 | 렌더 안 됨 |
| radio 6개, checkbox 12개, select 6개 | 렌더 | 렌더 안 됨 |
| 키 입력당 리렌더된 필드 수 | 40개 | 1개 |

## 측정 방식

단일 입력은 컴포넌트 함수의 `performance.now()`부터 `useLayoutEffect` 실행까지, 40개 필드는 각 `FormField`의 2ms 작업 시작부터 JSX 생성 직후까지를 재고 커밋된 렌더의 시간만 출력했다.

## 회고

- 입력 상태를 해당 필드 가까이 옮기니 입력과 무관한 컴포넌트의 리렌더가 사라졌다.
- 40개 필드에서 자기소개 입력 시간은 키당 99.28ms에서 2.38ms로, 이름은 96.20ms에서 2.42ms로 줄었다.
- 두 버전 모두 React 상태가 값을 제어하지만, 상태를 소유하는 컴포넌트가 달라 리렌더 범위가 달라졌다.

## 측정기 출력

아래 이미지는 각 조건에서 20자를 입력한 한 회의 실제 콘솔 로그를 읽기 쉬운 화면으로 표시한 캡처다. 결과표의 시간은 5회 중 첫 회를 제외한 중앙값이며, 각 이미지와 같은 이름의 JSON 파일에 해당 회차의 전체 로그가 있다.

| 조건 | 출력 캡처 | 전체 로그 |
| --- | --- | --- |
| 단일 입력 Before | [PNG](form-rerender-captures/single-before.png) | [JSON](form-rerender-captures/single-before.json) |
| 단일 입력 After | [PNG](form-rerender-captures/single-after.png) | [JSON](form-rerender-captures/single-after.json) |
| 40개 필드 Before, 자기소개 | [PNG](form-rerender-captures/fields-before.png) | [JSON](form-rerender-captures/fields-before.json) |
| 40개 필드 After, 자기소개 | [PNG](form-rerender-captures/fields-after.png) | [JSON](form-rerender-captures/fields-after.json) |
| 40개 필드 Before, 이름 | [PNG](form-rerender-captures/fields-before-name.png) | [JSON](form-rerender-captures/fields-before-name.json) |
| 40개 필드 After, 이름 | [PNG](form-rerender-captures/fields-after-name.png) | [JSON](form-rerender-captures/fields-after-name.json) |
