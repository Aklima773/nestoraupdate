import React from 'react';

const TitleCenter = ({className,children}) => {
    return (
      <>
       <h2 className={`text-6xl font-bold leading-[120%] tracking-[-2%] text-accent text-center ${className}`}>{children}</h2>
      </>
    );
};

export default TitleCenter;