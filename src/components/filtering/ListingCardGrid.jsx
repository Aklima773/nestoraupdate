'use client'
import React from 'react';
import { listingCardData } from '@/lib/demoData/listingCardData';
import ListingCard from './ListingCard';

const ListingCardGrid = ({ viewMode }) => {
  return (
    <div
      className={`
        grid gap-5
        ${viewMode === 'grid'
          ? 'grid-cols-2'
          : 'grid-cols-1'
        }
      `}
    >
      {listingCardData.map((card, index) => (
        <ListingCard key={index} data={card} viewMode={viewMode} />
      ))}
    </div>
  );
};

export default ListingCardGrid;