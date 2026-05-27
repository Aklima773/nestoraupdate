'use client';
import React, { useState } from 'react';

<<<<<<< HEAD
const HeroToggleButton = ({width="w-[316px]",height="h-[47px]"}) => {
=======
const HeroToggleButton = () => {
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
 const [active, setActive] = useState(0);
        const options=['Rent', 'Buy', 'Sell'];
    return (
     <>
<<<<<<< HEAD
      <div className={`bg-content relative ${width} ${height} rounded-[45px] bg-base-100/70 mx-auto py-3 backdrop-blur-xl mt-15 grid grid-cols-3 items-center `}>
=======
      <div className="bg-content relative w-[316px] h-[47px] rounded-[45px] bg-base-100/70 mx-auto py-3 backdrop-blur-xl mt-15 grid grid-cols-3 items-center ">
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c

         <div
        className="absolute top-0 left-0  h-full w-[116px] bg-base-100 rounded-[43px] shadow-md transition-transform duration-300 flex items-center"
        style={{ transform: `translateX(calc(${active} * 105.33px - 5.33px))` }}
      />

      {options.map((option, index) => (
        <button
          key={option}
          onClick={() => setActive(index)}
          className="relative z-10  h-full flex items-center justify-center text-base font-bold cursor-pointer"
        >
          {option}
        </button>
      ))}
      

    </div>
     
     </>
    );
};

export default HeroToggleButton;