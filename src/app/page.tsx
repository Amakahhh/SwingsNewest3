import AboutUsPage from "./about_us/page";
import WhyUsPage from "./why_us/page";
import BusinessTypesPage from "./business_types/page";

export default function Home() {
  return (
    <div className="min-h-screen">
      <AboutUsPage />
      <WhyUsPage />
      <BusinessTypesPage />
    </div>
  );
}
