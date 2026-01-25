require('dotenv').config();
const express = require('express');
const app = express();
const path = require('path');

/**
 * [환경 설정]
 * API_KEY: 네오플 개발자 센터(api.neople.co.kr)에서 발급받은 키
 */
const API_KEY = process.env.NEOPLE_API_KEY;
const PORT = 3000;

// 'public' 폴더 내의 정적 파일(HTML, CSS, JS, 로고 등)을 브라우저에 제공
app.use(express.static('public'));

/**
 * 1. [공통] 서버 목록 조회
 * 가이드 및 메인 화면의 서버 선택 드롭다운용
 */
app.get('/api/servers', async (req, res) => {
    try {
        const response = await fetch(`https://api.neople.co.kr/df/servers?apikey=${API_KEY}`);
        res.json(await response.json());
    } catch (e) {
        res.status(500).json({ error: '서버 목록 로드 실패' });
    }
});

/**
 * 2. [검색] 캐릭터 기본 검색
 * 서버와 캐릭터 이름을 통해 기본 정보(ID, 직업, 명성 등)를 조회
 */
app.get('/api/search', async (req, res) => {
    try {
        const { serverId, characterName } = req.query;
        const url = `https://api.neople.co.kr/df/servers/${serverId}/characters?characterName=${encodeURIComponent(characterName)}&wordType=match&apikey=${API_KEY}`;
        const response = await fetch(url);
        res.json(await response.json());
    } catch (e) {
        res.status(500).json({ error: '캐릭터 검색 실패' });
    }
});

/**
 * 3. [상세] 캐릭터 상세 능력치 조회
 * 상세 페이지 및 시뮬레이션의 기초 스탯 비교를 위해 사용
 */
app.get('/api/character-status', async (req, res) => {
    try {
        const { serverId, characterId } = req.query;
        const url = `https://api.neople.co.kr/df/servers/${serverId}/characters/${characterId}/status?apikey=${API_KEY}`;
        const response = await fetch(url);
        res.json(await response.json());
    } catch (e) {
        res.status(500).json({ error: '능력치 조회 실패' });
    }
});

/**
 * 4. [상세/시뮬] 캐릭터 장착 장비 조회
 * 캐릭터가 현재 착용 중인 11부위 아이템 정보를 가져옴
 */
app.get('/api/character-equip', async (req, res) => {
    try {
        const { serverId, characterId } = req.query;
        const url = `https://api.neople.co.kr/df/servers/${serverId}/characters/${characterId}/equip/equipment?apikey=${API_KEY}`;
        const response = await fetch(url);
        res.json(await response.json());
    } catch (e) {
        res.status(500).json({ error: '장비 조회 실패' });
    }
});

/**
 * 5. [상세] 캐릭터 장착 아바타 조회
 * 상세 페이지의 아바타 탭 정보를 보여주기 위해 사용
 */
app.get('/api/character-avatar', async (req, res) => {
    try {
        const { serverId, characterId } = req.query;
        const url = `https://api.neople.co.kr/df/servers/${serverId}/characters/${characterId}/equip/avatar?apikey=${API_KEY}`;
        const response = await fetch(url);
        res.json(await response.json());
    } catch (e) {
        res.status(500).json({ error: '아바타 조회 실패' });
    }
});

/**
 * 6. [가이드/시뮬] 아이템 개별 상세 정보 조회 (스탯 비교 핵심)
 * 아이템의 레벨 제한, 세트 이름, 상세 스탯(힘, 지능 등)을 가져와 비교 시뮬레이션 수행
 */
app.get('/api/item-detail', async (req, res) => {
    try {
        const { itemId } = req.query;
        const url = `https://api.neople.co.kr/df/items/${itemId}?apikey=${API_KEY}`;
        const response = await fetch(url);
        res.json(await response.json());
    } catch (e) {
        res.status(500).json({ error: '아이템 상세 조회 실패' });
    }
});

/**
 * 7. [가이드] 세트 아이템 정보 조회
 * 특정 세트에 포함된 장비 리스트와 세트 포인트 효과를 확인
 */
app.get('/api/set-info', async (req, res) => {
    try {
        const { setItemId } = req.query;
        const url = `https://api.neople.co.kr/df/setitems/${setItemId}?apikey=${API_KEY}`;
        const response = await fetch(url);
        res.json(await response.json());
    } catch (e) {
        res.status(500).json({ error: '세트 정보 조회 실패' });
    }
});

/**
 * 8. [시뮬] 시뮬레이션용 아이템 목록 검색 (데이터 누락 방지 로직 적용)
 * 부위 키워드로 검색하여 동일 세트 내 다른 등급 아이템들을 필터링하기 위한 베이스 데이터 로드
 * - 데이터 누락을 방지하기 위해 검색 제한(limit)을 100개로 상향했습니다.
 * - 부분 일치 검색(full)을 통해 더 넓은 범위의 세트 아이템을 긁어옵니다.
 */
app.get('/api/item-search', async (req, res) => {
    try {
        const { itemName } = req.query;
        // 정밀 필터링을 위해 데이터를 넉넉히(100개) 가져옵니다.
        const url = `https://api.neople.co.kr/df/items?itemName=${encodeURIComponent(itemName)}&wordType=full&limit=100&apikey=${API_KEY}`;
        const response = await fetch(url);
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: '아이템 검색 실패', rows: [] });
    }
});

// 서버 실행 및 상태 로그
app.listen(PORT, () => {
    console.log(`
    ========================================================
    DPM (Dungeon & Fighter Memory) Server 가동 중...
    - 주소: http://localhost:${PORT}
    - 데이터 누락 방지 및 정밀 시뮬레이션 로직 통합 완료
    ========================================================
    `);
});

