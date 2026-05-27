import React from 'react';
<<<<<<< HEAD
import RightArrowIcon from '../../../public/assets/icons/navbar_icons/RightArrowIcon';

const Button = ({children, bgColor = 'bg-primary',textSize='text-base',textColor='text-base-100',visible="block",className="",border=''}) => {
=======
import { ImArrowUpRight2 } from "react-icons/im";
import RightArrowIcon from '../../../public/assets/icons/navbar_icons/RightArrowIcon';

const Button = ({children}) => {
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
    return (
       <>
           
  <div className='flex justify-center items-center'>
<<<<<<< HEAD
            <button className={`flex justify-between items-center cursor-pointer ${border}`}>

           
                   <div className={`button h-[60px] ${bgColor} rounded-[34px] py-[5px] px-[40px]  flex justify-center items-center`}>


           
                <span className={`font-bold ${textSize} ${textColor}  leading-[109%] tracking-[-1%] ${className}`}>{children}</span>
=======
            <button className='flex justify-between items-center'>

           
                   <div className="button h-[60px] bg-primary rounded-[34px] py-[5px] px-[40px]  flex justify-center items-center">


           
                <p className='font-bold text-base text-base-100'>{children}</p>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
            
                        
                        
                        
                            </div>



<<<<<<< HEAD
                            <div className={`arrow-icon w-[60px] h-[60px] ${bgColor} ${visible} rounded-full flex items-center justify-center`}>
                                <RightArrowIcon className={`${textColor} text-center`} size={24}/>
=======
                            <div className="arrow-icon w-[60px] h-[60px] bg-primary rounded-full flex items-center justify-center">
                                <RightArrowIcon className="text-base-100 text-center" size={24}/>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
                            </div>
                          
               </button>
                   

        </div>
       
       
       </>
    );
};

export default Button;