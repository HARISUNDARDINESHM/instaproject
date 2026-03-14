const express = require('express');
const Post = require('../models/Post');
const { authenticateToken } = require('../middleware/auth');
const upload = require('../middleware/upload');
const router = express.Router();

// Create post
router.post('/', authenticateToken, upload.single('image'), (req, res) => {
  const { caption } = req.body;
  const image_url = req.file ? req.file.filename : null;
  
  if (!caption && !image_url) {
    return res.status(400).json({ error: 'Post must have caption or image' });
  }
  
  Post.create({
    user_id: req.user.id,
    caption,
    image_url
  }, (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Error creating post' });
    }
    
    res.status(201).json({ message: 'Post created successfully', postId: results.insertId });
  });
});

// Get feed posts
router.get('/feed', authenticateToken, (req, res) => {
  Post.getFeed(req.user.id, (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Error fetching posts' });
    }
    
    res.json(results);
  });
});

// Get single post
router.get('/:id', (req, res) => {
  Post.getById(req.params.id, (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Error fetching post' });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    res.json(results[0]);
  });
});

// Delete post
router.delete('/:id', authenticateToken, (req, res) => {
  Post.delete(req.params.id, req.user.id, (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Error deleting post' });
    }
    
    if (results.affectedRows === 0) {
      return res.status(404).json({ error: 'Post not found or not authorized' });
    }
    
    res.json({ message: 'Post deleted successfully' });
  });
});

module.exports = router;