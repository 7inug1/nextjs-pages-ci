
import "server-only";

export async function measure<T>(
  label: string,
  fn: () => Promise<T>
): Promise<T> {
  const t0 = performance.now();

  try {
    const result = await fn();
    console.log('result',result)
    return result;
  } finally {
    const t1 = performance.now();
    const elapsedTime = t1 - t0;

    console.log(`[${label}] ${elapsedTime.toFixed(2)}ms`);
  }
}
