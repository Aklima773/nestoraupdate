import React from 'react';
import Container from '../container/Container';
import philosofy1 from '../../../public/assets/philosophy/philosophy1.jpg'
import philosofy2 from '../../../public/assets/philosophy/philosophy2.jpg'
import signature from '../../../public/assets/philosophy/signature.png'
import Image from 'next/image';

const Philosophy = () => {
    return (
       
        <section className='bg-base-100 py-20 lg:py-32'>
            <Container className="px-5 lg:px-25 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

             
                <div className="flex flex-col items-start gap-6">
                    <span className="text-gray-500 text-lg font-medium">
                        Our Philosophy
                    </span>

                    <h2 className="text-4xl lg:text-[44px] font-bold leading-[1.2] text-blue-900">
                        Real estate is not just about property. It is about perspective.
                    </h2>

                    <div className="flex flex-col gap-5 text-gray-400 text-base lg:text-lg leading-[160%]">
                        <p>
                            We look past blueprints to see the potential for a life well-lived. To us, a home is
                            not merely a financial asset, but the setting where your personal narrative unfolds.
                        </p>
                        <p>
                            This belief defines our standard of care. We trade volume for curation, combining deep
                            market intelligence with an editors eye for detail to find spaces that truly resonate. We
                            guide you through a seamless journey, ensuring the investment you make today becomes a
                            legacy you cherish for years to come.
                        </p>
                    </div>

                    <div className="pt-6 flex flex-col gap-1">
                    
                        <Image 
                            src={signature}
                            alt="Sarah Jenkins Signature" 
                            className="h-16 w-auto object-contain mb-3 opacity-60" 
                        />
                        <h4 className="text-blue-900 font-semibold text-lg">
                            Sarah Jenkins
                        </h4>
                        <p className="text-gray-500 text-sm font-medium">
                            Founder & CEO
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 lg:gap-6 h-full min-h-[500px] lg:min-h-[700px]">
                  
                    <div className="w-full h-full rounded-[2rem] overflow-hidden">
                    
                        <Image
                            src={philosofy1}
                            alt="Modern interior with mountain view"
                            className="w-full h-full object-cover"
                        />
                    </div>

              
                    <div className="w-full h-full rounded-[2rem] overflow-hidden">
                    
                        <Image
                            src={philosofy2} 
                            alt="Architectural exterior entrance"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

            </Container>
        </section>
    );
}

export default Philosophy;