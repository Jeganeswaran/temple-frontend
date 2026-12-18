/* Temple listing + search — free text, deity, region and sacred group.
   State lives in the URL (?q=&deity=&region=&group=). #q focuses the search box. */
let fGroup = groupById[qs.get("group")] ? qs.get("group") : "";

function syncUrl(q, d, r){
  const p = new URLSearchParams();
  if (q) p.set("q", q);
  if (d !== "All") p.set("deity", d);
  if (r) p.set("region", r);
  if (fGroup) p.set("group", fGroup);
  history.replaceState(null, "", location.pathname + (p.size ? "?" + p : ""));
}
function renderList(){
  const q = $("#q").value.trim(), ql = q.toLowerCase(), d = $("#d").value, r = $("#r").value, g = groupById[fGroup];
  const list = TEMPLES.filter(t=>(d==="All"||t.d===d) && (!r||t.r===r) && (!g||g.members.includes(t.id)) && (!ql||haystack(t).includes(ql)));
  $("#count").textContent = `${list.length} ${tr("resultsN")}`;
  $("#chipbar").innerHTML = (g ? `<button type="button" class="chip-dismiss" data-clear="group">🛕 ${L(g.n)} ✕</button>` : "")
    + (q ? `<button type="button" class="chip-dismiss" data-clear="q">🔍 “${esc(q)}” ✕</button>` : "");
  renderGrid($("#templeGrid"), list);
  syncUrl(q, d, r);
}

Page.init = () => {
  $("#q").value = qs.get("q") || "";
  let t;
  $("#q").addEventListener("input", ()=>{ clearTimeout(t); t=setTimeout(renderList, 150); });
  $("#d").addEventListener("change", renderList);
  $("#r").addEventListener("change", renderList);
  $("#filterForm").addEventListener("submit", e=>{ e.preventDefault(); renderList(); });
  $("#chipbar").addEventListener("click", e=>{
    const c = e.target.closest("[data-clear]"); if(!c) return;
    if (c.dataset.clear==="group") fGroup = ""; else $("#q").value = "";
    renderList();
  });
  if (location.hash === "#q") $("#q").focus();
};

Page.render = () => {
  // Keep the current selection when the language changes (selects are rebuilt)
  const d = $("#d").value || (DEITY[qs.get("deity")] ? qs.get("deity") : "All");
  const r = $("#r").options.length ? $("#r").value : (REGION[qs.get("region")] ? qs.get("region") : "");
  $("#d").innerHTML = deityOptions(d);
  $("#r").innerHTML = regionOptions(r);
  renderList();
};

setInterval(renderList, 60000); // refresh open/closed
