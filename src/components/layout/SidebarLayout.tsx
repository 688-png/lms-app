import { Link, useLocation, Outlet } from "react-router-dom";

export default function SidebarLayout() {
  const location = useLocation();

  const navItem = (path: string) => ({
    padding: "10px",
    display: "block",
    textDecoration: "none",
    color: location.pathname === path ? "white" : "#374151",
    background: location.pathname === path ? "#2563eb" : "transparent"
  });

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <aside style={{ width: "250px", padding: "20px", borderRight: "1px solid #ddd" }}>
        <h2>AI LMS</h2>

        <Link to="/courses" style={navItem("/courses")}>Course Hub</Link>
        <Link to="/courses/frontend-ai" style={navItem("/courses/frontend-ai")}>Frontend AI</Link>
        <Link to="/courses/backend-api-ai" style={navItem("/courses/backend-api-ai")}>Backend AI</Link>
        <Link to="/courses/devops-ai" style={navItem("/courses/devops-ai")}>DevOps AI</Link>
        <Link to="/courses/testing-ai" style={navItem("/courses/testing-ai")}>Testing AI</Link>
        <Link to="/courses/system-design-ai" style={navItem("/courses/system-design-ai")}>System Design AI</Link>
      </aside>

      <main style={{ flex: 1, padding: "20px" }}>
        <Outlet />
      </main>
    </div>
  );
}
