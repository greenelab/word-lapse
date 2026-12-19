// One saved search, with no query parsing or network access.
(() => {
  "use strict";
  const id = name => document.getElementById(name);
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const first = pandemic[0].year;
  const last = pandemic.at(-1).year;
  const play = id("play");
  const slider = id("year");
  const base = id("base");
  let current = Number(slider.value);
  let timer;
  let paused = false;
  let played = false;

  // Exact source keys determine overlap. Short names keep the year cells readable.
  const names = {
    mesh_c000657245: "COVID-19",
    "h1n1 subtype": "H1N1 subtype", "h3n2 subtype": "H3N2 subtype",
    "h5n1 subtype": "H5N1 subtype", "h7n9 subtype": "H7N9 subtype",
    "influenza a virus (a/wsn/1933(h1n1))": "A/WSN/1933 (H1N1)",
    "influenza a virus (h1n1)": "Influenza A (H1N1)",
    "influenza a virus h3n2": "Influenza A (H3N2)",
    "influenza a virus": "Influenza A virus", "influenza b virus": "Influenza B virus",
    "severe acute respiratory syndrome": "SARS",
    "unidentified influenza virus": "Unidentified influenza",
    hpai: "HPAI", h7n9: "H7N9", ph1n1: "pH1N1", ah1n1: "aH1N1"
  };
  function label(term) {
    const name = term.replace(/ \((?:mesh|gene|species)_[a-z0-9]+\)$/, "");
    return names[name] || name;
  }

  const cards = [];
  const coordinates = pandemic.map(({ year, height }) => [
    48 + 414 * (year - first) / (last - first), 159 - 136 * height
  ]);

  function svg(tag, attributes) {
    const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
    id("dots").append(element);
    return element;
  }

  const path = "M" + coordinates.map(point => point.join(",")).join("L");
  id("line").setAttribute("d", path);
  id("area").setAttribute("d", path + "L462,159Z");

  pandemic.forEach(({year, terms}, i) => {
    base.add(new Option(year, year));
    const card = document.createElement("button");
    card.type = "button";
    const yearText = document.createElement("strong");
    yearText.textContent = year;
    const top = terms.slice(0, 5).map(label);
    const words = document.createElement("span");
    words.textContent = top.join(" · ");
    card.append(yearText, words);
    card.setAttribute("aria-label", year + ", " + top.join(", "));
    card.addEventListener("click", () => choose(year));
    cards.push(card);
    id("path").append(card);
    const [x, y] = coordinates[i];
    const t = i / (pandemic.length - 1);
    const rgb = [233 - 230 * t, 30 + 139 * t, 99 + 145 * t].map(Math.round);
    svg("circle", {cx: x, cy: y, r: 3.5, fill: "rgb(" + rgb.join(",") + ")",
      stroke: "#374151", "stroke-width": 0.8});
    if ((i % 5 === 0 && year < 2020) || year === last) {
      svg("text", {x, y: 181, "text-anchor": "middle"}).textContent = year;
    }
  });
  base.value = "2019";

  function fillTerms(target, terms) {
    const elements = terms.map(term => {
      const span = document.createElement("span");
      span.textContent = label(term);
      span.title = term;
      return span;
    });
    target.replaceChildren(...elements);
    if (!terms.length) target.textContent = "—";
  }

  function compare() {
    const a = pandemic[Number(base.value) - first].terms;
    const b = pandemic[current - first].terms;
    const shared = a.filter(term => b.includes(term));
    fillTerms(id("before"), a.filter(term => !b.includes(term)));
    fillTerms(id("shared"), shared);
    fillTerms(id("after"), b.filter(term => !a.includes(term)));
    id("before").setAttribute("aria-label", "Only in " + base.value);
    id("after").setAttribute("aria-label", "Only in " + current);
    id("to").textContent = current;
    id("overlap").textContent = Number(base.value) === current
      ? "Same year selected. Choose a second year to see the difference."
      : base.value + " and " + current + " share " + shared.length + " of their ten closest terms.";
  }

  function show(year) {
    current = year;
    const index = year - first;
    slider.value = year;
    id("selected").textContent = year;
    id("prev").disabled = year === first;
    id("next").disabled = year === last;
    cards.forEach((card, i) => card.setAttribute("aria-pressed", String(index === i)));
    const [x, y] = coordinates[index];
    id("point").setAttribute("cx", x);
    id("point").setAttribute("cy", y);
    id("cursor").setAttribute("d", "M" + x + ",16V159");
    const top = pandemic[index].terms;
    const special = {
      2009: "H1N1 subtype enters the top five, in fourth place.",
      2019: "Epidemic and outbreak are still the two closest terms.",
      2020: "Crisis takes first place. Lockdown and COVID-19 enter the top five.",
      2021: "Usage peaks. Crisis and lockdown are the two closest terms."
    };
    id("insight").textContent = year + "  ·  " + (special[year] ||
      "“" + label(top[0]) + "” ranks first, followed by “" + label(top[1]) + "”.");
    compare();
    setPlayLabel();
  }

  function setPlayLabel() {
    play.dataset.playing = String(timer !== undefined);
    play.textContent = timer !== undefined ? "Pause" : paused ? "Resume"
      : motion.matches && current < last ? "Next year" : played ? "Replay" : "Play example";
  }

  function stop(resumable = false) {
    clearTimeout(timer);
    timer = undefined;
    paused = resumable;
    setPlayLabel();
  }

  function choose(year) {
    stop();
    show(year);
  }

  function tick() {
    if (current === last) return stop();
    const dwell = [2000, 2009, 2019, 2020].includes(current) ? 1800 : 600;
    timer = setTimeout(() => {
      show(current + 1);
      tick();
    }, dwell);
    setPlayLabel();
  }

  play.addEventListener("click", () => {
    if (timer !== undefined) return stop(true);
    played = true;
    if (motion.matches) return choose(current === last ? first : current + 1);
    if (!paused) show(first);
    paused = false;
    tick();
  });
  id("prev").addEventListener("click", () => choose(Math.max(first, current - 1)));
  id("next").addEventListener("click", () => choose(Math.min(last, current + 1)));
  slider.addEventListener("input", () => choose(Number(slider.value)));
  base.addEventListener("change", () => { stop(); compare(); });
  // These listeners also stop playback before the user starts dragging or selecting.
  for (const control of [slider, base]) {
    control.addEventListener("pointerdown", () => stop());
    control.addEventListener("focus", () => stop());
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && timer !== undefined) stop(true);
  });
  motion.addEventListener("change", () => stop());
  // Direct links and keyboard navigation should also open the relevant guide.
  function revealGuide() {
    for (const name of ["restore", "methods"]) {
      if (location.hash === "#" + name) id(name).open = true;
    }
  }
  window.addEventListener("hashchange", revealGuide);
  for (const link of document.querySelectorAll('a[href="#restore"], a[href="#methods"]')) {
    link.addEventListener("click", () => { id(link.hash.slice(1)).open = true; });
  }
  revealGuide();
  show(current);
  id("example").hidden = false;
})();
