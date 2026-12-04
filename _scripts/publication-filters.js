{
  const root = document.querySelector(".publications-page");
  if (!root) {
    // This script is shared by the site, but only Publications has these controls.
  } else {

  const list = root.querySelector(".publications-list");
  const cards = [...list.querySelectorAll(".citation-container")];
  const search = root.querySelector("#publication-search");
  const year = root.querySelector("#publication-year");
  const type = root.querySelector("#publication-type");
  const author = root.querySelector("#publication-author");
  const topic = root.querySelector("#publication-topic");
  const doi = root.querySelector("#publication-doi");
  const reset = root.querySelector("#publication-filter-reset");
  const status = root.querySelector("#publication-filter-status");

  const normalize = (value) => (value || "").trim().toLowerCase();
  const tokens = (value) => normalize(value).split(/\s+/).filter(Boolean);

  const addOptions = (select, values, descending = false) => {
    const existing = new Set([...select.options].map((option) => option.value));
    [...new Set(values.filter(Boolean))]
      .sort((a, b) => descending ? b.localeCompare(a) : a.localeCompare(b))
      .forEach((value) => {
        if (existing.has(value)) return;
        const option = document.createElement("option");
        option.value = value;
        option.textContent = value.replace(/\b\w/g, (letter) => letter.toUpperCase());
        select.append(option);
      });
  };

  addOptions(year, cards.map((card) => card.dataset.publicationYear), true);
  addOptions(type, cards.map((card) => card.dataset.publicationType));

  const filters = () => ({
    search: tokens(search.value),
    year: normalize(year.value),
    type: normalize(type.value),
    author: normalize(author.value),
    topic: normalize(topic.value),
    doi: normalize(doi.value),
  });

  const matches = (card, current) => {
    const allText = normalize([
      card.innerText,
      card.dataset.publicationAuthors,
      card.dataset.publicationTopic,
      card.dataset.publicationDoi,
    ].join(" "));
    return (
      current.search.every((term) => allText.includes(term)) &&
      (!current.year || card.dataset.publicationYear === current.year) &&
      (!current.type || card.dataset.publicationType === current.type) &&
      (!current.author || card.dataset.publicationAuthors.includes(current.author)) &&
      (!current.topic || card.dataset.publicationTopic.includes(current.topic)) &&
      (!current.doi || card.dataset.publicationDoi.includes(current.doi))
    );
  };

  const updateYearHeadings = () => {
    [...list.children].filter((element) => element.tagName === "H3").forEach((heading) => {
      let sibling = heading.nextElementSibling;
      let visible = false;
      while (sibling && sibling.tagName !== "H3") {
        if (sibling.matches(".citation-container") && !sibling.hidden) visible = true;
        sibling = sibling.nextElementSibling;
      }
      heading.hidden = !visible;
    });
  };

  const updateUrl = (current) => {
    const params = new URLSearchParams();
    if (current.search.length) params.set("search", current.search.join(" "));
    if (current.year) params.set("year", current.year);
    if (current.type) params.set("type", current.type);
    if (current.author) params.set("author", current.author);
    if (current.topic) params.set("topic", current.topic);
    if (current.doi) params.set("doi", current.doi);
    const url = new URL(window.location);
    url.search = params.toString();
    window.history.replaceState({}, "", url);
  };

  const run = (fromUrl = false) => {
    const current = filters();
    let visible = 0;
    cards.forEach((card) => {
      card.hidden = !matches(card, current);
      if (!card.hidden) visible += 1;
    });
    updateYearHeadings();
    const active = Object.values(current).some((value) => Array.isArray(value) ? value.length : value);
    status.textContent = active
      ? `Showing ${visible.toLocaleString()} of ${cards.length.toLocaleString()} publications.`
      : `${cards.length.toLocaleString()} publications in the archive.`;
    if (!fromUrl) updateUrl(current);
  };

  const readUrl = () => {
    const params = new URLSearchParams(window.location.search);
    search.value = params.get("search") || "";
    year.value = params.get("year") || "";
    type.value = params.get("type") || "";
    author.value = params.get("author") || "";
    topic.value = params.get("topic") || "";
    doi.value = params.get("doi") || "";
    run(true);
  };

  [search, author, topic, doi].forEach((input) => input.addEventListener("input", () => run()));
  [year, type].forEach((select) => select.addEventListener("change", () => run()));
  root.querySelectorAll(".publication-topic-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      topic.value = chip.dataset.topicFilter;
      run();
    });
  });
  reset.addEventListener("click", () => {
    [search, author, topic, doi].forEach((input) => { input.value = ""; });
    [year, type].forEach((select) => { select.value = ""; });
    run();
  });
  readUrl();
  }
}
