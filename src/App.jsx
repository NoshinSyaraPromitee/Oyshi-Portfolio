import Loader from './components/layout/Loader';
import Nav from './components/layout/Nav';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Marquee from './components/sections/Marquee';
import Acts from './components/sections/Acts';
import Showreel from './components/sections/Showreel';
import About from './components/sections/About';
import Headshots from './components/sections/Headshots';
import Filmography from './components/sections/Filmography';
import Theatre from './components/sections/Theatre';
import Awards from './components/sections/Awards';
import Rapper from './components/sections/Rapper';
import Photoshoots from './components/sections/Photoshoots';
import Press from './components/sections/Press';
import Contact from './components/sections/Contact';
import PhotoSection from './components/ui/PhotoSection';
import { ContentProvider } from './content/ContentContext';

export default function App() {
  return (
    <ContentProvider>
      <Loader />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Acts />
        <Showreel />
        <About />
        <Headshots />
        <Filmography />
        <Rapper />
        <PhotoSection name="modelling" title="Modelling" cols={5} />
        <Photoshoots />
        <PhotoSection name="makeup" title="Makeup" cols={4} />
        <Theatre />
        <PhotoSection name="costars" title="Co-stars" cols={3} />
        <Awards />
        <Press />
        <Contact />
      </main>
      <Footer />
    </ContentProvider>
  );
}