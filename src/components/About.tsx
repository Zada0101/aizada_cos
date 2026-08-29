import { useEffect, useRef } from "react";
import aboutPortrait from "@/assets/about-portrait.jpg";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    el.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section-padding bg-background" ref={sectionRef}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Portrait */}
          <div className="reveal relative order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-[28px] border border-cream/60">
              <img
                src={aboutPortrait}
                alt="Айзада Бактыбек кызы — врач-косметолог"
                className="aspect-[4/5] w-full object-cover"
                width={940}
                height={1175}
                loading="lazy"
              />
            </div>
          </div>

          {/* Text */}
          <div className="reveal order-1 lg:order-2">
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-taupe">Обо мне</p>
            <h2 className="mt-5 font-display text-4xl font-medium leading-tight text-foreground sm:text-5xl">
              Айзада
              <br />
              Бактыбек кызы
            </h2>
            <p className="mt-5 text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Врач-косметолог
            </p>
            <p className="mt-2 text-sm text-muted-foreground">Ош · Бишкек · Красноярск</p>

            <div className="mt-8 h-px w-16 bg-taupe/40" />

            <div className="mt-8 space-y-5 leading-relaxed text-muted-foreground">
              <p>
                Диплом врача и более 10 лет практики. Работаю в направлениях эстетической и
                инъекционной косметологии: моя задача — естественный результат и здоровье вашей
                кожи.
              </p>
              <p>
                Прошла обучение в BEAUTYCARE ACADEMY 2024 (Анталия, Турция) и постоянно повышаю
                квалификацию. Перед каждой процедурой проводится обязательная консультация.
              </p>
              <p className="font-display text-xl italic text-foreground/90">
                «Ваше лицо — моя репутация»
              </p>
            </div>

            <button
              onClick={() =>
                document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" })
              }
              className="mt-8 rounded-full border border-foreground/20 px-8 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Записаться на консультацию
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
