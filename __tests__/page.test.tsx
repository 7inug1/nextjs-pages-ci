import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Home from "@/app/page";
import Deploy from "@/app/deploy/page";
import Ci from "@/app/ci/page";
import Performance from "@/app/performance/page";
import Form from "@/app/form/page";

afterEach(cleanup); // 테스트마다 그린 화면을 지워서 서로 섞이지 않게 한다

describe("개요", () => {
  it("제목과 갈래별 키워드 카드를 보여 준다", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { level: 1, name: "Next.js 서비스 구축과 성능 실험" })).toBeInTheDocument();
    for (const k of ["배포", "CI/CD", "Web Vitals"]) expect(screen.getAllByText(k).length).toBeGreaterThan(0);
  });

  it("갈래마다 서브 페이지로 이동할 수 있다", () => {
    render(<Home />);
    const hrefs = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
    for (const path of ["/deploy", "/ci", "/performance", "/form"]) expect(hrefs).toContain(path);
  });
});

describe("서브 페이지", () => {
  it.each([
    ["배포", Deploy, "AWS EC2에 직접 배포"],
    ["CI", Ci, "PR마다 자동으로 검사"],
    ["웹 성능", Performance, "느린 외부 API가 있어도 화면은 먼저"],
  ])("%s 페이지에 제목이 있다", (_, Page, title) => {
    render(<Page />);
    expect(screen.getByRole("heading", { level: 1, name: title })).toBeInTheDocument();
  });

  it("CI 페이지는 실제 워크플로의 검사 단계와 원본 링크를 보여 준다", () => {
    render(<Ci />);
    const code = screen.getByLabelText("ci.yml 검사 단계").textContent ?? "";
    for (const step of ["npm run lint", "npm run typecheck", "npm test", "npm run build"]) expect(code).toContain(step);
    expect(screen.getByRole("link", { name: "원본 보기" })).toHaveAttribute("href", expect.stringContaining(".github/workflows/ci.yml"));
  });

  it("웹 성능 페이지는 고른 지표와 실험 페이지 링크를 보여 준다", () => {
    render(<Performance />);
    for (const m of ["TTFB", "FCP", "LCP", "CLS"]) expect(screen.getAllByText(m).length).toBeGreaterThan(0);
    const hrefs = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
    for (const path of ["/task1/parallel", "/task2/suspense"]) expect(hrefs).toContain(path);
  });

  it("폼 페이지는 진행 중임을 밝힌다", () => {
    render(<Form />);
    expect(screen.getByText(/진행 중/)).toBeInTheDocument();
  });
});
