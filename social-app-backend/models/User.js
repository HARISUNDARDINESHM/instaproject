const db = require('../config/database');
const bcrypt = require('bcryptjs');

const User = {
  create: (userData, callback) => {
    bcrypt.hash(userData.password, 10, (err, hashedPassword) => {
      if (err) return callback(err);
      
      const query = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
      db.query(query, [userData.name, userData.email, hashedPassword], callback);
    });
  },
  
  findByEmail: (email, callback) => {
    const query = 'SELECT * FROM users WHERE email = ?';
    db.query(query, [email], callback);
  },
  
  findById: (id, callback) => {
    const query = 'SELECT id, name, email, profile_pic, bio, created_at FROM users WHERE id = ?';
    db.query(query, [id], callback);
  },
  
  updateProfile: (id, updateData, callback) => {
    const query = 'UPDATE users SET name = ?, bio = ?, profile_pic = ? WHERE id = ?';
    db.query(query, [updateData.name, updateData.bio, updateData.profile_pic, id], callback);
  }
};

module.exports = User;