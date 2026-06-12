const BASE_URL = "http://localhost:5000/api/comments";

export async function fetchAllComments() {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Failed to load comments");
  return res.json();
}

export async function postComment(username, text, parentId = null) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, text, parentId }),
  });
  if (!res.ok) throw new Error("Failed to post comment");
  return res.json();
}
