import HomePage from "./pages/HomePage.js";
import ContactPage from "./pages/ContactPage.js";
import Navbar from "./component/Navbar.js";
import { Routes, Route } from "react-router-dom";
import ReviewPage from "./pages/ReviewPage.js";
import ServicePage from "./pages/ServicePage.js";
import BlogPage from "./pages/BlogPage.js";
import AboutPage from "./pages/AboutPage.js";

function App() {
  return (
    <div className="relative bg-black min-h-screen">
      <div className="fixed z-40 w-full backdrop-blur-sm">
        <Navbar />
      </div>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/review" element={<ReviewPage />} />
        <Route path="/articles" element={<BlogPage />} />
        <Route path="/services" element={<ServicePage />} />
        <Route path="/contact-us" element={<ContactPage />} />
      </Routes>
    </div>
  );
}

export default App;
