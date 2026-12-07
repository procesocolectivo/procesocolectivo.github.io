(() => {
  "use strict";
  const c = window.PROCESO_CONFIG || {};
  const email = c.email || "completar@gmail.com";
  const ig = c.instagram || "#";
  const x = c.x || "#";
  const emailContact = document.getElementById("emailContact");
  const emailText = document.getElementById("emailText");
  emailContact.href = `mailto:${email}`;
  emailText.textContent = email;

  const igContact = document.getElementById("instagramContact");
  igContact.href = ig;
  document.getElementById("instagramText").textContent = c.instagramLabel || ig;
  document.getElementById("instagramLink").href = ig;

  const xContact = document.getElementById("xContact");
  xContact.href = x;
  document.getElementById("xText").textContent = c.xLabel || x;
  document.getElementById("xLink").href = x;
})();
