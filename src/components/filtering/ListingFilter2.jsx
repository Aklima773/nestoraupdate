'use client'
import React, { useState } from 'react';
import Container from '../container/Container';
import LocationOptions from '../search_box/LocationOptions';
import LocationIcon from '../../../public/assets/icons/listingFilter/LocationIcon';
import CloseIcon from '../../../public/assets/icons/listingFilter/CloseIcon';
import ToggleButton from '../../../public/assets/icons/listingFilter/ToggleButton';
import FilterButton from '../buttons/FilterButton';
import FilterMenu from './FilterMenu';
import DottedIcon from '../../../public/assets/icons/listingFilter/DottedIcon';
import MenuBarIcon from '../../../public/assets/icons/listingFilter/MenuBarIcon';
import map from '../../../public/assets/listingFilter/map.png'
import Image from 'next/image';

import PaginationProductCard from '../section/handipicked_card/PaginationProductCard';


const ListingFilter2 = () => {
  const [selectedLocation, setSelectedLocation] = useState("Location / Zip code");
  const [sortBy, setSortBy] = useState('Default');


  return (
    <>
   
      <div className="filterbg border-y border-[#E8ECF9] py-4 mt-24">
        <Container className="px-25">
          <div className="filtering flex items-center justify-between">

            <div className="left-side flex justify-between items-center">
              <div className="search-inputs flex justify-between items-center gap-5">
                <div className="flex items-center justify-between gap-8.5 bg-white rounded57 p13">
                  <div className="left flex items-center justify-between gap-[5px]">
                    <LocationIcon />
                    <LocationOptions
                      textSize='text-base'
                      textColor='text-base-300'
                      fontWeight='font-medium'
                      selected={selectedLocation}
                      setSelected={setSelectedLocation}
                    />
                  </div>
                  <div className="right" onClick={() => setSelectedLocation("Location / Zip code")}>
                    <CloseIcon />
                  </div>
                </div>
                <div>
                  <ToggleButton />
                </div>
              </div>
            </div>

            <div className="fillter-button bg-base-100 py-3 px-8 rounded55">
              <FilterButton textSize='text-base' textColor='neutral'>All Filter</FilterButton>
            </div>

            <div className="right-side flex items-center gap-8 text-accent text-sm font-medium leading-[140%] tracking-[0px]">
              <FilterMenu />
            </div>
          </div>

     
        </Container>
      </div>
      

      <Container className={'pr-25'}>
             <div className='card-container flex justify-between items-start gap-7.5'>
                <div className='left-side-map w-full h-full'>

              <Image src={map} alt='map' className='object-cover'/>

            </div>

            <div className='right-side-card w-full'>

              <div className='headline py-3 flex justify-between items-center'>

                <div className='text-part'>
                  <h1 className='text-base font-medium leading-[100%] tracking-[0%] '>Over 1,000 Listings found in <span className="font-bold">Long Island, New York</span> </h1>

                </div>

       
                

             <div className='sorting-centent flex items-center gap-2.5'>
  <div className='sorting-button flex items-center justify-between border border-base-200 rounded-lg p-1 gap-1 cardbg'>
    <div className='dotted p-1'>
      <DottedIcon/>
    </div>
    <div className='menu-button p-1 bg-base-100 border border-base-200 rounded-md'>
      <MenuBarIcon/>
    </div>
  </div>

  <div className='sorting-options relative flex items-center text-accent text-sm font-medium'>

    <span className="text-sm font-medium text-accent">Sort By:</span>
                
                    <select 
                        value={sortBy} 
                        onChange={(e) => setSortBy(e.target.value)}
                        className="text-sm font-bold text-accent outline-none bg-transparent cursor-pointer"
                    >
                        <option value="Default">Default</option>
                        <option value="Best Match">Best Match</option>
                        <option value="Newest">Newest</option>
                      
                    </select>
  </div>
</div>
              </div>

              

              <div className='card-container'>

                
                <PaginationProductCard 
                sortBy={sortBy} 
                setSortBy={setSortBy}
                itemsPerPage={6}
                className='grid grid-cols-2 items-center gap-7.5 mt-7.5'
              />

              </div>
              

            </div>


          

          </div>
      </Container>

    </>
  );
};

export default ListingFilter2;