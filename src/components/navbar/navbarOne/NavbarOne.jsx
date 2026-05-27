'use client';
import React, { useEffect, useRef, useState } from 'react';
import NavLink from '../../hooks/active_link/NavLink';
import { BiAddToQueue } from "react-icons/bi";
import { ImArrowUpRight2 } from "react-icons/im";
import Logo from '../../logo/LogoNavbar';
import DropdownMenu from '../DropdownMenu';
import { menu } from '@/lib/demoData/menuList';
import LanguageList from '../LanguageList';
import Link from 'next/link';
import RegisterSign from '../RegisterSign';
import AddListing from '../../buttons/AddListing';
import DownArrow from '../../../../public/assets/icons/navbar_icons/DownArrow';


const NavbarOne = () => {

const [showNavbar, setShowNavbar] = useState(true);
const lastScroll = useRef(0);

  useEffect(() => {

    const handleScroll = () => {
      const currentScroll = window.scrollY;

    if (currentScroll <= 400 || currentScroll < lastScroll.current) {
                setShowNavbar(true);
            } 
      else if (currentScroll > 400 && currentScroll > lastScroll.current) {
                setShowNavbar(false);
            }
     
     lastScroll.current = currentScroll;
    };

     window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    
    return (
     <>

     <section className={`navbar fixed top-0 z-50 flex justify-around items-center w-full bg-base-100 px-[100px] py-5 gap-[24.5]  transition-all duration-500 ease-in-out  ${showNavbar ? 'translate-y-0' : '-translate-y-full'}`}>

<div className="left-side logo cursor-pointer">
    <Link href={'/'}>
    <Logo width={157} height={51}></Logo> 
    </Link>        

</div>
         


         <div className="right-side w-[1456px] flex justify-between items-center gap-[56.75]">

               <div className="menu ">
            <ul className='flex justify-center items-center gap-1.5'>
                {
                    menu.map(({id,isDropdown,name,path})=>{
                        return (
                            
                            <li key={id} className='font-medium text-base group'>
                     <NavLink href={path} data-id={id} >{name}
                        {
                                                        (isDropdown) &&
                                                        <span className={` transition-all duration-500 group-hover:rotate-0 group-hover:text-secondary-foreground`}>
                                                           <DownArrow/>
                                                        </span>
                                                    }


                     </NavLink>

                {isDropdown?.length > 0 && <DropdownMenu dropDownList={isDropdown} parentId={id} />}
                                               
                         </li> 

                        )
                    })
            }
            </ul>

        </div>



<div className="language-register-button flex justify-between items-center gap-7">


            <div className="language ">

               <LanguageList/>
                </div>

            <div className="signin-register">
                        
                <RegisterSign/>

            </div>

            <div className="add-listing flex justify-center items-center cursor-pointer">
                 <AddListing/>
            </div>

                   </div>
         </div>

     </section>
     
     </>
    );
};

export default NavbarOne;