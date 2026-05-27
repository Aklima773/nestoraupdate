'use client';
import React, {useState } from 'react';



const SearchOption = () => {

      const [selectedOptions, setSelectedOptions] = useState(
           "What are you Looking for?"
         );
       
    
    return (
    <>
    <div className='relative'>

    
    <div className="where flex justify-between items-center">


   
    <div className='location-content'>
          <h3  className='font-regular text-sm text-left text-neutral'>Search</h3>
     <div 
     
       className="options flex justify-between items-center leading-[100%] gap-[8px] w-full">
      <h3 className="font-medium text-sm text-accent  mt-[4px]">
           {selectedOptions}
          </h3>
       
</div>
        
    </div>



</div>
</div>
    </>
    );
};

export default SearchOption;