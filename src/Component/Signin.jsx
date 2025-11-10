import React, { useState } from "react";
import "./Signin.css";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Signin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

 const handlelogin = async (e) => {
  e.preventDefault();
  try {
    const response = await axios.post("https://e-commerce-backend-x40i.onrender.com/user/login", {
      email,
      password,
    });

    if (response.status === 200) {
      const user = response.data.existingUser; // fixed name
      const token = response.data.token;

      console.log(response.data)

      localStorage.setItem("token", token);
      console.log("JWT Token:", token);
      alert("Login successful ✅");

      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    }
  } catch (err) {
    if (err.response) {
      alert(err.response.data.message || "Login failed!");
    } else {
      alert("Server not reachable!");
    }
    console.error(err);
  }
};


  return (
    <div className="signin-container">
      <div className="signin-box">
        <h2>Sign In</h2>
        <form onSubmit={handlelogin}>
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="signin-btn">
            Sign In
          </button>

          <p className="signup-link">
            Don’t have an account? <Link to="/Signup">Sign up</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signin;
