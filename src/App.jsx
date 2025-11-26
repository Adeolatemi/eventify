import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar.jsx";
import HeroSection from "./components/HeroSection/HeroSection.jsx";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<HeroSection />} />
        <Route path="/services" element={<div>Services page</div>} />
        <Route path="/vendors" element={<div>Vendors page</div>} />
        <Route path="/halls" element={<div>Halls page</div>} />
        <Route path="/about" element={<div>About page</div>} />
        <Route path="/contact" element={<div>Contact page</div>} />
        <Route path="/login" element={<div>Login page</div>} />
        <Route path="/get-started" element={<div>Get Started page</div>} />
      </Routes>
    </>
  );
}
