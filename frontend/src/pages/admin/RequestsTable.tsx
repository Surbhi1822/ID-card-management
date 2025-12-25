import { updateRequestStatus } from "../../api/admin";

export default function RequestsTable({
  requests,
  refresh,
}: {
  requests: any[];
  refresh: () => void;
}) {
  const update = async (id: string, status: "APPROVED" | "REJECTED") => {
    await updateRequestStatus(id, status);
    refresh();
  };

  return (
    <table className="w-full border mt-4">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-2 border">Patient</th>
          <th className="p-2 border">Employee</th>
          <th className="p-2 border">Status</th>
          <th className="p-2 border">Action</th>
        </tr>
      </thead>
      <tbody>
        {requests.map((r) => (
          <tr key={r.id}>
            <td className="p-2 border">{r.patientName}</td>
            <td className="p-2 border">{r.user?.email}</td>
            <td className="p-2 border">{r.status}</td>
            <td className="p-2 border space-x-2">
              {r.status === "PENDING" && (
                <>
                  <button
                    onClick={() => update(r.id, "APPROVED")}
                    className="bg-green-600 text-white px-2 py-1 rounded"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => update(r.id, "REJECTED")}
                    className="bg-red-600 text-white px-2 py-1 rounded"
                  >
                    Reject
                  </button>
                </>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
