import React from 'react';
import { findPerfectProperty } from '@/lib/demoData/findPerfectProperty';
<<<<<<< HEAD
import Container from '@/components/container/Container';
=======
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c

const Findproperty = () => {
   
    return (
   <>
<<<<<<< HEAD
   <Container className={"px-25"}>
   <div className="find-propert-body mx-auto flex flex-col justify-between items-center gap-15 ">

    <div className="title items-center mx-auto">
        <p className='text40 font-bold text-center leading-[120%]'>Find your perfect   property   with ease.<br/> Discover smart tools and expert support for <br/>every step of the journey.</p>
    </div>

    <div className="grid grid-cols-4 justify-center w-full gap-[30px] " >
=======
   <div className="find-propert-body w-[1720px] mx-auto flex flex-col justify-between items-center gap-15 ">

    <div className="title w-[862px] mx-auto">
        <p className='text-[40px] font-bold text-center leading-[120%]'>Find your perfect   property   with ease. Discover smart tools and expert support for every step of the journey.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-4 w-full gap-[30px]">
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c

 {findPerfectProperty.map ((item, index)=>{

     const Icon = item.icon

     return (
   <div  key={index}  className="card-body  w-[407px] h-[258px] p-6 rounded-[24px] border-[1px] border-base-200">  
       
<div className="card flex flex-col justify-start items-start gap-18">

                    <div className="icon flex-shrink-0">
                       <Icon/>
                    </div>

                   <div className="content text-left">
                    <h2 className='text-[24px] font-bold trackingt-[-1px] leading-[140%]'>{item.title}</h2>
                    <p className='text-base leading-[160%] tracking-[-0.5px] font-regular card-p mt-4 w-[344px]'>{item.description}</p>
                   </div>

                  </div>

      
            

    </div>
     )

 
              }) } 

</div>
   </div>
<<<<<<< HEAD
   </Container>

=======
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
   </>
    );
};

export default Findproperty;