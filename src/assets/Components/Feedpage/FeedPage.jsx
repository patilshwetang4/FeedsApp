import React, { useEffect, useState } from "react";
import API from "../AxiosInstance/API";
import styles from "./FeedPage.module.css";

const FeedPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const isLoggedIn = !!localStorage.getItem("token");

  useEffect(() => {
    if (!isLoggedIn) {
      setLoading(false);
      return;
    }

    const fetchPosts = async () => {
      try {
        setLoading(true);
        const response = await API.get("http://localhost:8080/api/posts/feed");
        console.log(response.data);
        setPosts(response.data.content);
        setError(null);
      } catch (err) {
        console.error("Error fetching posts:", err);
        setError("Failed to load posts. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return (
      <div className={styles.container}>
        <h2 className={styles.title}> Feed</h2>
        <div className={styles.errorContainer}>
          <p className={styles.errorMessage}>
            Please <a href="/login">Login</a> or <a href="/register">Register</a> to see posts.
          </p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className={styles.container}>
        <h2 className={styles.title}> Feed</h2>
        <div className={styles.loadingContainer}>
          <div className={styles.spinner}></div>
          <p>Loading posts...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <h2 className={styles.title}> Feed</h2>
        <div className={styles.errorContainer}>
          <p className={styles.errorMessage}>{error}</p>
          <button
            className={styles.retryButton}
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Feeds</h2>
      <div className={styles.feed}>
        {posts.length === 0 ? (
          <div className={styles.noPostsContainer}>
            <div className={styles.noPostsIcon}></div>
            <p className={styles.noPosts}>No posts available yet.</p>
            <p className={styles.noPostsSubtext}>
              Be the first to share something!
            </p>
          </div>
        ) : (
          posts.map((p) => (
            <div key={p.id} className={styles.postCard}>
              <p className={styles.content}>{p.content}</p>
              <div className={styles.meta}>
                <span className={styles.author}>
                  <span className={styles.authorIcon}></span>
                  {p.author}
                </span>
                <span className={styles.time}>
                  <span className={styles.timeIcon}></span>
                  {new Date(p.createdAt).toLocaleString()}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default FeedPage;
