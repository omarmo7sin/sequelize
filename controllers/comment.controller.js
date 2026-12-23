
const Comment = require("../models/comment.js");
const User = require("../models/user.js");
const Post = require("../models/post.js");
const { Op } = require("sequelize");

// 1. Create Bulk Comments
const createBulkComments = async (req, res) => {
  try {
    const comments = await Comment.bulkCreate(req.body, {
      validate: true
    });

    return res.status(201).json({
      message: "Comments created successfully",
      comments
    });

  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
};


// 2. Update Comment - Only Owner
const updateComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { userId, content } = req.body;

    const comment = await Comment.findByPk(commentId);

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found"
      });
    }

    if (comment.userId !== Number(userId)) {
      return res.status(403).json({
        message: "You are not the owner of this comment"
      });
    }

    comment.content = content;

    await comment.save();

    return res.status(200).json({
      message: "Comment updated successfully",
      comment
    });

  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
};


// 3. Find Or Create Comment
const findOrCreateComment = async (req, res) => {
  try {
    const { postId, userId, content } = req.body;

    const [comment, created] = await Comment.findOrCreate({
      where: {
        postId,
        userId,
        content
      },

      defaults: {
        postId,
        userId,
        content
      }
    });

    return res.status(created ? 201 : 200).json({
      message: created
        ? "Comment created successfully"
        : "Comment already exists",
      comment,
      created
    });

  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
};


// 4. Search Comments by Word + Count
const searchComments = async (req, res) => {
  try {
    const { word } = req.query;

    if (!word) {
      return res.status(400).json({
        message: "Search word is required"
      });
    }

    const comments = await Comment.findAll({
      where: {
        content: {
          [Op.like]: `%${word}%`
        }
      }
    });

    const count = await Comment.count({
      where: {
        content: {
          [Op.like]: `%${word}%`
        }
      }
    });

    return res.status(200).json({
      count,
      comments
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};


// 5. Get 3 Newest Comments for Specific Post
const getNewestComments = async (req, res) => {
  try {
    const { postId } = req.params;

    const comments = await Comment.findAll({
      where: {
        postId
      },

      order: [["createdAt", "DESC"]],

      limit: 3
    });

    return res.status(200).json(comments);

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};


// 6. Get Specific Comment with User and Post
const getCommentDetails = async (req, res) => {
  try {
    const comment = await Comment.findByPk(req.params.id, {
      include: [
        {
          model: User,
          attributes: ["id", "name", "email"]
        },
        {
          model: Post,
          attributes: ["id", "title", "content"]
        }
      ]
    });

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found"
      });
    }

    return res.status(200).json(comment);

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};


module.exports = {
  createBulkComments,
  updateComment,
  findOrCreateComment,
  searchComments,
  getNewestComments,
  getCommentDetails
};
