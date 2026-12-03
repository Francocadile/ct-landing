import { useEffect } from "react";
import Modelo from "../sections/Modelo.jsx";
import Contacto from "../sections/Contacto.jsx";

export default function ModeloPage() {
  useEffect(() => { if (!window.location.hash) window.scrollTo(0, 0); }, []);
  return (
    <main className="bg-ink-900">
      <Modelo />
      <Contacto />
    </main>
  );
}
