import Title from '@/components/title/Title';
import React from 'react';
import AllNeighborhoods from './AllNeighborhoods';
import ProductCardOne from '../handipicked_card/ProductCardOne';
import AllAgentsCard from '../trusted_professionals/AllAgentsCard';
import { cardData } from '@/lib/demoData/cardData';
import { trustedProfileData } from '@/lib/demoData/trustedProfileData';

const AgentsSpecialize = () => {
    const cardData = trustedProfileData;
    return (
       <section className='container-section'>

        <div className='title mb-15'>
            <Title>Agents specializing <br/>
              in this area</Title>

        </div>

        <div className='card grid grid-cols-4'>
            <AllAgentsCard cardData={cardData} limit={4}/>

        </div>

       </section>
    );
};

export default AgentsSpecialize;