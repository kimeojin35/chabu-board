import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
  findUser,
  getCommentsByPost,
  getPost,
  MOCK_POSTS,
} from "@/lib/mock-data";
import { CATEGORY_LABEL } from "@/lib/types";
import { priceLabel, timeAgo } from "@/lib/format";

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = getPost(id);
  if (!post) notFound();

  const author = findUser(post.authorId);
  const comments = getCommentsByPost(post.id);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <nav className="text-xs text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          홈
        </Link>
        <span className="mx-1">/</span>
        <Link
          href={`/board/${post.category}`}
          className="hover:text-foreground"
        >
          {CATEGORY_LABEL[post.category]}
        </Link>
      </nav>

      <header className="mt-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary">{CATEGORY_LABEL[post.category]}</Badge>
            {post.status === "closed" && (
              <Badge variant="destructive">마감</Badge>
            )}
          </div>
          <h1 className="mt-2 text-2xl font-bold">{post.title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {timeAgo(post.createdAt)} · 좋아요 {post.likes} · 댓글{" "}
            {post.comments}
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
            <AvatarImage src={author.avatarUrl} alt={author.displayName} />
            <AvatarFallback>{author.displayName[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="text-sm font-medium">{author.displayName}</p>
            <p className="text-xs text-muted-foreground">@{author.username}</p>
          </div>
          <Button size="sm" variant="outline">
            프로필 보기
          </Button>
        </Link>
      )}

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

      {post.characterMeta && (
        <section className="mt-6 grid grid-cols-2 gap-3 rounded-lg border p-4 sm:grid-cols-4">
          {Object.entries(post.characterMeta).map(([k, v]) =>
            v ? (
              <div key={k}>
                <p className="text-xs text-muted-foreground">
                  {labelOf(k)}
                </p>
                <p className="mt-0.5 text-sm font-medium">{v}</p>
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

      <div className="mt-6 flex gap-2">
        <Button>좋아요</Button>
        <Button variant="outline">
          {post.category === "bunyang"
            ? "입양 신청"
            : post.category === "commission"
              ? "의뢰하기"
              : "신청하기"}
        </Button>
      </div>

      <Separator className="my-8" />

      <section>
        <h2 className="text-lg font-semibold">댓글 {comments.length}</h2>
        <div className="mt-4 space-y-4">
          {comments.map((c) => {
            const u = findUser(c.authorId);
            return (
              <div key={c.id} className="flex gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={u?.avatarUrl} />
                  <AvatarFallback>?</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm font-medium">{u?.displayName}</p>
                  <p className="mt-0.5 text-sm">{c.body}</p>
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    {timeAgo(c.createdAt)}
                  </p>
                </div>
              </div>
            );
          })}
          {comments.length === 0 && (
            <p className="text-sm text-muted-foreground">
              아직 댓글이 없습니다.
            </p>
          )}
        </div>

        <form className="mt-6 flex flex-col gap-2">
          <Textarea placeholder="댓글을 입력하세요" rows={3} />
          <Button type="submit" className="self-end" size="sm">
            등록
          </Button>
        </form>
      </section>
    </div>
  );
}

const META_LABEL: Record<string, string> = {
  name: "이름",
  gender: "성별",
  species: "종족",
  age: "나이",
};
function labelOf(key: string) {
  return META_LABEL[key] ?? key;
}

export function generateStaticParams() {
  return MOCK_POSTS.map((p) => ({ id: p.id }));
}
