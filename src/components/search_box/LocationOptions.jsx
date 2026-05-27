'use client';
import React, { useRef, useState } from 'react';
import DownArrow from '../../../public/assets/icons/navbar_icons/DownArrow';
import NavLink from '../hooks/active_link/NavLink';
import { location } from '@/lib/demoData/location';

<<<<<<< HEAD
const LocationOptions = ({isVisible, className = "", textSize = "text-sm", width=220, textColor="text-accent" ,fontWeight="font-medium",selected,setSelected        }) => {
=======
const LocationOptions = () => {
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c

    const [open, setOpen] = useState(false);
      const [selectedOptions, setSelectedOptions] = useState(
        "Location / Zip code"
      );
<<<<<<< HEAD
    const value = selected !== undefined ? selected : selectedOptions;
   const setValue = setSelected !== undefined ? setSelected : setSelectedOptions;
=======
    
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
      const dropdownRef = useRef(null);
    return (
    <>
    <div className='relative'   ref={dropdownRef}>

    
    <div className="where flex justify-between items-center">


<<<<<<< HEAD
    <div className={`border-base-200 h-9 border-[1px] mr-5 ${isVisible ? '' : 'hidden'}`} />
    <div className='location-content'>
          <h3  className={`font-regular text-sm text-left text-neutral ${isVisible ? '' : 'hidden'} truncate`}>Where</h3>
     <div 
      onClick={() => setOpen(!open)}
       className="options flex justify-between items-center leading-[100%] gap-[8px] w-full cursor-pointer">
      <h3 className={` ${textSize} ${textColor} ${fontWeight} mt-[4px] `}>
           {value}
          </h3>
           <span className="w-[8px] mt-[4px]"><DownArrow className="flex-shrink-0"/></span>
=======
    <div className="border-base-200 h-9 border-[1px] mr-5" />
    <div className='location-content'>
          <h3  className='font-regular text-sm text-left text-neutral'>Where</h3>
     <div 
      onClick={() => setOpen(!open)}
       className="options flex justify-between items-center leading-[100%] gap-[8px] w-full cursor-pointer">
      <h3 className="font-medium text-sm text-accent  mt-[4px] ">
           {selectedOptions}
          </h3>
           <span className="w-[8px] mt-[4px]"><DownArrow/></span>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
</div>
        
    </div>

 {open && (
<<<<<<< HEAD
        <div className="absolute top-10 left-10 mt-3 w-max bg-base-100 rounded-xl shadow-lg py-3 z-50 flex flex-col justify-between items-start" 
        style={{ width: '${width}px' }}>
          {location.map((location) => {
         
            return(
           <div
              key={location.id}
              onClick={() => {
                setValue(location.name);
                setOpen(false);
              }}
              href={location.path}
              className={`flex  items-center ${width} gap-3 px-3 pt-[10px] pb-[4px] text-sm hover:text-primary cursor-pointer ${className}`}
=======
        <div className="absolute top-10 left-10 mt-3 w-[150px] bg-base-100 rounded-xl shadow-lg py-2 z-50 flex flex-col justify-between items-start">
          {location.map((location) => {
         
            return(
 <div
              key={location.id}
              onClick={() => {
                setSelectedOptions(location.name);
                setOpen(false);
              }}
              href={location.path}
              className="flex  items-center w-[279px] gap-3 px-[10px] pt-[10px] pb-[4px] text-sm hover:text-primary cursor-pointer"
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
            >

              <span className='cursor-pointer'>
                {location.name}
              </span>
            </div>
            )
           
           } )}

          

        
        </div>
        
      )}


</div>
</div>
    </>
    );
};

export default LocationOptions;