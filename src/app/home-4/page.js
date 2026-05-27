import BannerThree from "@/components/heroes/BannerThree";
import YourAffordability from "@/components/section/affordability/YourAffordability";
import FindbyNeighborhoodsTwo from "@/components/section/findbyneighborhoods/FindbyNeighborhoodsTwo";
import ProductCard from "@/components/section/handipicked_card/ProductCard";
import PopularCategoriesTwo from "@/components/section/popular_categories/PopularCategoriesTwo";
import RealEstateTips from "@/components/section/blog/Blog";
import SuperluxuryTwo from "@/components/section/super_luxury/SuperluxuryTwo";
import TestimonialsTwo from "@/components/section/testimonials/TestimonialsTwo";
import TopCTA from "@/components/section/topcta/TopCTA";
import TrustedProfessionals from "@/components/section/trusted_professionals/TrustedProfessionals";
import WhyChoose from "@/components/section/whyChooseUs/WhyChoose";





export default function Home4() {
  return (
 <>
<div className="space-y-[100px]">


<BannerThree></BannerThree>
<PopularCategoriesTwo></PopularCategoriesTwo>
<SuperluxuryTwo></SuperluxuryTwo>
<WhyChoose></WhyChoose>
<FindbyNeighborhoodsTwo></FindbyNeighborhoodsTwo>
<ProductCard></ProductCard>
<TopCTA></TopCTA>
<YourAffordability></YourAffordability>
<TrustedProfessionals></TrustedProfessionals>
<TestimonialsTwo></TestimonialsTwo>
<RealEstateTips></RealEstateTips>

</div>
 </>
  );
}
