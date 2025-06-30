const express = require('express');
const router = express.Router();
const {
  createBlog,
  getAllBlogs,
  getBlogById,
  getUserBlogs,
  getMyBlogs,
  updateBlog,
  deleteBlog
} = require('../controllers/blogController');
const { validateBlog } = require('../middleware/validation');
const auth = require('../middleware/auth');

// @route   POST /api/blogs
// @desc    Create a new blog post
// @access  Private
router.post('/', auth, validateBlog, createBlog);

// @route   GET /api/blogs
// @desc    Get all blog posts
// @access  Public
router.get('/', getAllBlogs);

// @route   GET /api/my-blogs
// @desc    Get current user's blogs
// @access  Private
router.get('/user/my-blogs', auth, getMyBlogs);

// @route   GET /api/users/:userId/blogs
// @desc    Get all blogs by a specific user
// @access  Public
router.get('/user/:userId', getUserBlogs);

// @route   GET /api/blogs/:id
// @desc    Get a single blog post by ID
// @access  Public
router.get('/:id', getBlogById);

// @route   PUT /api/blogs/:id
// @desc    Update a blog post
// @access  Private
router.put('/:id', auth, validateBlog, updateBlog);

// @route   DELETE /api/blogs/:id
// @desc    Delete a blog post
// @access  Private
router.delete('/:id', auth, deleteBlog);

module.exports = router;
