import WhyUsPage from "../components/common/WhyUsPage";
import BusinessTypesPage from "../components/common/BusinessTypesPage";
import TestimonialsSection from "../components/common/TestimonialsSection";
import Cta from "../components/common/Cta";
import Footer from "../components/common/footer";
import AboutUsPage from "../components/common/about";
import Hero from "./about_us/hero";
import Mission from "./about_us/mission_and_vision";
import Partners from "./about_us/partners";

export default function Home() {
  return (
    <div className="min-h-screen">
      <AboutUsPage />
      <WhyUsPage />
      <BusinessTypesPage />
      <TestimonialsSection />
      <Cta />
      <Footer />
      <Hero />
      <Mission />
      <Partners />

    </div>
  );
}
