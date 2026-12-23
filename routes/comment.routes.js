
const express = require("express");
const router = express.Router();

const {
  createBulkComments,
  updateComment,
  findOrCreateComment,
  searchComments,
  getNewestComments,
  getCommentDetails
} = require("../controllers/comment.controller");

// Bulk Create
router.post("/", createBulkComments);

// Find or Create
router.post("/find-or-create", findOrCreateComment);

// Search
router.get("/search", searchComments);

// Newest Comments
router.get("/newest/:postId", getNewestComments);

// Comment Details
router.get("/details/:id", getCommentDetails);

// Update Comment
router.patch("/:commentId", updateComment);

module.exports = router;
