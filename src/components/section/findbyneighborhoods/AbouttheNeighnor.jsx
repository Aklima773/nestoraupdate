import React from 'react';
import about1 from '../../../../public/assets/findneighborhoods/about1.jpg';
import about2 from '../../../../public/assets/findneighborhoods/about2.jpg';
import Image from 'next/image';
import Button from '@/components/buttons/Button';

const AbouttheNeighnor = () => {
    return (
        <section className='w-full py-20'>
         
            <div className='flex flex-col lg:flex-row gap-7.5 items-center justify-between'>

            
                <div className="flex-1 flex flex-col items-start gap-7.5">
                    <h2 className="text-6xl font-bold leading-[160%] tracking-[0px] text-accent">
                        About the Neighborhood
                    </h2>

                    <div className="flex flex-col gap-7.5 text-base-300">
                        <p className='text-2xl leading-[160%] font-medium text-base-300'>
                            Discover what makes Brooklyn Heights one of the most desirable places to call home.
                        </p>
                        <div className='space-y-4 text-base leading-[160%] textgray6'>
                            <p>
                                Brooklyn Heights is a timeless blend of historic charm and urban sophistication. Its tree-lined streets and iconic brownstone homes create a sense of calm just minutes away from Manhattan.
                            </p>
                            <p>
                                The neighborhood’s scenic waterfront promenade, boutique cafes, and excellent schools attract professionals, young families, and creatives seeking a balanced city lifestyle.
                            </p>
                        </div>
                    </div>
                    
                    <Button visible="hidden" className="">Explore More in Brooklyn Heights</Button>
                </div>

             
                <div className="flex-[1.4] grid grid-cols-2 gap-5 w-full">
                   
                    <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                        <Image
                            src={about1}
                            alt="Neighborhood view 1"
                            fill
                            className="object-cover"
                        />
                    </div>

                    {/* Image 2 */}
                    <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                        <Image
                            src={about2}
                            alt="Neighborhood view 2"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AbouttheNeighnor;