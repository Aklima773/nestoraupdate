import React from 'react';
import EditorsIcon from '../../../public/assets/icons/superLuxury/EditorsIcon';

const EditorBadge = ({children, className}) => {
    return (
      <>
      <div className={`badge  h-[30px] rounded-[6px] py-[10px] px-[15px] bg-base-100  flex justify-around items-center gap-[4px] ${className}`}>
              <span> <EditorsIcon/></span>
              
             <h3 className={`text-primary text-sm font-medium leading-[100%] tracking-[0%]`}>{children}</h3></div>
      </>
    );
};

export default EditorBadge;