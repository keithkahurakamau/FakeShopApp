import React from 'react';
import './UserCard.css';

/**
 * UserCard Component
 * Reusable component to display individual user information
 * Takes a user object as prop and renders user details in a card layout
 * 
 * @param {Object} props - Component props
 * @param {Object} props.user - User object containing user data
 * @param {Function} props.onClick - Optional click handler for card interaction
 */
const UserCard = ({ user, onClick }) => {
  // Destructure user properties with fallback values
  const {
    id,
    email = 'No email provided',
    username = 'Unknown',
    name = {},
    address = {}
  } = user || {};

  const { firstname = '', lastname = '' } = name;
  const fullName = `${firstname} ${lastname}`.trim() || 'Unknown Name';

  return (
    <div 
      className="user-card" 
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyPress={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick?.();
          e.preventDefault();
        }
      }}
    >
      {/* User Avatar Section */}
      <div className="user-avatar">
        <span className="avatar-icon">👤</span>
      </div>

      {/* User Information Section */}
      <div className="user-info">
        <h3 className="user-name">{fullName}</h3>
        <p className="user-username">@{username}</p>
        <p className="user-email">{email}</p>
        
        {/* Additional user details */}
        <div className="user-details">
          <span className="user-id">ID: {id}</span>
          {address.city && (
            <span className="user-location">📍 {address.city}</span>
          )}
        </div>
      </div>

      {/* Action Indicator */}
      {onClick && (
        <div className="card-action">
          <span className="action-arrow">→</span>
        </div>
      )}
    </div>
  );
};

export default UserCard;
