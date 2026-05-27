import Title from '@/components/title/Title';
import React from 'react';
import ProductCardOne from '../handipicked_card/ProductCardOne';

const FeaturedProperty = () => {
    return (
       <section>

        <div className='card-container'>
            <div className='title'>
                <Title>Featured Properties <br/>
in Brooklyn Heights</Title>

            </div>

            <div className='card' >
                <ProductCardOne className='grid grid-cols-4 mt-15 gap-x-7.5 gap-y-8.5'/>
            </div>
        </div>

       </section>
    );
};

export default FeaturedProperty;