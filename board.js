/* 페이지: 보드(index.html)
   맡은 기능: 필수 1 TMDB 실시간 목록, 2 검색, 3 정렬 2가지 이상, 5 찜과 찜 모두 지우기
   수업 밖 문법: 없음*/
let currentMovies = [];
let currentView = "all";

// loadMovies : TMDB 주소와 검색어 ⇒ 영화 목록을 불러와 정렬 후 그림
async function loadMovies(keyword) {
  const board = document.getElementById("board");
  setState(board, "loading", "영화 목록을 불러오는 중입니다.");
  try {
    let data;
    if (keyword) {
      data = await fetchJSON(tmdbUrl("search/movie", { query: keyword, page: 1, include_adult: false }));
    } else {
      data = await fetchJSON(tmdbUrl("movie/now_playing", { region: "KR", page: 1 }));
    }
    currentMovies = (data.results || []).map(toMovie);
    setState(board, "done", "");
    renderCards(currentMovies);
  } catch (err) {
    currentMovies = [];
    document.getElementById("count").textContent = "0편";
    setState(board, "error", "영화 목록을 불러오지 못했습니다(" + err.message + ")");
    board.innerHTML = "";
  }
}

// renderCards : 영화 배열 ⇒ 검색/정렬/찜 보기 상태를 반영해 카드 그림
function renderCards(list) {
  const board = document.getElementById("board");
  const liked = loadLiked();
  const sort = document.getElementById("sort").value;
  let shown = list.slice();

  if (currentView === "liked") {
    shown = shown.filter(m => liked.includes(Number(m.id)));
  }
  if (sort === "rating") {
    shown.sort((a, b) => b.rating - a.rating);
  } else if (sort === "year") {
    shown.sort((a, b) => b.year - a.year);
  } else if (sort === "title") {
    shown.sort((a, b) => a.title.localeCompare(b.title, "ko"));
  }

  let html = "";
  for (const m of shown) {
    let poster = `<div class="poster-fallback">${escapeHTML((m.title || "영화").slice(0, 1))}</div>`;
    if (m.poster) {
      poster = `<img class="poster" src="${posterUrl(m.poster, "w342")}" alt="${escapeHTML(m.title)} 포스터" loading="lazy">`;
    }
    const rating = m.rating > 0 ? m.rating.toFixed(1) : "평점 없음";
    const isLiked = liked.includes(Number(m.id));
    html += `
      <article class="card">
        <a class="card-detail" href="detail.html?id=${encodeURIComponent(m.id)}" aria-label="${escapeHTML(m.title)} 상세 보기">
          <div class="card-poster">${poster}<span class="badge">★ ${rating}</span></div>
          <div class="card-info"><h2>${escapeHTML(m.title)}</h2><p class="year">${m.year || "개봉일 미정"}</p></div>
        </a>
        <button class="like-button ${isLiked ? "is-liked" : ""}" type="button" data-id="${Number(m.id)}" aria-pressed="${isLiked}" aria-label="${escapeHTML(m.title)} 찜 ${isLiked ? "해제" : "추가"}">
          ${isLiked ? "♥ 찜함" : "♡ 찜하기"}
        </button>
      </article>`;
  }
  board.innerHTML = html;
  document.getElementById("count").textContent = shown.length + "편";
  document.getElementById("likeCount").textContent = liked.length;
  if (shown.length === 0) {
    setState(board, "empty", currentView === "liked" ? "찜한 영화가 없습니다." : "조건에 맞는 영화가 없습니다.");
  } else {
    setState(board, "done", "");
  }
}

// 보드 이벤트는 한 곳에서 처리합니다(찜 버튼 클릭과 상세 링크 이동).
document.getElementById("board").addEventListener("click", function (event) {
  const button = event.target.closest(".like-button");
  if (!button) return;
  event.preventDefault();
  const id = Number(button.dataset.id);
  let liked = loadLiked();
  if (liked.includes(id)) {
    liked = liked.filter(item => item !== id);
  } else {
    liked.push(id);
  }
  saveLiked(liked);
  renderCards(currentMovies);
});

document.getElementById("search-form").addEventListener("submit", function (event) {
  event.preventDefault();
  currentView = "all";
  document.getElementById("view").value = "all";
  const keyword = document.getElementById("q").value.trim();
  loadMovies(keyword);
});

document.getElementById("clear-search").addEventListener("click", function () {
  document.getElementById("q").value = "";
  currentView = "all";
  document.getElementById("view").value = "all";
  loadMovies("");
});

document.getElementById("sort").addEventListener("change", function () {
  renderCards(currentMovies);
});
document.getElementById("view").addEventListener("change", function () {
  currentView = this.value;
  renderCards(currentMovies);
});
document.getElementById("clear-liked").addEventListener("click", function () {
  saveLiked([]);
  renderCards(currentMovies);
});

loadMovies("");
