import { Suspense } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import LikeSortList from "../app/task2/promise-use-demo/LikeSortList";

const items = [
  { name: "banana", delay: 2000 },
  { name: "apple", delay: 2000 },
  { name: "cherry", delay: 2000 },
];

// Promise가 풀릴 때까지 fallback을 보여 주고, 풀리면 목록을 그린다
async function renderList() {
  await act(async () => {
    render(
      <Suspense fallback={<p>목록 불러오는 중...</p>}>
        <LikeSortList promise={Promise.resolve(items)} />
      </Suspense>
    );
  });
}

afterEach(cleanup); // 테스트마다 그린 화면을 지워서 서로 섞이지 않게 한다

const names = () => screen.getAllByRole("listitem").map((li) => li.dataset.name);

describe("LikeSortList", () => {
  it("Promise가 풀리면 이름 오름차순으로 목록을 그린다", async () => {
    await renderList();
    expect(names()).toEqual(["apple", "banana", "cherry"]);
  });

  it("정렬 버튼을 누르면 내림차순으로 바뀐다", async () => {
    await renderList();
    fireEvent.click(screen.getByRole("button", { name: /정렬/ }));
    expect(names()).toEqual(["cherry", "banana", "apple"]);
  });

  it("좋아요 버튼을 누르면 그 항목의 숫자만 1 올라간다", async () => {
    await renderList();
    fireEvent.click(screen.getByRole("button", { name: "apple 좋아요" }));
    expect(screen.getByRole("button", { name: "apple 좋아요" }).textContent).toContain("1");
    expect(screen.getByRole("button", { name: "banana 좋아요" }).textContent).toContain("0");
  });
});
