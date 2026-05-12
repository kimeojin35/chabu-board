import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CommentForm } from "./CommentForm";
import { getPost, getCommentsByPost, getCurrentUser } from "@/lib/supabase/queries";
import { CATEGORY_LABEL, type Category } from "@/lib/types";
import { priceLabel, timeAgo } from "@/lib/format";

const META_LABEL: Record<string, string> = {
  name: "이름",
  gender: "성별",
  species: "종족",
  age: "나이",
};

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const fetched = await getPost(id);
  if (!fetched) notFound();
  const post = fetched;

  const comments = await getCommentsByPost(post.id);
  const me = await getCurrentUser();

  const category = post.category as Category;
  const author = post.author;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <nav className="text-xs text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          홈
        </Link>
        <span className="mx-1">/</span>
        <Link href={`/board/${category}`} className="hover:text-foreground">
          {CATEGORY_LABEL[category]}
        </Link>
      </nav>

      <header className="mt-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary">{CATEGORY_LABEL[category]}</Badge>
            {post.status === "closed" && (
              <Badge variant="destructive">마감</Badge>
            )}
          </div>
          <h1 className="mt-2 text-2xl font-bold">{post.title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {timeAgo(post.created_at)} · 댓글 {comments.length}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">가격</p>
          <p className="text-lg font-semibold">{priceLabel(post)}</p>
        </div>
      </header>

      {author && (
        <Link
          href={`/profile/${author.username}`}
          className="mt-4 flex items-center gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/40"
        >
          <Avatar className="h-10 w-10">
            <AvatarImage src={author.avatar_url ?? undefined} />
            <AvatarFallback>{author.display_name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="text-sm font-medium">{author.display_name}</p>
            <p className="text-xs text-muted-foreground">@{author.username}</p>
          </div>
          <Button size="sm" variant="outline">
            프로필 보기
          </Button>
        </Link>
      )}

      {post.images.length > 0 && (
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {post.images.map((src, i) => (
            <div
              key={i}
              className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-muted"
            >
              <Image
                src={src}
                alt={`${post.title} ${i + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      )}

      {post.character_meta && (
        <section className="mt-6 grid grid-cols-2 gap-3 rounded-lg border p-4 sm:grid-cols-4">
          {Object.entries(post.character_meta).map(([k, v]) =>
            v ? (
              <div key={k}>
                <p className="text-xs text-muted-foreground">
                  {META_LABEL[k] ?? k}
                </p>
                <p className="mt-0.5 text-sm font-medium">{String(v)}</p>
              </div>
            ) : null,
          )}
        </section>
      )}

      <section className="mt-6 whitespace-pre-wrap text-sm leading-relaxed">
        {post.body}
      </section>

      {post.tags.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-1.5">
          {post.tags.map((t) => (
            <Badge key={t} variant="outline">
              #{t}
            </Badge>
          ))}
        </div>
      )}

      <Separator className="my-8" />

      <section>
        <h2 className="text-lg font-semibold">댓글 {comments.length}</h2>
        <div className="mt-4 space-y-4">
          {comments.map((c) => (
            <div key={c.id} className="flex gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={c.author?.avatar_url ?? undefined} />
                <AvatarFallback>
                  {c.author?.display_name?.[0] ?? "?"}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm font-medium">
                  {c.author?.display_name ?? "탈퇴 사용자"}
                </p>
                <p className="mt-0.5 text-sm whitespace-pre-wrap">{c.body}</p>
                <p className="mt-1 text-[10px] text-muted-foreground">
                  {timeAgo(c.created_at)}
                </p>
              </div>
            </div>
          ))}
          {comments.length === 0 && (
            <p className="text-sm text-muted-foreground">
              아직 댓글이 없습니다.
            </p>
          )}
        </div>
        {me ? (
          <CommentForm postId={post.id} />
        ) : (
          <p className="mt-6 text-sm text-muted-foreground">
            <Link href="/login" className="underline">
              로그인
            </Link>{" "}
            후 댓글을 작성할 수 있어요.
          </p>
        )}
      </section>
    </div>
  );
}
