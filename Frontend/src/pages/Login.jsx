import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css"; // Import the CSS file for styling
import botImg from '../assets/bot image.png'

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);

    axios
      .post(
        "http://localhost:3000/api/auth/login",
        {
          email: form.email,
          password: form.password,
        },
        { withCredentials: true }
      )
      .then((res) => {
        console.log(res);
        navigate("/");
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        setSubmitting(false);
      });
  }

  return (
    <div className="container">
      {/* Left Section (Robot) */}
      <div className="left">
        <img src={botImg} alt="AI Assist Robot" className="robot" />
      </div>

      {/* Right Section (Form) */}
      <div className="right">
        <div className="form-box">
          <h1>AI Assist</h1>
          <p className="subtitle">
            Chat, Connect, Cherish - Your AI Bestie Awaits.
          </p>

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Input your email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <div className="options">
              <label>
                <input type="checkbox" /> I agree to the terms and conditions
              </label>
              <a href="#">Forgot Password?</a>
            </div>

            <button type="submit" className="login-btn" disabled={submitting}>
              {submitting ? "Signing in..." : "Login"}
            </button>
          </form>

          <div className="divider">
            <span>Or continue with</span>
          </div>

          <div className="social-buttons">
            <button className="google">Google</button>
            <button className="facebook">Facebook</button>
          </div>

          <Link className="signup-text">
            Don’t have an account?
            <Link to="/register" className="link">
              Sign Up
            </Link>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
