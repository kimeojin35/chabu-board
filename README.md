# chabu

캐분양 · 리퀘 · 커미션 커뮤니티.

> 그림 작가와 입양자/의뢰자를 잇는 게시판형 커뮤니티. 기존 카페·밴드 기반 커뮤니티의 한계(검색·필터·이미지 갤러리 부족, 일관된 양식 부재)를 해결하는 게 목표.

## 기술 스택

- **Next.js 16** (App Router, Turbopack)
- **React 19** + **TypeScript 5**
- **Tailwind CSS 4** + **shadcn/ui (Nova preset, base-ui 기반)**
- 인증/DB/스토리지: **Supabase** (Phase B에서 연동)
- 배포: **Vercel** (Phase C)

## 폴더 구조

```
app/
  page.tsx                    # 홈 (최근 피드 + 카테고리 카드)
  board/[category]/page.tsx   # 카테고리 게시판 (bunyang/request/commission)
  posts/[id]/page.tsx         # 게시글 상세 + 댓글
  posts/new/page.tsx          # 글쓰기 (카테고리별 양식)
  profile/[username]/page.tsx # 작성자 프로필
  login/page.tsx              # 로그인
components/
  layout/Header.tsx, Footer.tsx
  post/PostCard.tsx, PostGrid.tsx
  ui/*                        # shadcn 컴포넌트
lib/
  types.ts                    # 도메인 타입
  mock-data.ts                # Phase A 데모 데이터
  format.ts                   # 가격/시간 포맷
```

## 카테고리

- **캐분양**: 자작 캐릭터를 분양/입양 (가격·도안권 명시, 캐릭터 시트 필드)
- **리퀘**: 타인 캐릭터를 그려주는 리퀘스트 모집/신청
- **커미션**: 유료 그림 의뢰 모집/신청

## 로드맵

- **Phase A** (현재): UI/페이지 골격 + 목 데이터 ✅
- **Phase B**: Supabase Auth/DB/Storage 연동, 실제 CRUD
- **Phase C**: Vercel 배포, 알림, 결제(선택), 신고/관리자

## 개발

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 프로덕션 빌드
npm run lint
```
