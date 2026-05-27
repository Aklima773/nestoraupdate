
import BannerFour from '@/components/heroes/BannerFour';
import BlogCard3 from '@/components/section/blog/BlogCard3';
import SubscribeOne from '@/components/subscribe/SubscribeOne';
import React from 'react';

const Blog3= () => {
    return (
    <>
    <section className='space-y-12.5'>
        <BannerFour/>
      
    <BlogCard3/>

    <SubscribeOne/>
        
    </section>
   
    
    </>
    );
};

export default Blog3;