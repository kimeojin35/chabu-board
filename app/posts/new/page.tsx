import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { NewPostForm } from "./NewPostForm";
import { getCurrentUser } from "@/lib/supabase/queries";

export default async function NewPostPage() {
  const me = await getCurrentUser();
  if (!me) {
    redirect("/login?next=/posts/new");
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="text-2xl font-bold">글쓰기</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        카테고리에 맞는 양식으로 작성해주세요.{" "}
        <Link href="/" className="underline">
          홈으로
        </Link>
      </p>
      <Suspense
        fallback={
          <div className="mt-8 text-sm text-muted-foreground">로딩 중…</div>
        }
      >
        <NewPostForm />
      </Suspense>
    </div>
  );
}
