import React from 'react';
import WideRangeIcon from '../../../public/assets/icons/findPerfectProperty/WideRangeIcon';
import Avg from '../../../public/assets/icons/agent/Avg';
import AskingPrice from '../../../public/assets/icons/agent/AskingPrice';
import HeightesSales from '../../../public/assets/icons/agent/HeightesSales';

const SalesInfo = ({agent}) => {

    const stats = agent?.salesStats?.[0];

    if (!stats) return null;

    return (
        <div className='salesInfo-container flex flex-col items-start  gap-8  bg-base-100 border border-base-200 shadow-sm p-5  rounded-3xl'>

            <div className='sold flex items-center gap-7.5 '>
                <div className='icon bg-base-100 border2 rounded-2xl p-5 flex items-center'>

                    <WideRangeIcon/>

            </div>

            <div className='content flex flex-col items-start'>

                <h1 className='text-4xl font-bold leading-[120%] tracking-[-2%] text-accent'>{stats.sold}</h1>
                <p className='text-lg leading-[160%] tracking-[0px] font-medium text-neutral'>Properties Sold</p>

            </div>

            </div>

            
              <div className='onMarket flex items-center gap-7.5 '>
                <div className='icon bg-base-100 border2 rounded-2xl p-5 flex items-center'>
                    <Avg/>

            </div>

            <div className='content  flex flex-col items-start'>

                <h1 className='text-4xl font-bold leading-[120%] tracking-[-2%] text-accent'>{stats.onMarket}</h1>
                <p className='text-lg leading-[160%] tracking-[0px] font-medium text-neutral'>Avg. on Market</p>

            </div>

            </div>
              <div className='price flex items-center gap-7.5 '>
                <div className='icon bg-base-100 border2 rounded-2xl p-5 flex items-center'>
                    <AskingPrice/>

            </div>

            <div className='content  flex flex-col items-start'>

                <h1 className='text-4xl font-bold leading-[120%] tracking-[-2%] text-accent'>{stats.askingPrice}</h1>
                <p className='text-lg leading-[160%] tracking-[0px] font-medium text-neutral'>of Asking Price</p>

            </div>

            </div>
              <div className='heightes-sale flex items-center gap-7.5 '>
                <div className='icon bg-base-100 border2 rounded-2xl p-5 flex items-center'>
                    <HeightesSales/>

            </div>

            <div className='content  flex flex-col items-start'>

                <h1 className='text-4xl font-bold leading-[120%] tracking-[-2%] text-accent'>{stats.heighestSale}</h1>
                <p className='text-lg leading-[160%] tracking-[0px] font-medium text-neutral'>Highest Sale</p>

            </div>

            </div>
            
        </div>
    );
};

export default SalesInfo;