import { useState } from "react";
import { printRequest } from "../../api/employee";

export default function RequestsTable({
  requests,
}: {
  requests: any[];
  refresh: () => void;
}) {
  
  const [previewZpl, setPreviewZpl] = useState<string | null>(null);
  const handlePrint = async (id: string) => {
    console.log("PRINT CLICKED:", id);
    const res = await printRequest(id);
    console.log("FULL PRINT RESPONSE:", JSON.stringify(res.data, null, 2));
    console.log("PRINT RESPONSE:", res.data);
    setPreviewZpl(res.data.data.zpl);
   };

  return (
    <table className="w-full border mt-4">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-2 border">Patient</th>
          <th className="p-2 border">Status</th>
          <th className="p-2 border">Action</th>
        </tr>
      </thead>
      <tbody>
        {requests.map((r) => (
          <tr key={r.id}>
            <td className="p-2 border">{r.patientName}</td>
            <td className="p-2 border">{r.status}</td>
            <td className="p-2 border">
              {r.status === "APPROVED" && (
                <button
                  onClick={() => handlePrint(r.id)}
                  className="bg-green-600 text-white px-3 py-1 rounded"
                >
                  Print
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
