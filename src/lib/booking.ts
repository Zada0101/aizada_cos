export const SERVICE_OPTIONS: { id: string; label: string }[] = [
  { id: "cleansing", label: "Чистка лица (ультразвуковая / комбинированная)" },
  { id: "peeling", label: "Пилинги (PRX-T33, BioRePeel)" },
  { id: "care", label: "Уходовые программы (сияние, лифтинг, анти-акне)" },
  { id: "massage", label: "Массаж лица (скульптурный / лифтинг) + маска" },
  { id: "biorevitalization", label: "Биоревитализация (Novacutan, Profhilo, Juvederm)" },
  { id: "botulinum", label: "Ботулинотерапия (Диспорт, Релатокс, Миотокс)" },
  { id: "lips", label: "Увеличение губ (Stylage, Belotero, Juvederm)" },
  { id: "contour", label: "Контурная пластика (носогубные складки, скулы)" },
  { id: "jolie", label: "Профиль Джоли (коррекция углов челюсти)" },
  { id: "tattoo-removal", label: "Удаление татуажа лазером" },
];

export const BOOKING_SELECT_EVENT = "aizada:select-service";

export function selectServiceForBooking(serviceId: string) {
  window.dispatchEvent(new CustomEvent(BOOKING_SELECT_EVENT, { detail: serviceId }));
  document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" });
}

/** Приём: пн–сб. Воскресенье — выходной. */
export function getAvailableDates(count = 6): { value: string; day: string; label: string }[] {
  const result: { value: string; day: string; label: string }[] = [];
  const date = new Date();
  date.setDate(date.getDate() + 1);

  while (result.length < count) {
    if (date.getDay() !== 0) {
      result.push({
        value: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
          date.getDate()
        ).padStart(2, "0")}`,
        day: date.toLocaleDateString("ru-RU", { weekday: "short" }),
        label: date.toLocaleDateString("ru-RU", { day: "numeric", month: "short" }),
      });
    }
    date.setDate(date.getDate() + 1);
  }

  return result;
}

export const TIME_SLOTS = ["10:00", "11:30", "13:00", "15:00", "16:30", "18:00"];
