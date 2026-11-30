"use client";

import { useEffect, useState } from "react";

type MockData = { name: string; delay: number };

// 화면이 뜨고 JS가 실행된 뒤에야 브라우저가 직접 mock 서버에 요청한다
export default function SlowDataBrowser() {
  const [data, setData] = useState<MockData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false; // 화면을 떠난 뒤 늦게 온 응답은 버린다

    // useEffect에는 async 함수를 바로 넣을 수 없어서, 안에서 만들고 바로 부른다
    async function load() {
      try {
        const response = await fetch("http://localhost:4000/data?delay=2000&name=slow", { cache: "no-store" });
        if (!response.ok) throw new Error(`요청 실패: ${response.status}`);
        const json: MockData = await response.json();
        if (!ignore) setData(json);
      } catch (e) {
        if (!ignore) setError((e as Error).message);
      }
    }
    load();

    return () => { ignore = true; };
  }, []);

  if (error) return <p>{error}</p>;
  if (!data) return <p>데이터 불러오는 중...</p>;
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
