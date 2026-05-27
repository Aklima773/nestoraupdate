import Button from '@/components/buttons/Button';
import Image from 'next/image';
import React from 'react';
import { ImArrowUpRight2 } from 'react-icons/im';
import { MdOutlineCalendarToday, MdOutlinePersonOutline } from 'react-icons/md'; // Added 
import Title from '@/components/title/Title';
import { tipsData } from '@/lib/demoData/tipsData';
import CalenderIcon from '../../../../public/assets/icons/realEstateIcon/CalenderIcon';
import UserIcon from '../../../../public/assets/icons/realEstateIcon/UserIcon';
import RightArrowPrimary from '../../../../public/assets/icons/navbar_icons/RightArrowPrimary';

const RealEstateTips = () => {


    return (
        <section className='real-estate-tips py-20'>
            <div className="real-state-container max-w-[1720px] mx-auto px-4">
            
                <div className="flex justify-between items-end mb-[60px]">
                    <div className="title">
                        <Title>Real Estate <br /> Tips, Trends & Guides</Title>
                    </div>
                    <div className="all-categories-button">
                        <Button className='text-[18px] tracking-[-1%]'>Explore More Articles</Button>
                    </div>
                </div>
     
              
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {tipsData.map((data, index) => (
                        <div key={index} className="bg-white rounded-[24px] border-[1px] border-base-200 p-[10px] shadow-sm ">
                         
                            <div className="relative w-full h-[300px] mb-[10px]">
                                <Image
                                    src={data.img}
                                    alt={data.title}
                                    fill
                                    className="rounded-[16px] object-cover"
                                />
                            </div>

                         
                        <div className='w-[537px] h-[242px] p-6'>
                                <div className="flex gap-3 mb-3">
                                <div className="flex items-center  h-[30px] gap-[4px] bg-base-100 px-[15px] py-[6px] rounded-[14px] border-[1px] border-base-200">
                                    <CalenderIcon  />
                                    <span className="text-neutral text-[14px] font-medium leading-[100%] tracking-[0%]">{data.date}</span>
                                </div>
                                <div className="flex items-center  h-[30px] gap-[4px] bg-base-100 px-[15px] py-[6px] rounded-[14px] border-[1px] border-base-200">
                                    <UserIcon  />
                                    <span className="whitespace-nowrap text-neutral text-sm font-medium leading-[100%] tracking-[0%]">{data.name}</span>
                                </div>
                            </div>

                    
                            <div className="">
                                <h2 className="text-[28px] font-bold text-accent leading-[160%] tracking-[-1%] mb-3">
                                    {data.title}
                                </h2>

                            
                                <div className="flex gap-[10px] items-center">
                                    <button className="text-[18px] font-bold text-accent                 underline underline-offset-4 leading-[109%] tracking-[-1%] cursor-pointer">
                                        See more
                                    </button>
                                    <div className="w-[50] h-[50] border-[1px] border-base-200 rounded-[45px] flex items-center justify-center py-[14px] px-3 cursor-pointer">
                                        <RightArrowPrimary/>
                                    </div>
                                </div>
</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RealEstateTips;