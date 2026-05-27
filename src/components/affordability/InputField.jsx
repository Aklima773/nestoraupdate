import React from 'react';

const InputField = ({ label, value, suffix }) => {
    return (
       <>
           <div className="flex flex-col w-[453px] gap-[5px]">
           <label className='text-[16px] font-bold leading-[160%]  tracking-[0px] text-accent mb-[5px]'>{label}</label>
        <div className="relative w-full  flex items-center border-[1px] border-base-200 rounded-[10px] px-[15px] py-[10px] h-[50px]">
           <span className="text-[16px] font-medium leading-[160%] text-base-300 mr-1 select-none">
            $
        </span>
            <input className="w-full text-[16px] font-medium leading-[160%]  tracking-[0px] text-base-300 outline-none"  defaultValue={value} />
            {suffix && <span className="text-[16px] font-medium leading-[160%]  tracking-[0px] text-base-300">{suffix}</span>}
        </div>
    </div>
       </>
    );
};

export default InputField;