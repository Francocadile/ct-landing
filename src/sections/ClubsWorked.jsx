import { useLang } from "../i18n/LanguageContext.jsx";

const CLUBS = [
  { name: "Águilas Doradas", logo: "/img/clubs/aguilas-doradas.png", country: { es: "Colombia", en: "Colombia" } },
  { name: "Bolívar", logo: "/img/clubs/bolivar.png", country: { es: "Bolivia", en: "Bolivia" } },
  { name: "Millonarios", logo: "/img/clubs/millonarios.png", country: { es: "Colombia", en: "Colombia" } },
  { name: "Barcelona SC", logo: "/img/clubs/barcelona-sc.png", country: { es: "Ecuador", en: "Ecuador" } },
  { name: "Cúcuta Deportivo", logo: "/img/clubs/cucuta-deportivo.png", country: { es: "Colombia", en: "Colombia" } },
  { name: "Atlético Huila", logo: "/img/clubs/atletico-huila.png", country: { es: "Colombia", en: "Colombia" } },
  { name: "Nacional Potosí", logo: "/img/clubs/nacional-potosi.png", country: { es: "Bolivia", en: "Bolivia" } },
  { name: "Jaguares", logo: "/img/clubs/jaguares-fc.png", country: { es: "Colombia", en: "Colombia" } },
  { name: "Alianza Atlético Sullana", logo: "/img/clubs/alianza-atletico.png", country: { es: "Perú", en: "Peru" } },
];

const COPY = {
  es: {
    eyebrow: "Trayectoria",
    title: (
      <>
        Clubes en los que<br />
        trabajó el cuerpo técnico
      </>
    ),
  },
  en: {
    eyebrow: "Career",
    title: (
      <>
        Clubs where the<br />
        coaching staff has worked
      </>
    ),
  },
};

export default function ClubsWorked() {
  const { lang } = useLang();
  const t = COPY[lang];

  return (
    <section id="clubes" className="bg-ink-900 py-24 md:py-36 border-t border-bone/10">
      <div className="container-x">
        <div className="max-w-3xl mb-16">
          <div className="eyebrow mb-5">{t.eyebrow}</div>
          <h2 className="display-2 text-[clamp(2rem,4.5vw,3.5rem)] text-bone">
            {t.title}
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-px bg-bone/10 border border-bone/10 rounded-2xl overflow-hidden">
          {CLUBS.map((club) => (
            <div
              key={club.name}
              className="bg-ink-900 hover:bg-ink-800 transition-colors p-4 md:p-8 flex flex-col items-center justify-center min-h-[150px] md:min-h-[180px] group"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center mb-4">
                <img
                  src={club.logo}
                  alt={club.name}
                  className="max-w-full max-h-full object-contain opacity-80 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <p className="font-display font-semibold text-bone text-sm md:text-base text-center leading-tight">
                {club.name}
              </p>
              <p className="text-[10px] uppercase tracking-[0.18em] text-bone/40 mt-1">
                {club.country[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
