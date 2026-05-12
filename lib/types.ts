import type { Database } from "@/lib/supabase/database.types";

export type Category = "bunyang" | "request" | "commission";
export type PriceType = "free" | "paid" | "negotiable";

export const CATEGORY_LABEL: Record<Category, string> = {
  bunyang: "캐분양",
  request: "리퀘",
  commission: "커미션",
};

export const CATEGORY_DESC: Record<Category, string> = {
  bunyang: "자작 캐릭터를 분양하거나 입양받으세요",
  request: "타인의 캐릭터를 그려주는 리퀘스트",
  commission: "유료 그림 의뢰 모집/신청",
};

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type PostRow = Database["public"]["Tables"]["posts"]["Row"];
export type CommentRow = Database["public"]["Tables"]["comments"]["Row"];

export type PostWithAuthor = PostRow & { author: Profile | null };
export type CommentWithAuthor = CommentRow & { author: Profile | null };
