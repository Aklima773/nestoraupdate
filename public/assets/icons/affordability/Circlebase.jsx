import React from 'react';

const Circlebase = ({width=320,height=320,className=""}) => {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox="0 0 320 320" fill="none" className={className}>
<path d="M320 160C320 248.366 248.366 320 160 320C71.6344 320 0 248.366 0 160C0 71.6344 71.6344 0 160 0C248.366 0 320 71.6344 320 160ZM32 160C32 230.692 89.3076 288 160 288C230.692 288 288 230.692 288 160C288 89.3076 230.692 32 160 32C89.3076 32 32 89.3076 32 160Z" fill={"#E6F0FF"}/>
</svg>
    );
};

export default Circlebase;