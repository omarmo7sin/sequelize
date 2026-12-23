
const Post = require("../models/post.js");
const User = require("../models/user.js");
const Comment = require("../models/comment.js");
const { Sequelize } = require("sequelize");

// 1. Create Post using new instance and save
const createPost = async (req, res) => {
  try {
    const { title, content, userId } = req.body;

    const post = new Post({
      title,
      content,
      userId
    });

    await post.save();

    return res.status(201).json({
      message: "Post created successfully",
      post
    });

  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
};


// 2. Delete Post - Only Owner
const deletePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const { userId } = req.body;

    const post = await Post.findByPk(postId);

    if (!post) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    if (post.userId !== Number(userId)) {
      return res.status(403).json({
        message: "You are not the owner of this post"
      });
    }

    await post.destroy();

    return res.status(200).json({
      message: "Post deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};


// 3. Retrieve Posts with User and Comments
const getPostDetails = async (req, res) => {
  try {
    const posts = await Post.findAll({
      attributes: ["id", "title"],

      include: [
        {
          model: User,
          attributes: ["id", "name"]
        },
        {
          model: Comment,
          attributes: ["id", "content"]
        }
      ]
    });

    return res.status(200).json(posts);

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};


// 4. Retrieve Posts with Comment Count
const getPostCommentCount = async (req, res) => {
  try {
    const posts = await Post.findAll({
      attributes: [
        "id",
        "title",
        [
          Sequelize.fn("COUNT", Sequelize.col("Comments.id")),
          "commentCount"
        ]
      ],

      include: [
        {
          model: Comment,
          attributes: []
        }
      ],

      group: ["Post.id"]
    });

    return res.status(200).json(posts);

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};


module.exports = {
  createPost,
  deletePost,
  getPostDetails,
  getPostCommentCount
};
