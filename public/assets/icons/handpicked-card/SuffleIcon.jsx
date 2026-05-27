import React from 'react';

const SuffleIcon = ({width=17,
    height=15,
    color="text-#4B5563",
    className
}) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox="0 0 17 15" fill="none" className={color}>
<path d="M13.25 14.0833L15.75 11.5833M15.75 11.5833L13.25 9.08333M15.75 11.5833H12.4167C10.1155 11.5833 8.25 9.71785 8.25 7.41667C8.25 5.11548 6.38452 3.25 4.08333 3.25H0.75M13.25 0.75L15.75 3.25M15.75 3.25L13.25 5.75M15.75 3.25L12.4167 3.25C11.4787 3.25 10.6131 3.55995 9.91667 4.08303M0.75 11.5833H4.08333C5.02134 11.5833 5.88695 11.2731 6.58333 10.75" stroke="#4B5563" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
</svg>
    );
};

export default SuffleIcon;