'use client';
import React, { useRef, useState } from 'react';
import DownArrow from '../../../public/assets/icons/navbar_icons/DownArrow';
import NavLink from '../hooks/active_link/NavLink';
import { propertyTypeList } from '@/lib/demoData/propertyTypeList';


const PropertyTypeOptions = () => {

    const [open, setOpen] = useState(false);
      const [selectedOptions, setSelectedOptions] = useState(
    propertyTypeList[0]
      );
    
      const dropdownRef = useRef(null);
    return (
    <>
    <div className='relative'   ref={dropdownRef}>

    
    <div className="property flex justify-between items-center">


    <div className="border-base-200 h-9 border-[1px] mr-5" />
    
    <div className='location-content'>
          <h3  className='font-regular text-sm text-left text-neutral'>Propert Type</h3>
     <div 
      onClick={() => setOpen(!open)}
       className="options flex justify-between items-center leading-[100%] gap-[8px] w-full cursor-pointer">
      <h3 className="font-medium text-sm text-accent  mt-[4px]">
           {selectedOptions.name}
          </h3>
           <span className="w-[8px] mt-[4px]"><DownArrow/></span>
</div>
        
    </div>

 {open && (
        <div className="absolute top-10 left-10 mt-3 w-[150px] bg-base-100 rounded-xl shadow-lg py-2 z-50 flex flex-col justify-between items-start">
          {propertyTypeList.map((property) => {
         
            return(
 <div
              key={property.id}
              onClick={() => {
                setSelectedOptions(property);
                setOpen(false);
              }}
          
              className="flex  items-center w-[279px] gap-3 px-[10px] pt-[10px] pb-[4px] text-sm hover:text-primary  cursor-pointer"
            >

              <span className='cursor-pointer'>
                {property.name}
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

export default PropertyTypeOptions;