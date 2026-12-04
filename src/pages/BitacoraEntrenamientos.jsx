import PdfPage from "../components/PdfPage.jsx";

export default function BitacoraEntrenamientos() {
  return (
    <PdfPage
      eyebrow={{ es: "El método · Bitácora", en: "The method · Log", pt: "O método · Diário" }}
      titulo={{ es: "Bitácora de entrenamientos 2025", en: "Training log 2025", pt: "Diário de treinos 2025" }}
      lead={{ es: "Registro metodológico del trabajo diario y la planificación del proceso de entrenamiento.", en: "Methodological record of the daily work and the planning of the training process (in Spanish).", pt: "Registro metodológico do trabalho diário e do planejamento do processo de treino (em espanhol)." }}
      src="https://ywdge1xkgtfse3yp.public.blob.vercel-storage.com/flavio/bitacora-entrenamientos-2025.pdf"
    />
  );
}
