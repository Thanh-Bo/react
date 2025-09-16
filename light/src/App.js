import React, {useState,useEffect} from 'react';
import './App.css';

function App() {
  const [theme , setTheme] = useState('light');
  const toggleTheme = () => {
    setTheme((theme) =>  (theme === 'light' ? 'dark' : 'light'));
    
  };
  useEffect (() => {
    document.body.className = theme === 'light' ? 'light-mode' : 'dark-mode';
  }, [theme]);
  return (
    <div className="App"> 
      <button className='toggle-button' onClick={toggleTheme}>
        Switch to {theme === "light" ? 'Dark' : 'Light'} Mode
      </button>
      <h1>Welcome to my boy!</h1>
    </div>
  );
}

export default App;
