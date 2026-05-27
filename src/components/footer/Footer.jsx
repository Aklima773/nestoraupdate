import React from 'react';

import Link from 'next/link';
import LogoFooter from '../logo/LogoFooter';
import LoactionIcon from '../../../public/assets/icons/footerIcon/LoactionIcon';
import TelephoneIcon from '../../../public/assets/icons/footerIcon/TelephoneIcon';
import EmailIcon from '../../../public/assets/icons/footerIcon/EmailIcon';
import LogoFooterBig from '../logo/LogoFooterBig';
<<<<<<< HEAD
import Container from '../container/Container';
=======
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c


const Footer = () => {
    return (
<<<<<<< HEAD
        <section className='footer mt-[100px] mb50'>

<Container className={"container-px"}>
    <div className="footer-container w-full rounded50 bg-secondary overflow-hidden relative flex flex-col items-center justify-center bg-cover bg-center bg-no-repeat mx-auto" style={{backgroundImage:"url('/assets/footer/footerbg.png')"} }>

<div className="upper-part w-full flex justify-between items-start container-px mt-25">

    <div className="left ">
        <LogoFooter/>

        <div className="content">
            <p className='text-base font-regular leading-[160%] tracking-[-0.5px] mt-5 text-base-100'>Find your dream home or the perfect investment.<br/> Trusted by thousands of buyers, sellers, and agents<br/> worldwide. </p>

            <p className='text-sm leading-[160%] tracking-[0px] font-regular mt-[49px] text-base-100'>Copyright © 2025 Nestora Group</p>
        </div>
    </div>

<div className="right flex justify-between items-start gap-[80px]">
 
    <div className="quick-links">
        <h1 className='text22 font-bold text-base-100 leading-[100%] tracking-[-2%]'>Quick Links</h1>
        <ul className='text-base font-regular text-base-100 mt-6 text-left leading-[160%] tracking-[-0.5px]'>
=======
        <section className='footer mt-[100px]'>

<div className="footer-container w-[1820px] h-[891px] rounded-[50px] bg-secondary overflow-hidden relative flex flex-col items-center justify-center bg-cover bg-center bg-no-repeat pt-25 px-[50px] mx-auto relative" style={{backgroundImage:"url('/assets/images/footerbg.png')"} }>

<div className="absolute top-25 upper-part flex justify-between items-start gap-[208px]">

    <div className="left w-[439px]">
        <LogoFooter/>

        <div className="content w-[359px] ">
            <p className='text-[16px] font-regular leading-[160%] tracking-[-0.5px] mt-5 text-base-100'>Find your dream home or the perfect investment. Trusted by thousands of buyers, sellers, and agents worldwide. </p>

            <p className='text-[14px] leading-[160%] tracking-[0px] font-regular mt-[49px] text-base-100'>Copyright © 2025 Nestora Group</p>
        </div>
    </div>

<div className="right w-[1065px] flex justify-between items-start gap-[80px]">
 
    <div className="quick-links">
        <h1 className='text-[22px] font-bold text-base-100 leading-[100%] tracking-[-2%]'>Quick Links</h1>
        <ul className='text-[16px] font-regular text-base-100 mt-6 text-left leading-[160%] tracking-[-0.5px]'>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
            <li className='mb-4 '><Link href={'/'}>Home</Link></li>
            <li className='mb-4'><Link href={'/'}>Browse Properties</Link></li>
            <li className='mb-4'><Link href={'/'}>Neighborhood Guides</Link></li>
            <li className='mb-4'><Link href={'/'}>Top Agents</Link></li>
            <li className='mb-4'><Link href={'/'}>Contact</Link></li>
        </ul>
    </div>
    <div className="Resources">
<<<<<<< HEAD
        <h1 className='text22 font-bold text-base-100 leading-[100%] tracking-[-2%]'>Resources</h1>
        <ul className='text-base font-regular text-base-100 mt-6 text-left leading-[160%] tracking-[-0.5px]'>
=======
        <h1 className='text-[22px] font-bold text-base-100 leading-[100%] tracking-[-2%]'>Resources</h1>
        <ul className='text-[16px] font-regular text-base-100 mt-6 text-left leading-[160%] tracking-[-0.5px]'>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
            <li className='mb-4 '><Link href={'/'}>Help Center</Link></li>
            <li className='mb-4'><Link href={'/'}>FAQs</Link></li>
            <li className='mb-4'><Link href={'/'}>Blog</Link></li>
            <li className='mb-4'><Link href={'/'}>Privacy Policy</Link></li>
            <li className='mb-4'><Link href={'/'}>Terms & Conditions</Link></li>
        </ul>
    </div>
    <div className="Popular Cities">
        <h1 className='text-[22px] font-bold text-base-100 leading-[100%] tracking-[-2%]'>Popular Cities</h1>
        <ul className='text-[16px] font-regular text-base-100 mt-6 text-left leading-[160%] tracking-[-0.5px]'>
            <li className='mb-4 '><Link href={'/'}>New York, NY</Link></li>
            <li className='mb-4'><Link href={'/'}>Los Angeles, CA</Link></li>
            <li className='mb-4'><Link href={'/'}>Miami, FL</Link></li>
            <li className='mb-4'><Link href={'/'}>San Francisco, CA</Link></li>
            <li className='mb-4'><Link href={'/'}>Dallas, TX</Link></li>
        </ul>
    </div>

<<<<<<< HEAD
      <div className="Stay Connected">
        <h1 className='text22 font-bold text-base-100 leading-[100%] tracking-[-2%]'>Stay Connected</h1>
=======
      <div className="Stay Connected w-[271px]">
        <h1 className='text-[22px] font-bold text-base-100 leading-[100%] tracking-[-2%]'>Stay Connected</h1>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
        <div className='mt-6'>


            <div className='mb-4 flex justify-between items-start gap-[9px]'>
                
            <div className='icon'>
                
                <LoactionIcon width={14} height={17.75} />
                </div>
            
<<<<<<< HEAD
            <p className='text-base font-regular leading-[160%] tracking-[0px] text-base-100'>UrbanDwell HQ,<br/>
425 Madison Avenue, 19th Floor<br/>
New York, NY 10017<br/>
=======
            <p className='text-[16px] font-regular leading-[160%] tracking-[0px] text-base-100'>UrbanDwell HQ,<br/>
425 Madison Avenue, 19th Floor
New York, NY 10017
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
United States</p>


</div>
            <div className='mb-4 flex items-center gap-[9px]'>
                
                <div className='icon'>
                    <TelephoneIcon  />
                    </div>
<<<<<<< HEAD
                    <p className='text-base font-regular leading-[160%] tracking-[0px] text-base-100'>+1 (800) 123-4567</p></div>
=======
                    <p className='text-[16px] font-regular leading-[160%] tracking-[0px] text-base-100'>+1 (800) 123-4567</p></div>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
          
            <div className='mb-4 text-[16px] flex  items-center gap-2.5'>
                
                <div>
                    
                    <EmailIcon width={18} height={14} />
                    
                    </div>
                    
<<<<<<< HEAD
                    <p className='text-base font-regular leading-[160%] tracking-[0px] text-base-100'>info@yourdomain.com</p>
=======
                    <p className='text-[16px] font-regular leading-[160%] tracking-[0px] text-base-100'>info@yourdomain.com</p>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
                    
                    </div>
        </div>
    </div>
</div>
 

</div>

<<<<<<< HEAD
 <div className="h-px w-[95%] bg-base-100/20 my-25"></div>


<div className="lower-part  w-full flex justify-center px-25 ">


  <div className="w-full">
    <LogoFooterBig className="w-full" />
  </div>
</div>

</div>
</Container>
=======
 <div className=" h-px w-[1718px] bg-base-100/20 mt-[100px] mb-[100px]"></div>


<div className="lower-part absolute bottom-0 left-1/2 -translate-x-1/2 w-full flex justify-center z-0">



<LogoFooterBig/>
</div>

</div>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
        </section>
    );
};

export default Footer;