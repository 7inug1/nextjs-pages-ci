import { TtfbPanel } from "./_lib/TtfbPanel";

// 과제 1 실험 페이지마다 아래에 이번 로드의 TTFB를 함께 보여 준다
export default function Task1Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <TtfbPanel />
    </>
  );
}
