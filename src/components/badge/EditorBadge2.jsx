import React from 'react';
import Verified2Icon from '../../../public/assets/icons/trustedProfessionals/Verified2Icon';

const EditorBadge2 = ({children, className}) => {
    return (
      <>
      <div className={`badge  h-[30px] rounded-[6px] py-[10px] px-[15px] bg-base-100  flex justify-around items-center gap-[4px] ${className}`}>
              <span> <Verified2Icon/></span>
              
             <h3 className={`text-primary text-sm font-medium leading-[100%] tracking-[0%]`}>{children}</h3></div>
      </>
    );
};

export default EditorBadge2;