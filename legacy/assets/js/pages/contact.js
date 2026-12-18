/* Contact — client-side form (no backend yet: shows a confirmation toast) */
const CONTACT_EMAIL = "hello@example.com"; // TODO: replace with the real inbox

Page.init = () => {
  fakeSubmit($("#contactForm"), "sent");
  document.querySelectorAll("[data-email]").forEach(a=>{ a.href=`mailto:${CONTACT_EMAIL}`; a.textContent=CONTACT_EMAIL; });
};
Page.render = () => {
  const sel = $("#cSubject"), v = sel.value;
  sel.innerHTML = ["subjGeneral","subjCorr","subjPartner","subjOther"].map(k=>`<option value="${k}">${tr(k)}</option>`).join("");
  if (v) sel.value = v;
};
