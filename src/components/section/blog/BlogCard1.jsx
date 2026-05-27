'use client'
import Container from '@/components/container/Container';
import React, { useState } from 'react';
import BlogCard from './BlogCard';

import { blogData } from '@/lib/demoData/blogData';
import { Pagination } from '@/components/pagination/Pagination';

const BlogCard1 = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 12;

  
    const lastItemIndex = currentPage * itemsPerPage;
    const firstItemIndex = lastItemIndex - itemsPerPage;
   
    const currentBlogs = blogData.slice(firstItemIndex, lastItemIndex);
    const totalPages = Math.ceil(blogData.length / itemsPerPage);
    return (
        <div className='blog-card'>
            <Container className={"px-25"}>


          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-x-6 gap-y-15">
           
                
       
                   <BlogCard blogs={currentBlogs}/>
                </div>

<div className='pagination mt-[50px]'>
       <Pagination currentPage={currentPage} 
                    totalPages={totalPages} 
                    onPageChange={(page) => setCurrentPage(page)}/>

</div>
             
            </Container>
            
        </div>
    );
};

export default BlogCard1;