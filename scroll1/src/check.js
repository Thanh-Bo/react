// App.js
import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [scrollPercentage, setScrollPercentage] = useState(0);

  // Function to calculate scroll position and update scroll percentage
  const handleScroll = () => {
    const scrollTop = window.pageYOffset;
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollProgress = (scrollTop / windowHeight) * 100;
    setScrollPercentage(scrollProgress);
  };

  // Attach the scroll event listener
  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return ( 
    <div className="App">
      {/* Scroll Indicator */}
      <div className="scroll-indicator-container">
        <div className="scroll-indicator" style={{ width: `${scrollPercentage}%` }}></div>
      </div>

      {/* Content to Scroll */}
      <div style={{ height: '2000px', padding: '1rem' }}>
        <h1>Scroll down to see the Scroll Indicator in action!</h1>
        <p>...</p>
      </div>
    </div>
  );
}

export default App;
