import { Suspense } from "react";
import { connection } from "next/server";
import { measure } from "@/lib/measure";
import { fetchMock } from "../../task1/_lib/mock";
import SlowDataClient from "../../SlowDataClient";

// 과제 2 STEP 4: 서버에서 요청만 시작하고(await 없음) Promise를 클라이언트 컴포넌트에 넘긴다.
// 클라이언트 컴포넌트가 use(promise)로 결과를 기다리는 동안 Suspense fallback이 보인다.
export default async function PromiseUse() {
  await connection();

  const dataPromise = measure("t2-promise-use", () => fetchMock("slow", 2000));

  return (
    <main>
      <h1>과제 2 - Promise + use</h1>
      <p>먼저 표시되는 콘텐츠</p>
      <Suspense fallback={<p>데이터 불러오는 중...</p>}>
        <SlowDataClient promise={dataPromise} />
      </Suspense>
    </main>
  );
}
