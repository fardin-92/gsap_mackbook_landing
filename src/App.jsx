import NavBar from "./components/NavBar.jsx";
import Hero from "./components/Hero.jsx";
import ProductViwer from "./components/ProductViwer.jsx";
import gsap from "gsap";
import {ScrollTrigger } from "gsap/ScrollTrigger";
import Showcase from "./components/Showcase.jsx";
import Perfomance from "./components/Perfomance.jsx";
import Features from "./components/Features.jsx";
import Highlights from "./components/Highlights.jsx";
import Footer from "./components/Footer.jsx";

gsap.registerPlugin(ScrollTrigger);
const App = () => {
    return (
       <main>

           <NavBar />
           <Hero />
           <ProductViwer />
           <Showcase />
           <Perfomance />
           <Features />
           <Highlights />
           <Footer />
       </main>
    )
}
export default App