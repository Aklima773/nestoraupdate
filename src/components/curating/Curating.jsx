import React from 'react';
import Title from '../title/Title';
import Container from '../container/Container';
import curating1 from '../../../public/assets/about/curating1.jpg'
import curating2 from '../../../public/assets/about/curating2.jpg'
import curating3 from '../../../public/assets/about/curating3.jpg'
import curating4 from '../../../public/assets/about/curating4.jpg'
import ContainerTwo from '../container/ContainerTwo';
import Containerleft from '../container/Containerleft';
import Image from 'next/image';
import Sun from '../../../public/assets/icons/collaboration/Sun';
import Containermiddle from '../container/Containermiddle';



const Curating = () => {
   
    return (
        <>
<section className='Curating'>

<Container className='px-25'>
        <div className='headline flex flex-col items-center gap-6  mb-15 '>

        <Title className={'text-6xl'}>Curating Exceptional Living</Title>
        <p className='text-lg font-medium leading-[160%] tracking-[0px] text-center text-base-300 maxwidth'>At Nestora, we believe real estate is more than just transactions. It’s about finding a space that reflects who you are. Since 2019, we’ve been bridging the gap between dream homes and reality.</p>

    </div>

    <div className='gellary'>




 <div className="grid grid-cols-3 gap-7.5 containerHeight">

    
   
<div className={"flex flex-col gap-8.5"}>

          <div className="relative heightleft rounded-3xl overflow-hidden">
           <Image src={curating2} fill alt='curating1' className="object-cover" />
          </div>
    
   

    <div className="relative height34 rounded-3xl overflow-hidden">
      <Image src={curating1} alt='curating2' fill className="object-cover" />
    </div>
</div>
  


  




<div className={"flex flex-col gap-6"}>
    <div className="bg-gray-100 rounded-3xl p-8">
      <div className=""><Sun/></div>

      <h3 className="text48 text-accent font-bold mt-12.5 mb-3">
        Establishing a legacy of trust since 2019.
      </h3>

      <p className="text-base text-base-300 leading-[160%] tracking-[0px] mb-13">
    Our story begins with a simple yet profound realization: managing staff schedules shouldn't be a headache. Founded by a team of passionate professionals. Since 2019, we’ve been bridging the gap between dream homes and reality.
      </p>
    </div>

  
    <div className="relative h-full rounded-3xl overflow-hidden">
      <Image src={curating3} alt='curating3' fill className="object-cover" />
    </div>
</div>



  <div className="flex flex-col gap-6">

    <div className="rounded-3xl w-full h-full overflow-hidden">
      <Image src={curating4} alt='curating4' className="h-full object-cover" />
    </div>

  
    <div className="bg-accent text-white rounded-3xl p-7.5 flex flex-col justify-between ">
      <p className="text22 text-base-200 leading-[100%] tracking-[-2%] font-bold">
        “Real estate is not about property; it is about people. We bridge the gap between architectural beauty and the warmth of home”
      </p>

      <div className="mt-13">
        <p className=" text-base text-base-200 font-bold leading-[160%] tracking-[0px]">Sarah Jenkins</p>
        <span className="text-sm text-gray-100 font-medium leading-[140%] tracking-[0px]">CEO</span>
      </div>
    </div>

  </div>

</div>




    </div>
</Container>

</section>
           </>  
    );
};

export default Curating;