import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  useEffect(() => {
    if (currentUser) {
      fetchProfile();
    }
  }, [currentUser]);

  const fetchProfile = async () => {
    try {
      const response = await api.get(`/users/${currentUser.id}`);
      setProfile(response.data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ padding: '40px 0' }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '30px',
          marginBottom: '40px'
        }}>
          {profile.profile_pic && (
            <img 
              src={`http://localhost:5000/${profile.profile_pic}`} 
              alt="Profile" 
              style={{ 
                width: '150px', 
                height: '150px', 
                borderRadius: '50%',
                objectFit: 'cover'
              }}
            />
          )}
          
          <div>
            <h2>{profile.name}</h2>
            <p>{profile.bio || 'No bio yet'}</p>
            <p>Member since: {new Date(profile.created_at).toLocaleDateString()}</p>
          </div>
        </div>
        
        <div>
          <h3>Profile Details</h3>
          <p><strong>Email:</strong> {profile.email}</p>
          <p><strong>Name:</strong> {profile.name}</p>
          {profile.bio && <p><strong>Bio:</strong> {profile.bio}</p>}
        </div>
      </div>
    </div>
  );
};

export default Profile;