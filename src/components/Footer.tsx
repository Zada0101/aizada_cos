import { Instagram, MessageCircle, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-espresso py-16 text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <h2 className="font-display text-3xl font-medium">
              Aizada<span className="text-taupe">.</span>
            </h2>
            <p className="mt-4 max-w-md text-primary-foreground/70">
              Айзада Бактыбек кызы — врач-косметолог. Безопасная инъекционная и эстетическая
              косметология. Ваше лицо — моя репутация.
            </p>
          </div>

          <div>
            <h3 className="font-display text-lg font-medium">Контакты</h3>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/70">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-taupe" />
                <a href="tel:+79964301584" className="hover:text-primary-foreground">
                  +7 996 430-15-84
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-taupe" />
                <a
                  href="https://wa.me/79964301584"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-foreground"
                >
                  WhatsApp — консультация
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-taupe" />
                <span>Красноярский рабочий, 10 · Ош · Бишкек · Красноярск</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-medium">Соцсети</h3>
            <div className="mt-4 flex gap-3">
              <a
                href="https://instagram.com/aizada_kosmetolog"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-primary-foreground/20"
                aria-label="Instagram @aizada_kosmetolog"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/79964301584"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-primary-foreground/20"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
            <p className="mt-4 text-sm text-primary-foreground/60">
              @aizada_kosmetolog · 13,4 тыс. подписчиков
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/10 pt-8 sm:flex-row">
          <p className="text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} Aizada Aesthetic. Все права защищены.
          </p>
          <p className="text-sm text-primary-foreground/60">Сделано с заботой о вашей красоте</p>
        </div>
      </div>
    </footer>
  );
}
