'use client'
import React from 'react';
import { BsGrid3X3Gap } from 'react-icons/bs';
import { FiList } from 'react-icons/fi';
import { MdKeyboardArrowDown } from 'react-icons/md';

const ListingSubHeader = ({ viewMode, setViewMode, sortBy, setSortBy }) => {
  return (
    <div className="flex items-center justify-between py-4">

      {/* Left: Count */}
      <p className="text-sm text-[#1A1A1A] leading-[140%]">
        Over <strong>1,000 Listings</strong> found in{' '}
        <strong>Long Island, New York</strong>
      </p>

      {/* Right: View toggle + Sort */}
      <div className="flex items-center gap-4">

        {/* Grid / List Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-1.5 rounded transition-colors ${
              viewMode === 'grid'
                ? 'text-primary'
                : 'text-[#9CA3AF] hover:text-primary'
            }`}
          >
            <BsGrid3X3Gap size={18} />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-1.5 rounded transition-colors ${
              viewMode === 'list'
                ? 'text-primary'
                : 'text-[#9CA3AF] hover:text-primary'
            }`}
          >
            <FiList size={18} />
          </button>
        </div>

        {/* Sort Dropdown */}
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="appearance-none text-sm font-medium text-[#1A1A1A] 
                       bg-white border border-[#E8ECF9] rounded-[8px] 
                       py-2 pl-3 pr-8 cursor-pointer focus:outline-none"
          >
            <option>Best Match</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Newest First</option>
          </select>
          <MdKeyboardArrowDown
            size={18}
            className="absolute right-2 top-1/2 -translate-y-1/2 
                       text-[#6B7280] pointer-events-none"
          />
        </div>

      </div>
    </div>
  );
};

export default ListingSubHeader;