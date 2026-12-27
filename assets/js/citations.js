// Draws the citations-per-year chart in the "Cited by" box from OpenAlex.
// The table above it holds Google Scholar numbers and is edited by hand.
(function () {
  const box = document.querySelector(".cite-box");
  if (!box) return;

  const chart = box.querySelector(".cite-chart");
  const caption = box.querySelector(".cite-chart-source");
  if (!chart) return;

  const hide = () => {
    chart.hidden = true;
    if (caption) caption.hidden = true;
  };

  function draw(byYear) {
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

  fetch(`https://api.openalex.org/authors/orcid:${box.dataset.orcid}`)
    .then((r) => (r.ok ? r.json() : Promise.reject()))
    .then((author) => {
      const byYear = {};
      (author.counts_by_year || []).forEach((c) => {
        byYear[c.year] = c.cited_by_count;
      });
      draw(byYear);
    })
    .catch(hide);
})();
