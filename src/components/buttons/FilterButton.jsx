import React from 'react';
import Filter from '../../../public/assets/icons/bannerOne_icons/Filter';

const FilterButton = ({children,className,textSize="text-base",textColor="text-primary"}) => {
    return (
      <>
      <div className={`${className}filter flex justify-between items-center`}>

<button className={`${textSize} ${textColor} font-bold flex justify-between items-center leading-[110%] tracking-[0%] gap-2.5 cursor-pointer`}>
<span><Filter className="w-[24px]"/></span>{children}
</button>



</div>
      </>
    );
};

export default FilterButton;