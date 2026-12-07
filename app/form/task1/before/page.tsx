"use client";

import { useState } from "react";
import SlowHelp from "../../_lib/SlowHelp";
import { useRenderMeter } from "../../hooks/useRenderMeter";

// 과제 1: 단일 Input Before

// 여기에 직접 구현한다. 측정기는 직접 작성한 코드로 붙인다 (React Profiler 사용하지 않음)
export default function Page() {
  return (
    <main>
      <h1>과제 1: 단일 Input Before</h1>
      <EmailInput />
    </main>
  );
}

const EmailInput = () => {
  const [value, setValue] = useState("");

  useRenderMeter("EmailInput");

  const element = (
    <input
      type="email"
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );

  return (
    <div>
      {element}
      <span>{value.length}</span>
      {value && !value.includes("@") && <p>이메일 형식이 아닙니다</p>}
      <SlowHelp />
    </div>
  );
};
