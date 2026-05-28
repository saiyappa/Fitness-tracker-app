import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Register.css";
import API_URL from "../api";

function Register() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    height: "",
    weight: "",
    goal: ""
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      Object.keys(formData).forEach(key => {
        data.append(key, formData[key]);
      });

      data.append("profileImage", image);

      const res = await axios.post(
        `${API_URL}/api/auth/register`,
        data
      );

      alert(res.data.message);

    } catch (error) {
      alert(error.response?.data?.message || "Error");
    }
  };

  return (
    <div className="register-page">

      <div className="register-card">

        <h2>Join FitTrack 💪</h2>
        <p>Create your fitness journey today</p>

        <form onSubmit={handleSubmit}>

          {/* NAME */}
          <label>Name</label>
          <input name="name" onChange={handleChange} required />

          {/* EMAIL */}
          <label>Email</label>
          <input name="email" onChange={handleChange} required />

          {/* PASSWORD */}
          <label>Password</label>
          <input type="password" name="password" onChange={handleChange} required />

          {/* HEIGHT */}
          <label>Height (cm)</label>
          <input name="height" onChange={handleChange} required />

          {/* WEIGHT */}
          <label>Weight (kg)</label>
          <input name="weight" onChange={handleChange} required />

          {/* GOAL */}
          <label>Goal</label>
          <input name="goal" onChange={handleChange} required />

          {/* IMAGE */}
          <label>Upload Profile Image</label>
          <input type="file" onChange={handleImage} required />

          <button type="submit">Register</button>

        </form>

        {/* LOGIN LINK */}
        <p className="login-text">
          Already registered? 
          <Link to="/login"> Login</Link>
        </p>

      </div>

    </div>
  );
}

export default Register;