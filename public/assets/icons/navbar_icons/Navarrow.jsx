import React from 'react';

const Navarrow = ({width=6,height=10,fill="currentColor", className=''}) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox="0 0 6 10" fill="none" className={className}>
<path d="M1 1L5 5L1 9" stroke={fill} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
</svg>
    );
};

export default Navarrow;