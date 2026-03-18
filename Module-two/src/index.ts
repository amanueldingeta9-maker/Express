import { simulateApiCall } from "./utils/simulateApi";

type ApiResult = { id: number; data?: string; error?: string };

async function sequentialRequests(count: number) {
  const results: ApiResult[] = [];
  const start = Date.now();

  for (let i = 1; i <= count; i++) {
    try {
      const res = await simulateApiCall(i);
      results.push(res);
    } catch (err) {
      results.push({ id: i, error: (err as Error).message });
    }
  }

  const end = Date.now();
  console.log(`Sequential: ${end - start}ms`);
  console.log(
    `Successful: ${results.filter(r => !r.error).length}, Failed: ${results.filter(r => r.error).length}`
  );
}

async function parallelRequests(count: number) {
  const start = Date.now();

  const promises: Promise<ApiResult>[] = Array.from({ length: count }, (_, i) =>
    simulateApiCall(i + 1)
      .then(res => res)
      .catch(err => ({ id: i + 1, error: (err as Error).message }))
  );

  const results = await Promise.all(promises);

  const end = Date.now();
  console.log(`Parallel: ${end - start}ms`);
  console.log(
    `Successful: ${results.filter(r => !r.error).length}, Failed: ${results.filter(r => r.error).length}`
  );
}

async function run() {
  await sequentialRequests(100);
  await parallelRequests(100);
}

run();
