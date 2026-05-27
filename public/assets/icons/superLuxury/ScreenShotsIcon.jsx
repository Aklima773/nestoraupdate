import React from 'react';

const ScreenShotsIcon = ({
  width = 45,
  height = 45    ,
  color = "text-primary",
  
}) => {
    return (
      <>
      <svg xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox="0 0 31 31" fill="none" className={color}>
<path d="M22.2473 30.8255V24.9844H16.4062V22.2473H22.2473V16.4062H24.9844V22.2473H30.8255V24.9844H24.9844V30.8255H22.2473ZM0 24.9844V16.4062H2.73703V22.2473H8.57813V24.9844H0ZM0 8.57813V0H8.57813V2.73703H2.73703V8.57813H0ZM22.2473 8.57813V2.73703H16.4062V0H24.9844V8.57813H22.2473Z" fill="currentColor"/>
</svg>
      
      </>
    );
};

export default ScreenShotsIcon;