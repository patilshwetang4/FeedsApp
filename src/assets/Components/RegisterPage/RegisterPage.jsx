import React, { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import API from "../AxiosInstance/API";
import styles from "./RegisterPage.module.css";

const RegisterPage = () => {
  const [form, setForm] = useState({ username: "", password: "", confirmPassword: "" });
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage("");
  };

  const switchToLogin = () => {
    navigate("/login");
  };


const handleSubmit = async (e) => {
  e.preventDefault();

  if (form.password !== form.confirmPassword) {
    toast.error("Passwords do not match");
    return;
  }

  setIsLoading(true);

  try {
    await API.post("/auth/register", {
      username: form.username,
      password: form.password,
    });

    toast.success("Registration successful! Redirecting...");
    setTimeout(() => navigate("/login"), 1500);

  } catch (err) {
    toast.error(err.response?.data?.message || "Registration failed");
  } finally {
    setIsLoading(false);
  }
};


  const isSuccess = message.startsWith("success:");
  const isError = message.startsWith("error:");
  const displayMessage = message.replace(/^(success|error):/, "");

  return (
    <div className={styles.container}>
      <div className={`${styles.card} ${styles.registerCard}`}>
        <div className={styles.cardHeader}>
          <h2 className={styles.title}>Create Account</h2>
          <p className={styles.subtitle}>Join us and start your journey</p>
        </div>

        {message && (
          <div className={`${styles.message} ${isSuccess ? styles.success : ""} ${isError ? styles.error : ""}`}>
            {displayMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <input
              className={styles.input}
              name="username"
              placeholder="Username"
              onChange={handleChange}
              required
              minLength={3}
            />
            {/* <span className={styles.inputIcon}></span> */}
          </div>

          <div className={styles.inputGroup}>
            <input
              className={styles.input}
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
              minLength={6}
            />
            {/* <span className={styles.inputIcon}></span> */}
          </div>

          <div className={styles.inputGroup}>
            <input
              className={styles.input}
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              onChange={handleChange}
              required
            />
            {/* <span className={styles.inputIcon}></span> */}
          </div>

          <button
            type="submit"
            className={`${styles.button} ${isLoading ? styles.loading : ""}`}
            disabled={isLoading}
          >
            {isLoading ? <div className={styles.spinner}></div> : "Register"}
          </button>
        </form>

        <div className={styles.switchContainer}>
          <p>
            Already have an account?{" "}
            <span className={styles.switchLink} onClick={switchToLogin}>
              Sign in
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
