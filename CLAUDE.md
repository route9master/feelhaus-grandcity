# 천안아산역 그랑시티 필하우스 (feelhaus-grandcity, v3 네이비·빨강·노랑)
빌드 없는 정적 사이트. index.html / style.css / app.js 직접 수정 후 `vercel --prod --yes`.
- fonts/는 사이트에 쓰인 글자만 담은 서브셋(Pretendard, Noto Sans KR, Black Han Sans). 새 글자를 넣으면 다시 서브셋할 것
- css/js를 고치면 index.html의 ?v= 숫자를 올릴 것
- SMS 수신번호는 app.js 배열로만 관리. HTML에 평문으로 쓰지 말 것
