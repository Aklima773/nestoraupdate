'use client';
import Link from 'next/link';
import React, { useState } from 'react';

const PeopleSearch = () => {

   
    const searchLink=['Studio Apartment', 'Bunglows', 'With Pool']
    return (
     <>
     
    <div className='flex items-center mt-[37px] gap-[14px]'>


        <div className='content'>
        <p className='text-base font-bold tracking-[-0.01em] leading-[109%] text-[#E6F0FF] ml-10'>People search for:{' '}</p>
        </div>
   

    <div className='search-tag '>
          {searchLink.map((link) => (
      <Link
        key={link}
        href="#"
        className={'mr-5 text-base-100 text-sm tracking-[-0.01em] leading-[109%] font-extrabold transition-all duration-300 hover:underline hover:decoration-[1px] hover:underline-offset-[3px]'}
    
      >
        {link}
      </Link>
    ))}
    </div>
  
  </div>
     
     </>
    );
};

export default PeopleSearch;