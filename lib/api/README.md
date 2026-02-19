# 공공데이터포털 API 연동 가이드

## 1. API 인증키 발급

1. [공공데이터포털](https://www.data.go.kr/) 접속
2. 회원가입 및 로그인
3. 사용할 API 검색 후 **활용신청** (승인 후 인증키 사용 가능)
4. 마이페이지에서 인증키(일반인증키·**인코딩** 권장) 복사

⚠️ **현재 연동 API**: (1순위) [한국문화정보원_전국문화기반시설총람 정보조회서비스](https://www.data.go.kr/data/15125097/openapi.do) (15125097, B553457). (2순위) **문화기반시설 통계**(15105210)는 공공데이터포털에서 LINK 타입으로 안내되며, 실제 제공은 [문화공공데이터광장](https://www.culture.go.kr/data/openapi/openapiView.do?id=416)(api.kcisa.kr). `.env.local`에 `CULTURE_KCISA_STATS_PATH`(API 상세의 요청 URL 경로)와 `CULTURE_OPENAPI_KEY` 또는 `DATA_GO_KR_API_KEY`를 넣으면 테스트 시 2순위로 호출됩니다. (3순위: 한국관광공사 국문 관광정보 KorService1). 연동 테스트: `GET /api/public-data/test`.

## 2. 환경 변수 설정

프로젝트 루트에 `.env.local` 파일을 생성하고 필요한 값을 추가하세요. `.env.example`을 복사해 사용할 수 있습니다.

```env
# 공공데이터 API 키 (필수 - API 사용 시)
DATA_GO_KR_API_KEY=발급받은_인증키_여기에_붙여넣기

# 문화기반시설 통계(15105210) - culture.go.kr API 경로 (선택)
# CULTURE_KCISA_STATS_PATH=meta16/서비스명
# CULTURE_OPENAPI_KEY=별도_키_사용시

# 샘플 데이터만 사용 (선택, 발표/데모용)
# true로 설정하면 API 호출 없이 목 데이터로만 동작합니다.
NEXT_PUBLIC_USE_MOCK_ONLY=true
```

⚠️ **주의**: `.env.local` 파일은 Git에 커밋되지 않습니다 (`.gitignore`에 포함됨)

- **NEXT_PUBLIC_USE_MOCK_ONLY=true**: API 연동 없이 샘플 데이터만 사용할 때 설정. 발표·데모 시 유용합니다.

## 3. API 사용 방법

### 기본 사용법

```typescript
import { fetchPublicData } from "@/lib/api/data-go-kr";

// API 호출
const data = await fetchPublicData("http://apis.data.go.kr/.../api-endpoint", {
  areaCode: "1",
  numOfRows: 20,
  pageNo: 1,
});
```

### 예시: 지역별 관광·문화 정보 조회 (KorService1)

```typescript
import { getCulturalFacilities } from "@/lib/api/data-go-kr";

// 지역별 문화시설·관광정보 (areaCode 1=서울)
const data = await getCulturalFacilities({
  areaCode: "1",
  numOfRows: 20,
  pageNo: 1,
});

console.log(data.response?.body?.items?.item);
```

## 4. 새로운 API 추가하기

`lib/api/data-go-kr.ts` 파일에 새로운 함수를 추가하세요:

```typescript
export async function getYourNewAPI(params: YourParams) {
  const baseUrl = "http://apis.data.go.kr/.../your-api-endpoint";
  return fetchPublicData<YourResponseType>(baseUrl, params);
}
```

## 5. 주의사항

- 각 API마다 URL과 파라미터가 다를 수 있습니다
- 공공데이터포털에서 API 상세 페이지를 확인하여 정확한 URL과 파라미터를 사용하세요
- 일부 API는 Decoding key가 필요할 수 있습니다
- API 호출 제한이 있을 수 있으니 과도한 요청은 피하세요

### 500 "Unexpected errors"가 날 때

- **원인**: 인증키가 **한국관광공사 국문 관광정보 API(KorService1)** 와 연결되지 않은 경우입니다.
- **조치**: 공공데이터포털에서 **한국관광공사 국문 관광정보** 활용신청을 한 뒤, 발급된 인증키를 `.env.local`에 넣으세요.

### 403 Forbidden이 날 때

- **원인**: 게이트웨이 접근 제한(IP·헤더·환경) 또는 활용기간/트래픽 초과 가능성입니다.
- **조치**: 동일 인증키로 공공데이터포털의 "미리보기"에서 호출이 되는지 확인하고, 활용기간·일일 트래픽을 확인하세요.

## 6. data.go.kr vs culture.go.kr (15105210)

- **15105210(문화기반시설 통계정보)** 는 공공데이터포털에서 **LINK** 타입으로 등록되어 있어, data.go.kr REST로 직접 호출할 수 없습니다. 실제 제공처는 [문화공공데이터광장](https://www.culture.go.kr/data/openapi/openapiInfo.do)(culture.go.kr)이며, 요청 URL이 `https://api.kcisa.kr/openapi/service/rest/...` 형태입니다.
- 문화공공데이터광장에서 해당 API 상세 페이지를 열어 **요청 URL**을 확인한 뒤, `openapi/service/rest/` 다음 경로만 `.env.local`의 `CULTURE_KCISA_STATS_PATH`에 넣고, `lib/api/culture-stats-api.ts`가 사용합니다. 키는 `CULTURE_OPENAPI_KEY` 또는 `DATA_GO_KR_API_KEY`를 사용합니다.

## 7. 참고 링크

- [공공데이터포털](https://www.data.go.kr/)
- [문화공공데이터광장](https://www.culture.go.kr/data/openapi/openapiInfo.do)
- [공공데이터 이용가이드](https://www.data.go.kr/guide/guideList.do)
