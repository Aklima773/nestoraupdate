import React from 'react';

const Containermiddle = ({children,className}) => {
    return (
        <div className={`max-w-[699px] ${className || ""} `}>
            {children}
        </div>
    );
};

export default Containermiddle;