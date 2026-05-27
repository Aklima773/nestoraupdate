import React from 'react';
import { BiAddToQueue } from 'react-icons/bi';
import { ImArrowUpRight2 } from 'react-icons/im';
import AddListig from '../../../public/assets/icons/navbar_icons/AddListig';
import RightArrowIcon from '../../../public/assets/icons/navbar_icons/RightArrowIcon';

const AddListing = () => {
   
    return (
        <>
        <div className='flex justify-center items-center'>
            <button className='flex justify-between items-center'>

           
                   <div className="button h-[50px] bg-primary rounded-[79px] py-[5px] pr-[30px] pl-[8px] flex justify-center items-center gap-2.5">


            <div className="icon bg-base-100 w-[35px] h-[35px] rounded-full flex justify-center items-center">
                <AddListig/>
            </div>


            <div className="icon-text">
                <p className='font-bold text-base text-base-100'>Add Listing</p>
            </div>
                        
                        
                        
                            </div>



                            <div className="arrow-icon w-[50px] h-[50px] bg-primary rounded-full flex items-center justify-center">
                                <RightArrowIcon className="text-base-100 text-center" size={24}/>
                            </div>
                          
               </button>
                   

        </div>
     
           </>  
    );
};

export default AddListing;