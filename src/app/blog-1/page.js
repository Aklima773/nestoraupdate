
import BannerFour from '@/components/heroes/BannerFour';
import BlogCard1 from '@/components/section/blog/BlogCard1';

import CTA from '@/components/section/cta/CTA';
import React from 'react';

const Blog1= () => {
    return (
    <>
    <section className='space-y-12.5'>
        <BannerFour/>
      
    <BlogCard1/>
         <CTA/>
    </section>
   
    
    </>
    );
};

export default Blog1;