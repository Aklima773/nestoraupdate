import Button from '@/components/buttons/Button';
import React from 'react';
import dubai from '../../../../public/assets/findneighborhoods/dubai.png'
import california from '../../../../public/assets/findneighborhoods/california.png'
import singapur from '../../../../public/assets/findneighborhoods/singapur.png'
import newyork from '../../../../public/assets/findneighborhoods/newyork.png'
import london from '../../../../public/assets/findneighborhoods/london.png'
import Image from 'next/image';
<<<<<<< HEAD

import Link from 'next/link';
import ArrowIcon from '../../../../public/assets/icons/findebyneighborhoods/ArrowIcon';
import { findNeighboorData } from '@/lib/demoData/findNeighboorData';
import Title from '@/components/title/Title';

const FindbyNeighborhoods = () => {

   const displayData = findNeighboorData;
=======
import Title from '@/components/title/Title';
import Link from 'next/link';
import ArrowIcon from '../../../../public/assets/icons/findebyneighborhoods/ArrowIcon';

const FindbyNeighborhoods = () => {
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
    return (
      <>

      <section className='find-neighborhood-container w-[1720px] mx-auto'>
<<<<<<< HEAD
                <div className="find-neighborhood-container-name-button flex justify-between items-end">
            <div className="name">
                <Title>Find by<br/> Neighborhoods</Title>
            </div>
            <Link href={"/allneighborhoods"} className="all-categories-button">
                <Button textSize="text-lg">See more</Button>
            </Link>
=======
                <div className="find-neighborhood-container-title-button flex justify-between items-end">
            <div className="title">
                <Title>Find by<br/> Neighborhoods</Title>
            </div>
            <div className="all-categories-button">
                <Button className='text-[18px]'>See all Categories</Button>
            </div>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
        </div>

        <div className="images mt-[60px] w-[1720px] flex justify-between items-center gap-5">

<<<<<<< HEAD
{displayData[0] && (
=======
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
            <div className="left">
                <div className="image relative">
               <Image src={dubai} alt='Rectangle72' width={705} height={600} className='rounded-[24px]'/>
                         <div className="tagline  absolute bottom-[32px] left-[30px]">
                <p className='text-[22px] font-bold tracking-[-2%] text-base-100 '>
<<<<<<< HEAD
                <Link href={`/neighborhoods/${displayData[12].id}`} className='flex justify-between items-center gap-[10px]'>{displayData[12].name}<span><ArrowIcon/></span>
=======
                <Link href={'/dubai'} className='flex justify-between items-center gap-[10px]'>Dubai<span><ArrowIcon/></span>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
                </Link> 
                </p>
             </div>
                </div>
             
   
                

            </div>
<<<<<<< HEAD
)}
            <div className="right flex flex-col jstify-between items-center gap-5">

              

                <div className="upper flex justify-between items-center gap-5">
  {displayData[8] && (
=======

            <div className="right flex flex-col jstify-between items-center gap-5">

                <div className="upper flex justify-between items-center gap-5">

>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
                    <div className="image1 relative">
                        <Image src={california} alt='Rectangle73' width={415} height={290} className='rounded-[24px]'/>
                                           <div className="tagline  absolute bottom-[32px] left-[30px]">
                <p className='text-[22px] font-bold tracking-[-2%] text-base-100'>
                    
<<<<<<< HEAD
                <Link href={`/neighborhoods/${displayData[8].id}`} className='flex justify-between items-center gap-[10px]'>{displayData[8].name}<span><ArrowIcon/></span>
                </Link></p>
             </div>                    

                    </div>
)}

{displayData[15] && (
=======
                <Link href={'/california'} className='flex justify-between items-center gap-[10px]'>California<span><ArrowIcon/></span>
                </Link></p>
             </div>

                    </div>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
                    <div className="image2 relative">
<Image src={singapur} alt='Rectangle74' width={560} height={290} className='rounded-[24px]'/>
                                     <div className="tagline  absolute bottom-[32px] left-[30px]">
                <p className='text-[22px] font-bold tracking-[-2%] text-base-100'>
<<<<<<< HEAD
                <Link href={`/neighborhoods/${displayData[15].id}`} className='flex justify-between items-center gap-[10px]'>
                {displayData[15].name}<span><ArrowIcon/></span>
=======
                <Link href={'/singapore'} className='flex justify-between items-center gap-[10px]'>
                Singapore<span><ArrowIcon/></span>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
                </Link>
                </p>
             </div>

                    </div>
<<<<<<< HEAD
                    )}
=======
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c

                </div>

                <div className="lower flex justify-between items-center gap-5">

<<<<<<< HEAD
{displayData[0] && (
=======
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
                    <div className="image1 relative">
                         <Image src={newyork} alt='Rectangle75' width={560} height={290} className='rounded-[24px]'/>
                                                              <div className="tagline  absolute bottom-[32px] left-[30px]">
                <p className='text-[22px] font-bold tracking-[-2%] text-base-100'>
<<<<<<< HEAD
                  <Link href={`/neighborhoods/${displayData[0].id}`} className='flex justify-between items-center gap-[10px]'>
                  {displayData[0].name}<span><ArrowIcon/></span>
=======
                  <Link href={'/newyorkcity'} className='flex justify-between items-center gap-[10px]'>
                  New York City<span><ArrowIcon/></span>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
                  </Link>
                  </p>
             </div>

                    </div>
<<<<<<< HEAD

                       )}

                       {displayData[18] && (
=======
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
                    <div className="image2 relative">
                         <Image src={london} alt='Rectangle76' width={415} height={290} className='rounded-[24px]'/>
                                                              <div className="tagline  absolute bottom-[32px] left-[30px]">
                <p className='text-[22px] font-bold tracking-[-2%] text-base-100'>
<<<<<<< HEAD
                 <Link href={`/neighborhoods/${displayData[18].id}`} className='flex justify-between items-center gap-[10px]'>
              {displayData[18].name}<span><ArrowIcon/></span>
=======
                 <Link href={'/london'} className='flex justify-between items-center gap-[10px]'>
               London<span><ArrowIcon/></span>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
                 </Link>
               </p>
             </div>

                    </div>
<<<<<<< HEAD
                       )}
=======
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c

                </div>
            </div>

        </div>

      </section>
      
      
      </>
    );
};

export default FindbyNeighborhoods;