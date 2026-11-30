import { connection } from "next/server";
import SlowDataBrowser from "./SlowDataBrowser";

// 과제 2 STEP 5 대조군: 서버는 데이터를 전혀 기다리지 않고, 브라우저가 화면을 띄운 뒤 직접 요청한다
export default async function ClientFetch() {
  await connection();

  return (
    <main>
      <h1>과제 2 - 브라우저 fetch</h1>
      <p>먼저 표시되는 콘텐츠</p>
      <SlowDataBrowser />
    </main>
  );
}
