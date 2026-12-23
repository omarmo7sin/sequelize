
const express = require("express");
const router = express.Router();

const {
  createPost,
  deletePost,
  getPostDetails,
  getPostCommentCount
} = require("../controllers/post.controller");

router.post("/", createPost);

router.get("/details", getPostDetails);

router.get("/comment-count", getPostCommentCount);

router.delete("/:postId", deletePost);

module.exports = router;
