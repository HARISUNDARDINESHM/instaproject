const db = require('../config/database');

const Post = {
  create: (postData, callback) => {
    const query = 'INSERT INTO posts (user_id, caption, image_url) VALUES (?, ?, ?)';
    db.query(query, [postData.user_id, postData.caption, postData.image_url], callback);
  },
  
  getFeed: (userId, callback) => {
    const query = `
      SELECT p.*, u.name, u.profile_pic,
      COUNT(DISTINCT l.id) as like_count,
      COUNT(DISTINCT c.id) as comment_count,
      EXISTS(SELECT 1 FROM likes WHERE post_id = p.id AND user_id = ?) as liked
      FROM posts p
      JOIN users u ON p.user_id = u.id
      LEFT JOIN likes l ON p.id = l.post_id
      LEFT JOIN comments c ON p.id = c.post_id
      WHERE p.user_id IN (SELECT following_id FROM followers WHERE follower_id = ?)
      OR p.user_id = ?
      GROUP BY p.id
      ORDER BY p.created_at DESC
    `;
    db.query(query, [userId, userId, userId], callback);
  },
  
  getById: (postId, callback) => {
    const query = `
      SELECT p.*, u.name, u.profile_pic,
      COUNT(DISTINCT l.id) as like_count,
      COUNT(DISTINCT c.id) as comment_count
      FROM posts p
      JOIN users u ON p.user_id = u.id
      LEFT JOIN likes l ON p.id = l.post_id
      LEFT JOIN comments c ON p.id = c.post_id
      WHERE p.id = ?
      GROUP BY p.id
    `;
    db.query(query, [postId], callback);
  },
  
  delete: (postId, userId, callback) => {
    const query = 'DELETE FROM posts WHERE id = ? AND user_id = ?';
    db.query(query, [postId, userId], callback);
  }
};

module.exports = Post;