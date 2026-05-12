import { PostCard } from "./PostCard";
import type { PostWithAuthor } from "@/lib/types";

export function PostGrid({ posts }: { posts: PostWithAuthor[] }) {
  if (posts.length === 0) {
    return (
      <div className="rounded-md border border-dashed py-16 text-center text-sm text-muted-foreground">
        아직 게시글이 없어요. 첫 글을 작성해보세요!
      </div>
    );
  }
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
      {posts.map((p) => (
        <PostCard key={p.id} post={p} />
      ))}
    </div>
  );
}
