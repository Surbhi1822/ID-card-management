import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import { getAllRequests } from "../../api/admin";
import RequestsTable from "./RequestsTable";
import CreateEmployeeForm from "./CreateEmployeeForm";

export default function AdminDashboard() {
  const [requests, setRequests] = useState<any[]>([]);
  const [status, setStatus] = useState<string>("");

  const load = async () => {
    const res = await getAllRequests(status || undefined);
    setRequests(res.data.data);
  };

  useEffect(() => {
    load();
  }, [status]);

  return (
    <>
      <Navbar />
      <div className="p-6 space-y-6">
        <CreateEmployeeForm onSuccess={load} />

        <div className="flex gap-2">
          {["", "PENDING", "APPROVED", "REJECTED"].map((s) => (
            <button
              key={s || "ALL"}
              onClick={() => setStatus(s)}
              className={`px-3 py-1 rounded ${
                status === s ? "bg-purple-600 text-white" : "bg-gray-200"
              }`}
            >
              {s || "ALL"}
            </button>
          ))}
        </div>

        <RequestsTable requests={requests} refresh={load} />
      </div>
    </>
  );
}
