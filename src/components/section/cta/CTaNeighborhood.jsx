import Container from '@/components/container/Container';
import Image from 'next/image';
import React from 'react';

import profile1 from '../../../../public/assets/findneighborhoods/profile2.png'
import Button from '@/components/buttons/Button';
import PhoneIcon from '../../../../public/assets/icons/superLuxury/PhoneIcon';
import EmailIcon from '../../../../public/assets/icons/footerIcon/EmailIcon';

const CTaNeighborhood = ({margineTop='mt-30.5', visible='block'}) => {
    return (
     <>
     <section className={`cta ${margineTop}`}>
    

          

            <div className="cta-container relative mx-auto w-full rounded30 bg-base-400 border border-base-200  p-25 overflow-hidden">

            <div className="relative z-10 left-part flex flex-col justify-between items-start gap-4 self-center max-w-[60%]">

                <h1 className='text60 font-bold leading-[120%] tracking-[-2%] text-accent'>
                    Interested in buying a home in Brooklyn Heights?
                </h1>

                <p>Looking to buy a home in Brooklyn Heights? Reach out to us today for expert guidance and support!</p>

                <div className='flex gap-10'>
                <Button visible='hidden' className='flex items-center gap-3 px-10 py-5'><span> <PhoneIcon/></span>Call Now</Button>
                <Button visible='hidden' className='flex items-center gap-3  px-10 py-5' bgColor='bg-base-100' textColor='text-accent' border='border border-base-200 rounded34'><span className='text-primary'> <EmailIcon /></span>Message Agent</Button>
                
                </div>
                

            </div>



<div className="absolute -right-25 bottom-50 h-full w-[40%]  pointer-events-none">
      <Image 
                        src={profile1} 
                        alt="Real Estate Agent" 
                        width={500}
                        height={557}
                        className="-scale-x-100 object-cover "
                        priority
                    />
                    </div>

</div>


   

        </section></>
    );
};

export default CTaNeighborhood;