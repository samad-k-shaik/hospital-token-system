// The same phone rule as the backend (hospitals/schemas.py). The backend always checks again.
export function isPhone(value: string): boolean {
  return /^[+0-9][0-9 ()-]{6,28}$/.test(value);
}
