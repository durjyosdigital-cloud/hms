export enum UserRole {
  Student = 'Student',
  Warden = 'Warden',
  Staff = 'Staff',
  Chairman = 'Chairman',
  Admin = 'Admin',
}

export interface Student {
  id: string;
  name: string;
  studentId: string;
}

export type InOutType = 'IN' | 'OUT';

export interface InOutLog {
  id: string;
  studentId: string;
  timestamp: string;
  type: InOutType;
}

export interface User {
  id: string;
  name: string;
  username: string;
  password: string;
  role: UserRole;
  studentId?: string; // Link to student details if role is Student
}

export type LeaveStatus = 'Pending' | 'Approved' | 'Rejected';

export interface LeaveRequest {
  id: string;
  studentId: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: LeaveStatus;
}

export type GrievanceStatus = 'Submitted' | 'In Review' | 'Resolved';

export interface Grievance {
    id: string;
    studentId: string;
    date: string;
    description: string;
    status: GrievanceStatus;
}

export type FeeStatus = 'Paid' | 'Unpaid';

export interface FeeRecord {
    id: string;
    studentId: string;
    amount: number;
    dueDate: string;
    status: FeeStatus;
    paidDate?: string;
}

export type AlertType = 'info' | 'warning' | 'danger';

export interface Alert {
  id: string;
  message: string;
  type: AlertType;
  isActive: boolean;
  createdAt: string;
}
