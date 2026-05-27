import React, { Children } from 'react';
import Salebolt from '../../../public/assets/icons/superLuxury/Salebolt';

const Saleboltbadge =  ({ children, className = "", bg = "bg-primary", text = "text-base-100", color ="text-base-100" }) => {
    return (
   <>
   
    <div className={`badge  h-[30px] rounded-[6px] py-[10px] px-[15px]  ${bg}  flex justify-around items-center gap-[7px] ${className} `}>
              <span> <Salebolt color={color}/></span>
              
             <h3 className={` ${text} text-sm font-medium leading-[100%] tracking-[0%]`}>{children}</h3></div>
   
   
   </>
    );
};

export default Saleboltbadge;