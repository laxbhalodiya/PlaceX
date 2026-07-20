import Hero from "../../components/homePage/Hero/Hero";
import Features from "../../components/homePage/Features/Features";
import Companies from "../../components/homePage/Companies/Companies";
import Testimonials from "../../components/homePage/Testimonials/Testimonials";
import Footer from "../../components/homePage/Footer/Footer";

const Home = () => {
  return (
    <>
      <Hero />
      <Features />
      <Companies />
      <Testimonials />
      <Footer />
    </>
  );
};

export default Home;