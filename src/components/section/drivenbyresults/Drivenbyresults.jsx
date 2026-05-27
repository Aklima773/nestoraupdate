
import React from 'react';
import Title from '@/components/title/Title';
import Polygon from '../../../../public/assets/icons/drivenbyresults/Polygon';
import Roundhalf from '../../../../public/assets/icons/drivenbyresults/Roundhalf';
import Round from '../../../../public/assets/icons/drivenbyresults/Round';
import Dotpattern from '../../../../public/assets/icons/drivenbyresults/Dotpattern';

const Drivenbyresults = () => {
    return (
    <>

    <section className='driven-by-results-container w-[1820px] mx-auto py-[100px] px-[50px] card-bg relative'>

        {/* icons of bg  */}
        <Roundhalf className='absolute top-0 right-[-3]'/>
                <Round className='absolute bottom-0 left-[46%]'/>
                <Dotpattern className='absolute top-8 left-45'/>
                <Dotpattern className='absolute top-80 left-128'/>
                <Polygon className='absolute top-37 left-190'/>
                <Polygon className='absolute bottom-75 right-100'/>

        <div className="content-part flex justify-between items-center ">

              <div className="title flex justify-between items-center">
            <div className="title w-[699px]">
               <Title>Driven by Results, <br/>Trusted by Thousands</Title>
            </div>
        </div>

              <div className="content w-[698px]">
            <p className='text-[24px] font-medium leading-[160%] text-accent'>From helping first-time buyers to closing luxury deals, our numbers reflect years of dedication, industry expertise,<br/> and a growing community of happy clients.</p>
        </div>

        </div>

             <div className=" h-px w-[1719px] bg-base-200 mt-[100px] "></div>

<div className="counting-part mt-[100px] flex justify-between items-center">

    <div className="helping flex flex-col items-center">

        <h1 className='text-primary text-[80px] font-bold tracking-[-2px]'>12K+</h1>
        <p className='text-[18px] font-medium text-center leading-[170%] w-[283px] text-accent'>Helping people find homes with confidence and care.</p>

    </div>

    <div className="range-of-properties flex flex-col items-center">
         <h1 className='text-primary text-[80px] font-bold tracking-[-2px]'>2,500+</h1>
        <p className='text-[18px] font-medium text-center leading-[170%] w-[283px] text-accent'>A diverse range of properties across top neighborhoods.</p>

    </div>

    <div className="client-trust flex flex-col items-center">
         <h1 className='text-primary text-[80px] font-bold tracking-[-2px]'>98%</h1>
        <p className='text-[18px] font-medium text-center leading-[170%] w-[283px] text-accent'>Clients trust us for our speed, service, and transparency.</p>

    </div>

    <div className="license flex flex-col items-center">
 <h1 className='text-primary text-[80px] font-bold tracking-[-2px]'>150+</h1>
        <p className='text-[18px] font-medium text-center leading-[170%] w-[283px] text-accent'>Licensed professionals who helps your journey smooth.</p>
    </div>

</div>
    </section>
    
    </>
    );
};

export default Drivenbyresults;