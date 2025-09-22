import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import API from "../AxiosInstance/API";
import styles from "./MyPostsPage.module.css";

const MyPostsPage = () => {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const res = await API.get("/posts/me");
      setPosts(res.data.content || []); 
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Failed to load posts. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);


const handleSubmit = async (e) => {
  e.preventDefault();
  if (!content.trim()) return;
  try {
    await API.post("http://localhost:8080/api/posts/create", { content });
    setContent("");
    loadPosts();
    toast.success("Post created successfully");
  } catch (err) {
    console.error(err);
    toast.error("Failed to create post. Try again.");
  }
};

const handleDelete = async (id) => {
  if (!window.confirm("Are you sure you want to delete this post?")) return;
  try {
    await API.delete(`/posts/${id}`);
    loadPosts();
    toast.warn("Post deleted");
  } catch (err) {
    console.error(err);
    toast.error("Failed to delete post. Try again.");
  }
};

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>My Posts</h2>


      <form onSubmit={handleSubmit} className={styles.form}>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write something amazing..."
          className={styles.textarea}
        />
        <button type="submit" className={styles.button}>
          Create Post
        </button>
      </form>

      {loading && <p className={styles.loading}>Loading your posts...</p>}
      {error && <p className={styles.error}>{error}</p>}

      {!loading && posts.length === 0 && (
        <p className={styles.noPosts}>You haven’t created any posts yet.</p>
      )}

      {!loading && posts.length > 0 && (
        <div className={styles.feed}>
          {posts.map((p) => (
            <div key={p.id} className={styles.postCard}>
              <p className={styles.content}>{p.content}</p>
              <div className={styles.meta}>
                <span
                  className={`${styles.status} ${
                    p.status === "APPROVED"
                      ? styles.approved
                      : p.status === "PENDING"
                      ? styles.pending
                      : styles.rejected
                  }`}
                >
                  {p.status}
                </span>
                <span className={styles.time}>
                  {new Date(p.createdAt).toLocaleString()}
                </span>
                <button
                  onClick={() => handleDelete(p.id)}
                  className={styles.deleteBtn}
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

export default MyPostsPage;
