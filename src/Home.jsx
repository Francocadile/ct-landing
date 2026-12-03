import Hero from "./sections/Hero";
import Principios from "./sections/Principios";
import PropuestaClub from "./sections/PropuestaClub";
import WorldComparison from "./sections/WorldComparison";
import Convicciones from "./sections/Convicciones";
import ClubsWorked from "./sections/ClubsWorked";
import Staff from "./sections/Staff";
import Records from "./sections/Records";
import UltimoProceso from "./sections/UltimoProceso";
import YouTubeSection from "./sections/YouTubeSection";
import Modelo from "./sections/Modelo";
import OpenbaseHome from "./sections/OpenbaseHome";
import Media from "./sections/Media";
import Contacto from "./sections/Contacto";

export default function Home() {
  return (
    <>
      <Hero />
      <Principios />
      <UltimoProceso />
      <Records />
      <WorldComparison />
      <ClubsWorked />
      <PropuestaClub />
      <Modelo />
      <Convicciones />
      <Staff />
      <YouTubeSection />
      <Media />
      <OpenbaseHome />
      <Contacto />
    </>
  );
}
