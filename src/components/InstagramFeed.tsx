import { useQuery } from "@tanstack/react-query";
import { Heart, Instagram, MessageCircle, Play, Layers, ArrowUpRight } from "lucide-react";
import { getInstagramFeed, type InstagramPost } from "@/lib/instagram.functions";

const PROFILE_URL = "https://instagram.com/aizada_kosmetolog";

function formatDate(iso: string) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
  });
}

function PostCard({ post }: { post: InstagramPost }) {
  return (
    <a
      href={post.permalink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={post.caption.slice(0, 120) || "Публикация Instagram"}
      className="group relative aspect-square overflow-hidden rounded-2xl bg-muted shadow-sm ring-1 ring-border/50 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:ring-border"
    >
      <img
        src={post.imageUrl}
        alt={post.caption.slice(0, 120) || "Публикация Instagram"}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />

      {/* Media type badge */}
      <span className="absolute right-2.5 top-2.5 z-10 rounded-full bg-background/85 p-2 shadow-sm backdrop-blur-sm">
        {post.mediaType === "VIDEO" ? (
          <Play className="h-4 w-4 fill-foreground text-foreground" />
        ) : post.mediaType === "CAROUSEL_ALBUM" ? (
          <Layers className="h-4 w-4 text-foreground" />
        ) : (
          <Instagram className="h-4 w-4 text-foreground" />
        )}
      </span>

      {/* Video center play button */}
      {post.mediaType === "VIDEO" && (
        <span className="absolute inset-0 flex items-center justify-center transition-opacity duration-300 group-hover:opacity-0">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-background/80 shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-90">
            <Play className="ml-1 h-6 w-6 fill-foreground text-foreground" />
          </span>
        </span>
      )}

      {/* Hover overlay */}
      <span className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-foreground/85 via-foreground/30 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        {post.caption && (
          <span className="line-clamp-3 text-xs leading-relaxed text-background/95 sm:text-sm">
            {post.caption}
          </span>
        )}
        <span className="mt-2 flex items-center gap-3 text-[11px] font-medium text-background/90 sm:text-xs">
          {post.likeCount > 0 && (
            <span className="flex items-center gap-1">
              <Heart className="h-3.5 w-3.5 fill-background" />
              {post.likeCount}
            </span>
          )}
          {post.commentCount > 0 && (
            <span className="flex items-center gap-1">
              <MessageCircle className="h-3.5 w-3.5" />
              {post.commentCount}
            </span>
          )}
          <span className="ml-auto flex items-center gap-1">
            {formatDate(post.timestamp)}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </span>
      </span>
    </a>
  );
}

export function InstagramFeed() {
  const { data, isLoading } = useQuery({
    queryKey: ["instagram-feed"],
    queryFn: () => getInstagramFeed(),
    staleTime: 1000 * 60 * 30,
  });

  const posts = data?.posts ?? [];

  return (
    <section id="works" className="section-padding bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-taupe">Мои работы</p>
          <h2 className="mt-3 font-display text-4xl font-medium text-foreground sm:text-5xl">
            Лента Instagram
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Свежие работы, результаты «до и после» и будни практики — обновляются автоматически
            из профиля{" "}
            <a
              href={PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline underline-offset-4"
            >
              @aizada_kosmetolog
            </a>
            .
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {isLoading &&
            Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-square animate-pulse rounded-2xl bg-muted" />
            ))}

          {!isLoading && posts.map((post) => <PostCard key={post.id} post={post} />)}
        </div>

        {!isLoading && posts.length === 0 && (
          <p className="mt-10 text-center text-sm text-muted-foreground">
            Лента временно недоступна. Смотрите все работы в{" "}
            <a
              href={PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline underline-offset-4"
            >
              Instagram
            </a>
            .
          </p>
        )}

        <div className="mt-10 text-center">
          <a
            href={PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-background"
          >
            <Instagram className="h-4 w-4" />
            Смотреть профиль
          </a>
        </div>
      </div>
    </section>
  );
}
