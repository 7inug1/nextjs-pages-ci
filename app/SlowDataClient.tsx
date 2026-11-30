"use client";

import { use } from "react";

type MockData = {
  name: string;
  delay: number;
};

export default function SlowDataClient({
  promise,
}: {
  promise: Promise<MockData>;
}) {
  const data = use(promise);

  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
