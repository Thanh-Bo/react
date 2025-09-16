import React, { useState } from 'react';
import Accordion from './components/Accordion';
import './App.css';
const accordionData = [
  {
    title: 'What are accordion components?',
    content: 'Accordion components are UI elements that display content in collapsible sections.',
  },
  {
    title: 'What are they used for?',
    content: 'They are used to hide and show large amounts of content in a compact space.',
  },
  {
    title: 'Accordion as a musical instrument',
    content: 'An accordion is also a musical instrument with bellows and keys.',
  },
  {
    title: 'Can I create an accordion component with a different framework?',
    content: 'Yes, you can create accordion components in various frameworks like React, Vue, and Angular.',
  },
];
function App() {
  const [isMultiSelect, setIsMultiSelect] = useState(false);



  return (
    <div className="App">
      <div className="multi-select-toggle">
        <label>
          <input
            type="checkbox"
            onChange={() => setIsMultiSelect(!isMultiSelect)}
          />
          Enable Multi Selection
        </label>
      </div>
      <Accordion items={accordionData} isMultiSelect={isMultiSelect} />
    </div>
  );
}

export default App;
