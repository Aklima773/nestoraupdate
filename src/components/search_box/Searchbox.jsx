"use client";
import Image from 'next/image';
import React, { useState } from 'react';
import { IoSearchSharp } from "react-icons/io5";
import LocationOptions from './LocationOptions';
import PropertyTypeOptions from './PropertyTypeOptions';
import PriceOptions from './PriceOptions';
import SearchOption from './SearchOption';
import Filter from '../../../public/assets/icons/bannerOne_icons/Filter';
import SearchIcon from '../../../public/assets/icons/bannerOne_icons/SearchIcon';



const Searchbox = () => {

  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('All Types');
  const [priceRange, setPriceRange] = useState('Select price range');

   const dropdowns = {
    location: ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'],
    propertyType: ['All Type','Apartment', 'House', 'Condo', 'Townhouse'],
    priceRange: ['All Prices', '$0-$500k', '$500k-$1M', '$1M+']
  }
return (
<>
<div className="search-box w-[1139px] h-[75px] rounded-[48px] bg-base-100 mt-4 flex justify-between items-center">

<div className="content w-[848px] flex justify-between items-center pl-10">


    <div className="search">
    <SearchOption/>
</div>

<div className="where">
<<<<<<< HEAD
<LocationOptions isVisible={"isVisible"}/>
=======
<LocationOptions/>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
</div>

<div className="property">
  <PropertyTypeOptions/>
</div>


<div className="priceOptions">
  <PriceOptions/>
</div>
</div>



<div className="buttons w-[156px] flex justify-between items-center  pr-[10px]">


<div className="filter flex justify-between items-center">

<button className='text-4 text-primary font-bold flex justify-between items-center  gap-2.5 cursor-pointer'>
<span><Filter className="w-[24px]"/></span>Filter
</button>



</div>


<div className="search-button w-[55px] h-[55px] bg-base-100 rounded-full border border-base-200 flex items-center justify-center cursor-pointer ">
<SearchIcon className='w-[24px]'/>

</div>

</div>
</div>
</>
  )
};

export default Searchbox;