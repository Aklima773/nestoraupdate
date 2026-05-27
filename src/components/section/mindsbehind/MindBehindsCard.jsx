import { teamDarta } from '@/lib/demoData/teamData';
import Image from 'next/image';


const MindsBehindCard =()=>{

    return(
   <section className='card-container'>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-15">
      {teamDarta.map((member, index) => (
        <div
          key={index}
          className="relative h-[400px] group rounded-3xl overflow-hidden cursor-pointer border border-transparent hover:border-[5px] hover:border-neutral transition-all duration-300"
        >

        <Image
            src={member.img}
            alt={member.name}
            className="w-full h-full object-cover grayscale  group-hover:grayscale-0 scale-100 group-hover:scale-105 transition duration-500"
          />

     
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

       
          <div className="absolute bottom-0 left-6 text-white mb-5">
            <h3 className="text-lg font-medium tracking-[-0.5px] leading-[140%]">{member.name}</h3>
            <p className="text-sm font-regular text-base-100 leading-[150%] tracking-[0%]">{member.role}</p>
          </div>
        </div>
         
      ))}
    </div>
   </section>
    )
};

export default MindsBehindCard;
