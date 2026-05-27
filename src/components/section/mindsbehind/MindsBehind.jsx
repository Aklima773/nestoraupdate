import Container from '@/components/container/Container';
import Title from '@/components/title/Title';
import react from 'react';
import MindsBehindCard from './MindBehindsCard';

const MindsBehind =()=>{

    return(
       <section className=''>

        <Container className={"px-25"}>

            <div className='content-container flex flex-col gap-4 items-center'>

                <Title className={'text-accent'}>The Minds Behind Nestora</Title>
          <p className='maxwidthp text-lg font-medium leading-[160%] tracking-[0px] text-center text-neutral'>United by a passion for architecture and a commitment to service, our team brings decades of experience to every transaction.</p>
            </div>

            <MindsBehindCard></MindsBehindCard>

        </Container>


       </section>
    )
};

export default MindsBehind;