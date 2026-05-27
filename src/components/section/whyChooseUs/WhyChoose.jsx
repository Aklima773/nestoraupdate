import Button from '@/components/buttons/Button';
import Title from '@/components/title/Title';
import React from 'react';
import Image from 'next/image';
import { MdArrowOutward } from "react-icons/md";
import residentialApartment from '../../../../public/assets/whychoose/residential-apartment-.png';
import livingRoom from '../../../../public/assets/whychoose/living-room.png';
import bedroomWith from '../../../../public/assets/whychoose/bedroom-with.png';
import { featuresData } from '@/lib/demoData/featuresData';
import ArrowIconWhite from '../../../../public/assets/icons/trustedProfessionals/ArrowIconWhite';
import RightArrowIcon from '../../../../public/assets/icons/navbar_icons/RightArrowIcon';

const WhyChoose = () => {
  
    return (
        <section className="max-w-[1723px] mx-auto px-4 py-12">
            <div className="flex justify-between items-end mb-12">
                <Title>Why<br />Choose us</Title>
                <Button textSize="text-lg">View all 245 Listings</Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[30px] w-full mt-[60px]">
                
                <div className="flex flex-col border-[1px] border-base-200 w-[845px] h-[700px] rounded-[24px]">
                    {featuresData.map((item, index) => {

                        const Icon =item.icon
                      return (
                          <div key={index} className="group flex justify-between items-center w-full h-[175px] py-[30px] px-6 border-b-[1.5px] border-base-200 last:border-b-0 cursor-pointer">
                            <div className="flex gap-5 items-start ">
                              
                                <div className="w-[65px] h-[65px] rounded-[12px] border-[1px] border-primary bg-base-400 flex items-center justify-center text-primary p-[15px]">
                                    <Icon/>
                                </div>
                                <div className=''>
                                    <h3 className="text-[22px] font-bold text-accent leading-[100%] tracking-[-2%]">{item.title}</h3>
                                    <p className="text-base-300 mt-[10px] max-w-[312px] text-[16px] font-medium leading-[160%] tracking-[0px]">{item.desc}</p>
                                </div>
                            </div>
                            <div className="w-[60px] h-[60px] rounded-[45px] border-[1px] border-base-200 flex items-center justify-center">
                                <RightArrowIcon className='text-base-300'/>
                            </div>
                        </div>
                      )
                    })}
                </div>

             
                <div className="right-side flex flex-col gap-5">
                    {/* Top Large Image */}
                    <div className="relative h-[400px] w-full overflow-hidden rounded-[24px]">
                        <Image 
                            src={residentialApartment} 
                            alt="Residential Apartment" 
                            fill 
                            className="object-cover"
                        />
                    </div>
                    
                  
                    <div className="grid grid-cols-2 gap-5 h-[350px]">
                        <div className="relative h-[280px] rounded-[24px] overflow-hidden">
                            <Image 
                                src={livingRoom} 
                                alt="Living Room" 
                                fill 
                                className="object-cover"
                            />
                        </div>
                        <div className="relative h-[280px] rounded-[24px] overflow-hidden">
                            <Image 
                                src={bedroomWith} 
                                alt="Bedroom" 
                                fill 
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default WhyChoose;