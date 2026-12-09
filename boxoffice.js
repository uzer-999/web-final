/* 페이지: 박스오피스(boxoffice.html)
   맡은 기능: 필수 6 KOBIS 어제 박스오피스 + TMDB 영화 포스터 매칭
   수업 밖 문법: 없음*/
// loadBoxOffice : KOBIS 어제 박스오피스 ⇒ 10편을 불러와 목록을 먼저 그림
async function loadBoxOffice() {
  const list = document.getElementById("boxoffice");
  setState(list, "loading", "어제 박스오피스를 불러오는 중입니다.");
  try {
    const data = await fetchJSON(kobisUrl("boxoffice/searchDailyBoxOfficeList", { targetDt: yesterday() }));
    const movies = data.boxOfficeResult.dailyBoxOfficeList || [];
    setState(list, "done", "");
    renderBoxOffice(movies);
    if (movies.length > 0) {
      matchPosters(movies);
    }
  } catch (err) {
    list.innerHTML = "";
    setState(list, "error", "박스오피스를 불러오지 못했습니다(" + err.message + ")");
  }
}

// renderBoxOffice : KOBIS 박스오피스 배열 ⇒ 순위, 영화명, 관객 수를 먼저 그림
function renderBoxOffice(movies) {
  const list = document.getElementById("boxoffice");
  let html = "";
  for (let i = 0; i < movies.length; i++) {
    const m = movies[i];
    html += `
      <li class="bo-item" data-index="${i}">
        <span class="bo-rank">${escapeHTML(m.rank)}</span>
        <div class="bo-poster"><div class="poster-fallback">${escapeHTML((m.movieNm || "영화").slice(0, 1))}</div></div>
        <div class="bo-info">
          <h2>${escapeHTML(m.movieNm)}</h2>
          <p>개봉 ${escapeHTML((m.openDt || "").trim() || "정보 없음")}</p>
          <p>누적 관객 ${formatNumber(m.audiAcc)}명 · 어제 ${formatNumber(m.audiCnt)}명</p>
          <p class="bo-change">순위 변동 ${changeText(m)}</p>
        </div>
      </li>`;
  }
  list.innerHTML = html;
  if (movies.length === 0) {
    setState(list, "empty", "어제 박스오피스 자료가 없습니다.");
  }
}

// formatNumber : 숫자(글자도 됨) ⇒ 천 단위 쉼표
function formatNumber(n) {
  return Number(n || 0).toLocaleString("ko-KR");
}

// changeText : 전일 대비 순위 변동 ⇒ NEW, ▲, ▼, - 표시
function changeText(m) {
  if (m.rankOldAndNew === "NEW") return "NEW";
  const n = Number(m.rankInten);
  if (n > 0) return "▲ " + n;
  if (n < 0) return "▼ " + (-n);
  return "-";
}

/* TMDB 영화 포스터 매칭: 찾기 → 고르기 → 개봉 연도 확인 → 화면에 넣기 */
// findPoster : KOBIS 영화 한 편 ⇒ 개봉 연도가 같은 TMDB 영화의 포스터 경로 또는 null
async function findPoster(m) {
  try {
    const data = await fetchJSON(tmdbUrl("search/movie", { query: m.movieNm }));
    const kobisYear = (m.openDt || "").slice(0, 4);
    if (!kobisYear) return null;
    for (const r of (data.results || [])) {
      const releaseDate = r.release_date || "";
      if (releaseDate.slice(0, 4) === kobisYear) {
        return r.poster_path || null;
      }
    }
    return null;
  } catch (err) {
    // 한 영화의 검색 실패가 나머지 박스오피스 목록을 중단시키지 않도록 대체 표지를 유지합니다.
    return null;
  }
}

// matchPosters : KOBIS 영화 배열 ⇒ 한 편씩 TMDB에서 포스터를 찾아 화면에 넣기
async function matchPosters(movies) {
  const list = document.getElementById("boxoffice");
  for (let i = 0; i < movies.length; i++) {
    const m = movies[i];
    const posterPath = await findPoster(m);
    if (posterPath) {
      const item = list.querySelector('[data-index="' + i + '"] .bo-poster');
      if (item) {
        item.innerHTML = `<img class="poster" src="${posterUrl(posterPath, "w342")}" alt="${escapeHTML(m.movieNm)} 포스터" loading="lazy">`;
      }
    }
  }
}

loadBoxOffice();
