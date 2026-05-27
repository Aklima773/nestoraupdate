'use client';
import Container from '@/components/container/Container';
import { Pagination } from '@/components/pagination/Pagination';
import Title from '@/components/title/Title';
import { findNeighboorData } from '@/lib/demoData/findNeighboorData';
import React, { useMemo, useState } from 'react';
import AllNeighborhoods from './AllNeighborhoods';


const PaginationNeighborhoods = () => {
       const [currentPage, setCurrentPage] = useState(1);
       const [sortBy, setSortBy] = useState('Default');
        const itemsPerPage = 16;


      const sortedData = useMemo(() => {
        let data = [...findNeighboorData];

        if (sortBy === 'Newest') {

           return data.sort((a, b) => b.id - a.id)
        } else if (sortBy === 'popular') {
            
           return data.sort((a, b) => {
            const aPop = a.views === 'popular' ? 1 : 0;
            const bPop = b.views === 'popular' ? 1 : 0;
            return bPop - aPop;
            });
        }
        
        return data;
    }, [sortBy]);


        const lastItemIndex = currentPage * itemsPerPage;
        const firstItemIndex = lastItemIndex - itemsPerPage;
       
        const currentData = sortedData.slice(firstItemIndex, lastItemIndex);
        const totalPages = Math.ceil(sortedData.length / itemsPerPage);
    return (
       
       <Container className={"px-25"}>

        <div className='headline flex items-center justify-between mt-12.5'>
            <Title>Neighborhoods</Title>

            <div className="sorting flex items-center gap-2 border border-base-200 rounded-lg px-4 py-2 bg-white">
                    <span className="text-sm font-medium text-neutral">Sort By:</span>
                
                    <select 
                        value={sortBy} 
                        onChange={(e) => {
                            setSortBy(e.target.value);
                            setCurrentPage(1); 
                        }}
                        className="text-sm font-bold text-accent outline-none bg-transparent cursor-pointer"
                    >
                        <option value="Default">Default</option>
                        <option value="Newest">Newest</option>
                        <option value="popular">Popular</option>
                    </select>
                </div>

        </div>

<div className='card-container'>

        <div className="card">

            <AllNeighborhoods cardData={currentData}/>
</div>

            <div className='pagination mt-25'>
                   <Pagination currentPage={currentPage} 
                                totalPages={totalPages} 
                                onPageChange={(page) => setCurrentPage(page)}/>
            
            </div>


</div>
        

       </Container>
    );
};

export default PaginationNeighborhoods;