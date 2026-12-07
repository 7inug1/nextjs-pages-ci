import Link from "next/link";
import { Code, DocPage, styles } from "../_doc/Doc";

export const metadata = { title: "웹 성능 | nextjs-pages-ci" };

const suspense = `async function SlowList() {
  const data = await fetchMock("slow", 2000); // 기다리는 건 이 컴포넌트뿐
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}

export default async function Page() {
  return (
    <main>
      <h1>제목</h1>                 {/* 바로 보낸다 */}
      <p>설명</p>
      <Suspense fallback={<p>불러오는 중...</p>}>
        <SlowList />               {/* 2초 뒤 같은 응답에 이어서 보낸다 */}
      </Suspense>
    </main>
  );
}`;

const pages = [
  { href: "/task1", name: "지연에 따른 TTFB", desc: "외부 API 지연을 바꿔 가며 측정" },
  { href: "/task1/sequential", name: "순차 호출", desc: "300 ms 호출 3개를 하나씩 기다림" },
  { href: "/task1/parallel", name: "병렬 호출", desc: "같은 호출 3개를 동시에 시작" },
  { href: "/task1/all-settled", name: "하나가 실패할 때", desc: "실패한 것만 빼고 나머지를 보여 줌" },
  { href: "/task2/baseline", name: "page에서 전부 기다리기", desc: "데이터를 다 받은 뒤 한꺼번에" },
  { href: "/task2/loading-ui", name: "페이지 전체를 로딩 화면으로", desc: "loading.tsx" },
  { href: "/task2/suspense", name: "느린 영역만 분리", desc: "Suspense" },
  { href: "/task2/promise-use", name: "클라이언트가 결과를 받아 그리기", desc: "Promise를 넘기고 use" },
];

export default function Performance() {
  return (
    <DocPage label="Web Vitals" title="느린 외부 API가 있어도 화면은 먼저" summary="2초 걸리는 외부 API가 있는 같은 페이지를 여러 방식으로 만들고, 첫 응답과 핵심 콘텐츠가 보이는 시점을 측정해 LCP를 2,156 ms에서 116 ms로 줄였습니다.">
      <h2>질문</h2>
      <ul>
        <li>page에서 느린 외부 API를 기다리면, 첫 응답은 얼마나 늦어질까?</li>
        <li>기다리는 동안 화면을 먼저 보내면, 사용자도 그만큼 빨리 보고 싶은 것을 볼까?</li>
      </ul>

      <h2>고른 지표</h2>
      <table>
        <thead><tr><th>지표</th><th>재는 것</th><th>고른 이유</th></tr></thead>
        <tbody>
          <tr><td>TTFB</td><td>요청을 보낸 뒤 첫 바이트가 도착하기까지</td><td>서버가 언제 응답을 시작하는지</td></tr>
          <tr><td>FCP</td><td>화면에 처음 무언가 그려진 시점</td><td>빈 화면이 끝나는 순간</td></tr>
          <tr><td>LCP</td><td>가장 큰 요소가 그려진 시점</td><td>핵심 콘텐츠를 언제 보는지</td></tr>
          <tr><td>CLS</td><td>화면이 예상치 못하게 밀린 정도</td><td>로딩 문구가 내용으로 바뀔 때 흔들리는지</td></tr>
          <tr><td>목록 표시 시점</td><td>기다리던 목록이 화면에 붙은 시점</td><td>이 페이지의 가장 큰 요소는 제목이라, 목록은 따로 재야 했음</td></tr>
        </tbody>
      </table>

      <h2>측정 방법</h2>
      <ul>
        <li>개발 서버가 아니라 <code>next build</code> 후 <code>next start</code>로 실행했습니다. 개발 서버는 코드 변경을 반영하는 일까지 함께 해서 실제 사용자가 겪는 시간과 다릅니다.</li>
        <li>워밍업 3회를 버리고 20회를 재서, 평균이 아니라 p50과 p75를 봤습니다.</li>
        <li>링크 이동은 문서를 새로 받지 않아 TTFB가 잡히지 않으므로, 새로고침으로 열어 쟀습니다.</li>
      </ul>

      <h2>실험 1. 지연만큼 늘어나는 TTFB</h2>
      <table>
        <thead><tr><th>외부 API 지연</th><th className={styles.num}>브라우저 TTFB p50</th></tr></thead>
        <tbody>
          <tr><td>0 ms</td><td className={styles.num}>14.4 ms</td></tr>
          <tr><td>500 ms</td><td className={styles.num}>514.1 ms</td></tr>
          <tr><td>1,000 ms</td><td className={styles.num}>1,017.2 ms</td></tr>
          <tr><td>2,000 ms</td><td className={styles.num}>2,024.8 ms</td></tr>
        </tbody>
      </table>
      <p>지연을 늘린 만큼 TTFB도 거의 그대로 늘었습니다. 서버 안에서 잰 fetch 시간보다 브라우저 값이 늘 7~14 ms 컸는데, 요청이 오가는 시간과 서버가 HTML을 만드는 시간이 더해지기 때문입니다.</p>

      <h2>실험 2. 독립 호출은 병렬로</h2>
      <table>
        <thead><tr><th>300 ms 호출 3개</th><th className={styles.num}>TTFB p50</th></tr></thead>
        <tbody>
          <tr><td>하나씩 기다림</td><td className={styles.num}>937.6 ms</td></tr>
          <tr><td>동시에 시작 (Promise.all)</td><td className={styles.num}>319.6 ms</td></tr>
        </tbody>
      </table>
      <p>서로 의존하지 않는 호출이라 동시에 시작해 66% 줄였습니다. 하나를 일부러 실패시켜 보니 <code>Promise.all</code>은 전체가 실패했고, <code>Promise.allSettled</code>는 나머지를 그대로 보여 줘서 독립 데이터에는 allSettled를 골랐습니다.</p>
      <p>다만 병렬화는 가장 느린 호출 하나보다 빨라질 수 없습니다. 2초 걸리는 API가 있으면 TTFB도 2초 아래로 내려가지 않아, 실험 3으로 이어졌습니다.</p>

      <h2>실험 3. 기다리는 동안 화면 먼저 보내기</h2>
      <figure className={styles.figure}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/perf-chart.jpg" alt="방법별 TTFB, FCP, LCP 막대 그래프" width={960} height={600} />
        <figcaption>외부 API 2,000 ms, 20회 p50</figcaption>
      </figure>
      <table>
        <thead><tr><th>방법</th><th className={styles.num}>TTFB</th><th className={styles.num}>LCP</th><th>먼저 보인 것</th></tr></thead>
        <tbody>
          <tr><td>page에서 전부 기다리기</td><td className={styles.num}>2,026.7 ms</td><td className={styles.num}>2,156 ms</td><td>약 2초 흰 화면 뒤 한꺼번에</td></tr>
          <tr><td>페이지 전체를 로딩 화면으로</td><td className={styles.num}>14.1 ms</td><td className={styles.num}>2,336 ms</td><td>로딩 문구만</td></tr>
          <tr><td>느린 영역만 분리</td><td className={styles.num}>16.5 ms</td><td className={styles.num}>116 ms</td><td>제목과 설명, 목록 자리에 로딩 문구</td></tr>
          <tr><td>클라이언트가 결과를 받아 그리기</td><td className={styles.num}>15.3 ms</td><td className={styles.num}>120 ms</td><td>위와 같음</td></tr>
        </tbody>
      </table>
      <p>로딩 화면만 붙인 방법은 TTFB는 줄었지만, 바로 보여 줄 수 있던 제목까지 로딩 화면에 가려 LCP가 그대로였습니다. 데이터를 기다리는 부분만 따로 떼어 Suspense로 감싸자, 제목과 설명이 먼저 나가고 LCP가 95% 줄었습니다. CLS는 0이었습니다.</p>
      <Code label="느린 영역만 Suspense로 감싸기" code={suspense} source="app/task2/suspense/page.tsx" />

      <h2>해석</h2>
      <ul>
        <li>TTFB는 약 2초 줄었지만, 사용자가 기다리던 목록이 보인 시점은 약 90 ms만 빨라졌습니다. 데이터는 여전히 2초가 걸리기 때문입니다. TTFB만으로는 체감 속도를 판단할 수 없어 LCP와 함께 봐야 했습니다.</li>
        <li>TTFB에는 DNS 조회나 외부 API의 응답 속도처럼 내가 줄일 수 없는 구간이 있습니다. 줄일 수 있는 것은 Next.js 서버가 응답을 빨리 시작하게 만드는 쪽이었습니다.</li>
      </ul>

      <h2>실험 페이지</h2>
      <p>새로고침으로 열면 페이지 아래에 그 로드의 TTFB가 표시됩니다.</p>
      <ul className={styles.cards}>
        {pages.map((p) => (
          <li key={p.href}>
            <Link href={p.href} className={styles.card}><b>{p.name}</b><span>{p.desc}</span><code>{p.href}</code></Link>
          </li>
        ))}
      </ul>
    </DocPage>
  );
}
