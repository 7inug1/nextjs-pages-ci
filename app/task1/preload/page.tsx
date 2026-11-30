import { connection } from "next/server";
import { measure } from "@/lib/measure";
import { fetchMock } from "../_lib/mock";

function doOtherWork() {
  return new Promise((resolve) => setTimeout(resolve, 500));
}

// STEP 5: 요청(각 500ms)을 먼저 시작해 두고, 그동안 다른 작업(500ms)을 한 뒤 결과를 받는다
export default async function Preload() {
  await connection();

  const result = await measure("preload", async () => {
    const aPromise = measure("pre-a", () => fetchMock("a", 500));
    const bPromise = measure("pre-b", () => fetchMock("b", 500));
    const cPromise = measure("pre-c", () => fetchMock("c", 500));
    await measure("pre-other", doOtherWork);
    return Promise.all([aPromise, bPromise, cPromise]);
  });

  return (
    <main>
      <h1>Preload 실험</h1>
      {result.map((item) => (
        <p key={item.name}>{item.name}: {item.delay}ms</p>
      ))}
    </main>
  );
}
