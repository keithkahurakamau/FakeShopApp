import React, { useEffect } from 'react';
import useUserStore from '../store/userStore';
import UserCard from './UserCard';
import './UserList.css';

/**
 * UserList Component
 * Displays a list of all users fetched from the Fake Store API
 * Uses Zustand store for state management and handles loading/error states
 * 
 * Features:
 * - Fetches users on component mount
 * - Displays loading state during API calls
 * - Shows error messages if API call fails
 * - Renders UserCard components for each user
 * - Provides navigation to user details
 */
const UserList = ({ onUserSelect }) => {
  // Access Zustand store state and actions
  const { users, loading, error, fetchUsers } = useUserStore();

  /**
   * useEffect hook to fetch users when component mounts
   * Only fetches if users array is empty to avoid unnecessary API calls
   */
  useEffect(() => {
    if (users.length === 0) {
      fetchUsers();
    }
  }, [users.length, fetchUsers]);

  /**
   * Handles user card click events
   * Navigates to user details if onUserSelect callback is provided
   */
  const handleUserClick = (user) => {
    if (onUserSelect) {
      onUserSelect(user);
    }
  };

  /**
   * Handles retry action for failed API calls
   */
  const handleRetry = () => {
    fetchUsers();
  };

  // Render loading state
  if (loading) {
    return (
      <div className="user-list-container">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading users...</p>
        </div>
      </div>
    );
  }

  // Render error state
  if (error) {
    return (
      <div className="user-list-container">
        <div className="error-state">
          <div className="error-icon">⚠️</div>
          <h3>Error Loading Users</h3>
          <p>{error}</p>
          <button onClick={handleRetry} className="retry-button">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Render empty state
  if (users.length === 0 && !loading) {
    return (
      <div className="user-list-container">
        <div className="empty-state">
          <div className="empty-icon">👥</div>
          <h3>No Users Found</h3>
          <p>There are no users to display at the moment.</p>
        </div>
      </div>
    );
  }

  // Render user list
  return (
    <div className="user-list-container">
      <div className="user-list-header">
        <h2>Users ({users.length})</h2>
        <p>Manage your user database</p>
      </div>
      
      <div className="user-list">
        {users.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            onClick={() => handleUserClick(user)}
          />
        ))}
      </div>
    </div>
  );
};

export default UserList;
