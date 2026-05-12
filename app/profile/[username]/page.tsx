import { notFound } from "next/navigation";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { PostGrid } from "@/components/post/PostGrid";
import {
  getPostsByAuthor,
  getProfileByUsername,
} from "@/lib/supabase/queries";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const user = await getProfileByUsername(username);
  if (!user) notFound();

  const posts = await getPostsByAuthor(user.id);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <header className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
        <Avatar className="h-24 w-24">
          <AvatarImage src={user.avatar_url ?? undefined} alt={user.display_name} />
          <AvatarFallback>{user.display_name[0]}</AvatarFallback>
        </Avatar>
        <div className="flex-1 text-center sm:text-left">
          <h1 className="text-2xl font-bold">{user.display_name}</h1>
          <p className="text-sm text-muted-foreground">@{user.username}</p>
          {user.bio && (
            <p className="mt-3 text-sm whitespace-pre-wrap">{user.bio}</p>
          )}
          <div className="mt-3 flex flex-wrap justify-center gap-2 text-xs sm:justify-start">
            {user.twitter && (
              <Link
                href={`https://x.com/${user.twitter}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border px-3 py-1 hover:bg-muted"
              >
                X · @{user.twitter}
              </Link>
            )}
            {user.pixiv && (
              <Link
                href={`https://www.pixiv.net/users/${user.pixiv}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border px-3 py-1 hover:bg-muted"
              >
                Pixiv
              </Link>
            )}
            {user.postype && (
              <Link
                href={`https://www.postype.com/@${user.postype}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border px-3 py-1 hover:bg-muted"
              >
                Postype
              </Link>
            )}
          </div>
        </div>
        <Button size="sm" variant="outline">
          팔로우
        </Button>
      </header>

      <section className="mt-10">
        <h2 className="mb-4 text-lg font-semibold">
          작성한 글 {posts.length}
        </h2>
        <PostGrid posts={posts} />
      </section>
    </div>
  );
}
