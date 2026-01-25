const qs = require('querystring');

// 1. 설정 정보
const API_KEY = "CgWdfMp2p2OBThiZUoP8FELvxNF53FZT"; 
let itemName = '유니크 소울 결정';

// 2. URL 생성 (네오플 API 방식)
// qs.escape는 한글을 URL에 사용할 수 있도록 인코딩해줍니다.
let url = `https://api.neople.co.kr/df/items?itemName=${qs.escape(itemName)}&apikey=${API_KEY}`;

console.log("요청 URL:", url);

// 3. 실제 API 호출
async function callApi() {
    try {
        const response = await fetch(url); // Node.js 18 버전 이상은 fetch 기본 지원
        const data = await response.json();
        
        console.log("--- API 응답 결과 ---");
        console.log(JSON.stringify(data, null, 2)); // 결과를 보기 좋게 출력
    } catch (error) {
        console.error("에러 발생:", error);
    }
}

callApi();