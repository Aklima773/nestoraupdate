
import BannerFour from '@/components/heroes/BannerFour';
import BlogCard2 from '@/components/section/blog/BlogCard2';
import Subscribe from '@/components/subscribe/SubscribeOne';
import React from 'react';

const Blog2= () => {
    return (
    <>
    <section className='space-y-12.5'>
        <BannerFour/>
      
    <BlogCard2/>

    <Subscribe/>
        
    </section>
   
    
    </>
    );
};

export default Blog2;