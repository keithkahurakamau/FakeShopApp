import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import UserList from './components/UserList';
import UserDetail from './components/UserDetail';
import './App.css';

/**
 * Main App Component
 * Sets up routing and application structure
 * 
 * Features:
 * - React Router setup for navigation
 * - Header with navigation links
 * - Main content area with routes
 */
function App() {
  return (
    <Router>
      <div className="App">
        {/* Application Header */}
        <header className="app-header">
          <div className="header-content">
            <Link to="/" className="logo-link">
              <h1>FakeShopApp</h1>
            </Link>
            <nav className="nav-links">
              <Link to="/" className="nav-link">Users</Link>
            </nav>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="main-content">
          <Routes>
            {/* Home Route - User List */}
            <Route 
              path="/" 
              element={<UserList />} 
            />
            
            {/* User Detail Route */}
            <Route 
              path="/user/:userId" 
              element={<UserDetail />} 
            />
          </Routes>
        </main>

        {/* Application Footer */}
        <footer className="app-footer">
          <div className="footer-content">
            <p>&copy; 2024 FakeShopApp - User Management System</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
