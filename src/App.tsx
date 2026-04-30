import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ProgressProvider } from "./context/ProgressContext";
import AppRoutes from "./routes";

export default function App() {
  return (
    <AuthProvider>
      <ProgressProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </ProgressProvider>
    </AuthProvider>
  );
}
