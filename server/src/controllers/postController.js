// src/controllers/postController.js - Post controller

const Post = require('../models/Post');
const { AppError } = require('../middleware/errorHandler');

/**
 * Get all posts
 * @route GET /api/posts
 */
const getAllPosts = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status, author } = req.query;

    const query = {};
    if (status) query.status = status;
    if (author) query.author = author;

    const posts = await Post.find(query)
      .populate('author', 'username email')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await Post.countDocuments(query);

    res.status(200).json({
      success: true,
      data: posts,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(count / limit),
        totalPosts: count,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get single post by ID
 * @route GET /api/posts/:id
 */
const getPostById = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', 'username email');

    if (!post) {
      return next(new AppError('Post not found', 404));
    }

    // Increment views
    post.views += 1;
    await post.save();

    res.status(200).json({
      success: true,
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create new post
 * @route POST /api/posts
 */
const createPost = async (req, res, next) => {
  try {
    const { title, content, status, tags } = req.body;

    const post = await Post.create({
      title,
      content,
      author: req.user.id,
      status: status || 'draft',
      tags: tags || [],
    });

    const populatedPost = await Post.findById(post._id)
      .populate('author', 'username email');

    res.status(201).json({
      success: true,
      message: 'Post created successfully',
      data: populatedPost,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update post
 * @route PUT /api/posts/:id
 */
const updatePost = async (req, res, next) => {
  try {
    let post = await Post.findById(req.params.id);

    if (!post) {
      return next(new AppError('Post not found', 404));
    }

    // Check ownership
    if (post.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return next(new AppError('Not authorized to update this post', 403));
    }

    post = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('author', 'username email');

    res.status(200).json({
      success: true,
      message: 'Post updated successfully',
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete post
 * @route DELETE /api/posts/:id
 */
const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return next(new AppError('Post not found', 404));
    }

    // Check ownership
    if (post.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return next(new AppError('Not authorized to delete this post', 403));
    }

    await post.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Post deleted successfully',
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Like/Unlike a post
 * @route PUT /api/posts/:id/like
 */
const likePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return next(new AppError('Post not found', 404));
    }

    const index = post.likes.indexOf(req.user.id);

    if (index === -1) {
      // Like
      post.likes.push(req.user.id);
    } else {
      // Unlike
      post.likes.splice(index, 1);
    }

    await post.save();

    res.status(200).json({
      success: true,
      message: index === -1 ? 'Post liked' : 'Post unliked',
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  likePost,
};
