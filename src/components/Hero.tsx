import { ChevronDown } from "lucide-react";
import heroCover from "@/assets/hero-cover.jpg";
import heroAesthetic from "@/assets/hero-aesthetic.jpg";

export function Hero() {
  const scrollToBooking = () => {
    const element = document.querySelector("#booking");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen w-full overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroCover}
          alt="Интерьер премиального кабинета эстетики"
          className="h-full w-full object-cover"
          width={1920}
          height={1080}
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/75 to-background/45" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-center px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pb-24">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20">
          {/* Left: text */}
          <div className="max-w-xl">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-taupe">
              Врач-косметолог · Ош · Бишкек · Красноярск
            </p>
            <h1 className="font-display text-5xl font-medium leading-[1.1] text-foreground sm:text-6xl lg:text-7xl">
              Ваше лицо — моя репутация
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Диплом врача и более 10 лет практики. Безопасная инъекционная и эстетическая
              косметология с естественным результатом.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={scrollToBooking}
                className="rounded-full bg-primary px-8 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90"
              >
                Записаться на консультацию
              </button>
              <button
                onClick={() => {
                  const element = document.querySelector("#about");
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }}
                className="rounded-full border border-foreground/20 bg-background/50 px-8 py-3.5 text-sm font-medium text-foreground backdrop-blur-sm transition-all hover:bg-background"
              >
                Подробнее
              </button>
            </div>
          </div>

          {/* Right: editorial portrait */}
          <div className="hero-portrait-enter relative mx-auto w-full max-w-[480px] lg:mx-0 lg:w-[440px] lg:translate-y-8 xl:w-[470px]">
            <div
              aria-hidden
              className="absolute -inset-6 -z-10 rounded-[42px] bg-sand/60 blur-3xl"
            />
            <figure className="group relative overflow-hidden rounded-[28px] border border-cream/60 bg-card shadow-[0_30px_70px_-40px_oklch(0.62_0.06_70/0.55)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <img
                  src={heroAesthetic}
                  alt="Эстетика премиального ухода за кожей"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                  width={880}
                  height={1104}
                  fetchPriority="high"
                />
              </div>
            </figure>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 animate-bounce lg:block">
        <ChevronDown className="h-6 w-6 text-foreground/40" />
      </div>
    </section>
  );
}
