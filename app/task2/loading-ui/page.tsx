import { connection } from "next/server";
import { measure } from "@/lib/measure";
import { fetchMock } from "../../task1/_lib/mock";

// 과제 2 STEP 2: 기준 페이지와 코드는 같다. 같은 폴더의 loading.tsx만 다르다.
export default async function LoadingUi() {
  await connection();

  const data = await measure("t2-loading-ui", () => fetchMock("slow", 2000));

  return (
    <main>
      <h1>과제 2 - loading.tsx</h1>
      <p>먼저 표시되는 콘텐츠</p>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </main>
  );
}
