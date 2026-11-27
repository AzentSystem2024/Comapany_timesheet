export interface Employee {
  ID?: number;
  EmployeeName?: string;
  Email?: string;
  UserName?: string;
  DesignationID?: number;
  ProjectID?: number;
  IsActive?: boolean;
  [key: string]: unknown;
}

export interface Project {
  ID?: number;
  ProjectName?: string;
  Description?: string;
  IsActive?: boolean;
  [key: string]: unknown;
}

export interface Designation {
  ID?: number;
  DesignationName?: string;
  IsActive?: boolean;
  [key: string]: unknown;
}

export interface User {
  ID?: number;
  UserName?: string;
  LoginName?: string;
  Email?: string;
  UserLevelID?: number;
  IsActive?: boolean;
  [key: string]: unknown;
}

export interface UserRole {
  ID?: number;
  UserLevelName?: string;
  Description?: string;
  [key: string]: unknown;
}

export interface Timesheet {
  ID?: number;
  UserID?: number;
  ProjectID?: number;
  ActivityID?: number;
  EntryDate?: string;
  Hours?: number | string;
  [key: string]: unknown;
}

export interface UserLog {
  ID?: number;
  UserID?: number;
  Action?: string;
  CreatedDate?: string;
  [key: string]: unknown;
}

export interface CalendarEvent {
  ID?: number;
  Title?: string;
  StartDate?: string;
  EndDate?: string;
  [key: string]: unknown;
}

export interface ApiResult<T = unknown> {
  flag?: string | number;
  message?: string;
  data?: T;
  [key: string]: unknown;
}
