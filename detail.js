/* 페이지: 상세(detail.html)
   맡은 기능: 필수 4 상세 두 번째 호출, 목록에 없던 정보 2개 이상 표시
   수업 밖 문법: 없음*/
// loadDetail : 주소의 id ⇒ TMDB movie/{id} 상세 응답을 받아 화면에 표시
async function loadDetail() {
  const detail = document.getElementById("detail");
  const id = getParam("id");
  if (!id || !/^\d+$/.test(id)) {
    setState(detail, "error", "올바른 영화 번호가 없습니다. 보드에서 영화를 선택해 주세요.");
    return;
  }
  setState(detail, "loading", "영화 상세 정보를 불러오는 중입니다.");
  try {
    const data = await fetchJSON(tmdbUrl("movie/" + encodeURIComponent(id)));
    const movie = toMovie(data);
    const genres = (data.genres || []).map(g => g.name).join(", ") || "정보 없음";
    const runtime = data.runtime ? data.runtime + "분" : "정보 없음";
    const tagline = data.tagline || "등록된 한 줄 소개가 없습니다.";
    const release = data.release_date || "정보 없음";
    const voteCount = Number(data.vote_count || 0).toLocaleString("ko-KR");
    const status = data.status || "정보 없음";
    let poster = `<div class="poster-fallback">${escapeHTML((movie.title || "영화").slice(0, 1))}</div>`;
    if (movie.poster) {
      poster = `<img class="poster" src="${posterUrl(movie.poster, "w500")}" alt="${escapeHTML(movie.title)} 포스터">`;
    }
    document.title = movie.title + " | 영화 상세";
    detail.innerHTML = `
      <div class="detail-poster">${poster}</div>
      <div class="info">
        <p class="eyebrow">MOVIE DETAIL</p>
        <h1>${escapeHTML(movie.title)}</h1>
        <p class="tagline">${escapeHTML(tagline)}</p>
        <div class="detail-rating">★ ${movie.rating > 0 ? movie.rating.toFixed(1) : "평점 없음"} <span>(${voteCount}명 평가)</span></div>
        <dl class="detail-facts">
          <div><dt>개봉일</dt><dd>${escapeHTML(release)}</dd></div>
          <div><dt>장르</dt><dd>${escapeHTML(genres)}</dd></div>
          <div><dt>상영 시간</dt><dd>${escapeHTML(runtime)}</dd></div>
          <div><dt>상영 상태</dt><dd>${escapeHTML(status)}</dd></div>
        </dl>
        <section class="overview"><h2>줄거리</h2><p>${escapeHTML(movie.overview)}</p></section>
        <a class="back-link" href="index.html">← 영화 목록으로 돌아가기</a>
      </div>`;
    setState(detail, "done", "");
  } catch (err) {
    setState(detail, "error", "영화 상세 정보를 불러오지 못했습니다(" + err.message + ")");
  }
}
loadDetail();
