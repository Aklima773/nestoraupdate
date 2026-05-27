import React from 'react';

const WearningIcon = ({width=20,height=20, className=""}) => {
    return (
      <>
      <svg xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox="0 0 20 20" fill="none" className={className}>
<path d="M10 13.5498V9.5498M10 1C5.02944 1 1 5.02944 1 10C1 14.9706 5.02944 19 10 19C14.9706 19 19 14.9706 19 10C19 5.02944 14.9706 1 10 1ZM10.0498 6.5498V6.4498L9.9502 6.4502V6.5498H10.0498Z" stroke="#0066FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
</svg>
      </>
    );
};

export default WearningIcon;