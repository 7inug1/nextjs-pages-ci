import { Suspense } from "react";
import { connection } from "next/server";
import { fetchMock } from "../../task1/_lib/mock";
import LikeSortList from "./LikeSortList";

// STEP 4 학습용 예시: Promise를 넘기고, 클라이언트 컴포넌트가 use로 풀어 좋아요와 정렬을 붙인다.
// 측정용 STEP 4 페이지(app/task2/promise-use)는 건드리지 않았다.
export default async function PromiseUseDemo() {
  await connection();

  // ① await 없이 부른다. 데이터가 아니라 "나중에 데이터가 들어올 진동벨(Promise)"을 바로 받는다.
  //    요청은 이 줄에서 이미 출발했다. 서버는 기다리지 않고 다음 줄로 간다.
  const listPromise = Promise.all([
    fetchMock("banana", 2000),
    fetchMock("apple", 2000),
    fetchMock("cherry", 2000),
  ]);

  // ② 그래서 제목과 설명은 바로 그려서 보낸다. 진동벨은 클라이언트 컴포넌트에 그대로 넘긴다.
  return (
    <main>
      <h1>STEP 4 예시: 좋아요와 정렬</h1>
      <p>제목은 바로 보이고, 목록은 약 2초 뒤에 보입니다. 목록이 뜨면 버튼을 눌러 보세요.</p>
      <Suspense fallback={<p>목록 불러오는 중...</p>}>
        <LikeSortList promise={listPromise} />
      </Suspense>
    </main>
  );
}
