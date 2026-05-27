import React from 'react';

const DropArrow = ({width=16,height=9,fill="currentColor", className=""}) => {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox="0 0 16 9" fill="none" className={className}>
<path d="M15 1L8 8L1 1" stroke={fill} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
</svg>
    );
};

export default DropArrow;