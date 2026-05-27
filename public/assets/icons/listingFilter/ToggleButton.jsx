'use client'
import React, { useState } from 'react';

const ToggleButton = ({ width = "w-[223px]", height = "h-[50px]" }) => {
  const [active, setActive] = useState(0);

  const options = ['All', 'Rent', 'Buy'];

  return (
    <div className={`${width} ${height} bg-base-100 rounded55 py-3 px-2 relative flex`}>

  
      <div
        className="absolute top-1 left-1 h-[calc(100%-8px)] bg-base-400 rounded37 shadow  transition-all duration-300 ease-in-out"
        style={{
          width: `calc((100% - 16px) / 3)`,
transform: `translateX(${active * 100}%)`,
left: `8px`
        }}
      />

      {options.map((item, index) => (
        <button
          key={index}
          onClick={() => setActive(index)}
          className={`flex-1 z-10 flex items-center justify-center text-base leading-[110%] tracking-[0%] font-bold rounded-full transition-all duration-300
            ${active === index ? 'text-primary' : 'text-neutral'}
          `}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default ToggleButton;