import Container from '@/components/container/Container';  
import React from 'react';


const SubscribeOne = () => {
    return (
     <>
     <section className='subscribe mt-30.5'>
        <Container className={"px-25"}>

            <div className="w-full ">

            <div className="subscribe-container rounded30 bg-primary border09 py-17 px-12.5 flex justify-between items-center">

            <div className="left-part flex flex-col justify-between items-start gap-4 max-w-[669px]">

                <h1 className='text48 font-bold leading-[120%] tracking-[-2%] text-base-100'>
                    Subscribe to our newsletter for the latest updates.
                </h1>

                <p className='max-w-[572px]  text-base font-medium text-base-100 leading-[160%] tracking-[0px]'>We believe in keeping you at the forefront of innovation information, and inspiration. That's why we invite you to.</p>
               

            </div>



<div className="relative flex justify-between items-center bg-white rounded-full py-1.25 pl-8 pr-1.25">
                        <input 
                            type="email" 
                            placeholder="Your email address" 
                            className="bg-transparent py-6 pr-50 w-full outline-none text-base-300 font-medium leading-[160%] tracking-[0px] text-base placeholder:text-base-300 font-medium leading-[160%] tracking-[0px]"
                        />
                        <button className="bg-primary text-white px-10 py-5  rounded34 font-bold text-lg ">
                            Subscribe
                        </button>
                    </div>

</div>

           </div>
        </Container>

        </section>
        
        </>
    );
};

export default SubscribeOne;