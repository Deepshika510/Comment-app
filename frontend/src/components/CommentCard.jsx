import { useState } from "react";
import ReplyBox from "./ReplyBox";

function initial(name) {
  return name ? name[0].toUpperCase() : "?";
}

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export default function CommentCard({ comment, replies, onReplyAdded }) {
  const [showReply, setShowReply] = useState(false);

  function handleNewReply(reply) {
    onReplyAdded(reply);
    setShowReply(false);
  }

  return (
    <div className="comment-card">
      <div className="comment-top">
        <div className="avatar">{initial(comment.username)}</div>
        <span className="uname">{comment.username}</span>
        <span className="ts">{timeAgo(comment.createdAt)}</span>
      </div>

      <p className="comment-body">{comment.text}</p>

      <div className="comment-foot">
        <button
          className="btn-reply-toggle"
          onClick={() => setShowReply((p) => !p)}
        >
          {showReply ? "Close" : "↩ Reply"}
        </button>
        {replies.length > 0 && (
          <span className="reply-count">
            {replies.length} {replies.length === 1 ? "reply" : "replies"}
          </span>
        )}
      </div>

      {showReply && (
        <ReplyBox
          parentId={comment._id}
          onReplyAdded={handleNewReply}
          onCancel={() => setShowReply(false)}
        />
      )}

      {replies.length > 0 && (
        <div className="replies-wrap">
          {replies.map((r) => (
            <div className="reply-row" key={r._id}>
              <div className="reply-bar" />
              <div className="reply-content">
                <div className="reply-top">
                  <div className="r-avatar">{initial(r.username)}</div>
                  <span className="reply-uname">{r.username}</span>
                  <span className="reply-ts">{timeAgo(r.createdAt)}</span>
                </div>
                <p className="reply-text">{r.text}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
