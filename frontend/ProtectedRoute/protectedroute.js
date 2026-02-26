import { useContext } from "react";
import { Authcontext } from "../src/context/authcontext";
import { Navigate, useNavigate } from "react-router-dom";

export function ProtectedRoute({ children }) {
  const navigate = useNavigate();
  const { auth } = useContext(Authcontext);
  if (!auth?.token) {
    return navigate("/login"); //this means, if token expires, you will be landed to login again sothat token can be
    //generated and hence you can access dashboard
  }
  return children;
}
