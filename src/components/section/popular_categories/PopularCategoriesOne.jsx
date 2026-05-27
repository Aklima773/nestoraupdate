import Button from '@/components/buttons/Button';
import React from 'react';
import Title from '@/components/title/Title';
import PopularCategoryCard1 from './PopularCategoryCard1';
<<<<<<< HEAD
import Container from '@/components/container/Container';
=======
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c

const PopularCategoriesOne = () => {

    return (
      <>
<<<<<<< HEAD
      <section className="popular-categories">
<Container className={"px-25"}>
            <div className="populat-categories-title-button flex justify-between items-end">
=======
      <section className="popular-categories w-[1720px] mx-auto">
        <div className="populat-categories-title-button flex justify-between items-end">
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
            <div className="title">
               <Title>Popular<br/>Categories</Title>
            </div>
            <div className="all-categories-button">
<<<<<<< HEAD
                <Button textSize="text-lg">See all Categories</Button>
=======
                <Button className='text-lg'>See all Categories</Button>
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
            </div>
        </div>


<div className="card-container">
    <PopularCategoryCard1/>
</div>
       
<<<<<<< HEAD
</Container>
=======
>>>>>>> 1c5e57fd7f7782661d995ea719e9b810b8e2b35c
      </section>
      
      </>
    );
};

export default PopularCategoriesOne;               