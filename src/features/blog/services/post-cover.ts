import { getTempleCover } from "@/features/temples/services/temple-photos";
import type { SilhouetteVariant, Tint } from "@/features/temples/types";
import type { BlogPost } from "../types";
import { getPostTemples } from "./blog-repository";

/** Brand gradient for posts that are not about a specific temple */
const DEFAULT_TINT: Tint = ["#F9C46B", "#7A1F2B"];

export interface PostCover {
  src: string | null;
  /** Gradient + silhouette shown behind (or instead of) the photo */
  tint: Tint;
  silhouette: SilhouetteVariant;
}

/** The post's own cover image, else the photo and tint of its first related temple */
export async function getPostCover(post: BlogPost): Promise<PostCover> {
  const temple = (await getPostTemples(post))[0];
  const src = post.coverImage ?? (temple ? await getTempleCover(temple) : null);
  return { src, tint: temple?.tint ?? DEFAULT_TINT, silhouette: temple?.silhouette ?? 0 };
}
