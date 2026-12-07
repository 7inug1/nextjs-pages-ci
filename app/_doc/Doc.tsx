import Link from "next/link";
import styles from "./doc.module.css";

export const REPO = "https://github.com/7inug1/nextjs-pages-ci";
export { styles };

// 서브 페이지 공통 틀: 개요로 돌아가기, 갈래 레이블, 제목, 핵심 한 줄
export function DocPage({ label, title, summary, children }: { label: string; title: string; summary: React.ReactNode; children: React.ReactNode }) {
  return (
    <main className={styles.page}>
      <Link href="/" className={styles.back}>← 개요로</Link>
      <p className={styles.label}>{label}</p>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.callout}>{summary}</p>
      {children}
    </main>
  );
}

// 줄바꿈되는 짧은 코드 조각과 원본 파일 링크
export function Code({ label, code, source }: { label: string; code: string; source?: string }) {
  return (
    <figure className={styles.code}>
      <figcaption className={styles.codeHead}>
        <span>{label}</span>
        {source && <a href={`${REPO}/blob/main/${source}`}>원본 보기</a>}
      </figcaption>
      <pre aria-label={label}><code>{code}</code></pre>
    </figure>
  );
}
