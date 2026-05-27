import React from 'react';
import Title from '../title/Title';
import Button from '../buttons/Button';
import ProductCardOne from '../section/handipicked_card/ProductCardOne';

const ActiveListing = () => {
    return (
        <div className='card-section'>

            <div className='headline flex items-end justify-between'>
                <Title text="text-4xl">Active Listings</Title>

                <Button>View all 30 Listings</Button>

            </div>

            <div className='active-card'>
                <ProductCardOne limit={3} className='flex items-center gap-7.5 mt-7.5'></ProductCardOne>
            </div>
            
        </div>
    );
};

export default ActiveListing;