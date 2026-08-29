import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const bookingSchema = z.object({
  reference: z.string().min(1).max(20),
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(6).max(40),
  service: z.string().trim().min(1).max(200),
  preferred_date: z.string().trim().min(1).max(20),
  preferred_time: z.string().trim().min(1).max(20),
  message: z.string().trim().max(1000).nullable().optional(),
});

/**
 * Notifies Aizada about a new booking.
 * Uses Telegram when TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID are configured,
 * otherwise logs the booking server-side (admin panel remains the source of truth).
 */
export const notifyBooking = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => bookingSchema.parse(input))
  .handler(async ({ data }) => {
    const text = [
      "🌿 Новая заявка на запись",
      `Номер: №${data.reference}`,
      `Имя: ${data.name}`,
      `Телефон: ${data.phone}`,
      `Услуга: ${data.service}`,
      `Дата: ${data.preferred_date}`,
      `Время: ${data.preferred_time}`,
      data.message ? `Комментарий: ${data.message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const token = process.env["TELEGRAM_BOT_TOKEN"];
    const chatId = process.env["TELEGRAM_CHAT_ID"];

    if (token && chatId) {
      try {
        const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chat_id: chatId, text }),
        });
        if (!res.ok) {
          console.error("[booking] telegram notify failed", res.status);
          return { notified: false as const };
        }
        return { notified: true as const };
      } catch (err) {
        console.error("[booking] telegram notify error", err);
        return { notified: false as const };
      }
    }

    console.info(`[booking] ${text}`);
    return { notified: false as const };
  });
