import React from 'react';

const Containerleft = ({children,className}) => {
    return (
        <div className={`max-w-[408px] max-h-[825px] ${className || ""} `}>
            {children}
        </div>
    );
};

export default Containerleft;