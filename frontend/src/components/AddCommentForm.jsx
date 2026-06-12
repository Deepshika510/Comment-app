import { useState } from "react";
import { postComment } from "../api";

export default function AddCommentForm({ onCommentAdded }) {
  const [username, setUsername] = useState("");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  async function handleSubmit() {
    if (!username.trim() || !text.trim()) {
      setMsg({ type: "err", text: "Please fill in both fields." });
      return;
    }

    setLoading(true);
    setMsg(null);

    try {
      const newComment = await postComment(username.trim(), text.trim(), null);
      onCommentAdded(newComment);
      setUsername("");
      setText("");
      setMsg({ type: "ok", text: "Comment added!" });
      setTimeout(() => setMsg(null), 2000);
    } catch {
      setMsg({ type: "err", text: "Couldn't post. Is the server running?" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="form-box">
      <p className="section-title">Add a Comment</p>

      <input
        type="text"
        placeholder="Your name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <textarea
        placeholder="Write something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        className="btn-post"
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? "Posting..." : "Post Comment"}
      </button>

      {msg && <div className={`msg ${msg.type}`}>{msg.text}</div>}
    </div>
  );
}
