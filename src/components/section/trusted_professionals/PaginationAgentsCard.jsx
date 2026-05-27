'use client'
import Container from '@/components/container/Container';
import { Pagination } from '@/components/pagination/Pagination';
import Title from '@/components/title/Title';
import { trustedProfileData } from '@/lib/demoData/trustedProfileData';
import React, { useMemo, useState } from 'react';
import AllAgentsCard from './AllAgentsCard';

const PaginationAgentsCard = () => {
     const [currentPage, setCurrentPage] = useState(1);
           const [sortBy, setSortBy] = useState('Default');
            const itemsPerPage = 16;
    
    
          const sortedData = useMemo(() => {
            let data = [...trustedProfileData];
    
            if (sortBy === 'Newest') {
    
               return data.sort((a, b) => b.id - a.id)
            } 
            
    else if (sortBy === 'badge') {
        const badgePriority = {
            "Certified Pro": 1,
            "Elite Agent": 2,
            "Top Performer": 3
        };

        return data.sort((a, b) => {
            const priorityA = badgePriority[a.badge?.trim()] || 99;
            const priorityB = badgePriority[b.badge?.trim()] || 99;
            return priorityA - priorityB;
        });
    }

    else if (sortBy === 'star') {
        return data.sort((a, b) => {
            return parseFloat(b.star) - parseFloat(a.star);
        });
    }

    return data;
}, [sortBy, trustedProfileData]);
    
    
            const lastItemIndex = currentPage * itemsPerPage;
            const firstItemIndex = lastItemIndex - itemsPerPage;
           
            const currentData = sortedData.slice(firstItemIndex, lastItemIndex);
            const totalPages = Math.ceil(sortedData.length / itemsPerPage);
    return (
      <Container className={"px-25"}>

          <div className='headline flex items-center justify-between mt-12.5'>
            <Title>Agents</Title>

            <div className="sorting flex items-center gap-2 border border-base-200 rounded-lg px-4 py-2 bg-white">
                    <span className="text-sm font-medium text-neutral">Sort By:</span>
                
                   <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
    <option value="Newest">Newest</option>
    <option value="badge">Badge Priority</option>
    <option value="star">Highest Rated</option>
</select>
                </div>

        </div>


<div className='card-container'>

    <div className="card-container grid grid-cols-4 gap-x-6 gap-y-7.5 w-full mt-7.5">

        <AllAgentsCard cardData={currentData}/>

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

export default PaginationAgentsCard;