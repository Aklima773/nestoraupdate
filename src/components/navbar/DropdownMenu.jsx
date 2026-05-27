import React from 'react';
import NavLink from '../hooks/active_link/NavLink';

const DropdownMenu = ({dropDownList, parentId}) => {
    return (
     <>
<div className='absolute left-0 top-full mt-1 bg-white shadow-lg rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 py-2 '>
        <ul className=' w-48' >

             {
                    dropDownList.map(({ id, name, path }) => {
                        return (
                            <li key={id} className=''>
                                <NavLink href={path} data-id={parentId} className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-colors w-full'>{name}</NavLink>
                            </li>
                        )
                    })
                }
      
      </ul>
</div>
   
     </>
    );
};

export default DropdownMenu;