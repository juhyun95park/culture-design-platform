# 자산 체험 플로우 (Mermaid)

```mermaid
flowchart TB
    Start([시작 접수 화면]) --> Home[홈 / 메인 인사이트 체험]

    %% 홈 / 체험 흐름지
    Home --> Filter{필터 접수 ?}
    Home --> Search{검색 접수 ?}
    Home --> ViewList[메인 자산 목록 보기]

    %% 필터 타입별
    Filter -->|지역 선택| AreaFilter[지역 필터<br/>시/도 · 시/군 /구]
    Filter -->|유형 선택| CategoryFilter[자산 유형 필터<br/>문화시설 / 자연··· / 업무지원 등]
    AreaFilter --> APIAssets[API: getAssetsByRegion]
    CategoryFilter --> APIAssets

    %% 검색 타입별
    Search -->|검색어 입력| SearchInput[검색창<br/>자산명 / 상명 / 키워드 검색]
    SearchInput --> APISearch[API: searchAssets]

    %% API 응답 공통
    APIAssets --> AssetData[메인 자산 데이터 스트림]
    APISearch --> AssetData
    ViewList --> AssetData

    %% 네비게이션
    AssetData --> DisplayOptions{표시 방식}
    DisplayOptions -->|카드릭 선택| CardView[자산 카드 목록]
    DisplayOptions -->|리스트 선택| ListView[리스트형 보기]

    %% 페이지네이션
    CardView --> Pagination[페이지네이션 / 무한 스크롤]
    Pagination --> AssetData

    %% 자산 상세 네비게이션 이동
    CardView -->|카드 클릭| DetailPage[자산 상세<br/>/assets/assetId]
    ListView -->|행 클릭| DetailPage

    %% 상세 화면 로딩
    DetailPage --> LoadDetail{상세 정보 스트림}
    LoadDetail --> APIDetail[API: getAssetDetail<br/>기본 정보]
    LoadDetail --> APIInsight[API: getRegionInsight<br/>지역 인사이트 데이터]

    %% 상세 정보 구성
    APIDetail --> BasicInfo[기본 정보<br/>이름 / 유형 / 주소 /]
```

## 설명

- **시작 접수 화면** → **홈(메인 인사이트 체험)** 진입
- **필터**: 지역(시/도·시/군/구), 자산 유형(문화시설, 자연, 업무지원 등) → `getAssetsByRegion`
- **검색**: 자산명/상명/키워드 → `searchAssets`
- **표시**: 카드 뷰 / 리스트 뷰, 페이지네이션·무한 스크롤
- **상세**: `/assets/assetId` → `getAssetDetail`(기본 정보), `getRegionInsight`(지역 인사이트)
