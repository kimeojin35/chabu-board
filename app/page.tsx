import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { PostGrid } from "@/components/post/PostGrid";
import { MOCK_POSTS } from "@/lib/mock-data";
import { CATEGORY_LABEL, CATEGORY_DESC, type Category } from "@/lib/types";

const CATEGORIES: Category[] = ["bunyang", "request", "commission"];

export default function HomePage() {
  const latest = [...MOCK_POSTS]
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    .slice(0, 8);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <section className="rounded-2xl border bg-gradient-to-br from-primary/10 to-transparent p-8">
        <h1 className="text-2xl font-bold md:text-3xl">
          ✦ 캐분양 · 리퀘 · 커미션 ✦
        </h1>
        <p className="mt-2 text-sm text-muted-foreground md:text-base">
          그림 작가와 입양자/의뢰자가 만나는 공간. 깔끔한 게시판, 친절한 분위기.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/posts/new" className={buttonVariants()}>
            글쓰기
          </Link>
          <Link
            href="/board/bunyang"
            className={buttonVariants({ variant: "outline" })}
          >
            캐분양 둘러보기
          </Link>
        </div>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-3">
        {CATEGORIES.map((c) => (
          <Link
            key={c}
            href={`/board/${c}`}
            className="rounded-lg border p-5 transition-colors hover:bg-muted/50"
          >
            <h2 className="text-lg font-semibold">{CATEGORY_LABEL[c]}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {CATEGORY_DESC[c]}
            </p>
          </Link>
        ))}
      </section>

      <section className="mt-12">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-xl font-semibold">최근 게시글</h2>
          <Link
            href="/board/bunyang"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            전체보기 →
          </Link>
        </div>
        <PostGrid posts={latest} />
      </section>
    </div>
  );
}
