"use client";

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import Container from '@/components/container/Container';
import Navarrow from '../../../public/assets/icons/navbar_icons/Navarrow';
import { Suspense } from 'react';

const SubNav = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const agentName = searchParams.get('name');
  const pageName = pathname.split('/').filter(Boolean).pop() || "";
  const formattedPageName = agentName || pageName
  .replace(/([A-Z])/g, ' $1')
  .trim()
  .replace(/^./, (str) => str.toUpperCase());

  return (
  
    <nav className="cardbg py-5 filterborder mt-24">
      <Container className="px-25">
        <div className="flex items-center gap-2.5 text-sm font-medium leading-[100%] tracking-[0px]">
          
      
          <Link 
            href="/" 
            className="text-accent leading-[160%] tracking-[0px] font-medium"
          >
            Home
          </Link>

      
          {pathname !== '/' && <Navarrow />}

      
          {pathname !== '/' && (
            <span className="text-base-300 font-medium text-sm leading-[160%] tracking-[0px]">
              {formattedPageName}
            </span>
          )}
          
        </div>
      </Container>
    </nav>
  
  );
};

export default SubNav;