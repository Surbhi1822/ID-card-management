import { useState } from "react";
import { createRequest } from "../../api/employee";

export default function CreateRequestForm({ onSuccess }: { onSuccess: () => void }) {
  const [form, setForm] = useState({
    patientName: "",
    patientId: "",
    phoneNumber: "",
    address: "",
    wardNo: "",
    medicalOfficer: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await createRequest(form);
    setLoading(false);
    setForm({
      patientName: "",
      patientId: "",
      phoneNumber: "",
      address: "",
      wardNo: "",
      medicalOfficer: "",
    });
    onSuccess();
  };

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow space-y-3">
      <h3 className="font-semibold">Create ID Card Request</h3>

      {Object.keys(form).map((key) => (
        <input
          key={key}
          name={key}
          value={(form as any)[key]}
          onChange={handleChange}
          placeholder={key}
          className="w-full border px-3 py-2 rounded"
          required
        />
      ))}

      <button
        disabled={loading}
        className="bg-purple-600 text-white px-4 py-2 rounded"
      >
        {loading ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}
