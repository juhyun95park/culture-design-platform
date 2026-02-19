# DESIGN: Local Culture Insight Platform (Working Title)

> 디자인 문서 — 문화예술·디자인·공공사업 정보를 통합하여 인사이트·정책·실무·카드뉴스에 바로 활용할 수 있는 플랫폼의 UI/UX 및 디자인 시스템 정의

---

## FILE_META

- **TITLE**: DESIGN.md
- **PROJECT_NAME**: Local Culture Insight Platform (Working Title)
- **DESCRIPTION**: 문화예술·디자인·공공사업 정보를 통합하여 인사이트·정책·실무·카드뉴스에 바로 활용할 수 있는 플랫폼
- **PURPOSE**: 「지역 사회 공헌에 기여할 수 있는 정책 플랫폼」으로 서비스화한다.

---

## DESIGN_VISION

### CORE_GOAL

사용자가 리소스를 통해 지역을 넘어 사용자들을 연결하고,  
**플랫폼 내에서 콘텐츠 → 이념 → 저장 → 활용 사이클이 자연스럽게 이뤄지도록** 만든다.

### TARGET_USERS

- 문화예술·문화 정보 이용자
- 공공 부문 / 최초 수요자
- 지역·현장·문화권 관계자
- 지자체·창작지원·문화권 수요·정보 생산자

### UX_PHILOSOPHY

정책 나침반이 아니라 **「피가 이 정보가 있는지」를 설명하는 UX**

---

## DESIGN_PRINCIPLES

1. **콘텐츠는 숨겨두고, 이념은 드러내**  
   모든 화면에서는 정책 정보를 탐색하고, 사용 시점에서는 이념으로 인식되도록 설계한다.

2. **유저 + 현장 서비스**  
   공개 정보와 지역·문화 참여의 필요와 현장을 함께 설계한다.

3. **저장 가치 중심 리소스**  
   사용자는 「저장」, 「이념」, 「정책」, 「지역 정보」를 한곳에 활용한다.

4. **접근과 구조를 설계한 UI**  
   한 단계 이념이 알아보기 쉽게 구조화할 수 있도록 한다.

5. **모바일 서비스**  
   정보권, 정책권, 문화권으로 불러온 서비스를 지향한다.

---

## PAGE_DESIGN

### HOME (DESKTOP)

- **PATH**: `/`
- **DEVICE**: DESKTOP

**STRUCTURE**

- HEADER (로고)
- SEARCH & FILTER (Sticky)
- CONTENT LIST
- CONTEXT PANEL (Optional)

**HEADER**

- 로고 / 플랫폼 네임 (저장, 이념, 정책, 문화예술) / 저장 / 로그인

**SEARCH_FILTER**

- 지역 (시도/지역)
- 정보 유형 (문화시설, 지역, 사업, 정책, 공공)
- 이용 목적 (부문, 지역정보, 문화권, 수요)
- 정렬 (최신, 활용도, 저장 수)

**CONTENT_LIST**

- 카드 정보 정책 레이아웃
- 카드 구성:
  - 제목
  - 정보 유형 배지
  - 지역 배지
  - 한 줄 요약 (관계자 맥락)
  - 저장 배지

**DESIGN_INTENT**

「정보를 넘어 수 있는지」를 느끼게 스킴하는 화면

---

### HOME (MOBILE)

- **PATH**: `/`
- **DEVICE**: MOBILE

**STRUCTURE**

- HEADER
- SEARCH BAR
- FILTER (Horizontal Scroll)
- CONTENT LIST

**INTERACTION**

저장 배지를 터치해 카드 화면에 레이아웃

---

### DETAIL (DESKTOP)

- **PATH**: `/contents/[id]`
- **DEVICE**: DESKTOP

**STRUCTURE**

- HEADER
- TITLE & META
- MAIN CONTENT
- SIDE CONTEXT

**TITLE_META**

- 제목
- 정보 유형 / 지역 / 활용 가치 배지
- 저장 / 로고

**MAIN_CONTENT**

- 요약 요약 (필요 시 요약)
- 정보 단위
- 관계자/정보 참여 현장
- 활용 아이트리스트
- 원문 및 공개 링크

**SIDE_CONTEXT**

- 관련 정보 맥락
- 로고 이념
- 함께 저장한 문화권

**DESIGN_INTENT**

깊이 탐색이 아니라 **「이걸 넘어갈 수 있는지」를 이념 시점의 화면**

---

### DETAIL (MOBILE)

- **PATH**: `/contents/[id]`
- **DEVICE**: MOBILE

**STRUCTURE**

- HEADER
- TITLE
- SAVE ACTION
- SUMMARY
- DETAIL CONTENT
- RELATED

---

### BOOKMARKS

- **PATH**: `/bookmarks`

**PURPOSE**

사용자 자신의 리소스 라이브러리

**STRUCTURE**

- HEADER
- FILTER / SORT
- SAVED CONTENT LIST

**ITEM_STRUCTURE**

- 카드
- 저장 메뉴 (필요 시 저장한지)
- 정렬 / 저장정렬

---

## DESIGN_SYSTEM

### COLOR_STRATEGY

심플한 컬러 톤 +  
정책 가치가 잘 드러나는 단정한 무드

### TYPOGRAPHY

- 제목: 서비스 대응용
- 본문: 본문 가독용 (예: 공 무니티/가이드 오픈)
- 배지: 단정 대응용

### COMPONENT_RULES

- 카드 = 하나의 구조 목표
- 배지 = 태그와 구분한 단정 사용
- 배지 = 저장 / 이념 단정

---

## INTERACTION_RULES

- 접근 가능한 메뉴 이용 규칙
- 사용 단계는 설명하되 과하지 않게
- 이동 시 스킵웨이 UI 사용

---

## IMPLEMENTATION_PRIORITY

1. 핵심 서비스 구조 설계
2. 카드 레이아웃 컴포넌트 정립
3. 사용 시점 정책 구조 정리
4. 저장 UX 설계
5. 모바일 가이드라인 반영

---

## REFERENCE

- 지역문화 정보 활용 이념
- 문화예술·공공 창작지원 리소스 레이아웃
- 관계자 리소스 레이 UX
- 정책 구조화(IA) 뮤니티 스케치

---

## SUMMARY

이 문서는 **「정책 나침반」**이 아니라  
모바일 퍼스트가 목표로 하는 리소스 단정을 설명한다.

---

## NEXT_ACTION

1. Cursor에 DESIGN.md로 저장
2. PRD.md의 구조와 화면 정렬
3. 다음 산출: COMPONENTS.md 또는 WIREFRAME.md 생성
