import React from 'react';
import { MoveLeft, MoveRight } from 'lucide-react';

export const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const handlePrev = () => { if (currentPage > 1) onPageChange(currentPage - 1); };
  const handleNext = () => { if (currentPage < totalPages) onPageChange(currentPage + 1); };

  return (
    <div className="flex items-center justify-center gap-3 mt-12">
      
      <button 
        onClick={handlePrev}
        disabled={currentPage === 1}
        className="w-12 h-12 flex items-center justify-center rounded-full border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <MoveLeft size={20} />
      </button>

   
      {Array.from({ length: Math.min(totalPages, 3) }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-12 h-12 flex items-center justify-center rounded-full text-lg font-semibold transition-colors ${
            currentPage === page
              ? 'bg-[#006BFF] text-white'
              : 'border border-gray-200 text-[#001D3D] hover:bg-gray-50'
          }`}
        >
          {page}
        </button>
      ))}

     
      {totalPages > 4 && (
        <div className="flex gap-1 px-2">
            <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>
            <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>
            <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>
        </div>
      )}

    
      {totalPages > 3 && (
        <button 
          onClick={() => onPageChange(totalPages)}
          className={`w-12 h-12 flex items-center justify-center rounded-full border border-gray-200 font-semibold ${currentPage === totalPages ? 'bg-[#006BFF] text-white' : 'text-[#001D3D]'}`}
        >
          {totalPages}
        </button>
      )}

    
      <button 
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className="w-12 h-12 flex items-center justify-center rounded-full border border-gray-200 text-[#006BFF] hover:bg-gray-50 disabled:opacity-50"
      >
        <MoveRight size={20} />
      </button>
    </div>
  );
};