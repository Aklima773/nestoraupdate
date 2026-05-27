import React from 'react';
import DropArrow from '../../../public/assets/icons/buyability/DropArrow';

const SelectField = ({ label, value }) => {
    return (
<>
  <div className="flex flex-col w-[236.5px] gap-[5px]">
        <label className="text-[16px] font-bold leading-[160%]  tracking-[0px] text-accent mb-[5px]">{label}</label>
       <div className="relative w-full">
        <select className="appearance-none w-full border-[1px] border-base-200 rounded-[10px] px-[15px] py-[10px] h-[50px] leading-[160%] tracking-[0px] font-medium text-base-300 outline-none cursor-pointer pr-[40px] bg-white">
            <option className="font-medium text-base-300">
                {value}
            </option>
          
        </select>

        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-[15px]">
       <DropArrow width={14} height={7} className='text-base-300'/>
        </div>
        </div>
    </div>
</>
    );
};

export default SelectField;