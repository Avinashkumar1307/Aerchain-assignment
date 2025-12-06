import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Note: StrictMode is disabled due to react-beautiful-dnd compatibility issues with React 18
// The library hasn't been updated to work with React 18's double-rendering in development
ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
);
