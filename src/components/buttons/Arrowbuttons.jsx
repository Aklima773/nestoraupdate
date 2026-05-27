import React from 'react';
import { FaArrowRightLong } from "react-icons/fa6";
import { FaArrowLeftLong } from "react-icons/fa6";

const Arrowbuttons = () => {
    return (
    <>
<div className="buttons-container flex justify-between items-center gap-[10px]">
          <div className="arrow-icon w-[60px] h-[60px] bg-base-100 border-1 border-base-200 rounded-full flex items-center justify-center">
                               <FaArrowLeftLong  className="text-primary text-center" size={18}/>
                           </div>
                                 <div className="arrow-icon w-[60px] h-[60px] bg-primary rounded-full flex items-center justify-center">
                               <FaArrowRightLong  className="text-base-100 text-center" size={18}/>
                           </div>
</div>
    
    </>
    );
};

export default Arrowbuttons;