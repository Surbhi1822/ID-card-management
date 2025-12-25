import api from "./axios";
import type { ApiResponse } from "../types/types";

export interface CreateRequestPayload {
  patientName: string;
  patientId: string;
  phoneNumber: string;
  address: string;
  wardNo: string;
  medicalOfficer: string;
}

export const createRequest = (data: CreateRequestPayload) =>
  api.post("/id-card-requests", data);

export const getMyRequests = (status?: string) =>
  api.get("/id-card-requests/my", {
    params: status ? { status } : {},
  });

export const printRequest = (id: string) =>
  api.post<ApiResponse<{ zpl: string }>>(
    `/id-card-requests/${id}/print`
  );
