import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../serviceapi/axiosapi";

export function Register() {
  const navigate = useNavigate();
  const [formdata, setformdata] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [Error, setError] = useState("");
  const handlechange = (e) => {
    setformdata((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const handlesubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const user = await api.post("/user/register", formdata);
      if (user) {
        navigate("/login");
      }
    } catch (error) {
      setError(error.response.data.message);
      if (error.response.data.message.toLowerCase().includes("exist")) {
        navigate("/login");
      }
    }
  };
  return (
    <div>
      {Error}
      <h2>Register</h2>
      <form onSubmit={handlesubmit}>
        <input
          type="text"
          placeholder="enter text"
          name="username"
          value={formdata.username}
          onChange={handlechange}
        />
        <input
          type="email"
          placeholder="enter email"
          name="email"
          value={formdata.email}
          onChange={handlechange}
        />
        <input
          type="text"
          placeholder="enter password"
          name="password"
          value={formdata.password}
          onChange={handlechange}
        />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
