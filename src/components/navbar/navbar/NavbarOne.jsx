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
import Container from '@/components/container/Container';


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

     <section className={""}>

<Container className={`navbar fixed top-0 z-50 flex  items-center px-25 bg-base-100  py-5 transition-all duration-500 ease-in-out  ${showNavbar ? 'translate-y-0' : '-translate-y-full'}`}>


    <div className="logo flex items-center cursor-pointer mr-25">
    <Link href={'/'}>
    <Logo width={157} height={51}></Logo> 
    </Link>        

</div>
         

              <div className="menu flex justify-center ">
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
       

<div className="actions language-register-button flex flex-1 justify-end items-center gap-7">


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
        
</Container>

     </section>
     
     </>
    );
};

export default NavbarOne;