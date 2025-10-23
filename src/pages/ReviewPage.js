import Footer from "../component/Footer";
import Review from "../ReviewComponent/Review";

function ReviewPage() {
  return (
    <div className="pt-60">
      <div className="px-20">
        <Review />
      </div>
      <div className="mt-40">
        <Footer />
      </div>
    </div>
  );
}

export default ReviewPage;
