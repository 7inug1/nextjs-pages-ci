"use client";

import { useLayoutEffect, useState, type ReactElement } from "react";
import { useRenderMeter } from "../hooks/useRenderMeter";

type FieldKind = "input" | "textarea" | "radio" | "checkbox" | "select";
type FieldDefinition = {
  name: string;
  label: string;
  kind: FieldKind;
  options?: string[];
};

export const fields: FieldDefinition[] = [
  ...[
    ["NameInput", "이름"],
    ["NicknameInput", "닉네임"],
    ["EmailInput", "이메일"],
    ["PhoneInput", "전화번호"],
    ["CompanyInput", "회사"],
    ["JobTitleInput", "직책"],
    ["AddressInput", "주소"],
    ["AddressDetailInput", "상세주소"],
    ["PostalCodeInput", "우편번호"],
    ["WebsiteInput", "웹사이트"],
    ["GithubInput", "GitHub"],
    ["BirthdateInput", "생년월일"],
  ].map(([name, label]) => ({ name, label, kind: "input" as const })),
  ...[
    ["BioTextarea", "자기소개"],
    ["CareerTextarea", "경력 요약"],
    ["MotivationTextarea", "지원 동기"],
    ["RequestTextarea", "기타 요청"],
  ].map(([name, label]) => ({ name, label, kind: "textarea" as const })),
  {
    name: "PlanRadio",
    label: "요금제",
    kind: "radio",
    options: ["기본", "표준", "프리미엄"],
  },
  {
    name: "ContactRadio",
    label: "연락 방식",
    kind: "radio",
    options: ["이메일", "전화", "문자"],
  },
  {
    name: "CareerRadio",
    label: "경력 구간",
    kind: "radio",
    options: ["신입", "1~3년", "4년 이상"],
  },
  {
    name: "WorkRadio",
    label: "근무 형태",
    kind: "radio",
    options: ["원격", "출근", "혼합"],
  },
  {
    name: "BillingRadio",
    label: "결제 주기",
    kind: "radio",
    options: ["월간", "분기", "연간"],
  },
  {
    name: "NoticeRadio",
    label: "알림 빈도",
    kind: "radio",
    options: ["매일", "매주", "받지 않음"],
  },
  ...[
    ["ReactCheckbox", "React"],
    ["TypeScriptCheckbox", "TypeScript"],
    ["NextCheckbox", "Next.js"],
    ["VueCheckbox", "Vue"],
    ["NodeCheckbox", "Node.js"],
    ["CssCheckbox", "CSS"],
    ["TestingCheckbox", "Testing"],
    ["AccessibilityCheckbox", "접근성"],
    ["TermsCheckbox", "이용약관 동의"],
    ["PrivacyCheckbox", "개인정보 동의"],
    ["MarketingCheckbox", "마케팅 수신 동의"],
    ["AgeCheckbox", "연령 확인"],
  ].map(([name, label]) => ({ name, label, kind: "checkbox" as const })),
  {
    name: "RegionSelect",
    label: "지역",
    kind: "select",
    options: ["서울", "경기", "기타"],
  },
  {
    name: "RoleSelect",
    label: "직군",
    kind: "select",
    options: ["프론트엔드", "백엔드", "디자인"],
  },
  {
    name: "ExperienceSelect",
    label: "연차",
    kind: "select",
    options: ["신입", "1~3년", "4년 이상"],
  },
  {
    name: "EducationSelect",
    label: "학력",
    kind: "select",
    options: ["고졸", "대졸", "대학원"],
  },
  {
    name: "SalarySelect",
    label: "희망 연봉 구간",
    kind: "select",
    options: ["3천만 원대", "4천만 원대", "5천만 원 이상"],
  },
  {
    name: "LanguageSelect",
    label: "사용 언어",
    kind: "select",
    options: ["한국어", "영어", "기타"],
  },
];

export type FormValues = Record<string, string | boolean>;

export const initialValues: FormValues = Object.fromEntries(
  fields.map((field) => [field.name, field.kind === "checkbox" ? false : ""]),
);

type FormFieldsProps = {
  values?: FormValues;
  onChange?: (name: string, value: string | boolean) => void;
};

type FormFieldProps = {
  field: FieldDefinition;
  value: string | boolean;
  onChange: NonNullable<FormFieldsProps["onChange"]>;
};

// 각 컴포넌트 인스턴스가 렌더될 때 2ms를 사용한다.
/* eslint-disable react-hooks/purity */
function FormField({ field, value, onChange }: FormFieldProps) {
  const changeValue = (nextValue: string | boolean) => {
    onChange(field.name, nextValue);
  };

  useRenderMeter(field.name);
  const start = performance.now();
  while (performance.now() - start < 2) {}

  let element: ReactElement;
  if (field.kind === "radio") {
    element = (
      <fieldset data-testid="measured-form-field">
        <legend>{field.label}</legend>
        {field.options?.map((option) => (
          <label key={option}>
            <input
              type="radio"
              name={field.name}
              value={option}
              checked={value === option}
              onChange={() => changeValue(option)}
            />
            {option}
          </label>
        ))}
      </fieldset>
    );
  } else if (field.kind === "checkbox") {
    element = (
      <label data-testid="measured-form-field">
        <input
          type="checkbox"
          name={field.name}
          checked={value === true}
          onChange={(event) => changeValue(event.target.checked)}
        />
        {field.label}
      </label>
    );
  } else {
    let control: ReactElement;
    if (field.kind === "textarea") {
      control = (
        <textarea
          id={field.name}
          name={field.name}
          maxLength={field.name === "BioTextarea" ? 300 : undefined}
          value={String(value)}
          onChange={(event) => changeValue(event.target.value)}
        />
      );
    } else if (field.kind === "select") {
      control = (
        <select
          id={field.name}
          name={field.name}
          value={String(value)}
          onChange={(event) => changeValue(event.target.value)}
        >
          <option value="">선택하세요</option>
          {field.options?.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      );
    } else {
      control = (
        <input
          id={field.name}
          name={field.name}
          type="text"
          value={String(value)}
          onChange={(event) => changeValue(event.target.value)}
        />
      );
    }
    element = (
      <div data-testid="measured-form-field">
        <label htmlFor={field.name}>{field.label}</label>
        {control}
      </div>
    );
  }

  const renderMs = performance.now() - start;
  useLayoutEffect(() => {
    console.log("field render ms", field.name, renderMs);
  });
  return element;
}

function LocalFormField({ field }: { field: FieldDefinition }) {
  const [value, setValue] = useState<string | boolean>(
    field.kind === "checkbox" ? false : "",
  );
  return (
    <FormField
      field={field}
      value={value}
      onChange={(_name, nextValue) => setValue(nextValue)}
    />
  );
}

export default function FormFields({ values, onChange }: FormFieldsProps) {
  return (
    <form>
      {fields.map((field) =>
        values && onChange ? (
          <FormField
            key={field.name}
            field={field}
            value={values[field.name]}
            onChange={onChange}
          />
        ) : (
          <LocalFormField key={field.name} field={field} />
        ),
      )}
    </form>
  );
}
