import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import useUserStore from '../store/userStore';
import './UserDetail.css';

/**
 * UserDetail Component
 * Displays detailed information for a single user
 * Fetches user data based on user ID from URL parameters
 * 
 * Features:
 * - Fetches user data from Zustand store or API
 * - Displays user details including name, email, and address
 */
const UserDetail = () => {
  const { userId } = useParams(); // Get user ID from URL parameters
  const { getUserById, fetchUserById, loading, error } = useUserStore();
  const [user, setUser] = useState(null); // Local state for user data

  /**
   * useEffect hook to fetch user data when component mounts
   * First checks Zustand store, if not found, fetches from API
   */
  useEffect(() => {
    const existingUser = getUserById(userId);
    if (existingUser) {
      setUser(existingUser);
    } else {
      fetchUserById(userId)
        .then(fetchedUser => setUser(fetchedUser))
        .catch(err => console.error('Error fetching user:', err));
    }
  }, [userId, getUserById, fetchUserById]);

  // Render loading state
  if (loading) {
    return (
      <div className="user-detail-container">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading user details...</p>
        </div>
      </div>
    );
  }

  // Render error state
  if (error) {
    return (
      <div className="user-detail-container">
        <div className="error-state">
          <h3>Error Loading User</h3>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  // Render user details
  if (user) {
    const { name, email, address } = user;
    const fullName = `${name.firstname} ${name.lastname}`;

    return (
      <div className="user-detail-container">
        <h2>{fullName}</h2>
        <p>Email: {email}</p>
        <p>Address: {address.street}, {address.city}, {address.zip}</p>
      </div>
    );
  }

  // Render empty state if no user found
  return (
    <div className="user-detail-container">
      <h3>No User Found</h3>
    </div>
  );
};

export default UserDetail;
