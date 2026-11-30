"use client"; // ③ 브라우저에서 도는 컴포넌트. 그래서 useState와 onClick을 쓸 수 있다.

import { use, useState } from "react";

type MockData = { name: string; delay: number };

export default function LikeSortList({ promise }: { promise: Promise<MockData[]> }) {
  // ④ 진동벨(promise)이 울릴 때까지 여기서 기다린다.
  //    기다리는 동안은 page에 있는 <Suspense>의 fallback이 대신 보인다.
  //    울리면 items에 진짜 데이터(배열)가 들어오고 아래 줄로 넘어간다.
  const items = use(promise);

  // ⑤ 데이터가 도착한 뒤의 상호작용. 서버 컴포넌트에서는 쓸 수 없는 기능들이다.
  const [asc, setAsc] = useState(true); // 정렬 방향
  const [likes, setLikes] = useState<Record<string, number>>({}); // 항목별 좋아요 수

  const sorted = [...items].sort((a, b) =>
    asc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
  );

  return (
    <section>
      <button onClick={() => setAsc(!asc)}>정렬: {asc ? "오름차순" : "내림차순"}</button>
      <ul>
        {sorted.map((item) => (
          <li key={item.name} data-name={item.name}>
            {item.name}{" "}
            <button
              aria-label={`${item.name} 좋아요`}
              onClick={() => setLikes({ ...likes, [item.name]: (likes[item.name] ?? 0) + 1 })}
            >
              ♥ {likes[item.name] ?? 0}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
