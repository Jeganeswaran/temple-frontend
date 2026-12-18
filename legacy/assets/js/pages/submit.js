/* Submit a temple — client-side form (no backend yet: shows a confirmation toast) */
Page.init = () => fakeSubmit($("#submitForm"), "subThanks");
Page.render = () => {
  const d = $("#sDeity").value, r = $("#sRegion").value;
  $("#sDeity").innerHTML = Object.keys(DEITY).map(k=>`<option value="${k}">${DEITY[k].i} ${L(DEITY[k])}</option>`).join("");
  $("#sRegion").innerHTML = Object.keys(REGION).map(k=>`<option value="${k}">${L(REGION[k])}</option>`).join("");
  if (d) $("#sDeity").value = d; if (r) $("#sRegion").value = r;
};
