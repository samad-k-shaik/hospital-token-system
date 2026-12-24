// Keeps the Hospital ID in sessionStorage: this browser tab only, gone when the tab closes.
const KEY = "hospital_id";

export function saveHospitalId(id: string): void {
  sessionStorage.setItem(KEY, id);
}

export function getHospitalId(): string | null {
  return sessionStorage.getItem(KEY);
}

export function clearHospitalId(): void {
  sessionStorage.removeItem(KEY);
}
