import React , {useState} from 'react';
import './Accordion.css';

const Accordion = ({items , isMultiSelect}) => {
    const [activeIndexes , setActiveIndexes] = useState([]);
    const handleToggle = (index) => {
        if (isMultiSelect){
            if (activeIndexes.includes(index)){
                setActiveIndexes(activeIndexes.filter((i) => i !== index));
            }
            else{
                setActiveIndexes([...activeIndexes, index]);
            }
        }
        else{
            setActiveIndexes(activeIndexes.includes(index) ? [] : [index]);
        }
    }
    return (
        <div className='accordion'>
            {items.map((item, index) => (
                <div className='accordion-item' >
                    <div className='title' onClick={() => handleToggle(index)}>
                        <span>{item.title}</span>
                        <span>{activeIndexes.includes(index) ? '-' : '+'}</span>
                    </div>
                    {activeIndexes.includes(index) && (
                        <div className='text'>
                            {item.content}
                        </div>
                    )}
                </div>
            ))} 
        </div>
    );
};
export default Accordion;
