import { connection } from "next/server";
import { measure } from "@/lib/measure";
import { fetchMock } from "../_lib/mock";

// 세 요청 중 b만 없는 주소로 보내 실패시킨다. allSettled는 나머지 결과를 그대로 받는다.
async function fetchInvalid() {
  const response = await fetch("http://localhost:4000/invalid", { cache: "no-store" });
  if (!response.ok) throw new Error(`B 요청 실패: ${response.status}`);
  return response.json();
}

export default async function AllSettled() {
  await connection();

  const result = await measure("allSettled", () =>
    Promise.allSettled([fetchMock("a"), fetchInvalid(), fetchMock("c")])
  );

  return (
    <main>
      <h1>allSettled</h1>
      {result.map((item, index) => (
        <section key={index}>
          <h2>요청 {index + 1}</h2>
          {item.status === "fulfilled" ? (
            <p>성공: {item.value.name}, {item.value.delay}ms</p>
          ) : (
            <p>실패: {(item.reason as Error).message}</p>
          )}
        </section>
      ))}
    </main>
  );
}
