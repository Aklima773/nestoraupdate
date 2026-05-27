import BannerOne from "@/components/heroes/BannerOne";
import Drivenbyresults from "@/components/section/drivenbyresults/Drivenbyresults";
import Findproperty from "@/components/section/find_your_perfect_propert/Findproperty";
import FindbyNeighborhoods from "@/components/section/findbyneighborhoods/FindbyNeighborhoods";
import ProductCard from "@/components/section/handipicked_card/ProductCard";
import PopularCategoriesOne from "@/components/section/popular_categories/PopularCategoriesOne";
import RealEstateTips from "@/components/section/blog/Blog";
import Superluxury from "@/components/section/super_luxury/Superluxury";
import Testimonials from "@/components/section/testimonials/Testimonials";
import TrustedProfessionals from "@/components/section/trusted_professionals/TrustedProfessionals";




export default function Home1() {
  return (
 <>
<div className="space-y-[100px]">

<BannerOne></BannerOne>
<PopularCategoriesOne></PopularCategoriesOne>
<Findproperty></Findproperty>
<Superluxury></Superluxury>
<ProductCard></ProductCard>
<FindbyNeighborhoods></FindbyNeighborhoods>
<TrustedProfessionals></TrustedProfessionals>
<Drivenbyresults></Drivenbyresults>
<Testimonials></Testimonials>
<RealEstateTips></RealEstateTips>

</div>
 </>
  );
}
