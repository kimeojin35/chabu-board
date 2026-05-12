import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export default function LoginPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-6 px-4 py-12">
      <div className="text-center">
        <Link href="/" className="text-xl font-bold">
          <span className="text-primary">✦</span> chabu
        </Link>
        <h1 className="mt-4 text-xl font-semibold">로그인</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          이메일 또는 소셜 계정으로 로그인
        </p>
      </div>

      <form className="flex flex-col gap-4">
        <div>
          <Label htmlFor="email">이메일</Label>
          <Input id="email" type="email" placeholder="you@example.com" className="mt-2" />
        </div>
        <div>
          <Label htmlFor="password">비밀번호</Label>
          <Input id="password" type="password" className="mt-2" />
        </div>
        <Button type="submit">로그인</Button>
      </form>

      <Separator />

      <div className="flex flex-col gap-2">
        <Button variant="outline">Google로 계속하기</Button>
        <Button variant="outline">X(Twitter)로 계속하기</Button>
      </div>

      <p className="text-center text-xs text-muted-foreground">
        Phase B에서 Supabase Auth 연동 예정
      </p>
    </div>
  );
}
