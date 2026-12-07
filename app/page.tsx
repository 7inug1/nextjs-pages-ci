import Link from "next/link";
import styles from "./page.module.css";

// 개요: 갈래마다 키워드, 결과 한 줄, 서브 페이지 링크
const branches = [
  { href: "/deploy", keyword: "배포", tech: "AWS EC2, nginx", result: "서버를 직접 구성해 배포", detail: "같은 페이지의 TTFB가 GitHub Pages 약 0.04초, EC2 약 0.56초" },
  { href: "/ci", keyword: "CI/CD", tech: "GitHub Actions", result: "PR마다 4가지 자동 검사", detail: "lint, 타입 검사, 테스트, 빌드. 실패하면 원인 분석" },
  { href: "/performance", keyword: "Web Vitals", tech: "TTFB, LCP, CLS", result: "LCP 95% 단축", detail: "느린 영역만 Suspense로 분리 (2,156 → 116 ms)" },
];

export default function Home() {
  return (
    <main className={styles.page}>
      <p className={styles.eyebrow}>NEXT.JS APP ROUTER</p>
      <h1 className={styles.title}>Next.js 서비스 구축과 성능 실험</h1>
      <p className={styles.lead}>
        기능 없는 Next.js 앱 하나에서 시작해 배포와 CI를 직접 갖추고, 그 위에서 느린 외부 API가 첫 화면에 주는 영향을 측정하고 줄인 기록입니다.
      </p>

      <div className={styles.kpis}>
        {branches.map((b) => (
          <Link key={b.href} href={b.href} className={styles.kpi}>
            <span className={styles.keyword}>{b.keyword}</span>
            <span className={styles.tech}>{b.tech}</span>
            <strong>{b.result}</strong>
            <span>{b.detail}</span>
          </Link>
        ))}
      </div>

      <nav aria-label="목차" className={styles.toc}>
        <p className={styles.tocTitle}>목차</p>
        <ol>
          <li><Link href="/deploy">배포</Link><span>EC2에 nginx로 직접 배포, 배포 위치별 응답 비교</span></li>
          <li><Link href="/ci">CI</Link><span>PR마다 도는 검사 네 가지, 실패 원인 분석</span></li>
          <li><Link href="/performance">웹 성능</Link><span>질문, 고른 지표, 실험과 결과</span></li>
          <li><Link href="/form">폼 리렌더</Link><span>진행 중</span></li>
        </ol>
      </nav>
    </main>
  );
}
