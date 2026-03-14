import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import CreatePost from '../components/post/CreatePost';
import PostCard from '../components/post/PostCard';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  useEffect(() => {
    if (currentUser) {
      fetchPosts();
    }
  }, [currentUser]);

  const fetchPosts = async () => {
    try {
      const response = await api.get('/posts/feed');
      setPosts(response.data);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!currentUser) {
    return (
      <div className="container">
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <h2>Welcome to SocialApp</h2>
          <p>Please login or register to see posts</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container">
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p>Loading posts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="posts-container">
        <CreatePost onPostCreated={fetchPosts} />
        
        {posts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <p>No posts yet. Follow some users to see their posts!</p>
          </div>
        ) : (
          posts.map(post => (
            <PostCard key={post.id} post={post} />
          ))
        )}
      </div>
    </div>
  );
};

export default Home;