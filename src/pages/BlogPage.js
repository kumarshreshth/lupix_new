import BlogSection from "../BlogComponent/BlogSection";
import Footer from "../component/Footer";

function BlogPage() {
  return (
    <div className="pt-40">
      <div className="px-20">
        <BlogSection />
      </div>
      <Footer />
    </div>
  );
}

export default BlogPage;
