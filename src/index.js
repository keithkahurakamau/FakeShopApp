import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

/**
 * React Application Entry Point
 * Renders the main App component into the DOM
 * 
 * This file:
 * - Imports React and ReactDOM for rendering
 * - Imports the main App component
 * - Creates a root element for React rendering
 * - Renders the App component into the DOM
 */

// Get the root DOM element where the React app will be mounted
const rootElement = document.getElementById('root');

// Create a React root using ReactDOM.createRoot
const root = ReactDOM.createRoot(rootElement);

// Render the App component
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
