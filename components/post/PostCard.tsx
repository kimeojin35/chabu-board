import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { findUser } from "@/lib/mock-data";
import { CATEGORY_LABEL, type Post } from "@/lib/types";
import { priceLabel, timeAgo } from "@/lib/format";

export function PostCard({ post }: { post: Post }) {
  const author = findUser(post.authorId);
  const cover = post.images[0];

  return (
    <Link href={`/posts/${post.id}`} className="group block">
      <Card className="overflow-hidden h-full transition-shadow hover:shadow-md py-0 gap-0">
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
          {cover && (
            <Image
              src={cover}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform group-hover:scale-105"
            />
          )}
          <div className="absolute left-2 top-2 flex gap-1">
            <Badge variant="secondary">{CATEGORY_LABEL[post.category]}</Badge>
            {post.status === "closed" && (
              <Badge variant="destructive">마감</Badge>
            )}
          </div>
        </div>
        <CardContent className="p-3">
          <h3 className="line-clamp-1 text-sm font-semibold">{post.title}</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            {priceLabel(post)}
          </p>
          <div className="mt-2 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Avatar className="h-5 w-5">
                <AvatarImage src={author?.avatarUrl} alt={author?.displayName} />
                <AvatarFallback>?</AvatarFallback>
              </Avatar>
              <span className="text-xs text-muted-foreground">
                {author?.displayName}
              </span>
            </div>
            <span className="text-[10px] text-muted-foreground">
              {timeAgo(post.createdAt)}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
