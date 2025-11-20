// src/routes/postRoutes.js - Post routes

const express = require('express');
const {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  likePost,
} = require('../controllers/postController');
const { protect, authorize } = require('../middleware/auth');
const {
  postValidation,
  objectIdValidation,
  validate,
} = require('../middleware/validator');

const router = express.Router();

router
  .route('/')
  .get(getAllPosts)
  .post(protect, postValidation, validate, createPost);

router
  .route('/:id')
  .get(objectIdValidation, validate, getPostById)
  .put(protect, objectIdValidation, validate, updatePost)
  .delete(protect, objectIdValidation, validate, deletePost);

router.put('/:id/like', protect, objectIdValidation, validate, likePost);

module.exports = router;
