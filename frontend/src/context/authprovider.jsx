import { useEffect, useState } from "react";
import { Authcontext } from "./authcontext";

export function AuthProvider({ children }) {
  const [auth, setauth] = useState(null);
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setauth(token);
    }
  }, []);
  const Login = (data) => {
    localStorage.setItem("token", data.token);
    setauth({ token: data.token, user: data.user });
  };
  const Logout = () => {
    localStorage.removeItem("token");
    setauth(null);
  };

  return (
    <Authcontext.Provider value={{ auth, Login, Logout }}>
      {children}
    </Authcontext.Provider>
  );
}
