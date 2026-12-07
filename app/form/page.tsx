import Link from "next/link";
import { DocPage, styles } from "../_doc/Doc";

export const metadata = { title: "폼 리렌더 | nextjs-pages-ci" };

// Form 리렌더 측정. 측정은 새로고침이나 주소 입력으로 각 페이지를 열어서 한다
export default function FormIndex() {
  return (
    <DocPage
      label="폼 리렌더"
      title="한 글자 입력이 다른 폼까지 다시 그리나"
      summary="진행 중: 단일 입력칸과 폼 40개 페이지를 Before와 After로 만들고, 직접 작성한 측정기로 렌더 횟수와 시간을 비교합니다."
    >
      <ul className={styles.cards}>
        <li>
          <Link href="/form/task1/before" className={styles.card}>
            <b>단일 입력칸 Before</b>
            <code>/form/task1/before</code>
          </Link>
        </li>
        <li>
          <Link href="/form/task1/after" className={styles.card}>
            <b>단일 입력칸 After</b>
            <code>/form/task1/after</code>
          </Link>
        </li>
        <li>
          <Link href="/form/task2/before" className={styles.card}>
            <b>폼 40개 Before</b>
            <code>/form/task2/before</code>
          </Link>
        </li>
        <li>
          <Link href="/form/task2/after" className={styles.card}>
            <b>폼 40개 After</b>
            <code>/form/task2/after</code>
          </Link>
        </li>
      </ul>
      <p>
        입력값: <code>react-form-perf-test</code> (20자)
      </p>
    </DocPage>
  );
}
