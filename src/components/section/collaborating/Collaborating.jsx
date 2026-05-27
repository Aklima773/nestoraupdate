import Container from "@/components/container/Container";
import CollaboratingCard from "./CollaboratingCard";
import Title from "@/components/title/Title";


const Collaborating =()=>{

       return(
       <section className=''>

        <Container className={"px-25"}>

            <div className='content-container flex flex-col gap-4 items-center'>

                <Title className={'text-accent'}>Collaborating with the Industry's Best</Title>
          <p className='maxwidthp text-lg font-medium leading-[160%] tracking-[0px] text-center text-neutral'>United by a passion for architecture and a commitment to service, our team brings decades of experience to every transaction.</p>
            </div>

            <CollaboratingCard></CollaboratingCard>

        </Container>


       </section>
    )
};

export default Collaborating;