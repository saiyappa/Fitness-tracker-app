import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

import API_URL from "../api";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `${API_URL}/api/auth/login`,
        formData
      );

      alert(res.data.message);

      // Save userId (optional)
      localStorage.setItem("userId", res.data.userId);

      // Redirect to dashboard
      navigate("/dashboard");

    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <h2>Welcome Back 💪</h2>
        <p>Login to continue your fitness journey</p>

        <form onSubmit={handleSubmit}>

          <label>Email</label>
          <input
            name="email"
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            onChange={handleChange}
            required
          />

          <button type="submit">Login</button>

        </form>

        <p className="register-text">
          New user?
          <Link to="/register"> Register</Link>
        </p>

      </div>

    </div>
  );
}

export default Login;