document.addEventListener("DOMContentLoaded", function () {
  const container = document.querySelector(".social .contact-icons");
  if (!container || container.querySelector('a[href*="osf.io"]')) return;

  const link = document.createElement("a");
  link.href = "https://osf.io/9c5fe/";
  link.title = "OSF";
  link.rel = "external nofollow noopener";
  link.target = "_blank";
  link.setAttribute("aria-label", "OSF");
  link.innerHTML = '<svg><image xlink:href="/assets/img/osf.svg"></image></svg>';
  container.appendChild(link);
});
