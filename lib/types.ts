export type Category = "bunyang" | "request" | "commission";

export const CATEGORY_LABEL: Record<Category, string> = {
  bunyang: "캐분양",
  request: "리퀘",
  commission: "커미션",
};

export const CATEGORY_DESC: Record<Category, string> = {
  bunyang: "자작 캐릭터를 분양하거나 입양받으세요",
  request: "타인의 캐릭터를 그려주는 리퀘스트",
  commission: "유료 그림 의뢰 모집/신청",
};

export type PriceType = "free" | "paid" | "negotiable";

export type User = {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
  twitter?: string;
  pixiv?: string;
  postype?: string;
};

export type Post = {
  id: string;
  category: Category;
  title: string;
  body: string;
  images: string[];
  tags: string[];
  priceType: PriceType;
  price?: number;
  authorId: string;
  createdAt: string;
  likes: number;
  comments: number;
  status: "open" | "closed";
  characterMeta?: {
    name?: string;
    gender?: string;
    species?: string;
    age?: string;
  };
};

export type Comment = {
  id: string;
  postId: string;
  authorId: string;
  body: string;
  createdAt: string;
};
