import CommentCard from "./CommentCard";

export default function CommentsList({ comments, onReplyAdded }) {
  const topLevel = comments.filter((c) => !c.parentId);

  function getReplies(id) {
    return comments.filter((c) => c.parentId === id);
  }

  if (topLevel.length === 0) {
    return (
      <div className="empty">
        No comments yet — add one above!
      </div>
    );
  }

  return (
    <div>
      {topLevel.map((c) => (
        <CommentCard
          key={c._id}
          comment={c}
          replies={getReplies(c._id)}
          onReplyAdded={onReplyAdded}
        />
      ))}
    </div>
  );
}
