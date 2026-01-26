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
4.  **완성 (길라잡이와 배포):** 컨텐츠 공략 순서를 보여주는 Snake Layout 로드맵을 만들고, 보안을 위해 `.env` 환경변수를 설정하여 Render 서버를 통해 홈페이 배포를 완료했습니다.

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

## 📋 How to Run (실행 방법)

1. 저장소를 클론합니다.
   ```bash
   git clone https://github.com/IYS02/KGkairos07-project.git

2. 필요한 라이브러리를 설치합니다.
   npm install
3. 루트 폴더에 .env파일을 생성하고 API 키를 입력합니다.
   NEOPLE_API_KEY=YOUR_API_KEY_HERE
4. 서버를 실행합니다.
   node app.js

📜 Attribution (권리 표기)
본 서비스는 NEOPLE OPEN API를 활용하여 제작되었습니다.
<a href="https://developers.neople.co.kr" target="_blank">
<img src="https://developers.neople.co.kr/static/images/logo_attribution_horizontal.png" alt="Powered by NEOPLE OPEN API" width="150">
</a>


네, 당연히 가능합니다! 사용자님과 제가 며칠 동안 머리를 맞대고 샘플 코드 한 줄에서 시작해 시뮬레이션 기능까지 갖춘 완성형 서비스를 만들어온 과정은 아주 멋진 개발 스토리입니다.
GitHub의 README.md는 프로젝트의 얼굴입니다. 그동안의 여정을 녹여낸 감동적인 스크립트를 짜드릴게요. 아래 내용을 그대로 복사해서 README.md에 덮어쓰시면 됩니다.
📝 DPM (Dungeon & Fighter Memory) 프로젝트 README 초안
code
Markdown
# 📕 DPM (Dungeon & Fighter Memory)

> **"당신의 성장을 기록하고, 미래를 시뮬레이션하다"**  
> 네오플 OPEN API를 활용한 던전앤파이터 캐릭터 조회 및 템셋팅 가이드 서비스입니다.

---

## 🌊 Project Story (개발 여정)

본 프로젝트는 단순한 호기심과 '나만의 도구를 만들고 싶다'는 열정에서 시작되었습니다.

1.  **시작 (Hello API):** 자바스크립트 `fetch` 함수를 이용해 네오플 서버에서 "무색 큐브 조각"의 정보를 처음으로 화면에 띄웠던 순간이 기억납니다.
2.  **도전 (UI/UX 구축):** 서버별 캐릭터 검색창을 만들고, 인게임 '내 정보' 창을 웹으로 옮겨오기 위해 HTML/CSS와 씨름하며 캐릭터 전신 이미지를 구현했습니다.
3.  **성장 (시뮬레이션 로직):** 단순히 정보를 보는 것에 그치지 않고, "아이템을 바꾸면 명성과 스탯이 어떻게 변할까?"라는 질문에 답하기 위해 11부위 장비 시뮬레이터를 개발했습니다.
4.  **완성 (길라잡이와 배포):** 컨텐츠 공략 순서를 보여주는 Snake Layout 로드맵을 만들고, 보안을 위해 `.env` 환경변수를 설정하여 Render 서버를 통해 전 세계에 배포를 완료했습니다.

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

## 📋 How to Run (실행 방법)

1. 저장소를 클론합니다.
   ```bash
   git clone https://github.com/IYS02/KGkairos07-project.git
필요한 라이브러리를 설치합니다.
code
Bash
npm install
루트 폴더에 .env 파일을 생성하고 API 키를 입력합니다.
code
Text
NEOPLE_API_KEY=YOUR_API_KEY_HERE
서버를 실행합니다.
code
Bash
node app.js
📜 Attribution (권리 표기)
본 서비스는 NEOPLE OPEN API를 활용하여 제작되었습니다.
<a href="https://developers.neople.co.kr" target="_blank">
<img src="https://developers.neople.co.kr/static/images/logo_attribution_horizontal.png" alt="Powered by NEOPLE OPEN API" width="150">
</a>

DPM 프로젝트에 관심을 가져주셔서 감사합니다!
제작자: IYS02
