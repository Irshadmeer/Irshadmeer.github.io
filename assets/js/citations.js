// Fills the "Cited by" box with live citation metrics from OpenAlex.
// The numbers already in the HTML are the fallback if the request fails.
(function () {
  const box = document.querySelector(".cite-box");
  if (!box) return;

  const orcid = box.dataset.orcid;
  const since = Number(box.dataset.since);
  const api = "https://api.openalex.org";

  const set = (key, value) => {
    const el = box.querySelector(`[data-k="${key}"]`);
    if (el) el.textContent = value;
  };

  const hIndex = (counts) =>
    counts
      .slice()
      .sort((a, b) => b - a)
      .filter((c, i) => c >= i + 1).length;

  const i10 = (counts) => counts.filter((c) => c >= 10).length;

  function drawChart(byYear) {
    const chart = box.querySelector(".cite-chart");
    if (!chart) return;

    const thisYear = new Date().getFullYear();
    const years = [];
    for (let y = thisYear - 7; y <= thisYear; y++) years.push(y);

    const values = years.map((y) => byYear[y] || 0);
    const max = Math.max(1, ...values);

    chart.innerHTML = "";
    years.forEach((y, i) => {
      const col = document.createElement("div");
      col.className = "cite-bar";
      col.title = `${y}: ${values[i]} citations`;

      const bar = document.createElement("span");
      bar.style.height = `${(values[i] / max) * 100}%`;

      const label = document.createElement("small");
      label.textContent = String(y).slice(2);

      col.append(bar, label);
      chart.append(col);
    });
  }

  async function load() {
    const [author, works] = await Promise.all([
      fetch(`${api}/authors/orcid:${orcid}`).then((r) => r.json()),
      fetch(
        `${api}/works?filter=author.orcid:${orcid}&per-page=200&select=cited_by_count,counts_by_year`
      ).then((r) => r.json()),
    ]);

    const stats = author.summary_stats || {};
    set("c-all", author.cited_by_count);
    set("h-all", stats.h_index);
    set("i10-all", stats.i10_index);

    const recent = works.results.map((w) =>
      w.counts_by_year
        .filter((c) => c.year >= since)
        .reduce((sum, c) => sum + c.cited_by_count, 0)
    );
    set("c-since", recent.reduce((a, b) => a + b, 0));
    set("h-since", hIndex(recent));
    set("i10-since", i10(recent));

    const byYear = {};
    (author.counts_by_year || []).forEach((c) => {
      byYear[c.year] = c.cited_by_count;
    });
    drawChart(byYear);
  }

  load().catch(() => {
    // Keep the saved numbers; the chart stays hidden.
    const chart = box.querySelector(".cite-chart");
    if (chart) chart.hidden = true;
  });
})();
