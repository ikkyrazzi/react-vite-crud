import { useLocalStorage } from "../../lib/useLocalStorage";

const uid = () => Math.random().toString(36).slice(2, 10);

export function useEmployeesStore() {
  return useLocalStorage("hr_employees", () => ([]));
}
