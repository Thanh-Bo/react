import React, { useState } from 'react';
import './App.css';

const images = [
  '/images/burger.png',
  '/images/cake.png',
  '/images/chicken.png',
  '/images/egg.png',
  '/images/pancake.png',
  '/images/ramen.png',
];
const App = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const prev = () => {
    setCurrentIndex((currentIndex) =>
      currentIndex === 0 ? images.length - 1 : currentIndex - 1
    );
  };
  const next = () => {
    setCurrentIndex((currentIndex) =>
      currentIndex === images.length - 1 ? 0 : currentIndex + 1
    );
  };
  return (
      <div className='main'>
          <div className='slider'>
              <button className="prev" onClick={prev}>Previous</button>
              <img 
                  src = {images[currentIndex]}
                  className='slider-image'
              />
              
              <button className="next" onClick={next}>Next</button>
          </div>
      </div>
  );
};
export default App ;