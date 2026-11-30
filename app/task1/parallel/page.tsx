import { connection } from "next/server";
import { measure } from "@/lib/measure";
import { fetchMock } from "../_lib/mock";

// STEP 4 버전 B: 세 요청을 동시에 시작하고 함께 기다린다
export default async function Parallel() {
  await connection();

  const result = await measure("parallel", () =>
    Promise.all([
      measure("par-a", () => fetchMock("a")),
      measure("par-b", () => fetchMock("b")),
      measure("par-c", () => fetchMock("c")),
    ])
  );

  return (
    <main>
      <h1>병렬 호출</h1>
      {result.map((item) => (
        <p key={item.name}>{item.name}: {item.delay}ms</p>
      ))}
    </main>
  );
}
