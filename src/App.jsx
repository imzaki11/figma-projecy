import Navbar from "./layout/Navbar";
import Hero from "./components/Hero";
import Companies from "./components/Companies";
import Services from "./components/Services";
import Process from "./components/Process";
import Team from "./components/Team";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./layout/Footer";

function App() {
  return (
    <div>
      <Navbar />
      <div id="about">
        <Hero />
      </div>
      <Companies />
      <div id="services">
        <Services />
      </div>
    
      <div id="pricing">
        <Process />
      </div>
      <Team />
      <div id="blog">
        <Testimonials />
      </div>
      <Contact />
      <Footer />
    </div>
  );
}

export default App;