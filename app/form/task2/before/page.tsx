"use client";

import { useState } from "react";
import FormFields, { initialValues, type FormValues } from "../FormFields";

// 과제 2 Before: 40개 필드의 값을 페이지 상태 하나로 관리한다.
export default function Page() {
  const [values, setValues] = useState<FormValues>(initialValues);

  const handleChange = (name: string, value: string | boolean) => {
    setValues((previous) => ({ ...previous, [name]: value }));
  };

  return (
    <main>
      <h1>과제 2: Form 40개 Before</h1>
      <FormFields values={values} onChange={handleChange} />
    </main>
  );
}
