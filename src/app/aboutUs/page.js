 

import Counting from '@/components/counting/Counting';
import BannerFour from '@/components/heroes/BannerFour';
import Philosophy from '@/components/philosophy/Philosophy';
import CTA from '@/components/section/cta/CTA';
import MindsBehind from '@/components/section/mindsbehind/MindsBehind';
import TestimonialsTwo from '@/components/section/testimonials/TestimonialsTwo';
import React, { Suspense } from 'react';
import Curating from '@/components/curating/Curating';
import Collaborating from '@/components/section/collaborating/Collaborating';
import SubNav from '@/components/navbar/SubNav';


const AboutUs= () => {
    return (
    <>
    <section className='space-y-25'>
      <Suspense fallback={<div className="py-5 mt-24">Loading...</div>}>
        <SubNav/>
      </Suspense>
          <Curating/>

          <Counting></Counting>
          <Philosophy></Philosophy>
          <MindsBehind></MindsBehind>
          <Collaborating></Collaborating>
          <TestimonialsTwo className={'pl-25'}/>
       
  
      

       
    
  <CTA margineTop='mt-55'/>

       
        
    </section>
   
    
    </>
    );
};

export default AboutUs;