'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const NavLink = ({href, children,className}) => {
  const path = usePathname();
   const isActive = path.startsWith(href);

  return <Link className={`
                ${className}
                inline-flex items-center py-2 px-3 font-medium text-base 
                transition-colors duration-300 ease-in-out
                bg-transparent hover:bg-transparent 
                border-transparent hover:border-transparent
                ${isActive ? 'text-primary font-semibold' : 'text-gray-700 hover:text-primary'}
            `} href={href}>{children}</Link>
};

export default NavLink;