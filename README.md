# 거제 서상마을

[서상마을 홈페이지 열기](https://origin457.github.io/seosang-village/)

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

[거제시 지명 자료](https://www.geoje.go.kr/index.geoje?menuCd=DOM_000008905007004065)와 [지역 언론 보도](https://origin457.github.io/seosang-village/board.html?page=press), [한국아열대농업개발원](https://www.youtube.com/@ksadi3696/videos) 자료를 참고했습니다. 마을 일러스트는 히카마 패밀리를 활용한 상상도입니다.


## 체험 메뉴

[3D 마을 탐험](https://origin457.github.io/seosang-village/index.html?page=island)에서 모형을 돌려 농장, 하우스, 공동작업장, 장터의 도장 4개를 모을 수 있습니다. Three.js를 사용하며 실제 위치를 표시하는 지도와 구분합니다. WebGL이 지원되지 않는 환경에서는 목록으로 탐색합니다. [14초 초대장](https://origin457.github.io/seosang-village/index.html?page=movie)은 웹 재생용으로 압축한 H.264 영상입니다.

## 매거진과 요리교실

- [카드뉴스](index.html?page=mag) 8편의 글과 사진은 edition.js에서 편집합니다. 새 호는 editions 맨 끝에 추가하고 표지와 본문 네 장, 참고 자료, 연결할 페이지를 지정합니다. 배열의 순서가 기존 공유 주소와 연결됩니다.
- 개별 장은 주소 끝의 slide=1~5로 엽니다. explore.js의 cardPlan에서 웹 화면과 1080×1350 PNG 내보내기에 쓰는 위치, 글자 크기와 사진 영역을 함께 조정합니다. 문구를 바꾼 뒤 글자가 겹치지 않는지 확인하세요.
- [마을 연표](index.html?page=archive)는 거제시 지명 자료와 content.js의 농장 일지를 사용합니다. 장터·수확 기사를 추가하면 일지의 기사 번호도 확인해 주세요.
- [요리교실](index.html?page=recipe)은 edition.js의 kitchen에 2인분 기준으로 재료를 기록합니다. 재료명, 수량, 단위 사이에 공백을 하나씩 넣고 재료별로 세로줄을 넣습니다. 재료명에는 공백을 쓰지 않습니다. 이름과 단위가 같아야 장보기 목록에서 합쳐집니다.
- 질문과 퀴즈는 edition.js의 helpItems와 quizzes, 코스는 explore.js의 routes에서 관리합니다. 퀴즈 정답은 0부터 시작하는 보기 번호입니다.
- 내 보관함, 준비한 재료, 최근 열어 본 페이지, 코스 진행 상황과 퀴즈 최고 기록은 방문자의 현재 브라우저에만 보관됩니다. 내 보관함에서 최근 기록을 지우면 코스의 방문 표시도 초기화됩니다.
- assets/magazine0~5.webp는 히카마 패밀리를 바탕으로 생성한 삽화입니다. assets/dishes0~5.webp는 조리 예시용 AI 이미지입니다.
