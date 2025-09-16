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

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };
  return (
    <div className="slider">
      <div className="slider-content">
        <img
          src={images[currentIndex]}
          alt={`Slide ${currentIndex + 1}`}
          className="slide-image"
        />
        <button className="prev" onClick={handlePrev}>
          &#8592;
        </button>
        <button className="next" onClick={handleNext}>
          &#8594;
        </button>
      </div>
     
    </div>
  );
};

export default App;
import React, { useState } from 'react';
import './App.css';