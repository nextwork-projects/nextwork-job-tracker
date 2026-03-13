import { TrackerData } from "@/types";

const STORAGE_KEY = "job-tracker-data";

const defaultData: TrackerData = {
  studentName: "",
  applications: [],
  events: [],
};

export function loadData(): TrackerData {
  if (typeof window === "undefined") return defaultData;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultData;
    return JSON.parse(raw);
  } catch {
    return defaultData;
  }
}

export function saveData(data: TrackerData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
