"use client";

import { useActionState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { createComment, type PostFormState } from "@/app/posts/actions";

export function CommentForm({ postId }: { postId: string }) {
  const [state, action, pending] = useActionState<PostFormState, FormData>(
    createComment,
    null,
  );
  const ref = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state === null && ref.current) ref.current.reset();
  }, [state]);

  return (
    <form ref={ref} action={action} className="mt-6 flex flex-col gap-2">
      <input type="hidden" name="postId" value={postId} />
      <Textarea
        name="body"
        required
        rows={3}
        placeholder="댓글을 입력하세요"
      />
      {state?.error && (
        <p className="text-xs text-destructive">{state.error}</p>
      )}
      <Button type="submit" className="self-end" size="sm" disabled={pending}>
        {pending ? "등록 중..." : "등록"}
      </Button>
    </form>
  );
}
