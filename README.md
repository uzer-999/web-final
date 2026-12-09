# 영화 플러스원

- **한 줄 소개:** TMDB의 상영 중 영화와 KOBIS의 어제 박스오피스를 한곳에서 확인하고, 영화를 검색·정렬·찜할 수 있는 교육용 영화 사이트입니다.
- **만든 사람:** 2651036 신준영
- **GitHub 아이디:** uzer-999
- **사이트 주소:** https://uzer-999.github.io/web-final/
- **저장소 주소:** https://github.com/uzer-999/web-final
- **Velog 글:** https://velog.io/@2651036/web-final

## 키 관리

프로젝트에서 사용하는 API 키는 각 페이지의 `keys.js` 파일에 입력합니다.

- 루트 `keys.js`: `TMDB_KEY`, `KOBIS_KEY`
- `pages/uzer-999/keys.js`: `KAKAO_REST_API_KEY`

브라우저에서 사용하는 API 키는 웹페이지를 통해 노출될 수 있으므로, 결제 정보나 계정 비밀번호 등 민감한 정보는 입력하지 않습니다. API 제공기관에서 지원하는 키 사용 제한 설정을 권장합니다.

## 실행 방법

1. 프로젝트 루트의 `keys.js`에 발급받은 TMDB 및 KOBIS API 키를 입력합니다.
2. `pages/uzer-999/keys.js`에 카카오 REST API 키를 입력합니다.
3. `config.js`의 `SITE_NAME`, `MY_ID`가 프로젝트 정보와 일치하는지 확인합니다.
4. VS Code에서 프로젝트 폴더를 열고 Live Server 확장으로 루트의 `index.html`을 실행합니다.
5. 각 페이지에서 API 요청과 검색 결과가 정상적으로 표시되는지 확인합니다.
6. GitHub Pages는 저장소 Settings → Pages → Deploy from a branch → `main` / `/(root)`로 설정하여 배포합니다.

## 페이지 구성

| 페이지 | 파일 | 주요 기능 |
|---|---|---|
| 보드 | `index.html`, `board.js`, `board.css` | TMDB 상영 중 영화 목록, 검색, 정렬, 찜, 찜 모두 지우기 |
| 박스오피스 | `boxoffice.html`, `boxoffice.js`, `boxoffice.css` | KOBIS 어제 박스오피스 10편 및 TMDB 포스터 매칭 |
| 상세 | `detail.html`, `detail.js`, `detail.css` | TMDB 영화 상세 정보 조회 및 표시 |
| 고지 | `about.html` | API 출처, 키 관리, 입력값 및 저장값 안내 |
| 동료 페이지 | `pages.html` | `config.js`에 등록된 PAGES 목록 |
| 개인 플러스원 | `pages/uzer-999/` | 영화 제목으로 관련 도서 검색 |

## 사용 API

| API | 제공기관 | 대표 요청 주소 | 키 이름 | 사용 페이지 |
|---|---|---|---|---|
| TMDB 상영 중 영화 | The Movie Database | `https://api.themoviedb.org/3/movie/now_playing?api_key=KEY&language=ko-KR` | `TMDB_KEY` | 보드 |
| TMDB 영화 검색 | The Movie Database | `https://api.themoviedb.org/3/search/movie?api_key=KEY&query=검색어` | `TMDB_KEY` | 보드, 박스오피스 |
| TMDB 영화 상세 | The Movie Database | `https://api.themoviedb.org/3/movie/{id}?api_key=KEY&language=ko-KR` | `TMDB_KEY` | 상세 |
| KOBIS 일별 박스오피스 | 영화진흥위원회 | `https://www.kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=KEY&targetDt=YYYYMMDD` | `KOBIS_KEY` | 박스오피스 |
| 카카오 책 검색 | 카카오디벨로퍼스 | `https://dapi.kakao.com/v3/search/book?query=검색어&size=12&sort=accuracy` | `KAKAO_REST_API_KEY` | 개인 플러스원 |

카카오 책 검색 API는 요청 헤더에 다음과 같은 인증 정보를 포함합니다.

`Authorization: KakaoAK 발급받은_REST_API_키`

## 주요 기능 확인표

| 기능 | 구현 상태 | 확인 방법 |
|---|---|---|
| TMDB 실시간 목록 | 완성 | 보드에서 상영 중 영화 카드, 포스터 및 평점 확인 |
| 검색 기능 | 완성 | 검색창에 영화 제목을 입력하고 Enter 또는 검색 버튼 클릭 |
| 정렬 기능 | 완성 | 평점 높은 순, 최신 개봉 순, 제목 가나다순 선택 |
| 영화 상세 정보 | 완성 | 영화 카드를 선택하고 상세 페이지에서 정보 확인 |
| 찜 기능 | 완성 | 찜하기, 찜한 영화 보기, 찜 모두 지우기 |
| 찜 데이터 유지 | 완성 | 새로고침 후 찜 목록 유지 여부 확인 |
| KOBIS 박스오피스 | 완성 | 어제 박스오피스 10편 확인 |
| TMDB 포스터 매칭 | 완성 | 박스오피스 영화에 대응하는 포스터 확인 |
| 공통 상태 처리 | 완성 | 로딩, 검색 결과 없음, 키 및 네트워크 오류 상황 확인 |
| 모바일 화면 대응 | 구현 | 개발자 도구에서 360px 너비로 화면 확인 |
| 카카오 책 검색 | 완성 | 개인 플러스원 페이지에서 영화 제목으로 도서 검색 |

※ 기능의 구현 상태와 실제 배포 환경에서의 정상 작동 여부는 구분하여 확인합니다.

## 찜 저장

찜한 영화 ID는 현재 브라우저의 `localStorage`에 저장됩니다.

- 저장 키: `final-liked`
- 저장 방식: 브라우저 로컬 저장소
- 삭제 방법: 보드의 '찜 모두 지우기' 버튼 사용

## 상태 처리

- **로딩:** API 요청 중 안내 문구를 표시합니다.
- **빈 결과:** 검색 결과나 찜 목록이 없을 때 안내합니다.
- **오류:** API 키, 네트워크 및 응답 오류가 발생했을 때 안내합니다.
- **포스터 매칭 실패:** TMDB 검색 결과가 없거나 포스터 경로가 없는 경우 대체 표지를 표시합니다.

## 주고받은 페이지

### 보낸 PR(아웃바운드)

현재 제출할 보낸 PR이 없습니다.

### 받은 PR(인바운드)

현재 제출할 받은 PR이 없습니다.

## 첫 사용자 의견과 고친 것

- 받은 의견: 사용자 테스트 후 기록 예정
- 고친 것: 사용자 의견을 확인한 후 개선 사항 기록 예정

## 생성형 AI 활용 기록

- **사용 일자:** 2026-11-27
- **사용 도구:** ChatGPT
- **활용 목적:** 웹개발기초 13주차 강의 자료와 스타터 파일을 참고하여 개발 과정에서 필요한 정보 확인 및 코드 검토 지원

본 프로젝트의 코드는 수업에서 제공된 스타터 파일과 학습 내용을 바탕으로 직접 작성하고 수정하였습니다.

개발 과정에서 ChatGPT는 코드를 대신 작성하는 용도가 아닌, 직접 작성한 코드의 동작 방식과 오류 원인을 이해하고 필요한 정보를 확인하기 위한 보조 도구로 활용하였습니다.

주요 활용 내용은 다음과 같습니다.

1. **코드 검토 및 오류 확인**
   - 직접 작성한 HTML, CSS, JavaScript 코드의 문법과 구조를 확인하는 데 활용하였습니다.
   - 코드 실행 중 발생한 오류의 원인과 해결 방법을 질문하고 참고하였습니다.
   - 구현한 기능이 의도한 대로 동작하는지 점검하였습니다.

2. **API 사용 방법 및 연동 확인**
   - TMDB, KOBIS, 카카오 책 검색 API의 요청 주소와 인증 방식, 응답 데이터 구조를 이해하는 데 활용하였습니다.
   - API 호출 과정에서 발생할 수 있는 오류와 해결 방법을 확인하였습니다.
   - 실제 API 호출 결과와 브라우저 화면을 직접 확인하였습니다.

3. **개인 플러스원 페이지 관련 참고**
   - 영화 제목을 검색어로 활용하는 카카오 책 검색 API의 동작 원리를 확인하였습니다.
   - 도서 표지, 저자, 출판사, 출판일, 소개 및 도서 정보 링크의 표시 방법을 확인하였습니다.

4. **기획서 및 화면 구성 관련 참고**
   - 기획서의 문장과 기능 설명을 보다 명확하게 정리하는 데 활용하였습니다.
   - 화면 스케치와 페이지 구성에 관한 의견을 참고하였습니다.

5. **주석 및 설명 문구의 가독성 개선**
   - 코드 주석, README 및 기획서의 설명 문구를 읽기 쉽고 이해하기 편하게 정리하는 데 활용하였습니다.
   - 맞춤법, 문장 표현, 중복되는 설명 및 전체적인 가독성을 검토하였습니다.

최종적으로 프로젝트의 코드와 기능을 직접 확인하고, API 호출 및 실제 화면 테스트를 통해 동작 여부를 점검하였습니다.

## 수업 스타터 공용 파일

`common.js`, `common.css`, `sample.js`는 수업에서 제공된 공용 도구 파일입니다. 스타터의 기본 구조와 다른 페이지와의 호환성을 고려하여 원본을 유지하였습니다.

## 내 플러스원 페이지 (uzer-999)

- **페이지 위치:** `pages/uzer-999/`
- **페이지 이름:** 영화에서 책 찾기
- **주요 기능:** 영화 제목을 검색어로 사용하여 카카오 책 검색 API를 호출합니다.
- **표시 정보:** 도서 표지, 저자, 출판사, 출판일, 소개 및 도서 정보 링크
- **추가 API 키:** `pages/uzer-999/keys.js`의 `KAKAO_REST_API_KEY`
- **API 문서:** https://developers.kakao.com/docs/ko/daum-search/dev-guide

검색 결과는 영화와 관련된 도서 후보이며, 해당 도서가 영화의 공식 원작임을 보증하지 않습니다.

## 기획서 및 화면 스케치

기획서와 화면 스케치는 `plan/` 폴더에 정리하였습니다.

- `plan/index.html`: 프로젝트 기획서
- `plan/sketch-board.png`: 메인 보드 화면 스케치
- `plan/sketch-plusone.png`: 개인 플러스원 페이지 화면 스케치
- `plan/call.png.png`: API 호출 관련 캡처 이미지
- `plan/console.png.png`: 브라우저 개발자 도구 관련 캡처 이미지

## 제출 전 최종 확인

1. `plan/index.html`의 이름 및 기획서 내용을 확인합니다.
2. 루트 `keys.js`의 TMDB 및 KOBIS API 키를 확인합니다.
3. `pages/uzer-999/keys.js`의 카카오 REST API 키를 확인합니다.
4. 보드, 박스오피스, 상세 페이지 및 개인 플러스원 페이지의 기능을 확인합니다.
5. API 호출 결과와 브라우저 화면이 정상적으로 표시되는지 확인합니다.
6. 실제 이미지 파일명과 HTML에서 참조하는 경로가 일치하는지 확인합니다.
7. GitHub 저장소에 최종 파일을 업로드하고 GitHub Pages 배포 상태를 확인합니다.
