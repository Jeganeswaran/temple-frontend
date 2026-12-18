/* Festivals — full calendar, today's panchang, festivals at each temple */
Page.render = () => {
  $("#festList").innerHTML = sortedFests().map(festItemHTML).join("");
  $("#panchang").innerHTML = panchangHTML();
  $("#festByTemple").innerHTML = TEMPLES.map(t=>`<a class="surface group flex items-start gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-card-hover motion-reduce:hover:translate-y-0" href="${templeUrl(t.id)}">
      <span class="grid size-12 shrink-0 place-items-center rounded-xl bg-saffron-50 text-2xl" aria-hidden="true">${DEITY[t.d].i}</span>
      <span class="min-w-0"><span class="block font-display text-xl leading-snug font-semibold text-brand-900 group-hover:text-saffron-700 lang-indic:text-lg">${L(t.name)}</span>
        <span class="mt-0.5 block text-xs text-sand-600">📍 ${L(t.loc)}</span>
        <span class="mt-3 flex flex-wrap gap-1.5">${L(t.fest).split(", ").map(f=>`<span class="chip px-2.5 py-1 text-xs">🪔 ${f}</span>`).join("")}</span></span>
    </a>`).join("");
};
