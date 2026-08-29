import { createServerFn } from "@tanstack/react-start";

export type InstagramPost = {
  id: string;
  caption: string;
  permalink: string;
  imageUrl: string;
  mediaType: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  timestamp: string;
  likeCount: number;
  commentCount: number;
};

type GraphMedia = {
  id: string;
  caption?: string;
  media_type?: string;
  media_url?: string;
  thumbnail_url?: string;
  permalink?: string;
  timestamp?: string;
  like_count?: number;
  comments_count?: number;
};

export const getInstagramFeed = createServerFn({ method: "GET" }).handler(async () => {
  const token = process.env["INSTAGRAM_ACCESS_TOKEN"];
  if (!token) {
    return { posts: [] as InstagramPost[], error: "not_configured" as const };
  }

  try {
    const url = new URL("https://graph.instagram.com/me/media");
    url.searchParams.set(
      "fields",
      "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,like_count,comments_count",
    );
    url.searchParams.set("limit", "12");
    url.searchParams.set("access_token", token);

    const res = await fetch(url.toString());
    if (!res.ok) {
      console.error("Instagram API error", res.status, await res.text());
      return { posts: [] as InstagramPost[], error: "unavailable" as const };
    }

    const json = (await res.json()) as { data?: GraphMedia[] };
    const posts: InstagramPost[] = (json.data ?? [])
      .map((m) => ({
        id: m.id,
        caption: m.caption ?? "",
        permalink: m.permalink ?? "https://instagram.com/aizada_kosmetolog",
        imageUrl: (m.media_type === "VIDEO" ? m.thumbnail_url : m.media_url) ?? "",
        mediaType:
          m.media_type === "VIDEO"
            ? ("VIDEO" as const)
            : m.media_type === "CAROUSEL_ALBUM"
              ? ("CAROUSEL_ALBUM" as const)
              : ("IMAGE" as const),
        timestamp: m.timestamp ?? "",
        likeCount: m.like_count ?? 0,
        commentCount: m.comments_count ?? 0,
      }))
      .filter((p) => p.imageUrl.length > 0);

    return { posts, error: null };
  } catch (err) {
    console.error("Instagram fetch failed", err);
    return { posts: [] as InstagramPost[], error: "unavailable" as const };
  }
});
