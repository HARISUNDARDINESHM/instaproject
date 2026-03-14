import React from 'react';

const PostCard = ({ post }) => {
  const formatTime = (timestamp) => {
    const now = new Date();
    const postTime = new Date(timestamp);
    const diff = now - postTime;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) {
      return `${minutes}m ago`;
    } else if (hours < 24) {
      return `${hours}h ago`;
    } else {
      return `${days}d ago`;
    }
  };

  return (
    <div className="post-card">
      <div className="post-header">
        <img 
          src={post.profile_pic ? `http://localhost:5000/${post.profile_pic}` : '/default-avatar.png'} 
          alt={post.name}
          className="post-user-img"
        />
        <strong>{post.name}</strong>
      </div>
      
      {post.image_url && (
        <img 
          src={`http://localhost:5000/${post.image_url}`} 
          alt="Post" 
          className="post-image"
        />
      )}
      
      <div className="post-content">
        <div className="post-actions">
          <button className="post-action">❤️</button>
          <button className="post-action">💬</button>
          <button className="post-action">↗️</button>
        </div>
        
        <div className="post-likes">
          {post.like_count} {post.like_count === 1 ? 'like' : 'likes'}
        </div>
        
        <div className="post-caption">
          <strong>{post.name}</strong> {post.caption}
        </div>
        
        {post.comment_count > 0 && (
          <div className="post-comments">
            View all {post.comment_count} comments
          </div>
        )}
        
        <div className="post-time">
          {formatTime(post.created_at)}
        </div>
      </div>
    </div>
  );
};

export default PostCard;