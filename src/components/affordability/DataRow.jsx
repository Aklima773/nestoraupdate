import React from 'react';

const DataRow = ({ label, value }) => {
    return (
     <>
         <div className="flex  items-center justify-between w-[598px] mb-5">
        <label className="text-[16px] font-medium leading-[160%]  tracking-[0px] text-accent">{label}</label>
        <input className="text-[18px] font-bold leading-[100%]  tracking-[-2%] text-base-300 outline-none text-end" defaultValue={value}/>
    </div>
     </>
    );
};

export default DataRow;