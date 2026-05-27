'use client';
import { languageList } from '@/lib/demoData/languageList';
import React, { useRef, useState } from 'react';

import DownArrow2 from '../../../public/assets/icons/navbar_icons/DownArrow2';
import RegisterSignIcon from '../../../public/assets/icons/navbar_icons/RegisterSignIcon';
import { welcomeList } from '@/lib/demoData/welcomeList';
import Link from 'next/link';
import NavLink from '../hooks/active_link/NavLink';

const RegisterSign = () => {

const [open, setOpen] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState(
    "Sign in/Register"
  );

  const dropdownRef = useRef(null);
  


   return (
    <div className="relative" ref={dropdownRef}>
      
   
      <div
       
        className="language flex justify-center items-center gap-1.5 cursor-pointer"
      >

        <div className="icon">
          <RegisterSignIcon className="text-primary  w-10 h-10" size={40} />
        </div>

        <div className="content flex flex-col pl-0 min-w-[122px]">
          <h2 className="font-regular text-[14px] leading-[100%] mb-[2px]">
            Welcome
          </h2>

     <div 
      onClick={() => setOpen(!open)}
       className="options flex justify-between items-center leading-[100%] gap-1 w-full">
      <h3 className="font-bold text-[14px]">
           {selectedOptions}
          </h3>
           <span className="text-xs ml-1"><DownArrow2/></span>
</div>
        
        </div>

      
       
      </div>

     
      {open && (
        <div className="absolute left-0 mt-3 w-[299px]  bg-base-100 rounded-xl shadow-lg  z-50 flex flex-col justify-between items-start p-[10px]">
          {welcomeList.list.map((list) => {
            const Icon = list.icon;

         
            return(
 <Link
              key={list.id}
              onClick={() => {
                setSelectedOptions(list.name);
                setOpen(false);
              }}
              href={list.path}
              className="flex items-center w-full h-[48px] mx-auto gap-[10px] px-[10px] py-[15px] cursor-pointer hover:bg-[#F9F9F9] hover:rounded-[6px] "
            >
            

        
    <div className="w-6 h-6 rounded-full overflow-hidden flex items-center justify-center ">
        <Icon className="w-full h-full object-cover "/>
      </div>

              <span className='text-lg font-medium leading[14px] tracking-[0%]'>
                {list.name}
              </span>
            </Link>
            )
           
           } )}

          <div className="h-px w-[calc(100%+20px)] -mx-[10px] bg-[#F1F1F4]  mt-2.5"></div>

           {welcomeList.subList.map((list) => (
           

         
            
 <Link
              key={list.id}
              onClick={() => {
                setSelectedOptions(list.name);
                setOpen(false);
              }}
              href={list.path}
              className="flex items-center w-full h-[48px] mx-auto gap-[10px] px-[10px] py-[15px] cursor-pointer hover:bg-[#F9F9F9] hover:rounded-[6px] "
            >
              <span className='text-[18px] font-medium text-[#65717E] leading[14px] tracking-[0%]'>
                {list.name}
              </span>
            </Link>
        )
           
           )}
        </div>
        
      )}

      
    </div>
  );
};

export default RegisterSign;