import React from 'react';

const Sun = ({width=56, height=56, className=''}) => {
    return (
<svg xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox="0 0 56 56" fill="none" className={className}>
<path d="M28 9.33464V4.66797M28 46.668V51.3346M14.9665 14.9678L11.6666 11.668M41.3654 41.3667L44.6652 44.6665M9.33329 28.0013H4.66663M46.6666 28.0013H51.3333M41.3665 14.9678L44.6663 11.668M14.9676 41.3667L11.6678 44.6665M28 39.668C21.5566 39.668 16.3333 34.4446 16.3333 28.0013C16.3333 21.558 21.5566 16.3346 28 16.3346C34.4433 16.3346 39.6666 21.558 39.6666 28.0013C39.6666 34.4446 34.4433 39.668 28 39.668Z" stroke="#0066FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
</svg>
    );
};

export default Sun;