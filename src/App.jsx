import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./assets/components/Navbar";
import Footer from "./assets/components/Footer";
import BlogDetails from "./assets/pages/BlogDetails";

import Home from "./website/Home";
import About from "./website/AboutUs";
import Services from "./website/Services";
import Team from "./website/OurTeam";
import Careers from "./website/Careers";
import Blog from "./website/Blog";
import Contact from "./website/ContactUs";
import Gallery from "./website/Gallery";


import SocialIcons from "./assets/components/SocialIcons";
import ScrollToTop from "./assets/components/ScrollToTop";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/team" element={<Team />} />
        <Route path="/careers" element={<Careers />} />

        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetails />} />

        <Route path="/contact" element={<Contact />} />
        <Route path="/gallery" element={<Gallery />} />

      </Routes>

      <Footer />
      <SocialIcons />
    </BrowserRouter>
  );
}

export default App;