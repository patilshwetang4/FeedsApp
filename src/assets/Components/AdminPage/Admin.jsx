import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import API from "../AxiosInstance/API";
import styles from "./Admin.module.css";

const Admin = () => {
  const [pending, setPending] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadPending = async () => {
    try {
      setLoading(true);
      const res = await API.get("http://localhost:8080/api/admin/posts/pending");
      setPending(res.data.content || []);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Failed to load pending posts.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPending();
  }, []);


const handleAction = async (id, action) => {
  try {
    if (action === "approve") {
      await API.put(`http://localhost:8080/api/admin/posts/${id}/approve`);
      toast.success("Post approved ");
    } else if (action === "reject") {
      await API.put(`http://localhost:8080/api/admin/posts/${id}/reject`);
      toast.info("Post rejected ");
    } else if (action === "delete") {
      await API.delete(`http://localhost:8080/api/admin/posts/${id}`);
      toast.warn("Post deleted ");
    }
    loadPending();
  } catch (err) {
    console.error(err);
    toast.error("Action failed. Try again.");
  }
};


  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Admin Dashboard - Pending Posts</h2>

      {loading && <p className={styles.loading}>Loading pending posts...</p>}
      {error && <p className={styles.error}>{error}</p>}

      {!loading && pending.length === 0 && (
        <p className={styles.noPosts}>No pending posts</p>
      )}

      {!loading && pending.length > 0 && (
        <div className={styles.feed}>
          {pending.map((p) => (
            <div key={p.id} className={styles.postCard}>
              <p className={styles.content}>{p.content}</p>
              <span className={styles.author}>👤 {p.author}</span>
              <div className={styles.actions}>
                <button
                  onClick={() => handleAction(p.id, "approve")}
                  className={`${styles.btn} ${styles.approve}`}
                >
                  Approve
                </button>
                <button
                  onClick={() => handleAction(p.id, "reject")}
                  className={`${styles.btn} ${styles.reject}`}
                >
                  Reject
                </button>
                <button
                  onClick={() => handleAction(p.id, "delete")}
                  className={`${styles.btn} ${styles.delete}`}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Admin;
