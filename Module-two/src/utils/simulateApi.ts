// Simulate API call function
export function simulateApiCall(id: number): Promise<{ id: number; data: string }> {
  return new Promise((resolve, reject) => {
    const delay = Math.random() * 100; // random delay up to 100ms
    const shouldFail = Math.random() < 0.1; // 10% chance of failure

    setTimeout(() => {
      if (shouldFail) {
        reject(new Error(`Request ${id} failed`));
      } else {
        resolve({ id, data: `Result ${id}` });
      }
    }, delay);
  });
}
