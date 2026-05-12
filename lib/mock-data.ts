import type { Comment, Post, User } from "./types";

export const MOCK_USERS: User[] = [
  {
    id: "u1",
    username: "moonpaint",
    displayName: "달그림",
    avatarUrl: "https://api.dicebear.com/9.x/lorelei/svg?seed=moonpaint",
    bio: "오리지널 캐릭터 디자이너 / 캐분양 위주",
    twitter: "moonpaint_oc",
    postype: "moonpaint",
  },
  {
    id: "u2",
    username: "yuzuink",
    displayName: "유즈잉크",
    avatarUrl: "https://api.dicebear.com/9.x/lorelei/svg?seed=yuzuink",
    bio: "수채화 풍 일러스트레이터 / 커미션 상시 오픈",
    twitter: "yuzuink",
    pixiv: "12345678",
  },
  {
    id: "u3",
    username: "soda_ch",
    displayName: "소다",
    avatarUrl: "https://api.dicebear.com/9.x/lorelei/svg?seed=soda",
    bio: "리퀘 환영 / 친목 환영",
    twitter: "soda_ch",
  },
  {
    id: "u4",
    username: "miku_draws",
    displayName: "미쿠",
    avatarUrl: "https://api.dicebear.com/9.x/lorelei/svg?seed=miku",
    bio: "픽셀아트 + SD 캐릭터 전문",
    twitter: "miku_draws",
  },
];

const IMG = (seed: string, w = 800, h = 1000) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const MOCK_POSTS: Post[] = [
  {
    id: "p1",
    category: "bunyang",
    title: "✦ 별빛 토끼 수인 캐분양 ✦",
    body: "은하 모티브의 토끼 수인입니다. 도안권 양도 + 2차창작 자유.\n친목캐 환영, 학원물 등 어디든 잘 어울려요.",
    images: [IMG("bunny1"), IMG("bunny2")],
    tags: ["수인", "은하", "여캐", "양도가능"],
    priceType: "paid",
    price: 35000,
    authorId: "u1",
    createdAt: "2026-05-10T14:32:00Z",
    likes: 42,
    comments: 7,
    status: "open",
    characterMeta: {
      name: "루나",
      gender: "여",
      species: "토끼 수인",
      age: "18세 설정",
    },
  },
  {
    id: "p2",
    category: "bunyang",
    title: "교복 컨셉 남캐 무료분양",
    body: "오랜만의 무료분양입니다. 신청 양식 댓글에 적어주세요.\n선착순 X, 사연 매칭",
    images: [IMG("uniform1")],
    tags: ["남캐", "교복", "무료분양"],
    priceType: "free",
    authorId: "u3",
    createdAt: "2026-05-11T09:00:00Z",
    likes: 128,
    comments: 31,
    status: "open",
    characterMeta: {
      gender: "남",
      species: "인간",
      age: "고2",
    },
  },
  {
    id: "p3",
    category: "request",
    title: "리퀘 5명 받습니다 (반신)",
    body: "반신 채색 리퀘 5명 받아요. 댓글에 캐릭터 시트 or 도안 링크 남겨주세요.\n마감: 다음 주말",
    images: [IMG("req1")],
    tags: ["반신", "채색", "5명"],
    priceType: "free",
    authorId: "u2",
    createdAt: "2026-05-11T18:20:00Z",
    likes: 89,
    comments: 23,
    status: "open",
  },
  {
    id: "p4",
    category: "request",
    title: "낙서 리퀘 받습니다 (선착 10)",
    body: "가벼운 낙서 리퀘 10명. 표정/포즈 자유로 그려드려요.",
    images: [IMG("doodle1")],
    tags: ["낙서", "선착", "10명"],
    priceType: "free",
    authorId: "u4",
    createdAt: "2026-05-09T22:10:00Z",
    likes: 56,
    comments: 18,
    status: "closed",
  },
  {
    id: "p5",
    category: "commission",
    title: "수채화 커미션 상시 오픈 (3종)",
    body: "반신 25,000원 / 전신 45,000원 / SD 15,000원\n샘플은 프로필 참고. DM으로 문의 주세요.",
    images: [IMG("comm1"), IMG("comm2"), IMG("comm3")],
    tags: ["수채화", "상시", "반신/전신/SD"],
    priceType: "paid",
    price: 15000,
    authorId: "u2",
    createdAt: "2026-05-08T11:00:00Z",
    likes: 210,
    comments: 12,
    status: "open",
  },
  {
    id: "p6",
    category: "commission",
    title: "픽셀아트 커미션 (도트 32x32~64x64)",
    body: "도트 캐릭터 그려드립니다. 1마리 12,000원부터. 애니메이션은 +5,000원",
    images: [IMG("pixel1")],
    tags: ["픽셀아트", "도트", "SD"],
    priceType: "paid",
    price: 12000,
    authorId: "u4",
    createdAt: "2026-05-07T15:45:00Z",
    likes: 73,
    comments: 9,
    status: "open",
  },
  {
    id: "p7",
    category: "bunyang",
    title: "악마 컨셉 여캐 (가격 협의)",
    body: "다크판타지 컨셉. 도안 + 설정 시트 포함.\n매칭 후 가격 협의합니다.",
    images: [IMG("devil1"), IMG("devil2")],
    tags: ["여캐", "악마", "다크판타지"],
    priceType: "negotiable",
    authorId: "u1",
    createdAt: "2026-05-06T20:30:00Z",
    likes: 167,
    comments: 25,
    status: "open",
    characterMeta: {
      name: "녹스",
      gender: "여",
      species: "악마",
    },
  },
  {
    id: "p8",
    category: "request",
    title: "스케치 리퀘 (선착 3)",
    body: "흑백 스케치 리퀘 3명만. 댓글로 신청",
    images: [IMG("sketch1")],
    tags: ["스케치", "흑백", "3명"],
    priceType: "free",
    authorId: "u3",
    createdAt: "2026-05-05T13:00:00Z",
    likes: 34,
    comments: 8,
    status: "closed",
  },
];

export const MOCK_COMMENTS: Comment[] = [
  {
    id: "c1",
    postId: "p1",
    authorId: "u2",
    body: "너무 예뻐요... 입양 신청 가능할까요?",
    createdAt: "2026-05-10T15:00:00Z",
  },
  {
    id: "c2",
    postId: "p1",
    authorId: "u3",
    body: "도안 너무 좋다 ㅠㅠ 가격이 합리적이네요",
    createdAt: "2026-05-10T16:20:00Z",
  },
  {
    id: "c3",
    postId: "p5",
    authorId: "u1",
    body: "샘플 너무 좋아요, DM 드릴게요!",
    createdAt: "2026-05-08T13:10:00Z",
  },
];

export function findUser(id: string) {
  return MOCK_USERS.find((u) => u.id === id);
}

export function findUserByUsername(username: string) {
  return MOCK_USERS.find((u) => u.username === username);
}

export function getPostsByCategory(category: Post["category"]) {
  return MOCK_POSTS.filter((p) => p.category === category);
}

export function getPost(id: string) {
  return MOCK_POSTS.find((p) => p.id === id);
}

export function getCommentsByPost(postId: string) {
  return MOCK_COMMENTS.filter((c) => c.postId === postId);
}

export function getPostsByAuthor(authorId: string) {
  return MOCK_POSTS.filter((p) => p.authorId === authorId);
}
