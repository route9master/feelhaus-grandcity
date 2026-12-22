# 천안아산역 그랑시티 필하우스
빌드 없는 정적 사이트. index.html / style.css / app.js 직접 수정 후 `vercel --prod --yes`.
- 폰트(fonts/)는 사이트에 쓰인 글자만 담은 서브셋. 새 글자를 넣으면 Black Han Sans, Gothic A1에서 다시 서브셋할 것
- SMS 수신번호는 app.js의 배열로만 관리. HTML에 평문으로 쓰지 말 것
- 도메인이 바뀌면 index.html의 canonical/og, robots.txt, sitemap.xml 주소를 같이 바꿀 것
