import { Outlet, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();

  return (
    <>
      <nav className="p-4 border-b flex justify-between">
        <Link to="/">AI-LMS</Link>

        <div className="flex gap-4">
          {user ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <span>{user.name}</span>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>

      <main className="p-6">
        <Outlet />
      </main>
    </>
  );
}
