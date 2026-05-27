import React from 'react';
import RightArrowIcon from '../../../public/assets/icons/navbar_icons/RightArrowIcon';

const ButtonTwo = ({children, bgColor = 'bg-base-200',textSize='text-base',textColor='text-primary', className={className}}) => {
    return (
       <>
           
  <div className='flex justify-center items-center'>
            <button className={`flex justify-between items-center ${className}`}>

           
                   <div className={`button h-[60px] ${bgColor} rounded-[34px] py-[5px] px-[40px]  flex justify-center items-center`}>


           
                <p className={`font-bold ${textSize} ${textColor} leading-[109%] tracking-[-1%]`}>{children}</p>
            
                        
                        
                        
                            </div>



                            <div className={`arrow-icon w-[60px] h-[60px] ${bgColor} rounded-full flex items-center justify-center`}>
                                <RightArrowIcon className={`${textColor}  text-center`} size={24}/>
                            </div>
                          
               </button>
                   

        </div>
       
       
       </>
    );
};

export default ButtonTwo;