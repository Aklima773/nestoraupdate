import Container from '@/components/container/Container';
import Image from 'next/image';
import React from 'react';
import cta from '../../../../public/assets/cta/cta.png'
import Button from '@/components/buttons/Button';

const CTA = ({margineTop='mt-30.5', visible='block'}) => {
    return (
     <>
     <section className={`cta ${margineTop}`}>
    

            <div className="relative w-full">

            <div className="cta-container  rounded30 bg-base-400 border09 py-18 px-31 flex  items-center">

            <div className="left-part flex flex-col justify-between items-start gap-9 max-w-[783px]">

                <h1 className='text60 font-bold leading-[120%] tracking-[-2%] text-base-300'>
                    Ready to find your sanctuary?
                </h1>
                <Button visible='hidden'>Start the Conversation</Button>

            </div>



<div className="absolute right-0 bottom-0 top-[-308px] w-full pointer-events-none">
                        <Image 
                            src={cta} 
                            alt='cta building' 
                            fill
                            priority
                            className='object-contain object-right-bottom'
                        />
                    </div>

</div>

</div>
   

        </section></>
    );
};

export default CTA;