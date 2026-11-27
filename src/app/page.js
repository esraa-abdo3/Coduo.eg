import Navbar from "./components/Navbar/Navbar";
import Herosection from "./components/Herosection/Herosection";
import Services from "./components/Services/Services";
import Works from "./components/Works/Works";
import Journey from "./components/Journey/Journey";
import Contact from "./components/Contact/Contact";
import ServicesMarquee from "./components/ServicesMarquee/ServicesMarquee";
import ScrollReveal from "./components/ScrollReveal/ScrollReveal"
import Reviews from "./components/Reviews/Reviews";
import LetsTalk from "./components/LetsTalk/LetsTalk";
import PageMotion from "./components/PageMotion/PageMotion";
import SocialLinks from "./components/SocialLinks/SocialLinks"

export default function Home() {
  return <>

    <PageMotion />

    <Navbar />
    <main>
      <Herosection />
      <ServicesMarquee/>
    
      < ScrollReveal />
      <Services/>
      <Works />
      <Journey />
      <Reviews />
      <LetsTalk/>
    </main>
    <Contact />
  </>;
}
