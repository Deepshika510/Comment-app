import { useState, useEffect } from "react";
import { fetchAllComments } from "./api";
import AddCommentForm from "./components/AddCommentForm";
import CommentsList from "./components/CommentsList";

export default function App() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadComments();
  }, []);

  async function loadComments() {
    setLoading(true);
    setError("");
    try {
      const data = await fetchAllComments();
      setComments(data);
    } catch {
      setError("Could not load comments. Make sure the backend is running on port 5000.");
    } finally {
      setLoading(false);
    }
  }

  function addComment(c) {
    setComments((prev) => [...prev, c]);
  }

  function addReply(r) {
    setComments((prev) => [...prev, r]);
  }

  const topLevelCount = comments.filter((c) => !c.parentId).length;

  return (
    <div>
      <h1>Comment Board</h1>
      <p className="sub">Drop a comment or reply to someone</p>

      <AddCommentForm onCommentAdded={addComment} />

      <p className="section-title">
        Comments {!loading && `(${topLevelCount})`}
      </p>

      {loading ? (
        <div className="loading">
          <div className="spin" />
          Loading...
        </div>
      ) : error ? (
        <div className="msg err">{error}</div>
      ) : (
        <CommentsList comments={comments} onReplyAdded={addReply} />
      )}
    </div>
  );
}
