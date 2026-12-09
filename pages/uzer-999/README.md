# 영화에서 책 찾기
- 한 줄 소개 : 영화 제목을 검색어로 사용해 관련 도서를 찾아보는 플러스원 페이지
- 만든 사람 : uzer-999

## 쓰는 API
| API 이름 | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 발급처와 승인 시간 |
|---|---|---|---|---|
| 카카오 책 검색 API | 카카오디벨로퍼스 | `https://dapi.kakao.com/v3/search/book?query=영화제목&size=12&sort=accuracy` (인증 헤더 `Authorization: KakaoAK KEY`) | `KAKAO_REST_API_KEY` | 발급 전. 카카오디벨로퍼스 앱 생성 후 REST API 키 입력 필요 |

## 가져가는 법(받는 사람이 할 일)
1. 이 폴더를 `pages/uzer-999/` 경로에 둡니다.
2. 이 페이지는 `pages/uzer-999/keys.js`의 키를 사용합니다. 공개 저장소에는 무료 교육용 키만 넣습니다.
3. 내 `config.js`의 `MY_ID`를 `uzer-999`로 설정하면 메뉴에서 내 플러스원으로 이동할 수 있습니다.

## 출처
- 카카오 책 검색 API: https://developers.kakao.com/docs/ko/daum-search/dev-guide
- 책 표지 썸네일 및 도서 정보는 카카오 책 검색 API 응답을 사용합니다.
- 검색 결과가 영화의 공식 원작임을 보증하지 않으며, 관련 도서를 제시합니다.
