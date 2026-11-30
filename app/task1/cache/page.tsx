import { connection } from "next/server";
import { cache } from "react";
import { measure } from "@/lib/measure";
import { fetchMock } from "../_lib/mock";

// 같은 인자로 두 번 불러도 한 요청 안에서는 실제 호출이 1번만 일어나는지 본다
const fetchData = cache(async (name: string) => {
  console.log(`실제 API 요청: ${name}`);
  return fetchMock(name, 500);
});

export default async function CachePage() {
  await connection();

  const result = await measure("cache", () => Promise.all([fetchData("a"), fetchData("a")]));

  return (
    <main>
      <h1>React cache 실험</h1>
      {result.map((item, index) => (
        <p key={index}>{index + 1}번째 호출: {item.name}, {item.delay}ms</p>
      ))}
    </main>
  );
}
