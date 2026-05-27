import React, { useEffect, useMemo, useState } from 'react';
import ProductCardOne from './ProductCardOne';
import { Pagination } from '@/components/pagination/Pagination';
import { cardData } from '@/lib/demoData/cardData';

const PaginationProductCard = ({className='',sortBy}) => {
     const [currentPage, setCurrentPage] = useState(1);
     const itemsPerPage = 6;

     useEffect(() => {
    setCurrentPage(1);
  }, [sortBy]);

      const sortedData = useMemo(() => {
        let data = [...cardData];


        if(sortBy === 'Default'){
            return data;
        }
   else if (sortBy === 'Best Match') {
    return data.filter(item => item.badge === 'Best Match'); 
  } else if (sortBy === 'Newest') {
    return data.filter(item => item.badge === 'Newest');
  }
        
        return data;
    }, [sortBy]);


        const lastItemIndex = currentPage * itemsPerPage;
        const firstItemIndex = lastItemIndex - itemsPerPage;
       
        const currentData = sortedData.slice(firstItemIndex, lastItemIndex);
        const totalPages = Math.ceil(sortedData.length / itemsPerPage);


    return (
     <>
  
   

        <ProductCardOne cardData={currentData} className={className}/>



       <div className='pagination mt-25'>
                       <Pagination currentPage={currentPage} 
                                    totalPages={totalPages} 
                                    onPageChange={(page) => setCurrentPage(page)}/>
                
                </div>


  
     
     
     
     </>
    );
};

export default PaginationProductCard;