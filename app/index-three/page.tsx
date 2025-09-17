import Header from "@/components/layout/header/Header";
import AboutBanner from "@/components/layout/banner/AboutBanner2";
import AboutTextSlider from "@/components/containers/about/AboutTextSlider";
import AboutPoster from "@/components/containers/about/AboutPoster";
import AboutCraft from "@/components/containers/about/AboutCraft";
import AboutOverview from "@/components/containers/about/AboutOverview";
import AboutTool from "@/components/containers/about/AboutTool";
import Sponsor from "@/components/containers/home-three/Sponsor";
import Review from "@/components/containers/home-two/Easy";
import FooterTwo from "@/components/layout/footer/FooterTwo";
import InitCustomCursor from "@/components/layout/InitCustomCursor";
import ScrollProgressButton from "@/components/layout/ScrollProgressButton";
import Animations from "@/components/layout/Animations";
import FooterFour from "@/components/layout/footer/FooterFour";
import ProductFilter from "@/components/containers/home-four/product-filter/ProductFilter";
const page = () => {
  return (
    <div className="my-app">
      <Header />
      <main>
        <AboutBanner />


        <Review />
        <div className="black">
        <ProductFilter />
        </div>
      </main>
      <FooterFour />
      <InitCustomCursor />
      <ScrollProgressButton />
      <Animations />
    </div>
  );
};

export default page;
