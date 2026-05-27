import React from 'react';

const ContainerTwo = ({children,className}) => {
    return (
        <div className={`max-h-[825px] ${className || ""} `}>
            {children}
        </div>
    );
};

export default ContainerTwo;