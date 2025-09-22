import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../AxiosInstance/API";
import styles from "./LoginPage.module.css";

const LoginPage = ({ onLogin, onSwitchToRegister }) => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const switchToRegister = () => {
    navigate("/register")
  }

  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);
  setError("");

  try {
    const res = await API.post("http://localhost:8080/api/auth/login", form);
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("username", res.data.username);
    localStorage.setItem("roles", JSON.stringify(res.data.roles));
    onLogin(res.data);

    toast.success("Login successful");
    navigate("/");
  } catch (err) {
    const msg = err.response?.data?.message || "Invalid username or password";
    toast.error(msg);
    setError(msg);
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className={styles.container}>
      <div className={`${styles.card} ${styles.loginCard}`}>
        <div className={styles.cardHeader}>
          <h2 className={styles.title}>Welcome Back</h2>
          <p className={styles.subtitle}>Sign in to continue to your account</p>
        </div>
        
        {error && <div className={styles.errorMessage}>{error}</div>}
        
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <input
              className={styles.input}
              name="username"
              placeholder="Username"
              onChange={handleChange}
              required
            />
            <span className={styles.inputIcon}></span>
          </div>
          
          <div className={styles.inputGroup}>
            <input
              className={styles.input}
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />
            <span className={styles.inputIcon}></span>
          </div>
          
          <button 
            type="submit" 
            className={`${styles.button} ${isLoading ? styles.loading : ''}`}
            disabled={isLoading}
          >
            {isLoading ? (
              <div className={styles.spinner}></div>
            ) : (
              'Login'
            )}
          </button>
        </form>
        
        <div className={styles.switchContainer}>
          <p>Don't have an account? 
            <span className={styles.switchLink} onClick={switchToRegister}>
              Sign up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;