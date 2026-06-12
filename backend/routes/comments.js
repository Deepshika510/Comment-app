const express = require("express");
const router = express.Router();
const Comment = require("../models/Comment");

// GET all comments
router.get("/", async (req, res) => {
  try {
    const allComments = await Comment.find().sort({ createdAt: 1 });
    res.json(allComments);
  } catch (err) {
    console.error("Error fetching comments:", err.message);
    res.status(500).json({ message: "Server error while fetching comments" });
  }
});

// POST a new comment or reply
router.post("/", async (req, res) => {
  const { username, text, parentId } = req.body;

  if (!username || !text) {
    return res.status(400).json({ message: "Username and text are required" });
  }

  try {
    const newComment = new Comment({
      username,
      text,
      parentId: parentId || null,
    });

    const saved = await newComment.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error("Error saving comment:", err.message);
    res.status(500).json({ message: "Server error while saving comment" });
  }
});

module.exports = router;
