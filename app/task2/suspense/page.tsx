import { Suspense } from "react";
import { connection } from "next/server";
import { measure } from "@/lib/measure";
import { fetchMock } from "../../task1/_lib/mock";

// 느린 목록만 따로 떼어 낸 컴포넌트. 데이터를 기다리는 곳이 page가 아니라 여기다.
async function SlowData() {
  const data = await measure("t2-suspense", () => fetchMock("slow", 2000));
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}

// 과제 2 STEP 3: 제목과 설명은 바로 보내고, 느린 목록만 Suspense로 감싼다
export default async function SuspensePage() {
  await connection();

  return (
    <main>
      <h1>과제 2 - Suspense</h1>
      <p>먼저 표시되는 콘텐츠</p>
      <Suspense fallback={<p>데이터 불러오는 중...</p>}>
        <SlowData />
      </Suspense>
    </main>
  );
}
