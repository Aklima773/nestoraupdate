import React from 'react';
import Container from '../container/Container';
import Image from 'next/image';
import blogBanner from '../../../public/assets/bannerimages/blogBanner1.png'

const BannerFour = () => {
    return (
      <>
      <section className='blog-page-banner mt-26'>
        <Container className={"px-25"}>

            <div className="banner-bg relative w-full h-[300px] overflow-hidden rounded30">
                <div className="absolute inset-0 z-10 w-full h-full bg-white/50">

                </div>

                <div className="absolute inset-0 z-10 flex items-center justify-center">
                        <h1 className="text-accent text60 font-bold leading-[120%] tracking-[-2%]">
                            News & Insights
                        </h1>
                    </div>


                <Image src={blogBanner} alt='blog banner' fill priority className='object-cover'/>
            </div>

        </Container>

      </section>
      
      </>
    );
};

export default BannerFour;