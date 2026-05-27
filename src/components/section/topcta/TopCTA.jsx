import React from 'react';
import Interior from '../../../../public/assets/topcta/left.jpg';
import Agent from '../../../../public/assets/topcta/right.jpg';
import Image from 'next/image';
import ButtonTwo from '@/components/buttons/ButtonTwo';
import PhoneIcon from '../../../../public/assets/icons/superLuxury/PhoneIcon';
import EmailIcon from '../../../../public/assets/icons/footerIcon/EmailIcon';

const TopCTA = () => {
    return (
        <section className='container mx-auto w-full max-w-[1718px] h-[500px] flex gap-[30px]'>
            
        
            <div className="left-card w-1/2 h-full rounded-[16px] overflow-hidden relative p-10 flex items-end border-1 border-base-200 group">


                <Image src={Interior} alt="Interior" fill className='object-cover z-0' />
                <div className="absolute inset-0 bg-[linear-gradient(270deg,rgba(255,255,255,0)_31.52%,rgba(255,255,255,0.9)_100%)] z-10" /> 
                
                <div className="relative z-20 max-w-[516px] flex flex-col items-start">
                    <h2 className="text-[48px] font-bold text-accent leading-[100%] tracking-[-2%] mb-4">
                        Find Your Perfect <br /> Home Today
                    </h2>
                    <p className="text-[18px] text-accent font-medium leading-[160%] tracking-[0px] mb-12">
                        Explore top listings in your dream neighborhoods.
                    </p>

              
                    <ButtonTwo bgColor='bg-base-100' className="cursor-pointer">See all Categories</ButtonTwo>
                </div>
            </div>

   
            <div className="right-card w-1/2 h-full rounded-[24px] overflow-hidden relative p-10 flex flex-col justify-end items-start border-1 border-base-200">
                <Image src={Agent} alt="Agent" fill className='object-cover z-0' />
                  <div className="absolute inset-0 bg-[linear-gradient(270deg,rgba(255,255,255,0)_25.36%,rgba(255,255,255,0.9)_100%)] z-10" /> 


                <div className="relative z-20 max-w-[476px] flex flex-col items-start">
                    <h2 className="text-[48px] font-bold text-accent leading-[100%] tracking-[-2%] mb-4">
                        Need Expert Advice?
                    </h2>
                    <p className="text-[18px] font-medium text-accent leading-[160%] tracking-[0px] mb-12">
                        Talk directly to our property specialists today.
                    </p>

                    <div className="flex items-center gap-[10px]">
                      
                        <button className="bg-primary text-base-100 w-[218.5px] px-10 py-5 h-[64px] rounded-[34px] flex items-center justify-center gap-[10px] ">
                           <PhoneIcon className='text-base-100' width={18} height={18}/>
                            <p className="font-bold text-[18px] leading-[109%] tracking-[-1%] whitespace-nowrap">Call Now</p>
                        </button>

                        <span className="text-base-300 font-medium text-[18px] tracking-[-2%] leading-[100%]">or</span>

                       
                         <button className="bg-base-100 text-base-100  px-10 py-5 h-[64px] rounded-[34px] flex items-center gap-[10px] ">
                           <EmailIcon width={18} height={14}/>
                            <p className="font-bold text-[18px] text-accent leading-[109%] tracking-[-1%] whitespace-nowrap">Message Agent</p>
                        </button>
                    </div>
                </div>
            </div>

        </section>
    );
};

export default TopCTA;