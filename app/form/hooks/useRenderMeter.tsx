import { useLayoutEffect, useRef } from "react";

// 렌더 시작 시각을 읽는 측정 전용 훅이므로 이 파일에서만 순수성 검사를 제외한다.
/* eslint-disable react-hooks/purity */
export const useRenderMeter = (name: string) => {
  const renderCount = useRef(0);
  const start = performance.now();

  useLayoutEffect(() => {
    const end = performance.now();
    console.log("name: " + name);
    console.log("time difference: " + (end - start));

    renderCount.current += 1;
    console.log("renderCount", renderCount.current);
  });
};
