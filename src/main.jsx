import React from 'react';
import ReactDOM from 'react-dom/client';
import PortfolioApp from './App.jsx'; // Import the main PortfolioApp component
import './index.css'; // Import your global CSS

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PortfolioApp />
  </React.StrictMode>,
);
