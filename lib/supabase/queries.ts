import { createClient } from "@/lib/supabase/server";
import type {
  Category,
  CommentWithAuthor,
  PostWithAuthor,
  Profile,
} from "@/lib/types";

const POST_SELECT = "*, author:profiles!posts_author_id_fkey(*)";
const COMMENT_SELECT = "*, author:profiles!comments_author_id_fkey(*)";

export async function getPosts(opts?: {
  category?: Category;
  limit?: number;
}): Promise<PostWithAuthor[]> {
  const supabase = await createClient();
  let q = supabase
    .from("posts")
    .select(POST_SELECT)
    .order("created_at", { ascending: false });

  if (opts?.category) q = q.eq("category", opts.category);
  if (opts?.limit) q = q.limit(opts.limit);

  const { data, error } = await q;
  if (error) throw error;
  return (data ?? []) as unknown as PostWithAuthor[];
}

export async function getPost(id: string): Promise<PostWithAuthor | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select(POST_SELECT)
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data as unknown as PostWithAuthor | null;
}

export async function getCommentsByPost(
  postId: string,
): Promise<CommentWithAuthor[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("comments")
    .select(COMMENT_SELECT)
    .eq("post_id", postId)
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data ?? []) as unknown as CommentWithAuthor[];
}

export async function getProfileByUsername(
  username: string,
): Promise<Profile | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("username", username)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function getPostsByAuthor(
  authorId: string,
): Promise<PostWithAuthor[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select(POST_SELECT)
    .eq("author_id", authorId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as unknown as PostWithAuthor[];
}

export async function getCurrentUser(): Promise<{
  user: { id: string; email?: string };
  profile: Profile | null;
} | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();
  return { user: { id: user.id, email: user.email }, profile };
}
