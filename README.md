# 리질리언스 건축구조 연구실 (RBSL) 홈페이지

국립부경대학교 건축공학과 리질리언스 건축구조 연구실 홈페이지입니다.
서버 없이 동작하는 정적 사이트라서 GitHub Pages에 무료로 올릴 수 있습니다.

## 폴더 구성

```
rbsl-site/
├── index.html          메인 페이지
├── about.html          연구실 소개
├── members.html        구성원
├── research.html       연구 분야 + 프로젝트
├── board.html          뉴스/공지 + 갤러리
├── contact.html        연락처/오시는 길
├── css/style.css       디자인 (색상은 맨 위 :root에서 변경)
├── js/data.js          (예비) 나중에 논문 목록 등을 넣는 파일
├── js/main.js          목록 렌더링 스크립트
└── assets/             사진 넣는 폴더
```

## 내용 수정하는 법

### 사진 넣기
- 교수님 사진: `assets/prof.jpg`
- 손재원: `assets/son.jpg`
- 세로형(3:3.6 비율에 가깝게) 사진을 넣으면 예쁘게 나옵니다. 파일이 없으면 "PHOTO" 자리표시가 표시됩니다.

## GitHub Pages에 올리기 (무료)

1. https://github.com 가입 후 로그인
2. 우측 상단 + → **New repository** → 이름을 `rbsl-site`(아무거나 가능)로 만들기 (Public)
3. 저장소 화면에서 **uploading an existing file** 클릭 → 이 폴더 안의 파일/폴더를 전부 드래그해서 업로드 → Commit
4. 저장소 **Settings → Pages** → Branch를 `main`, 폴더 `/ (root)` 선택 → Save
5. 1~2분 뒤 `https://아이디.github.io/rbsl-site/` 주소로 접속 가능

### 학교 도메인 연결 (선택)
부경대 정보전산원에 연구실 서브도메인(예: rbsl.pknu.ac.kr)을 신청한 뒤,
GitHub Pages의 **Settings → Pages → Custom domain**에 해당 주소를 입력하면 연결됩니다.
