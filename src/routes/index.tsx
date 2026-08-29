import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Diplomas } from "@/components/Diplomas";
import { InstagramFeed } from "@/components/InstagramFeed";
import { BookingForm } from "@/components/BookingForm";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aizada Aesthetic — врач-косметолог | Ош · Бишкек · Красноярск" },
      {
        name: "description",
        content:
          "Эстетическая и инъекционная косметология от врача с более чем 10-летней практикой. Индивидуальный подход и естественный результат. Запишитесь на консультацию.",
      },
      {
        property: "og:title",
        content: "Aizada Aesthetic — врач-косметолог | Ош · Бишкек · Красноярск",
      },
      {
        property: "og:description",
        content:
          "Эстетическая и инъекционная косметология от врача с более чем 10-летней практикой. Индивидуальный подход и естественный результат.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <InstagramFeed />
        <Diplomas />
        <BookingForm />
      </main>
      <Footer />
    </div>
  );
}
