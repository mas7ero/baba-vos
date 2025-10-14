export function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Failed to save to storage', error);
  }
}

export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch (error) {
    console.error('Failed to load from storage', error);
    return fallback;
  }
}

export function migrateStorage(currentVersion: number, key = 'solo-leveling-version'): void {
  const storedVersion = Number(localStorage.getItem(key) ?? 0);
  if (storedVersion < currentVersion) {
    localStorage.setItem(key, String(currentVersion));
  }
}
