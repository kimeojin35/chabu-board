"use client";

import { useActionState, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { createPost, type PostFormState } from "@/app/posts/actions";
import {
  CATEGORY_DESC,
  CATEGORY_LABEL,
  type Category,
  type PriceType,
} from "@/lib/types";

const CATEGORIES: Category[] = ["bunyang", "request", "commission"];

function isCategory(v: string | null): v is Category {
  return v !== null && (CATEGORIES as string[]).includes(v);
}

export function NewPostForm() {
  const search = useSearchParams();
  const initial = search.get("category");
  const [category, setCategory] = useState<Category>(
    isCategory(initial) ? initial : "bunyang",
  );
  const [priceType, setPriceType] = useState<PriceType>("paid");
  const [state, action, pending] = useActionState<PostFormState, FormData>(
    createPost,
    null,
  );

  return (
    <>
      <Tabs
        value={category}
        onValueChange={(v) => setCategory(v as Category)}
        className="mt-6"
      >
        <TabsList className="grid w-full grid-cols-3">
          {CATEGORIES.map((c) => (
            <TabsTrigger key={c} value={c}>
              {CATEGORY_LABEL[c]}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <p className="mt-2 text-xs text-muted-foreground">
        {CATEGORY_DESC[category]}
      </p>

      <form action={action} className="mt-6 flex flex-col gap-5">
        <input type="hidden" name="category" value={category} />
        <input type="hidden" name="priceType" value={priceType} />

        <div>
          <Label htmlFor="title">제목</Label>
          <Input
            id="title"
            name="title"
            required
            placeholder={
              category === "bunyang"
                ? "예) ✦ 별빛 토끼 수인 캐분양 ✦"
                : category === "request"
                  ? "예) 리퀘 5명 받습니다 (반신)"
                  : "예) 수채화 커미션 상시 오픈"
            }
            className="mt-2"
          />
        </div>

        <div>
          <Label htmlFor="images">이미지 URL (줄바꿈으로 여러 장)</Label>
          <Textarea
            id="images"
            name="images"
            rows={3}
            placeholder={"https://example.com/image1.jpg\nhttps://example.com/image2.jpg"}
            className="mt-2"
          />
          <p className="mt-1 text-xs text-muted-foreground">
            첫 URL이 썸네일로 사용됩니다. 파일 업로드는 Phase B-3에서 지원합니다.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label>가격 유형</Label>
            <Select
              value={priceType}
              onValueChange={(v) => setPriceType(v as PriceType)}
            >
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="paid">유료</SelectItem>
                <SelectItem value="free">무료</SelectItem>
                <SelectItem value="negotiable">협의</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {priceType === "paid" && (
            <div>
              <Label htmlFor="price">시작 가격 (원)</Label>
              <Input
                id="price"
                name="price"
                type="number"
                min={0}
                placeholder="예) 15000"
                className="mt-2"
              />
            </div>
          )}
        </div>

        {category === "bunyang" && (
          <fieldset className="grid grid-cols-2 gap-3 rounded-lg border p-4">
            <legend className="px-1 text-xs text-muted-foreground">
              캐릭터 정보
            </legend>
            <div>
              <Label htmlFor="charName">이름</Label>
              <Input
                id="charName"
                name="charName"
                placeholder="예) 루나"
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="charGender">성별</Label>
              <Input
                id="charGender"
                name="charGender"
                placeholder="예) 여"
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="charSpecies">종족</Label>
              <Input
                id="charSpecies"
                name="charSpecies"
                placeholder="예) 토끼 수인"
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="charAge">나이</Label>
              <Input
                id="charAge"
                name="charAge"
                placeholder="예) 18세"
                className="mt-2"
              />
            </div>
          </fieldset>
        )}

        <div>
          <Label htmlFor="tags">태그 (쉼표로 구분)</Label>
          <Input
            id="tags"
            name="tags"
            placeholder="예) 수인, 여캐, 양도가능"
            className="mt-2"
          />
        </div>

        <div>
          <Label htmlFor="body">본문</Label>
          <Textarea
            id="body"
            name="body"
            rows={8}
            placeholder="설명, 신청 양식, 주의사항 등을 자유롭게 작성하세요."
            className="mt-2"
          />
        </div>

        {state?.error && (
          <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {state.error}
          </p>
        )}

        <div className="flex justify-end gap-2">
          <Button type="submit" disabled={pending}>
            {pending ? "등록 중..." : "등록"}
          </Button>
        </div>
      </form>
    </>
  );
}
