import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/79964301584?text=Здравствуйте%2C%20Айзада!%20Хочу%20записаться%20на%20консультацию."
  // "https://wa.me/79964301584?text=Hello%20Aizada!%20I%20would%20like%20to%20book%20an%20appointment.";

export function BookingForm() {
  return (
    <section id="booking" className="section-padding bg-sand/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-taupe">Запись</p>
          <h2 className="mt-3 font-display text-4xl font-medium text-foreground sm:text-5xl">
            Запишитесь на приём
          </h2>
          <p className="mt-4 text-muted-foreground">
            Запишитесь на приём — я отвечу в WhatsApp и подберу удобное время.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-xl">
          <div className="rounded-2xl bg-card p-8 text-center shadow-sm sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
              <MessageCircle className="h-8 w-8 text-primary" />
            </div>

            <p className="mt-6 text-foreground">
              Нажмите кнопку ниже, чтобы написать мне в WhatsApp. Я свяжусь с вами и подтвержу
              дату и время приёма.
            </p>

            <Button
              asChild
              className="mt-8 w-full rounded-full bg-primary py-7 text-lg font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/25 active:scale-[0.98]"
            >
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3"
              >
                <MessageCircle className="h-5 w-5" />
                Записаться в WhatsApp
              </a>
            </Button>

            <p className="mt-5 text-xs text-muted-foreground">
              Работаю пн–сб, 10:00–18:00. Отвечаю в течение рабочего дня.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
