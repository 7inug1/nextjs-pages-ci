import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import FormFields from "@/app/form/task2/FormFields";
import BeforePage from "@/app/form/task2/before/page";
import AfterPage from "@/app/form/task2/after/page";

afterEach(cleanup);

it("renders 40 separately measured form fields with the required field types", () => {
  render(<FormFields />);
  expect(screen.getAllByTestId("measured-form-field")).toHaveLength(40);
  expect(screen.getByRole("textbox", { name: "이름" })).toBeInTheDocument();
  expect(screen.getByRole("textbox", { name: "자기소개" })).toBeInTheDocument();
  expect(screen.getByRole("group", { name: "요금제" })).toBeInTheDocument();
  expect(screen.getByRole("checkbox", { name: "React" })).toBeInTheDocument();
  expect(screen.getByRole("combobox", { name: "지역" })).toBeInTheDocument();
});

it("keeps all Before field values in one page state object", () => {
  render(<BeforePage />);
  const name = screen.getByRole("textbox", { name: "이름" });
  const bio = screen.getByRole("textbox", { name: "자기소개" });
  const react = screen.getByRole("checkbox", { name: "React" });
  const logs = vi.spyOn(console, "log").mockImplementation(() => {});
  fireEvent.change(name, { target: { value: "Kim" } });
  expect(
    logs.mock.calls.filter(
      ([message]) =>
        typeof message === "string" && message.startsWith("name: "),
    ),
  ).toHaveLength(40);
  expect(
    logs.mock.calls.filter(([message]) => message === "field render ms"),
  ).toHaveLength(40);
  logs.mockClear();
  fireEvent.change(bio, { target: { value: "Hello" } });
  fireEvent.click(react);
  expect(name).toHaveValue("Kim");
  expect(bio).toHaveValue("Hello");
  expect(react).toBeChecked();
  logs.mockRestore();
});

it("reports field times only after a render is committed", () => {
  const logs = vi.spyOn(console, "log").mockImplementation(() => {});
  const errors = vi.spyOn(console, "error").mockImplementation(() => {});
  function AbortRender(): never {
    throw new Error("abort render");
  }
  expect(() =>
    render(
      <>
        <FormFields />
        <AbortRender />
      </>,
    ),
  ).toThrow("abort render");
  expect(
    logs.mock.calls.filter(([message]) => message === "field render ms"),
  ).toHaveLength(0);
  logs.mockRestore();
  errors.mockRestore();
});

it("rerenders only the edited field in After", () => {
  render(<AfterPage />);
  const logs = vi.spyOn(console, "log").mockImplementation(() => {});
  const name = screen.getByRole("textbox", { name: "이름" });
  fireEvent.change(name, { target: { value: "Kim" } });
  expect(name).toHaveValue("Kim");
  expect(
    logs.mock.calls.filter(([message]) => message === "field render ms"),
  ).toHaveLength(1);
  expect(
    logs.mock.calls.find(([message]) => message === "field render ms")?.[1],
  ).toBe("NameInput");
  logs.mockRestore();
});
