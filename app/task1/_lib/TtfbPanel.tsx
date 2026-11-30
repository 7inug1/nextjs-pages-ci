"use client";

import { useCallback, useState } from "react";
import { useReportWebVitals } from "next/web-vitals";

type Shown = { req: string; vitals: string };
type TtfbMetric = { name: string; value: number; entries: Array<{ requestStart?: number; responseStart?: number }> };

// 이 페이지를 새로고침하거나 주소로 열었을 때의 TTFB를 화면 아래에 보여 준다.
// - 과제 측정 기준: Navigation Timing의 responseStart - requestStart (TTFB 지표에 함께 오는 기록에서 계산)
// - 참고값: web-vitals TTFB (페이지 이동 시작부터 첫 바이트까지, 연결 시간 포함)
export function TtfbPanel() {
  const [shown, setShown] = useState<Shown | null>(null);

  // 콜백이 매번 새로 만들어지면 지표가 중복 보고되므로 useCallback으로 고정한다
  const onMetric = useCallback((metric: TtfbMetric) => {
    if (metric.name !== "TTFB") return;
    const nav = metric.entries[0];
    const req = nav?.requestStart != null && nav.responseStart != null
      ? `${(nav.responseStart - nav.requestStart).toFixed(1)}ms`
      : "측정 불가";
    setShown({ req, vitals: `${metric.value.toFixed(1)}ms` });
  }, []);
  useReportWebVitals(onMetric);

  return (
    <aside style={{ marginTop: 24, padding: 12, border: "1px solid #ccc", borderRadius: 8, fontSize: 14 }}>
      <strong>이번 로드 TTFB</strong>
      <div>
        responseStart - requestStart: <span>{shown?.req ?? "…"}</span>
      </div>
      <div>
        web-vitals TTFB (참고): <span>{shown?.vitals ?? "…"}</span>
      </div>
      <small>링크로 이동하면 보고되지 않습니다. 새로고침이나 주소 입력으로 여세요.</small>
    </aside>
  );
}
