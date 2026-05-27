import Image from 'next/image';
import React from 'react';
import StarGreenicon from '../../../public/assets/icons/bannerOne_icons/StarGreenicon';
import profile1 from '../../../public/assets/badgeimages/profile1.png';
import profile2 from '../../../public/assets/badgeimages/profile2.png';
import profile3 from '../../../public/assets/badgeimages/profile3.png';
import profile4 from '../../../public/assets/badgeimages/profile4.png';

const Ratingbadge = () => {
    return (
     <>

     <div className="rating-badge w-[341px] h-20 rounded-[20px] py-4 px-5 bg-base-100 flex justify-between items-center border-[1px] border-[#E8ECF9]">


        <div className="rating-profile-image flex  items-center -space-x-5">

<div className="prile-image-1 w-[50px] h-[50px] border-[2.5px] rounded-full border-base-100 overflow-hidden relative ">
 <Image src={profile1} alt='profile1' fill className='object-cover' />
</div>

<div className="prile-image-1 w-[50px] h-[50px] border-[2.5px] rounded-full border-base-100 overflow-hidden relative">
 <Image src={profile2} alt='profile2' fill className='object-cover' />
</div>
    
     
 <div className="prile-image-1 w-[50px] h-[50px] border-[2.5px] rounded-full border-base-100 overflow-hidden relative ">
 <Image src={profile3} alt='profile3' fill className='object-cover' />
</div>

     <div className="prile-image-1 w-[50px] h-[50px] border-[2.5px] rounded-full border-base-100 overflow-hidden relative">
 <Image src={profile4} alt='profile4' fill className='object-cover' />
</div>

        </div>


        <div className="rating-start-icon flex flex-col justify-center items-center">
            <div className="rating-star flex justify-between items-center gap-1">
             <div className="icon w-6 h-6 icon-bg flex justify-center items-center ">
                       <StarGreenicon/>
                </div>
                 <div className="icon w-6 h-6 icon-bg flex justify-center items-center ">
                       <StarGreenicon/>
                </div>
                    <div className="icon w-6 h-6 icon-bg flex justify-center items-center ">
                       <StarGreenicon/>
                </div>
               <div className="icon w-6 h-6 icon-bg flex justify-center items-center ">
                       <StarGreenicon/>
                </div>
                  <div className="icon w-6 h-6 icon-bg flex justify-center items-center ">
                       <StarGreenicon/>
                </div>
             

            </div>
            <div className="rating-content">
                <p className='text-base font-bold text-accent mt-[5px] '>12k+ 5 star Rating</p>
            </div>
        </div>
     </div>
      


     </>
    );
};

export default Ratingbadge;