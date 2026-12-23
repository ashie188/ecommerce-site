
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "/api";

function Login(props) {
  const [logindata, setlogindata] = useState({
    fname: "",
    lname: "",
    email: "",
    password: ""
  });

  const [IsRegistered, setIsRegistered] = useState(false);

  const [userinfo, setuserinfo] = useState({
    email: "",
    password: ""
  });

  const [wrongdata, setwrongdata] = useState("");
  const [loading, setloading] = useState(false);

  const navigate = useNavigate();

  // Handle signup input changes
  function handleonchange(event) {
    const { value, name } = event.target;

    setlogindata((prevValue) => ({
      ...prevValue,
      [name]: value
    }));
  }

  // Handle registration
  async function handleloginsubmit(event) {
    event.preventDefault();

    setwrongdata("");

    try {
      setloading(true);

      console.log("Calling register route");

      const result = await axios.post(
        `${API_URL}/post/register`,
        logindata
      );

      console.log("Registration result:", result.data);

      // Switch to login only after successful registration
      setIsRegistered(true);

      setlogindata({
        fname: "",
        lname: "",
        email: "",
        password: ""
      });

      setwrongdata("Registration successful! Please login.");

    } catch (error) {
      console.log("Registration error:", error);

      setwrongdata(
        error.response?.data?.message ||
        "Registration failed. Please try again."
      );

    } finally {
      setloading(false);
    }
  }

  // Handle login input changes
  function handleregisteredonchange(event) {
    const { value, name } = event.target;

    setuserinfo((prevValue) => ({
      ...prevValue,
      [name]: value
    }));
  }

  // Handle login
  async function handleregisteredonclicked(event) {
    event.preventDefault();

    setwrongdata("");

    try {
      setloading(true);

      const result = await axios.post(
        `${API_URL}/post/login`,
        userinfo
      );

      console.log("Login result:", result.data);

      if (result.data && result.data.length > 0) {

        props.setUser(result.data);

        navigate("/");

      } else {
        setwrongdata("Invalid Email or Password. Try Again.");
      }

    } catch (error) {
      console.log("Login error:", error);

      setwrongdata(
        error.response?.data?.message ||
        "Login failed. Please try again."
      );

    } finally {
      setloading(false);
    }
  }

  // Switch to login page
  function loginclicked() {
    setIsRegistered(true);
    setwrongdata("");
  }

  // Switch to signup page
  function signupclicked() {
    setIsRegistered(false);
    setwrongdata("");
  }

  // SIGNUP PAGE
  if (!IsRegistered) {
    return (
      <div className="loginouterdiv max-w-screen-xl mx-auto px-4">

        <div className="signup-container">

          <form className="signup-form" onSubmit={handleloginsubmit}>

            <h2 className="form-title">Create Your Account</h2>

            <label htmlFor="fname">First Name</label>

            <input
              type="text"
              id="fname"
              name="fname"
              placeholder="John"
              className="form-input"
              value={logindata.fname}
              onChange={handleonchange}
              required
            />

            <label htmlFor="lname">Last Name</label>

            <input
              type="text"
              id="lname"
              name="lname"
              placeholder="Doe"
              className="form-input"
              value={logindata.lname}
              onChange={handleonchange}
              required
            />

            <label htmlFor="signup-email">Email</label>

            <input
              type="email"
              id="signup-email"
              name="email"
              placeholder="john@example.com"
              className="form-input"
              value={logindata.email}
              onChange={handleonchange}
              autoComplete="email"
              required
            />

            <label htmlFor="signup-password">Password</label>

            <input
              type="password"
              id="signup-password"
              name="password"
              placeholder="Enter your password"
              className="form-input"
              value={logindata.password}
              onChange={handleonchange}
              autoComplete="new-password"
              required
            />

            {wrongdata && (
              <p style={{ textAlign: "center" }}>
                {wrongdata}
              </p>
            )}

            <button
              type="submit"
              className="submit-btn"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

            <p style={{ textAlign: "center" }}>
              Already have an account?
            </p>

            <button
              type="button"
              className="submit-btn"
              onClick={loginclicked}
              disabled={loading}
            >
              Login
            </button>

          </form>

        </div>

      </div>
    );
  }

  // LOGIN PAGE
  return (
    <div className="loginouterdiv max-w-screen-xl mx-auto px-4">

      <div className="signup-container">

        <form
          className="signup-form"
          onSubmit={handleregisteredonclicked}
        >

          <h2 className="form-title">Welcome Back</h2>

          <label htmlFor="login-email">Email</label>

          <input
            type="email"
            id="login-email"
            name="email"
            placeholder="john@example.com"
            className="form-input"
            value={userinfo.email}
            onChange={handleregisteredonchange}
            autoComplete="email"
            required
          />

          <label htmlFor="login-password">Password</label>

          <input
            type="password"
            id="login-password"
            name="password"
            placeholder="Enter your password"
            className="form-input"
            value={userinfo.password}
            onChange={handleregisteredonchange}
            autoComplete="current-password"
            required
          />

          {wrongdata && (
            <p style={{ color: "red", textAlign: "center" }}>
              {wrongdata}
            </p>
          )}

          <button
            type="submit"
            className="submit-btn"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p style={{ textAlign: "center" }}>
            Don't have an account?
          </p>

          <button
            type="button"
            className="submit-btn"
            onClick={signupclicked}
            disabled={loading}
          >
            Create Account
          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;
