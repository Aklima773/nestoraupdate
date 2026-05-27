import React from 'react';
import Title from '../title/Title';
import ProductCardOne from '../section/handipicked_card/ProductCardOne';
import SalesInfo from './SalesInfo';

const RecentSales = ({agent}) => {
    return (
        <div className='sales-container'>

            <Title text='text-4xl'>Recent Sales</Title>

            <div className='card-container flex items-center gap-7.5'>

                <div className='left-sdie widthmax'>

                    <SalesInfo agent={agent}/>


                </div>
                <div className='right-side'>

                    <ProductCardOne limit={2} className='flex items-center gap-7.5'/>

                </div>

            </div>
            
        </div>
    );
};

export default RecentSales;