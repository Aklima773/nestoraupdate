import React from 'react';
import Container from '../container/Container';
import { countingData } from '@/lib/demoData/countingData';

const Counting = () => {
    return (
       <>
       <section className='counting-section'>
        <Container className={"px-25 grid grid-cols-5 gap-7.5"}>

        {
               countingData.map((data,index)=>(

              

            <div className='content-container py-10 pl-10 pr-15 bg-base-400 border border-base-200 rounded-2xl flex flex-col items-start justify-between gapbetween' key={index}>
               
                    <h1 className='text-7xl font-bold leading-[115%] tracking-[-2px] text-primary'>{data.counting}</h1>

                    <p className='text-xl font-medium leading-[160%] tracking-[0px] text-accent'>{data.title}</p>
                
            </div>
             ))
                
                }

        </Container>

       </section>
       
       </>
    );
};

export default Counting;