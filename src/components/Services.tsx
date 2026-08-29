import { useEffect, useRef, useState } from "react";
import { ArrowRight, Clock, Info, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import biorevitalizationImg from "@/assets/services/biorevitalization.jpg";
import botulinumImg from "@/assets/services/botulinum.jpg";
import lipsImg from "@/assets/services/lips.jpg";
import contourImg from "@/assets/services/contour.jpg";
import cleansingImg from "@/assets/services/cleansing.jpg";
import peelingImg from "@/assets/services/peeling.jpg";
import careImg from "@/assets/services/care.jpg";
import massageImg from "@/assets/services/massage.jpg";
import jolieImg from "@/assets/services/jolie.jpg";
import laserImg from "@/assets/services/laser.jpg";
import { selectServiceForBooking } from "@/lib/booking";

interface Service {
  id: string;
  title: string;
  tagline: string;
  effects: string[];
  price: string;
  image: string;
  duration: string;
  details: {
    what: string;
    result: string;
    suitable: string;
  };
}

const services: Service[] = [
  {
    id: "cleansing",
    title: "Чистка лица",
    tagline: "Ультразвуковая / комбинированная чистка в 7 этапов.",
    effects: ["Чистая кожа", "Сужение пор", "Свежий тон"],
    price: "от 2 500 ₽",
    image: cleansingImg,
    duration: "60–90 минут",
    details: {
      what: "Профессиональная чистка лица в 7 этапов: демакияж, распаривание, ультразвуковая или комбинированная чистка, дезинфекция, успокаивающая маска и финальный уход.",
      result: "Кожа становится заметно чище, поры — менее выраженными, тон — более ровным и свежим.",
      suitable: "При закупоренных порах, чёрных точках, жирном блеске и тусклом цвете лица.",
    },
  },
  {
    id: "peeling",
    title: "Пилинги",
    tagline: "PRX-T33, BioRePeel — всесезонные пилинги без реабилитации.",
    effects: ["Обновление кожи", "Ровный тон", "Сияние"],
    price: "от 4 000 ₽",
    image: peelingImg,
    duration: "30–45 минут",
    details: {
      what: "Всесезонные пилинги премиальных линий PRX-T33 и BioRePeel, которые обновляют кожу деликатно и без выраженного периода восстановления.",
      result: "Кожа выглядит более гладкой и сияющей, тон выравнивается, постакне и пигментация могут стать менее заметными. Обычно рекомендуется курс.",
      suitable: "При тусклой коже, неровном тоне, постакне и первых возрастных изменениях.",
    },
  },
  {
    id: "care",
    title: "Уходовые программы",
    tagline: "Сияние, лифтинг, анти-акне — программа под вашу кожу.",
    effects: ["Увлажнение", "Лифтинг-эффект", "Здоровый вид"],
    price: "от 3 000 ₽",
    image: careImg,
    duration: "60 минут",
    details: {
      what: "Индивидуально подобранная уходовая программа на профессиональной косметике: сияние, лифтинг или анти-акне.",
      result: "Кожа выглядит увлажнённой, отдохнувшей и ухоженной. Регулярный уход помогает поддерживать результат надолго.",
      suitable: "Всем, кто хочет поддерживать качество кожи и получать заметный эффект уже после первой процедуры.",
    },
  },
  {
    id: "massage",
    title: "Массаж лица + маска",
    tagline: "Скульптурный и лифтинг-массаж с завершающей маской.",
    effects: ["Чёткий овал", "Меньше отёков", "Расслабление"],
    price: "от 2 500 ₽",
    image: massageImg,
    duration: "45–60 минут",
    details: {
      what: "Скульптурный или лифтинг-массаж лица, шеи и зоны декольте с завершающей уходовой маской.",
      result: "Овал лица выглядит более чётким, отёчность уменьшается, кожа становится свежей и отдохнувшей.",
      suitable: "При отёчности, снижении тонуса кожи и усталом виде лица.",
    },
  },
  {
    id: "biorevitalization",
    title: "Биоревитализация",
    tagline: "Глубокое увлажнение и поддержка качества кожи.",
    effects: ["Увлажнение", "Свежесть", "Ухоженный вид"],
    price: "от 11 500 ₽",
    image: biorevitalizationImg,
    duration: "30–45 минут",
    details: {
      what: "Инъекционная процедура с препаратами гиалуроновой кислоты (Novacutan, Profhilo, Juvederm), направленная на глубокое увлажнение кожи и поддержку её качества изнутри.",
      result: "Кожа может выглядеть более увлажнённой, свежей и ухоженной. Выраженность эффекта индивидуальна и зависит от исходного состояния кожи.",
      suitable: "При сухости, тусклом тоне, первых возрастных изменениях, а также после активного солнца и в период межсезонья.",
    },
  },
  {
    id: "botulinum",
    title: "Ботулинотерапия",
    tagline: "Мягкая работа с мимическими морщинами — лоб, межбровье, «гусиные лапки».",
    effects: ["Разглаживание морщин", "Расслабленное выражение", "Естественность"],
    price: "от 300 ₽ / ед.",
    image: botulinumImg,
    duration: "20–30 минут",
    details: {
      what: "Инъекции препаратов на основе ботулинотоксина (Диспорт, Релатокс, Миотокс), которые мягко расслабляют мимические мышцы и помогают визуально разгладить морщины.",
      result: "Мимические морщины могут стать менее заметными, а мимика при грамотной дозировке остаётся живой и естественной. Эффект развивается постепенно и носит временный характер.",
      suitable: "При выраженных мимических морщинах лба, межбровья и области глаз. Объём и зоны коррекции определяются на консультации.",
    },
  },
  {
    id: "lips",
    title: "Увеличение губ",
    tagline: "Индивидуальный подбор формы и естественный результат.",
    effects: ["Гармоничная форма", "Естественный объём", "Увлажнённость"],
    price: "от 10 000 ₽",
    image: lipsImg,
    duration: "30–40 минут",
    details: {
      what: "Коррекция формы и объёма губ филлерами на основе гиалуроновой кислоты (Stylage, Belotero, Juvederm) с индивидуальным подбором препарата и техники.",
      result: "Губы могут стать более объёмными, увлажнёнными и симметричными. Приоритет — естественный результат в гармонии с чертами лица.",
      suitable: "Тем, кто хочет добавить губам объёма, скорректировать форму или асимметрию. Обсудите желаемый результат на консультации.",
    },
  },
  {
    id: "contour",
    title: "Контурная пластика",
    tagline: "Деликатная коррекция пропорций: носогубные складки, скулы.",
    effects: ["Коррекция пропорций", "Чёткие контуры", "Индивидуальный подход"],
    price: "от 13 500 ₽",
    image: contourImg,
    duration: "30–50 минут",
    details: {
      what: "Инъекционная коррекция черт лица филлерами: мягкое заполнение носогубных складок, работа со скулами и контурами лица.",
      result: "Черты лица могут выглядеть более гармоничными и сбалансированными. Результат подбирается индивидуально с учётом анатомии и ваших пожеланий.",
      suitable: "Тем, кто хочет деликатно скорректировать пропорции лица без оперативного вмешательства.",
    },
  },
  {
    id: "jolie",
    title: "Профиль Джоли",
    tagline: "Комплексная коррекция углов челюсти и линии подбородка.",
    effects: ["Чёткий контур", "Гармония пропорций", "Выразительный профиль"],
    price: "от 25 000 ₽",
    image: jolieImg,
    duration: "60 минут",
    details: {
      what: "Комплексная инъекционная коррекция нижней трети лица: углы челюсти, линия подбородка и контур овала премиальными филлерами.",
      result: "Профиль выглядит более выразительным и гармоничным, линия челюсти — чётче. Результат подбирается индивидуально под анатомию лица.",
      suitable: "Тем, кто хочет подчеркнуть скульптурность лица и линию челюсти без операции.",
    },
  },
  {
    id: "tattoo-removal",
    title: "Удаление татуажа лазером",
    tagline: "Деликатное лазерное удаление перманентного макияжа.",
    effects: ["Осветление пигмента", "Поэтапный результат", "Точность"],
    price: "от 1 500 ₽",
    image: laserImg,
    duration: "20–40 минут",
    details: {
      what: "Лазерная процедура удаления перманентного макияжа бровей, век или губ. Пигмент разрушается лазером и постепенно выводится организмом.",
      result: "Пигмент светлеет от процедуры к процедуре. Количество сеансов зависит от глубины, цвета и давности татуажа.",
      suitable: "Тем, кто хочет убрать или осветлить старый перманентный макияж перед новой работой.",
    },
  },
];

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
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
      { threshold: 0.1 }
    );
    el.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return ref;
}

export function Services() {
  const [selected, setSelected] = useState<Service | null>(null);
  const sectionRef = useReveal();

  const scrollToBooking = (serviceId?: string) => {
    setSelected(null);
    selectServiceForBooking(serviceId ?? "");
  };

  return (
    <section id="services" className="section-padding bg-sand/30" ref={sectionRef}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <h2 className="font-display text-4xl font-medium text-foreground sm:text-5xl">
            Услуги
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Индивидуально подобранные процедуры для сохранения вашей естественной красоты.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.id}
              className="reveal group flex flex-col overflow-hidden rounded-3xl bg-card shadow-sm ring-1 ring-border/60 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/10 hover:ring-primary/30"
              style={{ transitionDelay: `${(index % 3) * 80}ms` }}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute bottom-4 left-4 rounded-full bg-background/85 px-4 py-1.5 font-display text-sm font-medium text-foreground backdrop-blur-sm">
                  {service.price}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl font-medium text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.tagline}
                </p>

                <div className="mt-4">
                  <p className="text-xs font-medium uppercase tracking-[0.15em] text-taupe">
                    Эффект
                  </p>
                  <p className="mt-1.5 text-sm text-foreground/80">
                    {service.effects.join(" · ")}
                  </p>
                </div>

                <div className="mt-auto flex items-center gap-3 pt-6">
                  <button
                    onClick={() => setSelected(service)}
                    className="flex-1 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    Подробнее
                  </button>
                  <button
                    onClick={() => scrollToBooking(service.id)}
                    className="flex-1 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Записаться
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="reveal mx-auto mt-16 max-w-2xl rounded-3xl bg-secondary/60 px-8 py-10 text-center sm:px-12">
          <Sparkles className="mx-auto h-6 w-6 text-primary" />
          <h3 className="mt-4 font-display text-2xl font-medium text-foreground sm:text-3xl">
            Не знаете, какая процедура вам подходит?
          </h3>
          <p className="mt-3 text-muted-foreground">
            Запишитесь на консультацию — Айзада подберёт процедуру индивидуально, с учётом ваших
            пожеланий и особенностей кожи.
          </p>
          <button
            onClick={() => scrollToBooking()}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90"
          >
            Записаться на консультацию
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl sm:max-w-lg">
          {selected && (
            <>
              <div className="relative -mx-6 -mt-6 aspect-[16/9] overflow-hidden rounded-t-3xl">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <DialogHeader className="pt-4 text-left">
                <DialogTitle className="font-display text-2xl font-medium">
                  {selected.title}
                </DialogTitle>
                <DialogDescription className="flex items-center gap-1.5 text-sm">
                  <Clock className="h-3.5 w-3.5" />
                  Длительность: {selected.duration} · {selected.price}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                <div>
                  <p className="mb-1 font-medium text-foreground">Что это?</p>
                  <p>{selected.details.what}</p>
                </div>
                <div>
                  <p className="mb-1 font-medium text-foreground">Какой результат ожидается?</p>
                  <p>{selected.details.result}</p>
                </div>
                <div>
                  <p className="mb-1 font-medium text-foreground">Кому подойдёт?</p>
                  <p>{selected.details.suitable}</p>
                </div>
                <div className="flex gap-2.5 rounded-2xl bg-secondary/60 p-4 text-xs leading-relaxed">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <p>
                    Важно: перед любой процедурой проводится индивидуальная консультация.
                    Окончательный план, объём и стоимость определяются специалистом с учётом ваших
                    особенностей. Результат индивидуален.
                  </p>
                </div>
              </div>

              <button
                onClick={() => scrollToBooking(selected.id)}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Записаться
                <ArrowRight className="h-4 w-4" />
              </button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
