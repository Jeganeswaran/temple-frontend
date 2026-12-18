/* Search — free text + deity + region; state lives in the URL (?q=&d=&r=) */
const sForm = () => $("#searchPageForm");

function runSearch(){
  const q = $("#q").value.trim(), d = $("#d").value, r = $("#r").value, ql = q.toLowerCase();
  const list = TEMPLES.filter(t=>(d==="All"||t.d===d) && (!r||t.r===r) && (!ql||haystack(t).includes(ql)));
  const p = new URLSearchParams();
  if (q) p.set("q", q); if (d!=="All") p.set("d", d); if (r) p.set("r", r);
  history.replaceState(null, "", location.pathname + (p.size ? "?" + p : ""));

  $("#chipbar").innerHTML =
      (q ? `<button type="button" class="chip-dismiss" data-clear="q">🔍 “${esc(q)}” ✕</button>` : "")
    + (d!=="All" ? `<button type="button" class="chip-dismiss" data-clear="d">${DEITY[d].i} ${L(DEITY[d])} ✕</button>` : "")
    + (r ? `<button type="button" class="chip-dismiss" data-clear="r">📍 ${L(REGION[r])} ✕</button>` : "");
  $("#count").textContent = `${list.length} ${tr("resultsN")}`;
  renderGrid($("#templeGrid"), list);
}

Page.init = () => {
  $("#q").value = qs.get("q") || "";
  let t;
  $("#q").addEventListener("input", ()=>{ clearTimeout(t); t=setTimeout(runSearch, 150); });
  $("#d").addEventListener("change", runSearch);
  $("#r").addEventListener("change", runSearch);
  sForm().addEventListener("submit", e=>{ e.preventDefault(); runSearch(); });
  $("#chipbar").addEventListener("click", e=>{
    const c = e.target.closest("[data-clear]"); if(!c) return;
    const f = c.dataset.clear; $("#"+f).value = f==="d" ? "All" : ""; runSearch();
  });
  $("#q").focus();
};

Page.render = () => {
  // keep current selections when re-rendering for a language change
  const d = $("#d").value || (DEITY[qs.get("d")] ? qs.get("d") : "All");
  const r = $("#r").options.length ? $("#r").value : (REGION[qs.get("r")] ? qs.get("r") : "");
  $("#d").innerHTML = deityOptions(d);
  $("#r").innerHTML = regionOptions(r);
  $("#tags").innerHTML = `${tr("popular")} ` + TEMPLES.filter(t=>t.tag).map(t=>`<a class="chip hover:border-brand-700" href="${templeUrl(t.id)}">${L(t.tag)}</a>`).join("");
  runSearch();
};
