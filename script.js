(() => {
  "use strict";

  const projectSection = document.querySelector("#projects");
  if (!projectSection) return;

  const cards = Array.from(projectSection.querySelectorAll(".featured-project"));
  if (!cards.length) return;

  // Search terms are matched against the visible text of each project card.
  // Extra keywords make useful filters work even when a word is not in the copy.
  const extraKeywords = [
    "marketing personalisation personalization recommendation data machine learning ml product",
    "content nlp llm edtech education audio video transcript summary"
  ];

  cards.forEach((card, index) => {
    card.dataset.searchText = `${card.textContent} ${extraKeywords[index] || ""}`
      .toLocaleLowerCase("en")
      .replace(/\s+/g, " ")
      .trim();
  });

  const controls = document.createElement("div");
  controls.className = "project-filter";
  controls.setAttribute("role", "search");
  controls.setAttribute("aria-label", "Filter projects");
  controls.innerHTML = `
    <label for="project-filter-input">Filter projects</label>
    <div class="project-filter__row">
      <input
        id="project-filter-input"
        type="search"
        inputmode="search"
        autocomplete="off"
        placeholder="Try “marketing”, “NLP” or “data”"
        aria-describedby="project-filter-help project-filter-status"
      >
      <button type="button" class="project-filter__clear">Clear</button>
    </div>
    <p id="project-filter-help" class="project-filter__help">Type to filter. Press Escape to clear.</p>
    <p id="project-filter-status" class="project-filter__status" role="status" aria-live="polite"></p>
  `;

  const firstProject = cards[0];
  firstProject.parentNode.insertBefore(controls, firstProject);

  const emptyState = document.createElement("div");
  emptyState.className = "project-filter__empty";
  emptyState.hidden = true;
  emptyState.setAttribute("role", "status");
  emptyState.innerHTML = `
    <h3>No matching projects</h3>
    <p>Try another keyword or clear the filter to see all projects.</p>
    <button type="button" class="project-filter__reset">Show all projects</button>
  `;
  cards[cards.length - 1].insertAdjacentElement("afterend", emptyState);

  const input = controls.querySelector("input");
  const clearButton = controls.querySelector(".project-filter__clear");
  const resetButton = emptyState.querySelector(".project-filter__reset");
  const status = controls.querySelector(".project-filter__status");

  function normalise(value) {
    return value.toLocaleLowerCase("en").trim().replace(/\s+/g, " ");
  }

  function applyFilter() {
    const query = normalise(input.value);
    let visibleCount = 0;

    cards.forEach((card) => {
      const matches = !query || card.dataset.searchText.includes(query);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    clearButton.disabled = !query;
    emptyState.hidden = visibleCount !== 0;
    status.textContent = query
      ? `${visibleCount} ${visibleCount === 1 ? "project" : "projects"} found.`
      : `Showing all ${cards.length} projects.`;
  }

  function clearFilter() {
    input.value = "";
    applyFilter();
    input.focus();
  }

  input.addEventListener("input", applyFilter);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && input.value) {
      event.preventDefault();
      clearFilter();
    }
  });
  clearButton.addEventListener("click", clearFilter);
  resetButton.addEventListener("click", clearFilter);

  applyFilter();
})();
