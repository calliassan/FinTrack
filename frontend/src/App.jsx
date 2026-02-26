import { Route, Routes } from "react-router-dom";
import { Register } from "./pages/register";
import { Login } from "./pages/login";
import { Dashboard } from "./pages/dashboard";
import { ProtectedRoute } from "../ProtectedRoute/protectedroute";

function App() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              {" "}
              //element shall be protected, protected route shall be inside
              route
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Register />} />
      </Routes>
    </>
  );
}

export default App;
