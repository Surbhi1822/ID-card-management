import api from "./axios";

export const getAllRequests = (status?: string) =>
  api.get("/id-card-requests/admin", {
    params: status ? { status } : {},
  });

export const updateRequestStatus = (id: string, status: "APPROVED" | "REJECTED") =>
  api.patch(`/id-card-requests/admin/${id}/status`, { status });

export const createEmployee = (data: {
  name: string;
  email: string;
  password: string;
}) => api.post("/admin/users", data);
