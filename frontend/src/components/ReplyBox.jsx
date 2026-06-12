import { useState } from "react";
import { postComment } from "../api";

export default function ReplyBox({ parentId, onReplyAdded, onCancel }) {
  const [username, setUsername] = useState("");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function submitReply() {
    if (!username.trim() || !text.trim()) {
      setErr("Both fields are required.");
      return;
    }

    setLoading(true);
    setErr("");

    try {
      const reply = await postComment(username.trim(), text.trim(), parentId);
      onReplyAdded(reply);
      setUsername("");
      setText("");
    } catch {
      setErr("Failed to post reply.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="reply-input-area">
      <input
        type="text"
        placeholder="Your name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <textarea
        placeholder="Your reply..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      {err && <div className="msg err">{err}</div>}
      <div className="reply-actions">
        <button className="btn-cancel" onClick={onCancel}>Cancel</button>
        <button
          className="btn-submit-reply"
          onClick={submitReply}
          disabled={loading}
        >
          {loading ? "Posting..." : "Reply"}
        </button>
      </div>
    </div>
  );
}
