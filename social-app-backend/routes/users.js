const express = require('express');
const User = require('../models/User');
const { authenticateToken } = require('../middleware/auth');
const upload = require('../middleware/upload');
const router = express.Router();

// Get user profile
router.get('/:id', (req, res) => {
  User.findById(req.params.id, (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(results[0]);
  });
});

// Update profile
router.put('/profile', authenticateToken, upload.single('profile_pic'), (req, res) => {
  const { name, bio } = req.body;
  const profile_pic = req.file ? req.file.filename : undefined;
  
  const updateData = { name, bio };
  if (profile_pic) updateData.profile_pic = profile_pic;
  
  User.updateProfile(req.user.id, updateData, (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Error updating profile' });
    }
    
    res.json({ message: 'Profile updated successfully' });
  });
});

module.exports = router;