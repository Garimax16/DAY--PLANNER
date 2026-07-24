/**
 * Local-only, non-cryptographic id — good enough for blocks that never leave
 * the device, and avoids pulling in a crypto polyfill just for uuid v4.
 */
export function generateId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}
