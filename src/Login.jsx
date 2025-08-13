import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./home.css";

const Login = () => {
  const [facultyId, setFacultyId] = useState("");
  const [password, setPassword] = useState("");
  const [captcha, setCaptcha] = useState("");
  const [userCaptcha, setUserCaptcha] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Function to generate a random CAPTCHA
  const generateCaptcha = () => {
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    for (let i = 0; i < 6; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
  };

  // Generate CAPTCHA on component mount
  useEffect(() => {
    setCaptcha(generateCaptcha());
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (facultyId === "F12345" && password === "password123" && userCaptcha === captcha) {
      navigate("/home"); // Redirect to the Home page
    } else if (userCaptcha !== captcha) {
      setError("Invalid CAPTCHA. Please try again.");
      setCaptcha(generateCaptcha()); // Generate a new CAPTCHA
      setUserCaptcha(""); // Reset user input for CAPTCHA
    } else {
      setError("Invalid Faculty ID or Password");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Faculty Login</h2>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="facultyId">Faculty ID:</label>
            <input
              type="text"
              id="facultyId"
              name="facultyId"
              value={facultyId}
              onChange={(e) => setFacultyId(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="captcha">CAPTCHA:</label>
            <div className="captcha-box">{captcha}</div>
            <input
              type="text"
              id="captcha"
              name="captcha"
              value={userCaptcha}
              onChange={(e) => setUserCaptcha(e.target.value)}
              required
              placeholder="Enter CAPTCHA"
            />
          </div>
          {error && <p className="error-message">{error}</p>}
          <button type="submit" className="login-button">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;