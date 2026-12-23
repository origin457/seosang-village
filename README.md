# 거제 서상마을

[서상마을 홈페이지 열기](https://parkjuhybe.github.io/seosang-village/)

거제시 하청면 유계리의 마을 이야기, 히카마 공동농장, 영상과 갤러리를 담은 테스트 사이트입니다. PC에서 히카의 동작은 상단 스위치로 끌 수 있습니다.

## 실행

최상위 폴더에서 정적 웹 서버를 열어 index.html을 확인합니다. 예를 들어 Python이 있으면 `python -m http.server 8080 --bind 127.0.0.1`을 실행합니다. 별도 빌드 단계는 없습니다. YouTube 영상과 외부 사이트 연결에는 인터넷이 필요합니다.

## 구성

- index.html은 홈과 마을 안내, board.html은 게시판의 진입점입니다.
- content.js에서 소식, 상품 주소, 한국아열대농업개발원 영상, 사진과 농장 일지를 관리합니다. 일지의 기사 연결 번호는 날짜순 기사 목록을 기준으로 합니다.
- app.js에서 화면 전환과 검색, 게시글 관리, 히카와 엽서 기능을 처리합니다.
- style.css와 village.css에 화면 배치와 애니메이션이 있습니다. 글꼴과 아이콘 배포 조건은 assets 폴더의 라이선스 파일에 있습니다.

## 운영 전 확인

공지사항과 자유게시판은 예시입니다. 게시글은 현재 브라우저에만 남습니다. 운영 시에는 인증과 관리자 권한, 데이터 저장소, 신고 처리 및 개인정보 안내를 갖춘 게시판으로 교체해야 합니다. 직영몰은 분류 단위로 연결됩니다. 마을회관 주소는 길 찾기 기준이며 별도 농장 방문 예약은 받지 않습니다. 공개 테스트 중에는 검색 노출을 제한하도록 noindex를 설정했습니다.

## 자료

[거제시 지명 자료](https://www.geoje.go.kr/index.geoje?menuCd=DOM_000008905007004065)와 [지역 언론 보도](https://parkjuhybe.github.io/seosang-village/board.html?page=press), [한국아열대농업개발원](https://www.youtube.com/@ksadi3696/videos) 자료를 참고했습니다. 마을 일러스트는 히카마 패밀리를 활용한 상상도입니다.


## 체험 메뉴

[3D 마을 탐험](https://parkjuhybe.github.io/seosang-village/index.html?page=island)에서 모형을 돌려 농장, 하우스, 공동작업장, 장터의 도장 4개를 모을 수 있습니다. Three.js를 사용하며 실제 위치를 표시하는 지도와 구분합니다. WebGL이 지원되지 않는 환경에서는 목록으로 탐색합니다. [14초 초대장](https://parkjuhybe.github.io/seosang-village/index.html?page=movie)은 웹 재생용으로 압축한 H.264 영상입니다.
