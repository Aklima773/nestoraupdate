import Button from '@/components/buttons/Button';
import React from 'react';
// Added 
import Title from '@/components/title/Title';
import { blogData} from '@/lib/demoData/blogData';

import BlogCard from './BlogCard';
import Container from '@/components/container/Container';
import Link from 'next/link';

const Blog = () => {

    const displayedBlogs = blogData.slice(0, 3);

    return (
        <section className='blog py-20'>
         <Container className={"px-25"}>
               <div className="blog-container">
            
                <div className="flex justify-between items-end mb-[60px]">
                    <div className="title">
                        <Title>Real Estate <br /> Tips, Trends & Guides</Title>
                    </div>

                    <div className="all-categories-button ">
                        <Link href={'/blog-1'} >
                        <Button textSize="text-lg">Explore More Articles</Button>
                        </Link>
                    </div>
                </div>
     
              
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                   <BlogCard blogs={displayedBlogs}/>
                </div>
            </div>
         </Container>
        </section>
    );
};

export default Blog;