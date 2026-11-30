import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TtfbPanel } from "../app/task1/_lib/TtfbPanel";

// 실제 브라우저 대신, useReportWebVitals가 TTFB 지표 하나를 넘겨주는 상황을 흉내 낸다
let fakeMetric: unknown;
vi.mock("next/web-vitals", async () => {
  const { useEffect } = await import("react");
  // 실제 훅처럼 화면이 그려진 뒤에 지표를 넘긴다
  return { useReportWebVitals: (cb: (m: unknown) => void) => { useEffect(() => { if (fakeMetric) cb(fakeMetric); }, [cb]); } };
});

describe("TtfbPanel", () => {
  it("이번 로드의 TTFB(responseStart - requestStart)와 web-vitals TTFB를 보여 준다", async () => {
    fakeMetric = { name: "TTFB", value: 360.2, entries: [{ requestStart: 100, responseStart: 350.4 }] };
    render(<TtfbPanel />);
    expect(await screen.findByText("250.4ms")).toBeTruthy();
    expect(await screen.findByText("360.2ms")).toBeTruthy();
  });

  it("Navigation Timing 기록이 없으면 측정할 수 없다고 알린다", async () => {
    fakeMetric = { name: "TTFB", value: 12, entries: [] };
    render(<TtfbPanel />);
    expect(await screen.findByText("측정 불가")).toBeTruthy();
  });
});
