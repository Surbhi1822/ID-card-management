import { Request } from "express";

export interface JwtUser {
  id: string;
  role: "ADMIN" | "EMPLOYEE";
}

export interface AuthenticatedRequest extends Request {
  user?: JwtUser;
}
