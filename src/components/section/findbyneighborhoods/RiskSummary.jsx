import Title from '@/components/title/Title';
import { riskSummaryData } from '@/lib/demoData/riskSummaryData';
import Image from 'next/image';
import React from 'react';

const RiskSummary = () => {
    return (
        <section className='risk-container'>

            <div>
                <Title>Environmental <br/>
         Risk Summary</Title>

         <p className='text-sm leading-[140%] tracking-[0px] italic mt-2.5'>Based on <span className='underline semibold '>First Street™</span> data for this property’s location.</p>
            </div>

            <div className='card-container mt-7.5 flex items-center gap-7.5'>

                {riskSummaryData.map((data,index)=>(

               

                <div key={index} className='relative w-full h-full cardbg border border-base-200 p-7.5 px-5 rounded-xl'>

                    <Image
                    src={data.img}
                    alt=''
                    className='object-cover'
                    />

                </div>
 ))}
            </div>

        </section>
    );
};

export default RiskSummary;