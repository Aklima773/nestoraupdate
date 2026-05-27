

import CTA from '@/components/section/cta/CTA';

import React from 'react';

import ContactMap from '@/components/section/map/ContactMap';
import GetinTouch from '@/components/section/getintouch/GetinTouch';
import Faq from '@/components/FAQ.jsx/Faq';



const Contact= () => {
    return (
    <>
    <section className='space-y-25'>
       
       <ContactMap></ContactMap>
       <GetinTouch></GetinTouch>
      <Faq></Faq>
       
    
     <CTA margineTop='mt-55'/>

       
        
    </section>
   
    
    </>
    );
};

export default Contact;