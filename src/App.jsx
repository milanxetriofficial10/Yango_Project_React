import React from "react";
import Navbar from "./includes/Navbar";
import HeroSlider from "./includes/HeroSlider";
import Contact from "./components/Contact";
import Footer from "./includes/Footer";


function App() {
  return (
    <div>
      <Navbar />
      <HeroSlider />
      <Contact />
      <Footer />
      {/* Other sections */}
    </div>
  );
}

export default App;
