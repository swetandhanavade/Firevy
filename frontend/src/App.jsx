import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import Work from "./components/sections/Work";
import About from "./components/sections/About";
import Process from "./components/sections/Process";
import Industries from "./components/sections/Industries";
import Contact from "./components/sections/Contact";

/**
 * Root application layout assembling all landing page sections.
 */
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Work />
        <About />
        <Process />
        <Industries />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
