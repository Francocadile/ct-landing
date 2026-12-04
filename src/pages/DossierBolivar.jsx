import PdfPage from "../components/PdfPage.jsx";

export default function DossierBolivar() {
  return (
    <PdfPage
      eyebrow={{ es: "Institucional · Dossier", en: "For clubs · Dossier", pt: "Institucional · Dossiê" }}
      titulo={{ es: "Dossier futbolístico · Club Bolívar 2025", en: "Football dossier · Club Bolívar 2025", pt: "Dossiê futebolístico · Club Bolívar 2025" }}
      lead={{ es: "El proyecto completo del cuerpo técnico en Bolívar: idea de juego, metodología y resultados.", en: "The coaching staff's full project at Bolívar: playing idea, methodology and results (in Spanish).", pt: "O projeto completo da comissão técnica no Bolívar: ideia de jogo, metodologia e resultados (em espanhol)." }}
      src="/docs/dossier-bolivar-2025.pdf"
    />
  );
}
