import NavBar from "./components/NavBar.jsx";
import Hero from "./components/Hero.jsx";
import ProductViwer from "./components/ProductViwer.jsx";
import gsap from "gsap";
import {ScrollTrigger } from "gsap/ScrollTrigger";
import Showcase from "./components/Showcase.jsx";

gsap.registerPlugin(ScrollTrigger);
const App = () => {
    return (
       <main>

           <NavBar />
           <Hero />
           <ProductViwer />
           <Showcase />
       </main>
    )
}
export default App