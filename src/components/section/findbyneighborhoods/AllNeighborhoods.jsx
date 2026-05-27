
import React from 'react';
import RightArrowPrimary from '../../../../public/assets/icons/navbar_icons/RightArrowPrimary';
import Image from 'next/image';
import Link from 'next/link';



const AllNeighborhoods = ({cardData,limit}) => {

    
        const dataToRender = cardData || card;
        const finalData = limit
        ? dataToRender.slice(0, limit)
        : dataToRender;
  
    return (
       <section className=''>

         <div className="card-container grid grid-cols-4 gap-x-7.5 gap-y-14 mt-7.5">

            
                    {finalData.map((data, index) => (

                                          <Link 
                                  href={{
                                      pathname:`/neighborhoods/${data.slug || data.id}`,
                                      query: { name: data.name }
                                       }} 
                                   key={index}>

                        <div key={index} className=''>
                         
                            <div className="group card bg-base-100 w-[375px] h-[498px] rounded-[16px] relative flex flex-col ">
                                
                                <div className="image-container w-full h-full rounded-[16px] py-6 px-8 overflow-hidden relative">
                                    <Image
                                        src={data.img}
                                        alt={data.name}
                                        fill
                                        className="object-cover" 
                                    />
                                </div> 

                      <div 
                                    className="absolute inset-0 rounded-[16px]"
                                    style={{ background: 'linear-gradient(323.39deg, rgba(0, 0, 0, 0) 42.33%, rgba(0, 0, 0, 0.5) 96.57%)' }}
                                ></div>
                              
                                    <div className="content items-left text-left absolute left-[32px] top-[24px] ">
                                        <div className="name flex items-center">
                                            <h2 className="name text-[28px] font-bold leading-[140%] tracking-[-1.5px%] text-accent text-base-100">{data.name}</h2>
                                         
                                        </div>
                                        <p className='text-[#E6F0FF] text-[16px] font-medium leading-[160%] tracking-[0px] mt-[4px]'>{data.des}</p>
                       </div>


            <button className='flex justify-between items-center absolute bottom-[24px] left-[32px] group/btn '>




                           <div className={`button h-[48px] bg-base-200 rounded-[34px] flex justify-center items-center transition-all duration-300 
    max-w-0 opacity-0 group-hover/btn:max-w-[196px] group-hover/btn:opacity-100 group-hover/btn:px-[30px] overflow-hidden cursor-pointer`}>

                            <p className={`font-bold text-[16px] text-primary  leading-[109%] tracking-[-1%] whitespace-nowrap`}>See all Properties</p>
            
                            </div>

                                    <div className="arrow-sign ">
                                        <div className="arrow-icon w-[48px] h-[48px] bg-base-200 border-base-200 border-1 rounded-[24px] flex items-center justify-center cursor-pointer">
                                            <RightArrowPrimary />
                                        </div>
                                    </div>

                                    </button>
                                   
                                </div>

                           
                        </div>


</Link>
                    ))}
          
            </div>

    
    
        </section>
    );
};

export default AllNeighborhoods;