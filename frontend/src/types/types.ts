export type UserRole = "ADMIN" | "EMPLOYEE";

export interface User {
  id: string;
  email: string;
  role: UserRole;
}

export interface LoginData {
  token: string;
  user: User;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
}
