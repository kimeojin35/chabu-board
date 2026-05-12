"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Category, PriceType } from "@/lib/types";

export type PostFormState = { error?: string } | null;

export async function createPost(_: PostFormState, formData: FormData): Promise<PostFormState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "로그인이 필요합니다." };

  const category = String(formData.get("category") ?? "") as Category;
  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  const priceType = String(formData.get("priceType") ?? "paid") as PriceType;
  const priceRaw = String(formData.get("price") ?? "").trim();
  const price = priceType === "paid" && priceRaw ? Number(priceRaw) : null;
  const tags = String(formData.get("tags") ?? "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  const imagesRaw = String(formData.get("images") ?? "").trim();
  const images = imagesRaw
    ? imagesRaw
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  if (!["bunyang", "request", "commission"].includes(category))
    return { error: "카테고리가 올바르지 않습니다." };
  if (!title) return { error: "제목을 입력하세요." };

  const characterMeta =
    category === "bunyang"
      ? {
          name: String(formData.get("charName") ?? "").trim() || undefined,
          gender: String(formData.get("charGender") ?? "").trim() || undefined,
          species:
            String(formData.get("charSpecies") ?? "").trim() || undefined,
          age: String(formData.get("charAge") ?? "").trim() || undefined,
        }
      : null;

  const { data, error } = await supabase
    .from("posts")
    .insert({
      author_id: user.id,
      category,
      title,
      body,
      images,
      tags,
      price_type: priceType,
      price,
      character_meta: characterMeta,
    })
    .select("id")
    .single();

  if (error) return { error: error.message };

  revalidatePath("/");
  revalidatePath(`/board/${category}`);
  redirect(`/posts/${data.id}`);
}

export async function createComment(_: PostFormState, formData: FormData): Promise<PostFormState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "로그인이 필요합니다." };

  const postId = String(formData.get("postId") ?? "");
  const body = String(formData.get("body") ?? "").trim();
  if (!postId || !body) return { error: "내용을 입력하세요." };

  const { error } = await supabase
    .from("comments")
    .insert({ post_id: postId, author_id: user.id, body });
  if (error) return { error: error.message };

  revalidatePath(`/posts/${postId}`);
  return null;
}
