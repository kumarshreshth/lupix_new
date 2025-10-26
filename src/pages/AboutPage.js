import BottomComponent from "../AboutComponent/BottomComponent.js";
import HeaderComponent from "../AboutComponent/HeaderComponent.js";
import MiddleComponent from "../AboutComponent/MiddleComponent.js";
import Footer from "../component/Footer.js";

function AboutPage() {
  return (
    <div className="pt-40">
      <div className="px-20">
        <HeaderComponent />
        <MiddleComponent />
        <BottomComponent />
      </div>
      <div className="pt-15">
        <Footer />
      </div>
    </div>
  );
}

export default AboutPage;
