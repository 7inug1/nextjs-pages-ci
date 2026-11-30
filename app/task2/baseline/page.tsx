import { connection } from "next/server";
import { measure } from "@/lib/measure";
import { fetchMock } from "../../task1/_lib/mock";

// 과제 2 STEP 1 기준: 2000ms 걸리는 목록을 page에서 기다린 뒤에야 페이지 전체를 돌려준다
export default async function Baseline() {
  await connection();

  const data = await measure("t2-baseline", () => fetchMock("slow", 2000));

  return (
    <main>
      <h1>과제 2 - 기본 방식</h1>
      <p>먼저 표시되는 콘텐츠</p>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </main>
  );
}
