import { notFound } from "next/navigation";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { PostGrid } from "@/components/post/PostGrid";
import { getPostsByCategory } from "@/lib/mock-data";
import {
  CATEGORY_DESC,
  CATEGORY_LABEL,
  type Category,
} from "@/lib/types";

const VALID: Category[] = ["bunyang", "request", "commission"];

function isCategory(value: string): value is Category {
  return (VALID as string[]).includes(value);
}

export default async function BoardPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!isCategory(category)) notFound();

  const posts = getPostsByCategory(category).sort(
    (a, b) => +new Date(b.createdAt) - +new Date(a.createdAt),
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <nav className="flex gap-4 text-sm text-muted-foreground">
            {VALID.map((c) => (
              <Link
                key={c}
                href={`/board/${c}`}
                className={
                  c === category
                    ? "font-semibold text-foreground"
                    : "hover:text-foreground"
                }
              >
                {CATEGORY_LABEL[c]}
              </Link>
            ))}
          </nav>
          <h1 className="mt-2 text-2xl font-bold">{CATEGORY_LABEL[category]}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {CATEGORY_DESC[category]}
          </p>
        </div>
        <Link
          href={`/posts/new?category=${category}`}
          className={buttonVariants()}
        >
          글쓰기
        </Link>
      </div>
      <PostGrid posts={posts} />
    </div>
  );
}

export function generateStaticParams() {
  return VALID.map((c) => ({ category: c }));
}
