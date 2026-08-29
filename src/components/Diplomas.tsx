import certKatilim from "@/assets/cert-katilim.jpg";
import certAcceptance from "@/assets/cert-acceptance.jpg";
const diplomas = [
  {
    image: certKatilim,
    title: "Katılım Sertifikası — BEAUTYCARE ACADEMY 2024",
    year: "2024",
  },
  {
    image: certAcceptance,
    title: "Acceptance Letter — BEAUTYCARE ACADEMY 2024, Анталия",
    year: "2024",
  },
];

export function Diplomas() {
  return (
    <section id="diplomas" className="section-padding bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-taupe">
              Образование и опыт
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium text-foreground sm:text-5xl">
              Дипломы и сертификаты
            </h2>
            <p className="mt-4 text-muted-foreground">
              Постоянное обучение и развитие — основа доверия. Я регулярно прохожу курсы повышения
              квалификации у международных экспертов, чтобы предлагать вам только актуальные и
              безопасные методики.
            </p>
            <ul className="mt-8 space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-taupe" />
                <span>
                  BEAUTYCARE ACADEMY 2024 — International Beauty, Aesthetics &amp; Cosmetology
                  Workshop, Анталия, Турция
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-taupe" />
                <span>Ankara Üniversitesi и Ankara Medipol Üniversitesi — сертификация 2024</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-taupe" />
                <span>Диплом врача и более 10 лет практики</span>
              </li>
            </ul>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {diplomas.map((diploma) => (
              <div
                key={diploma.title}
                className="group overflow-hidden rounded-xl bg-card p-3 shadow-sm transition-all hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-lg bg-secondary">
                  <img
                    src={diploma.image}
                    alt={diploma.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    width={640}
                    height={480}
                    loading="lazy"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-1">
                  <h3 className="font-display text-base font-medium text-foreground">
                    {diploma.title}
                  </h3>
                  <span className="text-xs text-muted-foreground">{diploma.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
