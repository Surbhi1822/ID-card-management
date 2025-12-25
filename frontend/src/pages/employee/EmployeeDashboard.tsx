import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import { getMyRequests } from "../../api/employee";
import CreateRequestForm from "./CreateRequestForm";
import RequestsTable from "./RequestsTable";

export default function EmployeeDashboard() {
  const [requests, setRequests] = useState<any[]>([]);
  const [status, setStatus] = useState<string>("");

  const load = async () => {
    console.log("LOADING REQUESTS WITH STATUS:", status);
    const res = await getMyRequests(status || undefined);
    console.log("RESPONSE:", res.data);
    setRequests(res.data.data.data ?? res.data.data);
  };

  useEffect(() => {
    load();
  }, [status]);

  return (
    <>
      <Navbar />
      <div className="p-6 space-y-4">
        <CreateRequestForm onSuccess={load} />

        <div className="flex gap-2">
          {["", "PENDING", "APPROVED", "REJECTED"].map((s) => (
            <button
              key={s || "ALL"}
              onClick={() => {
                console.log("FILTER CLICKED:", s);
                setStatus(s);
              }}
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
