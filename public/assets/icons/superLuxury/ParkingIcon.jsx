import React from 'react';

const ParkingIcon = ({
  width = 36,
  height = 45,
  color = "text-primary",
  className = ""
}) => {
    return (
   <>
   <svg xmlns="http://www.w3.org/2000/svg" width={width} height={height} viewBox="0 0 36 45" fill="none" className={color}>
<path d="M24 29.6255H28V32.6255C28 33.1775 27.552 33.6255 27 33.6255H25C24.448 33.6255 24 33.1775 24 32.6255V29.6255Z" stroke="currentColor" strokeWidth="2"/>
<path d="M2 29.6255H6V32.6255C6 33.1775 5.552 33.6255 5 33.6255H3C2.448 33.6255 2 33.1775 2 32.6255V29.6255Z" stroke="currentColor" strokeWidth="2"/>
<path d="M6 19.6255H24C26.209 19.6255 28 21.4165 28 23.6255V28.6255C28 29.1775 27.552 29.6255 27 29.6255H3C2.448 29.6255 2 29.1775 2 28.6255V23.6255C2 21.4165 3.791 19.6255 6 19.6255Z" stroke="currentColor" strokeWidth="2"/>
<path d="M24 23.6255C24.552 23.6255 25 24.0735 25 24.6255C25 25.1775 24.552 25.6255 24 25.6255C23.448 25.6255 23 25.1775 23 24.6255C23 24.0735 23.448 23.6255 24 23.6255Z" fill="currentColor"/>
<path d="M6 23.6255C6.552 23.6255 7 24.0735 7 24.6255C7 25.1775 6.552 25.6255 6 25.6255C5.448 25.6255 5 25.1775 5 24.6255C5 24.0735 5.448 23.6255 6 23.6255Z" fill="currentColor"/>
<path d="M7.693 11.6255H22.307C22.724 11.6255 23.097 11.8845 23.243 12.2745L26 19.6255H4L6.757 12.2745C6.903 11.8845 7.276 11.6255 7.693 11.6255Z" stroke="currentColor" strokeWidth="2"/>
<path d="M1 16.6255H4V18.6255H1V16.6255Z" fill="currentColor"/>
<path d="M26 16.6255H29V18.6255H26V16.6255Z" fill="currentColor"/>
<path d="M9 24.6255H21" stroke="currentColor" strokeWidth="2"/>
</svg>
   </>
    );
};

export default ParkingIcon;