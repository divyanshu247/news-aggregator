import React from 'react';
import './Navbar.css';


function Navbar({ onSearch, onCategoryChange, activeCategory, searchTerm, onSearchTermChange }) {
  const categories = ['General', 'Technology', 'Business', 'Health', 'Science', 'Sports', 'Entertainment'];
  
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <h1>NewsHub</h1>
      </div>
      
      <div className="navbar-links">
        {categories.map((category) => (
          <button 
            key={category} 
            
            className={`navbar-category-btn ${activeCategory === category ? 'active' : ''}`}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
      
      
    </nav>
  );
}

export default Navbar;