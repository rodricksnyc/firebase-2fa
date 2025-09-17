import Header from "@/components/layout/header/Header";
import HomeThreeBanner from "@/components/layout/banner/HomeThreeBanner";
import TextBrief from "@/components/containers/home-three/TextBrief";
import TextSliderGenerator from "@/components/containers/home-three/TextSliderGenerator";
import AiRevolution from "@/components/containers/home-three/AiRevolution";
import Empower from "@/components/containers/home-three/Empower";
import ParallaxBg from "@/components/containers/home-three/ParallaxBg";
import GamingThree from "@/components/containers/home-three/GamingThree";
import Sponsor from "@/components/containers/home-three/Sponsor";
// import Review from "@/components/containers/home-two/Review";
import PricingPlanTwo from "@/components/containers/home-three/PricingPlanTwo";
import ShowCaseThree from "@/components/containers/home-three/ShowCaseThree";
import FooterTwo from "@/components/layout/footer/FooterTwo";
import InitCustomCursor from "@/components/layout/InitCustomCursor";
import ScrollProgressButton from "@/components/layout/ScrollProgressButton";
import Animations from "@/components/layout/Animations";
// import HomeSevenBanner from "@/components/layout/banner/HomeSevenBanner";
import ProductFilter from "@/components/containers/home-four/product-filter/ProductFilter";
import TextSliderSeven from "@/components/containers/home-seven/TextSliderSeven";
import FooterFour from "@/components/layout/footer/FooterFour";


const page = () => {

  return (
    <div className="my-app">
      <Header />
      <main>

      <HomeThreeBanner />
      <ProductFilter />
      {/*<TextSliderSeven />*/}
      </main>
        <FooterFour />
      <InitCustomCursor />
      <ScrollProgressButton />
      <Animations />
    </div>
  );
};

export default page;
