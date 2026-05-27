'use client';
import Container from '@/components/container/Container';
import React, { useState } from 'react';
import BlogCard from './BlogCard';

import { blogData } from '@/lib/demoData/blogData';
import { Pagination } from '@/components/pagination/Pagination';
import FilterSidebar from '@/components/filtering/FilterSidebar';

const BlogCard3 = () => {
        const [currentPage, setCurrentPage] = useState(1);
        const itemsPerPage = 12;
    
      
        const lastItemIndex = currentPage * itemsPerPage;
        const firstItemIndex = lastItemIndex - itemsPerPage;
       
        const currentBlogs = blogData.slice(firstItemIndex, lastItemIndex);
        const totalPages = Math.ceil(blogData.length / itemsPerPage);  
    return (
     <>
         <div className='blog-card'>
            <Container className={"px-25"}>

<div className="w-full card-container flex items-start gap-7.5">
    <div className="left-side">
    <FilterSidebar/>
</div>

<div className="right-side">
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-x-6 gap-y-15">
           
                
       
                   <BlogCard blogs={currentBlogs}/>
                </div>

<div className='pagination mt-169'>
       <Pagination currentPage={currentPage} 
                    totalPages={totalPages} 
                    onPageChange={(page) => setCurrentPage(page)}/>

</div>
         
    </div>
    </div>    
            </Container>
            
        </div>
     </>
    );
};

export default BlogCard3;