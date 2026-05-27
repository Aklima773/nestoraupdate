import { languageList } from '@/lib/demoData/languageList';
import React, { useRef, useState } from 'react';
import LanguageIcon from '../../../public/assets/icons/navbar_icons/LanguageIcon';
import DownArrow2 from '../../../public/assets/icons/navbar_icons/DownArrow2';

const LanguageList = () => {

const [open, setOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(
    languageList.languages[0]
  );

  const dropdownRef = useRef(null);
  


   return (
    <div className="relative" ref={dropdownRef}>
      
   
      <div
       
        className="language flex justify-center items-center gap-1.5 cursor-pointer"
      >

        <div className="icon">
          <LanguageIcon className="text-primary  w-10 h-10" size={40} />
        </div>

        <div className="content flex flex-col pl-0 min-w-[122px]">
          <h2 className="font-regular text-[14px] leading-[100%] mb-[2px]">
            Language/Region
          </h2>

     <div 
      onClick={() => setOpen(!open)}
       className="options flex justify-between items-center leading-[100%] gap-1 w-full ">
      <h3 className="font-bold text-[14px]">
            {selectedLanguage.name} ({selectedLanguage.currency})
          </h3>
           <span className="text-xs ml-1"><DownArrow2/></span>
</div>
        
        </div>

      
       
      </div>

     
      {open && (
        <div className="absolute left-0 mt-3 w-[299px] h-[358px] bg-base-100 rounded-xl shadow-lg  z-50 flex flex-col justify-between items-start p-[10px]">
          {languageList.languages.map((lang, id) => {
            const FlagIcon = lang.flag;

         
            return(
 <div
              key={id}
              onClick={() => {
                setSelectedLanguage(lang);
                setOpen(false);
              }}
              className="flex items-center w-full h-[44px] mx-auto gap-[10px] px-[10px] py-[15px] cursor-pointer hover:bg-[#F9F9F9] hover:rounded-[6px] "
            >
            
             
    <div className="w-5 h-5 rounded-full overflow-hidden flex items-center justify-center">
        <FlagIcon className="w-full h-full object-cover"/>
      </div>

              <span className='text-lg font-medium leading[14px] tracking-[0%]'>
                {lang.name} ({lang.currency})
              </span>
            </div>
            )
           
           } )}

          <div className="h-[1px] w-[calc(100%+20px)] -mx-[10px] bg-[#F1F1F4] my-[10px]"></div>

           <div className='w-[210px] h-[34px] px-[10px]'><h2 className='text-left text-lg font-medium'>Default (USD $)</h2></div>
        </div>
        
      )}

      
    </div>
  );
};

export default LanguageList;