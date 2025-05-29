import { UsersEntity } from "./UsersEntity";

export interface Appointment {
  id: string;
  description: string;
  date: Date;
  status?: "pending" | "in_progress" | "completed" | "declined";
  code?: string;
  isCita: boolean;
  user: number | UsersEntity;
  staff?: number;
  procedure: number;
  department: number;
  subdepartment: number;
  room?: number;
  attachmentUrl?: string;
  attachmentName?: string;
  additionalAttachments?: Array<{name: string, url: string}>;
}
