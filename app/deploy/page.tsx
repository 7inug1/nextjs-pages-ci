import { DocPage, styles } from "../_doc/Doc";

export const metadata = { title: "배포 | nextjs-pages-ci" };

export default function Deploy() {
  return (
    <DocPage label="배포" title="AWS EC2에 직접 배포" summary="관리형 배포 서비스에 맡기지 않고, EC2 서버에 웹 서버(nginx)를 직접 올려 IP 주소로 접속되게 했습니다.">
      <h2>구성</h2>
      <figure className={styles.figure}>
        <svg viewBox="0 0 640 170" role="img" aria-label="사용자 브라우저가 HTTP 80번 포트로 AWS EC2의 nginx에 접속하고, nginx가 빌드된 파일을 돌려주는 구조">
          <defs>
            <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#1b2130" /></marker>
          </defs>
          <rect x="8" y="62" width="130" height="56" rx="8" fill="#fff" stroke="#1b2130" />
          <text x="73" y="95" textAnchor="middle" fontSize="14" fill="#1b2130">사용자 브라우저</text>
          <rect x="220" y="14" width="410" height="146" rx="10" fill="#f6f7fa" stroke="#2f5fd0" strokeDasharray="5 4" />
          <text x="236" y="38" fontSize="13" fontWeight="700" fill="#2f5fd0">AWS EC2</text>
          <rect x="250" y="62" width="130" height="56" rx="8" fill="#fff" stroke="#1b2130" />
          <text x="315" y="95" textAnchor="middle" fontSize="14" fill="#1b2130">nginx</text>
          <rect x="470" y="62" width="140" height="56" rx="8" fill="#fff" stroke="#1b2130" />
          <text x="540" y="95" textAnchor="middle" fontSize="14" fill="#1b2130">빌드된 파일</text>
          <line x1="138" y1="90" x2="246" y2="90" stroke="#1b2130" strokeWidth="1.5" markerEnd="url(#arr)" />
          <text x="192" y="82" textAnchor="middle" fontSize="12" fill="#1b2130">HTTP 80</text>
          <line x1="380" y1="90" x2="466" y2="90" stroke="#1b2130" strokeWidth="1.5" markerEnd="url(#arr)" />
          <text x="423" y="82" textAnchor="middle" fontSize="12" fill="#1b2130">파일 제공</text>
        </svg>
        <figcaption>브라우저 요청을 nginx가 받아, 빌드해 둔 파일을 그대로 돌려줍니다.</figcaption>
      </figure>
      <table>
        <thead><tr><th>설정</th><th>내용</th></tr></thead>
        <tbody>
          <tr><td>웹 서버</td><td>nginx가 80번 포트로 들어온 요청에 빌드된 파일을 돌려줌</td></tr>
          <tr><td>보안 그룹</td><td>HTTP 80은 누구나, SSH 22는 내 IP에서만 접속 가능</td></tr>
        </tbody>
      </table>

      <h2>배포 위치별 응답 비교</h2>
      <p>같은 정적 페이지를 두 곳에 올려 첫 응답(TTFB)을 비교했습니다.</p>
      <table>
        <thead><tr><th>배포 위치</th><th className={styles.num}>TTFB</th></tr></thead>
        <tbody>
          <tr><td>GitHub Pages (CDN)</td><td className={styles.num}>약 0.04초</td></tr>
          <tr><td>AWS EC2 (시드니 리전)</td><td className={styles.num}>약 0.56초</td></tr>
        </tbody>
      </table>
      <p>GitHub Pages는 가까운 CDN에서 파일을 돌려주고, EC2는 시드니에 있는 서버 한 대까지 다녀와야 해서 차이가 났습니다.</p>

      <h2>다음</h2>
      <p>성능 실험을 위해 요청마다 서버가 페이지를 그리게 바꿨기 때문에, EC2도 <code>next start</code>로 앱을 띄우고 nginx가 요청을 넘겨주는 구성으로 바꿀 예정입니다. 지금 EC2에는 이전 정적 빌드가 올라가 있습니다.</p>
    </DocPage>
  );
}
