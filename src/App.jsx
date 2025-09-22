import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, NavLink, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";  // Import toastify styles

import LoginPage from "./assets/Components/LoginPage/LoginPage";
import RegisterPage from "./assets/Components/RegisterPage/RegisterPage";
import FeedPage from "./assets/Components/Feedpage/FeedPage";
import MyPostsPage from "./assets/Components/MyPostsPage/MyPostsPage";
import Admin from "./assets/Components/AdminPage/Admin";
import styles from "./App.module.css"; 

const App = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username");
    const roles = JSON.parse(localStorage.getItem("roles") || "[]");
    if (token && username) {
      setUser({ username, roles, token });
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
  };

  const isAdmin = user?.roles?.includes("ROLE_ADMIN");
  const isUser = user && !isAdmin; 

  return (
    <BrowserRouter>
      {/* Navbar */}
      <nav className={styles.navbar}>
        <NavLink to="/" className={({ isActive }) => (isActive ? styles.active : styles.link)}>
          Feed
        </NavLink>

        {isUser && (
          <NavLink to="/myposts" className={({ isActive }) => (isActive ? styles.active : styles.link)}>
            My Posts
          </NavLink>
        )}

        {isAdmin && (
          <NavLink to="/admin" className={({ isActive }) => (isActive ? styles.active : styles.link)}>
            Admin
          </NavLink>
        )}

        {!user && (
          <>
            <NavLink to="/login" className={({ isActive }) => (isActive ? styles.active : styles.link)}>
              Login
            </NavLink>
            <NavLink to="/register" className={({ isActive }) => (isActive ? styles.active : styles.link)}>
              Register
            </NavLink>
          </>
        )}

        {user && (
          <>
            <span className={styles.welcome}>Welcome, {user.username}</span>
            <button onClick={handleLogout} className={styles.logoutBtn}>
              Logout
            </button>
          </>
        )}
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<FeedPage />} />
        {isUser && <Route path="/myposts" element={<MyPostsPage />} />}
        {isAdmin && <Route path="/admin" element={<Admin />} />}
        {!user && <Route path="/login" element={<LoginPage onLogin={setUser} />} />}
        {!user && <Route path="/register" element={<RegisterPage />} />}
        <Route path="/myposts" element={isUser ? <MyPostsPage /> : <Navigate to="/" replace />} />
      </Routes>

      {/* ToastContainer (global) */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </BrowserRouter>
  );
};

export default App;
