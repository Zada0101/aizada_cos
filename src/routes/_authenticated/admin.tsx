import { useEffect, useMemo, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { CalendarDays, Clock, LogOut, Phone, RefreshCw, Trash2 } from "lucide-react";

type BookingStatus = "new" | "confirmed" | "cancelled";

type Booking = {
  id: string;
  reference: string;
  name: string;
  phone: string;
  service: string | null;
  preferred_date: string | null;
  preferred_time: string | null;
  message: string | null;
  status: BookingStatus;
  created_at: string;
};

const STATUS_LABELS: Record<BookingStatus, string> = {
  new: "Новая",
  confirmed: "Подтверждена",
  cancelled: "Отменена",
};

const STATUS_STYLES: Record<BookingStatus, string> = {
  new: "bg-secondary text-foreground",
  confirmed: "bg-primary/15 text-primary",
  cancelled: "bg-destructive/10 text-destructive",
};

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Заявки на запись — админ-панель Aizada Aesthetic" },
      {
        name: "description",
        content: "Управление заявками на запись: статусы, контакты и удаление заявок.",
      },
      { property: "og:title", content: "Заявки на запись — админ-панель Aizada Aesthetic" },
      {
        property: "og:description",
        content: "Управление заявками на запись: статусы, контакты и удаление заявок.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<BookingStatus | "all">("all");
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? null));
  }, []);

  const bookingsQuery = useQuery({
    queryKey: ["bookings"],
    queryFn: async (): Promise<Booking[]> => {
      const { data, error } = await supabase
        .from("bookings")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as Booking[];
    },
  });

  const updateStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: BookingStatus }) => {
      const { error } = await supabase.from("bookings").update({ status }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
      toast.success("Статус обновлён");
    },
    onError: () => toast.error("Не удалось обновить статус"),
  });

  const removeBooking = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("bookings").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
      toast.success("Заявка удалена");
    },
    onError: () => toast.error("Не удалось удалить заявку"),
  });

  const bookings = bookingsQuery.data ?? [];
  const filtered = useMemo(
    () => (filter === "all" ? bookings : bookings.filter((b) => b.status === filter)),
    [bookings, filter],
  );

  const counts = useMemo(
    () => ({
      all: bookings.length,
      new: bookings.filter((b) => b.status === "new").length,
      confirmed: bookings.filter((b) => b.status === "confirmed").length,
      cancelled: bookings.filter((b) => b.status === "cancelled").length,
    }),
    [bookings],
  );

  const handleSignOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  };

  return (
    <main className="min-h-screen bg-sand/30 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:flex-wrap sm:justify-between">
          <div className="min-w-0">
            <h1 className="truncate font-display text-3xl font-medium text-foreground sm:text-4xl">
              Заявки на запись
            </h1>
            <p className="mt-1 truncate text-sm text-muted-foreground">
              {email ? `Вы вошли как ${email}` : "Админ-панель"}
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <Button
              variant="outline"
              className="rounded-full"
              onClick={() => bookingsQuery.refetch()}
            >
              <RefreshCw className="h-4 w-4" />
              <span className="hidden sm:inline">Обновить</span>
            </Button>
            <Button variant="outline" className="rounded-full" onClick={handleSignOut}>
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Выйти</span>
            </Button>
          </div>
        </header>

        <div className="mt-6 flex flex-wrap gap-2">
          {(["all", "new", "confirmed", "cancelled"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                filter === key
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:border-primary"
              }`}
            >
              {key === "all" ? "Все" : STATUS_LABELS[key]} ({counts[key]})
            </button>
          ))}
        </div>

        <div className="mt-6 space-y-4">
          {bookingsQuery.isLoading && (
            <p className="text-sm text-muted-foreground">Загрузка заявок…</p>
          )}
          {bookingsQuery.isError && (
            <div className="rounded-2xl bg-card p-6 text-sm text-muted-foreground shadow-sm">
              Не удалось загрузить заявки. Возможно, у вашей учётной записи нет прав
              администратора.
            </div>
          )}
          {!bookingsQuery.isLoading && !bookingsQuery.isError && filtered.length === 0 && (
            <div className="rounded-2xl bg-card p-6 text-sm text-muted-foreground shadow-sm">
              Заявок пока нет.
            </div>
          )}

          {filtered.map((booking) => (
            <article key={booking.id} className="rounded-2xl bg-card p-5 shadow-sm sm:p-6">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="truncate font-display text-xl text-foreground">
                      {booking.name}
                    </h2>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${STATUS_STYLES[booking.status]}`}
                    >
                      {STATUS_LABELS[booking.status]}
                    </span>
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground">
                      №{booking.reference}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {booking.service ?? "Услуга не указана"}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-4 text-sm text-foreground/80">
                    <a
                      href={`tel:${booking.phone.replace(/[^\d+]/g, "")}`}
                      className="flex items-center gap-1.5 hover:text-primary"
                    >
                      <Phone className="h-4 w-4 text-taupe" />
                      {booking.phone}
                    </a>
                    {booking.preferred_date && (
                      <span className="flex items-center gap-1.5">
                        <CalendarDays className="h-4 w-4 text-taupe" />
                        {new Date(booking.preferred_date).toLocaleDateString("ru-RU")}
                      </span>
                    )}
                    {booking.preferred_time && (
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-taupe" />
                        {booking.preferred_time}
                      </span>
                    )}
                  </div>
                  {booking.message && (
                    <p className="mt-3 rounded-xl bg-secondary/60 p-3 text-sm text-foreground/80">
                      {booking.message}
                    </p>
                  )}
                  <p className="mt-3 text-xs text-muted-foreground">
                    Получена {new Date(booking.created_at).toLocaleString("ru-RU")}
                  </p>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-2">
                  <Select
                    value={booking.status}
                    onValueChange={(value) =>
                      updateStatus.mutate({ id: booking.id, status: value as BookingStatus })
                    }
                  >
                    <SelectTrigger className="w-[170px] rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new">Новая</SelectItem>
                      <SelectItem value="confirmed">Подтверждена</SelectItem>
                      <SelectItem value="cancelled">Отменена</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    variant="ghost"
                    className="rounded-full text-destructive hover:text-destructive"
                    onClick={() => {
                      if (window.confirm("Удалить заявку без возможности восстановления?")) {
                        removeBooking.mutate(booking.id);
                      }
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                    Удалить
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
