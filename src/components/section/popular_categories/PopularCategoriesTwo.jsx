import Button from '@/components/buttons/Button';
import React from 'react';
import Title from '@/components/title/Title';
import Container from '@/components/container/Container';
import PopularCategoryCard2 from './PopularCategoryCard2';

const PopularCategoriesTwo = () => {

    return (
      <>
      <section className="popular-categories">
<Container className={"px-25"}>
        <div className="populat-categories-title-button flex justify-between items-end">
            <div className="title">
               <Title>Popular<br/>Categories</Title>
            </div>
            <div className="all-categories-button">
                <Button textSize="text-lg" bgColor='bg-base-200' textColor='text-primary' arrowColor='text-primary' className="text-primary">See all Categories</Button>
            </div>
        </div>


<div className="card-container">
    <PopularCategoryCard2/>
</div>
       
</Container>
      </section>
      
      </>
    );
};

export default PopularCategoriesTwo;               