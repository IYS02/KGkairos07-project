# 📕 DPM (Dungeon & Fighter Memory)

> **"당신의 성장을 기록하고, 미래를 시뮬레이션하다"**  
> 안녕하세요, 네오플 OPEN API를 활용한 던전앤파이터 캐릭터 조회 및 템셋팅 가이드 서비스입니다.
https://dpm-dungeon-and-fighter-memory.onrender.com/
---

## 🌊 Project Story (개발 과정)

본 프로젝트는 저와 다른 유저들에게 '신뢰할 수 있는 가이드라인 홈페이지'를 만들고 싶다는 계기에서 시작되었습니다.

1.  **시작 (Hello API):** 평소 게임을 즐기던 도중 유명한 타 API 중 "던담"이라는 사이트를 접하면서 저 또한 API를 활용한 사설 사이트를 만들어보고 싶었습니다.
2.  **도전 (UI/UX 구축):** 서버별 캐릭터 검색창을 만들고, 인게임 '내 정보' 창을 웹으로 옮겨오기 위해 HTML/CSS와 씨름하며 캐릭터 전신 이미지를 구현했습니다.
3.  **성장 (시뮬레이션 로직):** 단순히 정보를 보는 것에 그치지 않고, "앞으로 어떤 식으로 스펙업을 할 수 있을까?"라는 질문에 답하기 위해 11부위 장비 시뮬레이터를 개발했습니다.
4.  **완성 (길라잡이와 배포):** 컨텐츠 공략 순서를 보여주는 Snake Layout 로드맵을 만들고, 보안을 위해 `.env` 환경변수를 설정하여 Render 서버를 통해 홈페이지 배포를 완료했습니다.

---

## ✨ Key Features (주요 기능)

### 🔍 캐릭터 정밀 검색
- **서버별/전체 서버 검색**: 네오플 공식 API를 연동하여 캐릭터의 실시간 정보를 조회합니다.
- **최근 검색 및 즐겨찾기**: 브라우저 `localStorage`를 활용해 자주 찾는 캐릭터를 별표(★)로 간편하게 관리합니다.

### 🛡️ 장비 시뮬레이터 (11부위 정밀 배치)
- **인게임 레이아웃 재현**: 인벤토리와 동일한 11부위 배치를 통해 직관적인 UI를 제공합니다.
- **스마트 필터링**: 현재 착용한 장비와 **동일 레벨, 동일 세트 혹은 고유 장비**만 필터링하여 실시간 교환 목록을 제공합니다.
- **스탯 비교 시스템**: 장비 변경 시 발생하는 스탯 변화량을 합산하여 **증가(빨강) / 감소(파랑)**로 시각화합니다.

### 📊 명성 스펙트럼 바
- **이중 마커 시스템**: 현재 명성(상단)과 적용 후 예측 명성(하단)을 분리하여 스펙업 구간을 시각적으로 비교합니다.
- **연속 스펙트럼**: 16,316부터 77,399까지의 성장을 무지개빛 그라데이션 바로 표현합니다.

### 🗺️ 컨텐츠 길라잡이 (Snake Roadmap)
- **S자 로드맵**: 명성치 오름차순에 따라 다음 공략해야 할 컨텐츠를 지그재그 형태로 배치했습니다.
- **보스 이미지 뷰어**: 각 카드를 클릭하면 고화질 보스 초상화를 풀 사이즈 모달로 감상할 수 있습니다.

---

## 🛠 Tech Stack (기술 스택)

- **Backend:** Node.js, Express
- **Frontend:** Vanilla JS, HTML5, CSS3 (Advanced Blending Mode 적용)
- **API:** Neople Open API (Item, Character, Set-Item, Status API)
- **Deployment:** Render.com
- **Dev Tools:** VS Code, Git/GitHub

---


DPM(Dungeon & Fighter Memory) 프로젝트의 성공적인 마무리를 위해, 그동안 사용된 모든 기술적 요소들을 포트폴리오 및 기술 명세서 규격으로 정리해 드립니다.

1. 사용 언어 및 개발 환경 (Languages & Environment)

Languages:

JavaScript (ES6+): 서버(Node.js) 및 프론트엔드 로직 제어.

HTML5: 웹페이지 구조 및 시뮬레이션 레이아웃 설계.

CSS3: 화이트 테마 디자인, 스펙트럼 바 그라데이션, 이중 블렌딩(Blending) 기술 적용.

Runtime: Node.js (v18+): 비동기 I/O 기반의 서버 구동 환경.

Tools:

VS Code: 메인 코드 에디터.

Git / GitHub: 소스 코드 버전 관리 및 협업 도구.

Render: 클라우드 기반 웹 서비스 배포 플랫폼.

2. 라이브러리 및 종속성 (Libraries & Dependencies)

Express.js (express):
용도: 웹 서버 구축의 핵심 라이브러리
역할: 브라우저의 요청(캐릭터 검색, 아이템 조회 등)을 받아 네오플 API로 전달하고, HTML 파일들을 사용자에게 보여주는(Static Serving) 역할을 담당.
dotenv (dotenv):
용도: 환경 변수 관리 및 보안.
역할: 네오플 API 키와 같은 민감한 정보를 소스 코드에 직접 적지 않고 .env 파일에 분리하여 저장, GitHub 등에 공개될 때 보안 사고를 방지.
Built-in Fetch API:
용도: HTTP 통신.
역할: Node.js 18 버전 이상의 기본 기능을 사용하여 네오플 서버에 데이터를 요청후 수집. (별도의 axios 같은 라이브러리 없이 가볍게 구현)

3. 서버 측 엔드포인트 및 함수 (Backend API)

app.js에서 클라이언트의 요청을 처리하는 핵심 경로들입니다.

함수(Route)	설명	핵심 파라미터
/api/servers	네오플 전체 서버 목록 및 ID 조회	-
/api/search	특정 캐릭터의 기본 정보(ID, 명성 등) 검색	serverId, characterName
/api/character-status	캐릭터의 상세 스탯(힘, 지능, HP 등) 조회	characterId
/api/character-equip	캐릭터가 현재 장착 중인 장비 11부위 정보 조회	characterId
/api/item-detail	아이템 1개의 상세 정보(레벨, 세트명, 옵션) 조회	itemId
/api/item-search	시뮬레이션용 아이템 목록 검색 (필터링 베이스)	itemName
4. 프론트엔드 주요 변수 및 멤버 함수 (Frontend Logic)
A. 공통 로직

localStorage: 최근 검색 기록 및 즐겨찾기 데이터를 브라우저에 영구 저장.

fetch(): 서버 API와 비동기 통신을 담당하는 핵심 함수.

B. 메인 화면 (index.html)

Variables: recentSearches (최근 검색 리스트), favorites (즐겨찾기 리스트).

Functions:

searchChar(): 입력을 받아 서버에 검색 요청.

toggleFavorite(): 캐릭터를 즐겨찾기에 추가/삭제하고 별 색상을 변경.

updateHistoryUI(): 저장된 데이터를 바탕으로 히스토리 영역 리렌더링.

C. 템셋팅 가이드 (guide.html)

Variables:

MIN_FAME / MAX_FAME: 명성 바의 범위 상수 (16,316 ~ 77,399).

originalEquips / simEquips: 초기 장비 데이터와 시뮬레이션용 장비 데이터 비교군.

Functions:

updateBar(fame, type): 명성 게이지를 계산하고 현재/적용후 마커를 이동시킴.

openSelection(idx): **5대 조건(레벨, 부위, 세트, 고유)**을 검증하여 교체 목록 필터링.

applySim(): 변경된 장비의 스탯을 합산 비교하여 빨강/파랑 수치로 출력.

resetSim(): 모든 시뮬레이션을 초기화하고 원본 데이터로 롤백.

D. 컨텐츠 길라잡이 (contents.html)

Variables: contentsData (명성 순서대로 정렬된 보스 및 컨텐츠 정보 객체).

Functions:

renderSnake(): S자 형태의 Snake Layout을 동적으로 생성.

openModal(imgSrc): 보스 초상화 클릭 시 전체 사이즈 이미지 뷰어 실행.

5. 핵심 기술적 구현 (Key Technical Logic)

이중 블렌딩 기술 (Double Blending):

.logo-wrapper에는 multiply를, 내부 .site-logo-img에는 screen 모드를 중첩 적용.

포토샵 없이 검은 배경의 아이콘에서 배경만 제거하고 흰색 웹사이트 배경에 자연스럽게 합성.

데이터 무결성 필터링 (5-Step Validation):

아이템 교체 목록 생성 시 AvailableLevel, ItemName, ItemType, SetItemName, UniqueGear 여부를 동시 검사하여 게임 로직과 100% 일치하는 리스트 구현.

동적 명성 시스템:

단순 텍스트 출력을 넘어, 현재 수치와 예측 수치를 위아래로 분리 배치하여 유저에게 **성장 경험(UX)**을 시각적으로 제공.

보안 아키텍처:

.env 파일과 process.env를 이용해 소스 코드 내에서 API 키를 완전히 분리, GitHub 노출 방지.
