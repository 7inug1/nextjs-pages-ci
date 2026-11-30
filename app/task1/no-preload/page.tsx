import { connection } from "next/server";
import { measure } from "@/lib/measure";
import { fetchMock } from "../_lib/mock";

function doOtherWork() {
  return new Promise((resolve) => setTimeout(resolve, 500));
}

// preload의 비교군: 다른 작업(500ms)을 먼저 끝내고 나서 요청(각 500ms, 병렬)을 시작한다
export default async function NoPreload() {
  await connection();

  const result = await measure("no-preload", async () => {
    await measure("nopre-other", doOtherWork);
    return Promise.all([
      measure("nopre-a", () => fetchMock("a", 500)),
      measure("nopre-b", () => fetchMock("b", 500)),
      measure("nopre-c", () => fetchMock("c", 500)),
    ]);
  });

  return (
    <main>
      <h1>Preload 없이</h1>
      {result.map((item) => (
        <p key={item.name}>{item.name}: {item.delay}ms</p>
      ))}
    </main>
  );
}
