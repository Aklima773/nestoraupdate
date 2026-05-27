import Container from "@/components/container/Container";
import FaqDetailsAgent from "@/components/FAQ.jsx/FaqDetailsAgent";
import CTaNeighborhood from "@/components/section/cta/CTaNeighborhood";
import AbouttheNeighnor from "@/components/section/findbyneighborhoods/AbouttheNeighnor";
import AgentsSpecialize from "@/components/section/findbyneighborhoods/AgentsSpecialize";
import DetailsBanner from "@/components/section/findbyneighborhoods/DetailsBanner";
import FeaturedProperty from "@/components/section/findbyneighborhoods/FeaturedProperty";
import LocationMap from "@/components/section/findbyneighborhoods/LocationMap";
import MarketInsights from "@/components/section/findbyneighborhoods/MarketInsights";
import RiskSummary from "@/components/section/findbyneighborhoods/RiskSummary";
import { findNeighboorData } from "@/lib/demoData/findNeighboorData";




export default async function Neighborhoods({ params }) {
    const resolvedParams = await params;
    const { slug } = resolvedParams;

    const location = findNeighboorData.find((item) => item.slug === slug || item.id?.toString() === slug
    );

    if (!location) {
        return <div>Location not found</div>;
    }



    return (
        <section className=''>

            <Container className={"px-25 mt-12.5 space-y-25"}>

             <DetailsBanner location={location}/>
             <LocationMap location={location}/>
             <AbouttheNeighnor/>
             <FeaturedProperty/>
        <MarketInsights/>
        <RiskSummary/>
        <AgentsSpecialize/>
        <FaqDetailsAgent/>
        <CTaNeighborhood/>
     
            
           
       </Container>
       
  
    </section>
    );
}