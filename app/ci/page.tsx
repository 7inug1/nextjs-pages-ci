import { Code, DocPage } from "../_doc/Doc";

export const metadata = { title: "CI | nextjs-pages-ci" };

const steps = `- run: npm ci              # package-lock.json 그대로 설치
- run: npm run lint        # 코드 규칙
- run: npm run typecheck   # 타입 오류
- run: npm test            # 동작
- run: npm run build       # 배포할 수 있는지`;

export default function Ci() {
  return (
    <DocPage label="CI/CD" title="PR마다 자동으로 검사" summary="PR을 올리면 GitHub Actions가 lint, 타입 검사, 테스트, 빌드를 차례로 돌려, 하나라도 실패하면 합치기 전에 알 수 있게 했습니다.">
      <h2>검사 네 가지</h2>
      <Code label="ci.yml 검사 단계" code={steps} source=".github/workflows/ci.yml" />
      <p>처음 만든 완성본은 줄마다 왜 있는지 다 설명할 수 없어서, 공식 예시의 기본 구조로 줄인 뒤 이해한 것만 하나씩 다시 더했습니다.</p>

      <h2>CI 실패 분석</h2>
      <p>CI가 실패하면 로그를 읽어 AI가 원인을 정리하고, PR이면 댓글로, main이면 이슈로 남기는 워크플로를 붙였습니다. 같은 실패가 반복되면 이미 있는 이슈에 이어 붙입니다.</p>
      <p>워크플로와 분석 도구의 테스트는 통과했지만, 실제 AI 호출과 PR 댓글은 아직 확인 전입니다.</p>
    </DocPage>
  );
}
