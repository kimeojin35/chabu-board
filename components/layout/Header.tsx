import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getCurrentUser } from "@/lib/supabase/queries";
import { signOut } from "@/app/auth/actions";

const NAV = [
  { href: "/board/bunyang", label: "캐분양" },
  { href: "/board/request", label: "리퀘" },
  { href: "/board/commission", label: "커미션" },
];

export async function Header() {
  const me = await getCurrentUser();

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-lg font-bold tracking-tight">
            <span className="text-primary">✦</span> chabu
          </Link>
          <nav className="hidden gap-6 md:flex">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          {me?.profile ? (
            <>
              <Link
                href={`/profile/${me.profile.username}`}
                className="flex items-center gap-2 rounded-full px-2 py-1 hover:bg-muted"
              >
                <Avatar className="h-6 w-6">
                  <AvatarImage src={me.profile.avatar_url ?? undefined} />
                  <AvatarFallback>{me.profile.display_name[0]}</AvatarFallback>
                </Avatar>
                <span className="text-xs font-medium">
                  {me.profile.display_name}
                </span>
              </Link>
              <Link
                href="/posts/new"
                className={buttonVariants({ size: "sm" })}
              >
                글쓰기
              </Link>
              <form action={signOut}>
                <button
                  type="submit"
                  className={buttonVariants({
                    size: "sm",
                    variant: "ghost",
                  })}
                >
                  로그아웃
                </button>
              </form>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className={buttonVariants({ size: "sm", variant: "ghost" })}
              >
                로그인
              </Link>
              <Link
                href="/posts/new"
                className={buttonVariants({ size: "sm" })}
              >
                글쓰기
              </Link>
            </>
          )}
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl gap-4 px-4 pb-2 md:hidden">
        {NAV.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            {n.label}
          </Link>
        ))}
      </div>
    </header>
  );
}
