// 과제 1 실험 페이지들이 같이 쓰는 mock 서버 호출. 실험끼리 조건(no-store, ok 확인)을 맞춘다.
export type MockData = { name: string; delay: number };

export async function fetchMock(name: string, delay = 300): Promise<MockData> {
  const response = await fetch(`http://localhost:4000/data?delay=${delay}&name=${name}`, { cache: "no-store" });
  if (!response.ok) throw new Error(`${name} 요청 실패: ${response.status}`);
  return response.json();
}
