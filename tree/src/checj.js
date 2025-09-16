import React, { useState } from 'react';
import './App.css';

// Menu data
const menuData = [
  {
    name: 'Home',
    children: [],
  },
,
  {
    name: 'Settings',
    children: [
      { name: 'Account', children: [] },
      { name: 'Security', children: [] },
    ],
  },
  {
    name: 'Login',
    children: [],
  },
  {
    name: 'Register',
    children: [
      { name: 'Random data', children: [] },
    ],
  },
];

// Recursive Menu Component
const MenuItem = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="menu-item">
      {/* Render Menu Item */}
      <div onClick={handleToggle} className="menu-title">
        {item.name}
        {item.children.length > 0 && (
          <span className="arrow">{isOpen ? '-' : '+'}</span>
        )}
      </div>
      {/* Render Children if Open */}
      {isOpen && item.children.length > 0 && (
        <div className="menu-children">
          {item.children.map((child, index) => (
            <MenuItem key={index} item={child} />
          ))}
        </div>
      )}
    </div>
  );
};

// Main App Component
const App = () => {
  return (
    <div className="app">
      <div className="menu">
        {menuData.map((item, index) => (
          <MenuItem key={index} item={item} />
        ))}
      </div>
    </div>
  );
};

export default App;
