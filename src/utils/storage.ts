/** Storage can throw (private mode, blocked cookies), so every access is guarded. */
export const readStore = (kind: 'local' | 'session', key: string): string | null => {
  try {
    return (kind === 'local' ? localStorage : sessionStorage).getItem(key);
  } catch {
    return null;
  }
};
export const writeStore = (kind: 'local' | 'session', key: string, value: string): void => {
  try {
    (kind === 'local' ? localStorage : sessionStorage).setItem(key, value);
  } catch {
    /* ignore */
  }
};
