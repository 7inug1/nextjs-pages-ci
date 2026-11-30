import { connection } from "next/server";
import { measure } from "@/lib/measure";

type MockData = {
  name: string;
  delay: number;
};

async function fetchData(delay: number): Promise<MockData> {
  const response = await fetch(
    `http://localhost:4000/data?delay=${delay}&name=test`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("API 요청 실패");
  }

  return response.json();
}

export default async function Home() {
  await connection();

  const data = await measure("TTFB-baseline", () => fetchData(0));

  return (
    <main>
      <h1>TTFB 측정</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </main>
  );
}
