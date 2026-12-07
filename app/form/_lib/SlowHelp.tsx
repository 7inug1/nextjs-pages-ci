// 과제 PDF에 주어진 코드 그대로: 렌더마다 3ms를 일부러 소모시켜 불필요한 리렌더가 숫자로 보이게 한다
// 렌더 중에 시간을 읽는 것이 목적이라 react-hooks/purity 규칙을 이 파일에서만 끈다

import { useRenderMeter } from "../hooks/useRenderMeter";

/* eslint-disable react-hooks/purity */
export default function SlowHelp() {
  const start = performance.now();
  useRenderMeter("SlowHelp");
  while (performance.now() - start < 3) {} // 측정용 인위적 비용
  return <p>회사 이메일을 입력하세요.</p>;
}
