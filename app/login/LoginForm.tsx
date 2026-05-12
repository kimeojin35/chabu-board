"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { signIn, signUp } from "@/app/auth/actions";

type State = { error?: string; success?: string } | null;

export function LoginForm() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [signInState, signInAction, signInPending] = useActionState<
    State,
    FormData
  >(signIn, null);
  const [signUpState, signUpAction, signUpPending] = useActionState<
    State,
    FormData
  >(signUp, null);

  const state = mode === "signin" ? signInState : signUpState;

  return (
    <>
      <Tabs value={mode} onValueChange={(v) => setMode(v as typeof mode)}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="signin">로그인</TabsTrigger>
          <TabsTrigger value="signup">회원가입</TabsTrigger>
        </TabsList>
      </Tabs>

      {mode === "signin" ? (
        <form action={signInAction} className="flex flex-col gap-4">
          <div>
            <Label htmlFor="email">이메일</Label>
            <Input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="password">비밀번호</Label>
            <Input
              id="password"
              name="password"
              type="password"
              required
              className="mt-2"
            />
          </div>
          <Button type="submit" disabled={signInPending}>
            {signInPending ? "로그인 중..." : "로그인"}
          </Button>
        </form>
      ) : (
        <form action={signUpAction} className="flex flex-col gap-4">
          <div>
            <Label htmlFor="su-email">이메일</Label>
            <Input
              id="su-email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="su-username">유저네임</Label>
            <Input
              id="su-username"
              name="username"
              required
              minLength={3}
              maxLength={20}
              placeholder="moonpaint"
              className="mt-2"
            />
            <p className="mt-1 text-xs text-muted-foreground">
              영문/숫자/_ 3~20자. URL에 사용됩니다.
            </p>
          </div>
          <div>
            <Label htmlFor="su-displayName">표시 이름</Label>
            <Input
              id="su-displayName"
              name="displayName"
              placeholder="달그림"
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="su-password">비밀번호</Label>
            <Input
              id="su-password"
              name="password"
              type="password"
              required
              minLength={6}
              className="mt-2"
            />
          </div>
          <Button type="submit" disabled={signUpPending}>
            {signUpPending ? "가입 중..." : "회원가입"}
          </Button>
        </form>
      )}

      {state?.error && (
        <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {state.error}
        </p>
      )}
      {state?.success && (
        <p className="rounded-md bg-primary/10 px-3 py-2 text-sm text-primary">
          {state.success}
        </p>
      )}

      <Separator />
      <p className="text-center text-xs text-muted-foreground">
        소셜 로그인은 Phase B-3에서 추가 예정
      </p>
    </>
  );
}
