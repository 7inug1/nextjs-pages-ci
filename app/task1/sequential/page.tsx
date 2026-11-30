import { connection } from "next/server";
import { measure } from "@/lib/measure";
import { fetchMock } from "../_lib/mock";

// STEP 4 버전 A: 하나씩 차례로 기다린다 (300ms × 3)
export default async function Sequential() {
  await connection();

  const result = await measure("sequential", async () => {
    const a = await measure("seq-a", () => fetchMock("a"));
    const b = await measure("seq-b", () => fetchMock("b"));
    const c = await measure("seq-c", () => fetchMock("c"));
    return [a, b, c];
  });

  return (
    <main>
      <h1>순차 호출</h1>
      {result.map((item) => (
        <p key={item.name}>{item.name}: {item.delay}ms</p>
      ))}
    </main>
  );
}
