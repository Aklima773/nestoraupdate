import React from 'react';

<<<<<<< HEAD
const DownArrow = ({width=10,height=6,className="",fill='currentColor'}) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox="0 0 10 6" fill="none" className={className}>
        <path d="M9 1L5 5L1 1" stroke={fill} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
=======
const DownArrow = () => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="10" height="6" viewBox="0 0 10 6" fill="none">
        <path d="M9 1L5 5L1 1" stroke="#08203C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
        </svg>
    );
};

export default DownArrow;