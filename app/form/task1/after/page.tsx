"use client";

import { useState } from "react";
import SlowHelp from "../../_lib/SlowHelp";
import { useRenderMeter } from "../../hooks/useRenderMeter";

// 과제 1: 단일 Input After
// state를 EmailInput 안에만 둔다. SlowHelp는 state가 없는 Page의 자식이라 타이핑해도 다시 그려지지 않는다
export default function Page() {
  return (
    <main>
      <h1>과제 1: 단일 Input After</h1>
      <EmailInput />
      <SlowHelp />
    </main>
  );
}

const EmailInput = () => {
  const [value, setValue] = useState("");
  useRenderMeter("EmailInput");

  return (
    <div>
      <input
        type="email"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <span>{value.length}</span>
      {value && !value.includes("@") && <p>이메일 형식이 아닙니다</p>}
    </div>
  );
};
