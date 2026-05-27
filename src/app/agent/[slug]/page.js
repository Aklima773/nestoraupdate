import ContactForm from "@/components/form/Contactform";
import Container from "@/components/container/Container";
import { trustedProfileData } from "@/lib/demoData/trustedProfileData";
import ContactInfo from "@/components/agent/ContactInfo";
import AgentHeader from "@/components/agent/AgentHeader";
import FaqAgent from "@/components/FAQ.jsx/FaqAgent";
import AboutAgent from "@/components/agent/AboutAgent";
import ServiceAreaMap from "@/components/agent/ServiceAreaMap";
import ActiveListing from "@/components/agent/ActiveListing";
import RecentSales from "@/components/agent/RecentSales";
import Reviews from "@/components/agent/Reviews";





export default async function AgentDetails({ params }) {
    const resolvedParams = await params;
    const { slug } = resolvedParams;

    const agent = trustedProfileData.find((item) => item.slug === slug || trustedProfileData.indexOf(item).toString() === slug);

    if (!agent) {
        return <div>Blog post not found</div>;
    }



    return (
        <section className='space-y-25'>

            <Container className={"px-25 mt-12.5"}>

                <div className="flex items-start justify-between gap-7.5">

            <div className="left-side flex  flex-col gap-17.5 flex-1 min-w-0">
                <AgentHeader agent={agent}/>
                <AboutAgent agent={agent}/>
                <ServiceAreaMap agent={agent}/>
                <ActiveListing ></ActiveListing>
                   <RecentSales agent={agent}/>
                   <Reviews reviews={agent.reviews}/>
               
                <FaqAgent></FaqAgent>

            </div>


            <div className="right-side">

                <div className="contact-info">
                    <ContactInfo agent={agent}/>

                </div>
                  <div className="contact-form">

                    <ContactForm/>
                    
                </div>

            </div>


       </div>
       </Container>
       
  
    </section>
    );
}