import React from 'react';
import HouseIcon from '../../../public/assets/icons/bannerTwo/HouseIcon';
import Apartment from '../../../public/assets/icons/bannerTwo/Apartment';
import Trullo from '../../../public/assets/icons/bannerTwo/Trullo';
import Cabin from '../../../public/assets/icons/bannerTwo/Cabin';
import Hotel from '../../../public/assets/icons/bannerTwo/Hotel';
import Raid from '../../../public/assets/icons/bannerTwo/Raid';
import Beacharea from '../../../public/assets/icons/bannerTwo/Beacharea';
import Pool from '../../../public/assets/icons/bannerTwo/Pool';

const FilterMenu = () => {
    return (
        <>
        <div className="flex flex-col items-center text-blue-600 cursor-pointer">
            <span><HouseIcon width={32} height={32}/></span>
            <span className="">House</span>
          </div>

          <div className="flex flex-col items-center hover:text-blue-600 cursor-pointer">
            <span><Apartment width={32} height={32}/></span>
            <span className="">Apartment</span>
          </div>

          <div className="flex flex-col items-center hover:text-blue-600 cursor-pointer">
            <span><Trullo width={32} height={32}/></span>
            <span className="">Bungalows</span>
          </div>

          <div className="flex flex-col items-center hover:text-blue-600 cursor-pointer">
            <span><Cabin width={32} height={32}/></span>
            <span className="">Cabin</span>
          </div>

          <div className="flex flex-col items-center hover:text-blue-600 cursor-pointer">
            <span><Hotel width={32} height={32}/></span>
            <span className="">Studio apt.</span>
          </div>

          <div className="flex flex-col items-center hover:text-blue-600 cursor-pointer">
            <span><Raid width={32} height={32}/></span>
            <span className="">Villa</span>
          </div>

          <div className="flex flex-col items-center hover:text-blue-600 cursor-pointer">
            <span><Beacharea width={32} height={32}/></span>
            <span className="">Beachfront</span>
          </div>

          <div className="flex flex-col items-center hover:text-blue-600 cursor-pointer">
            <span><Pool width={32} height={32}/></span>
            <span className="">With Pool</span>
          </div>

        </>
    );
};

export default FilterMenu;