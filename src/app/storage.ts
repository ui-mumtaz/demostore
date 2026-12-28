// Reads and writes data in the browser. Broken or missing data gives the fallback.
export function readStorage<T>(key: string, isValid: (data: unknown) => data is T, fallback: T): T {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(key) ?? 'null');
    return isValid(data) ? data : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage(key: string, data: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // The storage can be full or blocked. The shop still works without it.
  }
}
