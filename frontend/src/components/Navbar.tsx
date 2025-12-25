import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/auth.context";

export default function Navbar() {
  const { role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="w-full bg-purple-600 text-white px-6 py-3 flex items-center justify-between">
      <h1 className="text-lg font-semibold">
        ID Card Management
      </h1>

      <div className="flex items-center gap-4">
        <span className="text-sm bg-purple-800 px-3 py-1 rounded">
          {role}
        </span>

        <button
          onClick={handleLogout}
          className="bg-white text-purple-600 px-3 py-1 rounded hover:bg-gray-100"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
