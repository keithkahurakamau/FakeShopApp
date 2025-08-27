import { create } from 'zustand';
import axios from 'axios';

/**
 * Zustand store for managing user state and API operations
 * Provides centralized state management for user data across the application
 */
const useUserStore = create((set, get) => ({
  // Initial state
  users: [],          // Array to store all users
  loading: false,     // Loading state for API calls
  error: null,        // Error state for API failures

  /**
   * Fetches all users from the Fake Store API
   * Updates the state with loading status and fetched users
   */
  fetchUsers: async () => {
    try {
      // Set loading state to true before API call
      set({ loading: true, error: null });
      
      // Make API call to fetch all users
      const response = await axios.get('https://fakestoreapi.com/users');
      const usersData = response.data;
      
      // Update state with fetched users and set loading to false
      set({ 
        users: usersData, 
        loading: false 
      });
      
      return usersData;
    } catch (error) {
      // Handle API errors and update error state
      console.error('Error fetching users:', error);
      set({ 
        loading: false, 
        error: error.message || 'Failed to fetch users' 
      });
      throw error;
    }
  },

  /**
   * Fetches a single user by ID from the Fake Store API
   * Can be used as a fallback if user is not found in local state
   */
  fetchUserById: async (userId) => {
    try {
      set({ loading: true, error: null });
      
      const response = await axios.get(`https://fakestoreapi.com/users/${userId}`);
      const userData = response.data;
      
      set({ loading: false });
      return userData;
    } catch (error) {
      console.error(`Error fetching user ${userId}:`, error);
      set({ 
        loading: false, 
        error: error.message || `Failed to fetch user ${userId}` 
      });
      throw error;
    }
  },

  /**
   * Finds a user in the local state by ID
   * Useful for quick access without additional API calls
   */
  getUserById: (userId) => {
    const { users } = get();
    return users.find(user => user.id === parseInt(userId));
  }
}));

export default useUserStore;
