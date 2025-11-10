import React, { useState } from "react";
import "./Signup.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handlechange = async (e) => {
    e.preventDefault();
    console.log(password);
    console.log(email);
    console.log(name);

    try {
      const response = await axios.post("https://e-commerce-backend-x40i.onrender.com/user/save", {
        name,
        email,
        password,
      });
      console.log(response.status);

      if (response.status === 200) {
         alert("User Registered Successfully ✅");
        navigate("/signin");
      }

    }catch (err) {
      // ✅ Handle "Email already registered" error from backend
      if (err.response && err.response.data.message) {
        alert(err.response.data.message); // "Email already registered"
      } else {
        alert("Something went wrong. Please try again ❌");
      }
    }
  };

  // <------------------------------------------------------->



  


  return (
    <div className="signup-container">
      <div className="signup-box">
        <h2>Create Account</h2>
        <form onSubmit={handlechange}>
          <div className="input-group">
            <label>Full Name</label>
            <input
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="signup-btn">
            Sign Up
          </button>

          <p className="signin-link">
            Already have an account? <a href="/signin">Sign in</a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup; // ✅ moved outside return
