const asyncHandler = require('express-async-handler');
const Post = require('../models/Post');

// @desc Get all posts
// @route GET /api/posts
// @access Public
const getPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find().populate('author', 'name email').sort({ createdAt: -1 });
  res.json(posts);
});

// @desc Create a post
// @route POST /api/posts
// @access Private
const createPost = asyncHandler(async (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    res.status(400);
    throw new Error('Title and content required');
  }
  const post = await Post.create({ title, content, author: req.user._id });
  res.status(201).json(post);
});

module.exports = { getPosts, createPost };
