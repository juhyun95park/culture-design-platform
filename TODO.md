# Local Insight - TODO 리스트

> PRD, 스토리보드 기준, 최근 이전 기준 MVP 기반 작업 정리  
> 목표: 문화예술·디자이너·공공사업 관계자를 위한 통합 인사이트 플랫폼 리듀스

---

## Phase 1: 기반 구축 & 환경 설정

- [x] 프로젝트 셋업
  - [x] 환경변수 설정 (`.env`)
    - [x] 공공데이터 API Key (문화, 정책, 사업, 지역 등 공공 API 키)
    - [ ] Clerk 인증 키
    - [ ] Supabase URL / Anon Key
- [ ] 인증 구축 검토
  - [ ] Clerk Provider 설정
  - [ ] 로그인 / 로그아웃 플로우 검증
- [x] 공공데이터 API 클라이언트 구축
  - [x] `lib/api/public-data-api.ts` 생성
    - [x] `getAssetsByRegion()` – 지역별 자산 조회 스펙
    - [x] `getAssetsByCategory()` – 카테고리별 조회 스펙
    - [ ] `searchAssets()` – 키워드 기반 검색
    - [x] 공통 파라미터 처리 (page, size, format)
    - [x] API 에러 처리 및 fallback 로직
- [x] 타입 정의
  - [x] `lib/types/asset.ts`
    - [x] `LocalAsset`
    - [x] `AssetCategory`
    - [x] `Region`
  - [x] `lib/types/insight.ts`
    - [x] `RegionInsight`
    - [x] `CategoryInsight`
- [x] 베이스 레이아웃 구축
  - [x] `app/layout.tsx`
    - [x] 메타데이터 설정
    - [x] 공통 Header / Footer
  - [x] `components/Navbar.tsx`
    - [x] 로고
    - [x] 검색 트리거
    - [x] 북마크 / 로그인 토글
- [x] 공통 UI 컴포넌트
  - [x] Loading / Skeleton
  - [x] Empty State
  - [x] Error Message
  - [x] Toast (알림)

---

## Phase 2: 홈 / 탐색 페이지 (`/`)

- [x] 인사이트 기반 구축
  - [x] `app/page.tsx`
    - [x] 검색 중심 레이아웃
    - [x] 필터 영역 + 카드 영역 분리
- [x] 자산 카드 컴포넌트
  - [x] `components/asset-card.tsx`
    - [x] 자산명
    - [x] 자산 타입 표시
    - [x] 지역 정렬
    - [x] 마감 정보
    - [x] 클릭 시 상세 이동
  - [x] `components/asset-list.tsx`
    - [x] 그리드 / 리스트 토글
    - [x] 페이지 / 무한 스크롤 처리
- [x] 필터 시스템
  - [x] 지역 필터 (시/도, 시/군/구)
  - [x] 자산 카테고리 필터
    - [x] 문화시설
    - [x] 공공공공
    - [x] 사업지원
    - [x] 뉴미디어아트 / 창작 인프라
  - [x] 정렬 옵션
    - [x] 마감 일정순
    - [ ] 이념순
- [x] 검색 시스템
  - [x] 키워드 기반 자산 검색
  - [x] 검색 + 필터 조합 가져오기
- [ ] 인사이트 훅 사용 (MVP 범위 내 컴포넌트)
  - [ ] 추후 공공 기반 훅 사용 문구 표시
    - 예: "이 지역에는 문화시설 배포, 사업지원 시설이 포함됩니다"

---

## Phase 3: 자산 상세 페이지 (`/assets/[assetId]`)

- [x] 인사이트 기반 구축
  - [x] 동적 라우트 설정
  - [x] 메타데이터
- [x] 상세 레이아웃 구성
  - [x] 자산명
  - [x] 자산 타입
  - [x] 지역 / 지자체 정렬
  - [x] 마감 정보
  - [x] 정보 카드 리스트
- [x] 데이터 연동 표시
  - [x] 실제 공공 데이터
  - [x] 기반 가져오기
- [ ] 북마크 인사이트 동작
  - [ ] 이 자산을 북마크한 수 있는 관계자/기관 관계 표시
    - 문화 프로젝트
    - 자산 블록리스트
    - 뉴미디어아트 북마크
- [x] 북마크 시스템
  - [x] 북마크 추가 / 삭제 토글
  - [ ] Clerk 로그인 연동
  - [ ] Supabase `bookmarks` 테이블 연동
    - [ ] asset_id
    - [ ] asset_type
    - [ ] region

---

## Phase 4: 지역 인사이트 페이지 (`/insight`)

- [x] 인사이트 기반 구축
  - [x] `app/insight/page.tsx`
- [x] 지역별 데이터 분할
  - [x] 지역별 자산 개수
  - [x] 카테고리 비율
- [x] 인사이트 카드
  - [x] 문화 인력 지역
  - [x] 사업 인프라 아웃풋 지역
  - [x] 공공공공 배포에 북마크 많은 지역
- [x] 차트 컴포넌트
  - [x] Bar Chart (지역별)
  - [ ] Donut Chart (타입 비율)
- [x] 관계자 안내 문구 카드 문구
  - [x] "이 지역은 문화/정책/실무 맥락에 따라요"
  - [x] "뉴미디어아트 프로젝트 기반 없음"

---

## Phase 5: 북마크 페이지 (`/bookmarks`)

- [x] 로그인자 북마크 프로그램
  - [x] `app/bookmarks/page.tsx`
  - [x] 로그인 사용자만 접근
- [x] 북마크 카드 리스트
  - [x] 자산 정렬 지원
  - [x] 북마크 해제 토글
- [x] 정렬
  - [x] 최신순
  - [x] 지역별
  - [x] 타입별
- [x] 사용 메시지 (알림)
  - [x] "빈 북마크는 없습니다" 안내 메시지

---

## Phase 6: 최종 검수 & 배포

- [ ] 성능 최종 검수
  - [ ] API 응답 캐싱
  - [ ] Server Component 활용
- [x] SEO
  - [x] 메타데이터
  - [ ] Open Graph
