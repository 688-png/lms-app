import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Sidebar() {
  const { user } = useAuth();

  return (
    <aside className="w-64 bg-white border-r p-4">
      <h1 className="font-bold text-xl mb-6">AI-LMS</h1>

      <nav className="flex flex-col gap-3">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>

        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>

      {user && (
        <div className="mt-6 text-sm text-gray-600">
          Logged in as <br />
          <b>{user.name}</b>
        </div>
      )}
    </aside>
  );
}
