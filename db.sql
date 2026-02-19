-- =====================================================
-- 마이데이터: Local Insight 데이터베이스 스키마
-- 작성일: 2026-01-22
-- 설명: 공공문화데이터 관광·문화·레저 리소스 플랫폼 DB 스키마
--       - Clerk 인증 연동 (users.clerk_id)
--       - RLS 정책 (MVP / 추후 정책)
--       - PRD 요구사항 (로고 작성 기준)
-- =====================================================


-- =====================================================
-- users 스키마 (Clerk 인증 연동)
-- =====================================================
-- Clerk 인증과 연동되는 사용자 정보를 저장
-- clerk_id를 통해 Clerk 사용자와 1:1 매핑

CREATE TABLE IF NOT EXISTS public.users (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    clerk_id TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL
);

-- 스키마 소유자
ALTER TABLE public.users OWNER TO postgres;

-- RLS 정책 (MVP 단계)
ALTER TABLE public.users DISABLE ROW LEVEL SECURITY;

-- 권한 부여
GRANT ALL ON TABLE public.users TO anon;
GRANT ALL ON TABLE public.users TO authenticated;
GRANT ALL ON TABLE public.users TO service_role;

-- 스키마 설명
COMMENT ON TABLE public.users IS 'Clerk 인증과 연동되는 사용자 정보';
COMMENT ON COLUMN public.users.clerk_id IS 'Clerk User ID';
COMMENT ON COLUMN public.users.name IS '사용자 이름';


-- =====================================================
-- bookmarks 스키마 (로고 작성 기준 PRD)
-- =====================================================
-- 사용자가 공공문화데이터 관광 로고 작성 기준을 북마크
-- 추후 사용자는 추후 기준만 한 번에 관리 가능

CREATE TABLE IF NOT EXISTS public.bookmarks (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,

    asset_id TEXT NOT NULL,        -- 공공문화데이터 웹표준 작성 ID (관광+ID 조합)
    asset_type TEXT NOT NULL,      -- 작성 유형 (문화시설, 공공공간, 레저시설 등)
    region TEXT,                   -- 지역 (시/도 또는 시/군/구)
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,

    CONSTRAINT unique_user_asset_bookmark UNIQUE(user_id, asset_id)
);

-- 스키마 소유자
ALTER TABLE public.bookmarks OWNER TO postgres;

-- 인덱스 (조회 성능용)
CREATE INDEX IF NOT EXISTS idx_bookmarks_user_id
    ON public.bookmarks(user_id);

CREATE INDEX IF NOT EXISTS idx_bookmarks_asset_id
    ON public.bookmarks(asset_id);

CREATE INDEX IF NOT EXISTS idx_bookmarks_created_at
    ON public.bookmarks(created_at DESC);

-- RLS 정책
ALTER TABLE public.bookmarks DISABLE ROW LEVEL SECURITY;

-- 권한 부여
GRANT ALL ON TABLE public.bookmarks TO anon;
GRANT ALL ON TABLE public.bookmarks TO authenticated;
GRANT ALL ON TABLE public.bookmarks TO service_role;

-- 스키마 설명
COMMENT ON TABLE public.bookmarks IS '사용자 북마크 정보 - 공공문화데이터 관광 로고 작성 기준';
COMMENT ON COLUMN public.bookmarks.user_id IS 'users 스키마의 사용자 ID';
COMMENT ON COLUMN public.bookmarks.asset_id IS '공공문화데이터 웹표준 작성 ID';
COMMENT ON COLUMN public.bookmarks.asset_type IS '작성 유형 (문화시설, 공공공간, 레저시설 등)';
COMMENT ON COLUMN public.bookmarks.region IS '작성이 속한 지역';


-- =====================================================
-- 완료 메시지
-- =====================================================
DO $$
BEGIN
    RAISE NOTICE '✅ Local Insight 데이터베이스 마이데이터 완료!';
    RAISE NOTICE '';
    RAISE NOTICE '📋 생성된 스키마:';
    RAISE NOTICE '   1. users (Clerk 인증 연동)';
    RAISE NOTICE '   2. bookmarks (로고 작성 기준 북마크)';
    RAISE NOTICE '';
    RAISE NOTICE '🔒 RLS: 현재 비활성화 (MVP 단계)';
    RAISE NOTICE '📇 인덱스: bookmarks(user_id, asset_id, created_at)';
    RAISE NOTICE '';
    RAISE NOTICE '💡 사용 예시:';
    RAISE NOTICE '   -- 사용자 생성 (Clerk 연동후)';
    RAISE NOTICE '   INSERT INTO users (clerk_id, name)';
    RAISE NOTICE '   VALUES (''user_2abc...'', ''홍길동'');';
    RAISE NOTICE '';
    RAISE NOTICE '   -- 로고 작성 기준 북마크 추가';
    RAISE NOTICE '   INSERT INTO bookmarks (user_id, asset_id, asset_type, region)';
    RAISE NOTICE '   VALUES (''user-uuid'', ''MCST_001234'', ''문화시설'', ''서울 특별시'');';
    RAISE NOTICE '';
    RAISE NOTICE '   -- 사용자 북마크 조회';
    RAISE NOTICE '   SELECT * FROM bookmarks WHERE user_id = ''user-uuid'';';
END $$;
