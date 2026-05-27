import React from 'react';
import RightArrowPrimary from '../../../../public/assets/icons/navbar_icons/RightArrowPrimary';
import { UserIcon } from 'lucide-react';
import CalenderIcon from '../../../../public/assets/icons/realEstateIcon/CalenderIcon';
import Image from 'next/image';
import Link from 'next/link';
import { blogData } from '@/lib/demoData/blogData';

const BlogCard = ({ blogs,limit }) => {

    const dataToRender = blogs || blogData;

    const finalData = limit
    ? dataToRender.slice(0, limit)
    : dataToRender;


    return (
       <>
         {finalData.map((data, index) => (

            <Link
            href={`/blog/${data.slug || index}`} // Use a slug or ID from your data
                            key={index}
                            className="group bg-white  rounded-3xl border-[1px] border-base-200 p-2.5 shadow-sm cursor-pointer block">
                       
                         
                            <div className="relative w-full h-[300px] mb-2.5">
                                <Image
                                    src={data.img}
                                    alt={data.title}
                                    fill
                                    className="rounded-2xl object-cover"
                                />
                            </div>

                         
                        <div className='p-6'>
                                <div className="flex gap-3 mb-3">
                                <div className="flex items-center  h-[30px] gap-[4px] bg-base-100 px-3.75 py-[6px] rounded-sm border-[1px] border-base-200">
                                    <CalenderIcon  />
                                    <span className="text-neutral text-sm font-medium leading-[100%] tracking-[0%]">{data.date}</span>
                                </div>
                                <div className="flex items-center h-[30px] gap-[4px] bg-base-100 px-3.75 py-[6px] rounded-sm border-[1px] border-base-200">
                                    <UserIcon  />
                                    <span className="whitespace-nowrap text-neutral text-sm font-medium leading-[100%] tracking-[0%]">{data.name}</span>
                                </div>
                            </div>

                    
                            <div className="">
                                <h2 className="text28 font-bold text-accent leading-[160%] tracking-[-1%] mb-3 ">
                                    {data.title}
                                </h2>

                            
                                <div className="flex gap-2.5 items-center">
                                    <button className="text-lg font-bold text-accent  underline underline-offset-4 leading-[109%] tracking-[-1%] cursor-pointer">
                                        See more
                                    </button>
                                    <div className="w-[50] h-[50] border-[1px] border-base-200 rounded45 flex items-center justify-center py-3.5 px-3 cursor-pointer">
                                        <RightArrowPrimary/>
                                    </div>
                                </div>
</div>
                            </div>
                       
                        </Link>
                    ))}
       </>
    );
};

export default BlogCard;