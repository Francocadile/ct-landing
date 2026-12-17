import Hero from "./sections/Hero";
import UltimoProceso from "./sections/UltimoProceso";
import Staff from "./sections/Staff";
import Principios from "./sections/Principios";
import Convicciones from "./sections/Convicciones";
import PizarraSeccion from "./sections/PizarraSeccion";
import Records from "./sections/Records";
import AnalisisExterno from "./sections/AnalisisExterno";
import EnLosLibros from "./sections/EnLosLibros";
import WorldComparison from "./sections/WorldComparison";
import ClubsWorked from "./sections/ClubsWorked";
import PropuestaClub from "./sections/PropuestaClub";
import Metodo from "./sections/Metodo";
import OpenbaseHome from "./sections/OpenbaseHome";
import YouTubeSection from "./sections/YouTubeSection";
import Media from "./sections/Media";
import Contacto from "./sections/Contacto";

export default function Home() {
  return (
    <>
      <Hero />
      <UltimoProceso />
      <Staff />
      {/* El juego */}
      <Principios />
      <Convicciones />
      <PizarraSeccion />
      {/* El rendimiento */}
      <Records />
      <AnalisisExterno />
      <EnLosLibros />
      <WorldComparison />
      <ClubsWorked />
      {/* El método */}
      <div id="metodo" className="scroll-mt-16" />
      <Metodo />
      {/* Sistema propio */}
      <OpenbaseHome />
      {/* Qué entregamos: cierre antes de los videos */}
      <PropuestaClub />
      {/* Videoteca */}
      <div id="videos" className="scroll-mt-16" />
      <YouTubeSection />
      <Media />
      <Contacto />
    </>
  );
}
