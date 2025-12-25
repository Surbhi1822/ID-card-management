import { useState } from "react";
import { createEmployee } from "../../api/admin";

export default function CreateEmployeeForm({ onSuccess }: { onSuccess: () => void }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createEmployee(form);
    setForm({ name: "", email: "", password: "" });
    onSuccess();
    alert("Employee created");
  };

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow space-y-3">
      <h3 className="font-semibold">Create Employee</h3>

      <input
        placeholder="Name"
        className="w-full border px-3 py-2 rounded"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
      />

      <input
        placeholder="Email"
        className="w-full border px-3 py-2 rounded"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        required
      />

      <input
        placeholder="Password"
        type="password"
        className="w-full border px-3 py-2 rounded"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        required
      />

      <button className="bg-purple-600 text-white px-4 py-2 rounded">
        Create
      </button>
    </form>
  );
}
