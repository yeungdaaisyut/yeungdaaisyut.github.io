document.addEventListener("DOMContentLoaded", function () {
  const container = document.querySelector(".social .contact-icons");
  if (!container || container.querySelector('a[href*="osf.io"]')) return;

  const link = document.createElement("a");
  link.href = "https://osf.io/9c5fe/";
  link.title = "OSF";
  link.rel = "external nofollow noopener";
  link.target = "_blank";
  link.setAttribute("aria-label", "OSF");
  link.innerHTML = '<img src="/assets/img/osf.svg" alt="OSF" style="width:100%;height:100%;object-fit:contain;display:block;">';
  container.appendChild(link);
});
