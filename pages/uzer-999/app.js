/* 페이지: 영화에서 책 찾기 / 만든 사람: 이름 직접 입력(uzer-999)
   맡은 기능: 영화 제목을 검색어로 한 도서 검색(Kakao Book Search API)
   수업 밖 문법: fetch 요청의 headers 옵션으로 REST API 인증 헤더 전달*/
const form = document.getElementById("book-form");
const queryInput = document.getElementById("movie-title");
const result = document.getElementById("result");
const hint = document.getElementById("hint");

async function searchBooks(query) {
  const key = getKey("KAKAO_REST_API_KEY");
  if (!key) {
    setState(result, "error", "pages/uzer-999/keys.js에 KAKAO_REST_API_KEY를 입력한 뒤 다시 검색하세요.");
    return;
  }

  setState(result, "loading", "도서 정보를 불러오는 중입니다.");
  hint.textContent = "카카오 책 검색 API에서 검색 중입니다.";
  result.replaceChildren();

  try {
    const url = "https://dapi.kakao.com/v3/search/book?query=" +
      encodeURIComponent(query) + "&size=12&sort=accuracy";
    const response = await fetch(url, {
      method: "GET",
      headers: { Authorization: "KakaoAK " + key }
    });

    const data = await response.json();
    if (!response.ok) {
      const message = data && data.msg ? data.msg : "HTTP " + response.status;
      throw new Error(message + " (카카오 키와 앱 설정을 확인하세요)");
    }

    const books = Array.isArray(data.documents) ? data.documents : [];
    if (books.length === 0) {
      setState(result, "empty", "검색 결과가 없습니다. 영화 제목을 조금 다르게 입력해 보세요.");
      hint.textContent = "검색 결과 0건";
      return;
    }

    setState(result, "done", "");
    hint.textContent = "'" + query + "' 검색 결과 " + books.length + "건";
    result.innerHTML = books.map(function (book) {
      const title = escapeHTML((book.title || "제목 정보 없음").replace(/<[^>]*>/g, ""));
      const authors = escapeHTML((book.authors || []).join(", ") || "저자 정보 없음");
      const publisher = escapeHTML(book.publisher || "출판사 정보 없음");
      const date = escapeHTML(book.datetime ? book.datetime.slice(0, 10) : "출판일 정보 없음");
      const description = escapeHTML((book.contents || "책 소개가 제공되지 않았습니다.").replace(/<[^>]*>/g, ""));
      const thumbnail = book.thumbnail ? escapeHTML(book.thumbnail) : "";
      const link = book.url ? escapeHTML(book.url) : "";
      const image = thumbnail
        ? '<img src="' + thumbnail + '" alt="' + title + ' 표지" loading="lazy">'
        : '<div class="no-cover" aria-label="표지 이미지 없음">표지 없음</div>';
      const linkHtml = link ? '<a href="' + link + '" target="_blank" rel="noopener noreferrer">도서 정보 보기</a>' : "";
      return '<article class="book-card">' + image +
        '<div><h2>' + title + '</h2><p>저자: ' + authors + '</p><p>출판사: ' + publisher + '</p><p>출판일: ' + date + '</p><p class="desc">' + description + '</p>' + linkHtml + '</div></article>';
    }).join("");
  } catch (err) {
    setState(result, "error", "도서 정보를 불러오지 못했습니다: " + err.message);
    hint.textContent = "오류가 발생했습니다. 잠시 후 다시 시도해 주세요.";
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const query = queryInput.value.trim();
  if (!query) {
    setState(result, "empty", "영화 제목을 입력해 주세요.");
    queryInput.focus();
    return;
  }
  searchBooks(query);
});
