import Footer from "../component/Footer";
import BenefitSection from "../HomeComponent/BenefitSection";
import HeaderSection from "../HomeComponent/HeaderSection";
import MiddleSection from "../HomeComponent/MiddleSection";
import QuerySection from "../HomeComponent/QuerySection";
import ServiceSection from "../HomeComponent/ServiceSection";
import TestimonialSection from "../HomeComponent/TestimonialSection";
import VideoSection from "../HomeComponent/VideoSection";

function HomePage() {
  return (
    <div className="pt-60">
      <HeaderSection />
      <MiddleSection />
      <ServiceSection />
      <TestimonialSection />
      <VideoSection />
      <BenefitSection />
      <QuerySection />
      <Footer />
    </div>
  );
}

export default HomePage;
