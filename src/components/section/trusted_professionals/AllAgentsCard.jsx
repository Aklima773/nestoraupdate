'use client'
import EditorBadge2 from '@/components/badge/EditorBadge2';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import VerifiedIcon from '../../../../public/assets/icons/trustedProfessionals/VerifiedIcon';
import RightArrowPrimary from '../../../../public/assets/icons/navbar_icons/RightArrowPrimary';
import StarGoldIcon from '../../../../public/assets/icons/trustedProfessionals/StarGoldIcon';
import DotIcon from '../../../../public/assets/icons/trustedProfessionals/DotIcon';


const AllAgentsCard = ({cardData = [], limit}) => {

    
         const finalData = limit
    ? cardData.slice(0, limit)
    : cardData;

    return (
    

          <>
           
                    {finalData.map((data, index) => (
                  <Link 
  href={{
    pathname: `/agent/${data.slug || index}`,
    query: { name: data.name }
  }} 
  key={index}
>
         
                            <div className="card bg-base-100 w-[412px] h-[604px] rounded-[24px] border-1 border-base-200 p-[10px] relative flex flex-col">
                                
                              
                                <div className="image-container w-full h-[450px] rounded-[14px] overflow-hidden relative">
                                    <Image
                                        src={data.img}
                                        alt={data.name}
                                        fill
                                        className="object-cover" 
                                    />
                                </div>
                            

                                <div className="badge absolute top-[25px] left-[25px] z-10">
                                    <EditorBadge2 className="bg-base-100">{data.badge}</EditorBadge2>
                                </div>

                                <div className="card-content flex justify-between items-center w-full h-[134px] px-[15px] pt-[15px]">
                                    <div className="content items-left text-left">
                                        <div className="title flex items-center">
                                            <h2 className="title text-[22px] font-bold leading-[100%] tracking-[-2%] text-accent">{data.name}</h2>
                                            <span className='ml-[7px]'><VerifiedIcon /></span>
                                        </div>
                                        <p className='text-neutral text-[16px] font-medium leading-[160%] tracking-[0px] mt-[4px]'>{data.designation}</p>
                                    </div>
                                    <div className="arrow-sign">
                                        <div className="arrow-icon w-[48px] h-[48px] bg-base-100 border-base-200 border-1 rounded-[24px] flex items-center justify-center cursor-pointer">
                                            <RightArrowPrimary />
                                        </div>
                                    </div>
                                </div>

                                <div className="rating-container w-full px-[15px]">
                                    <div className="h-px w-full bg-base-200 "></div>
                                    <div className="ratings-listings mt-[10px] mb-[10px]">
                                        <div className="ratings flex justify-start items-center gap-[5px]">
                                            <p className='text-base font-bold text-[#4B5563] ratings-text flex justify-between items-center gap-[5px]'>
                                                {data.star} <span><StarGoldIcon /></span>
                                            </p>
                                            <p className='font-medium text-base ratings-text leading-[160%] tracking-[0px]'>{data.ratings}</p>
                                            <span className='px-[10px]'><DotIcon /></span>
                                            <p className='font-medium text-base leading-[160%] tracking-[0px] text-[#4B5563] ratings-text'>{data.listings}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </Link>
                       
                    ))}
             
            </>

   
    );
};

export default AllAgentsCard;