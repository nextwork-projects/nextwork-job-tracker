export type ApplicationStatus =
  | "APPLIED"
  | "ASSESSMENT"
  | "INTERVIEW_SET"
  | "OFFERED"
  | "REJECTED"
  | "GHOSTED"
  | "QUEUED";

export interface Application {
  id: string;
  entity: string;
  designation: string;
  status: ApplicationStatus;
  stamp: string;
  url?: string;
  notes?: string;
  location?: string;
  salary?: string;
}

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  detail: string;
}

export interface TrackerData {
  studentName: string;
  applications: Application[];
  events: TimelineEvent[];
}
