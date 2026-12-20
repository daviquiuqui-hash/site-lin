/* Topo das páginas internas: translúcido ao rolar, menu no celular, listas
   "Segmentos/Conteúdo/Acessos" e vídeo de fundo que só carrega quando aparece. */
{
  const topo = document.getElementById("topo"), hamb = document.getElementById("hamb");
  const marcar = () => topo.classList.toggle("sc", scrollY > 10);
  addEventListener("scroll", marcar, { passive: true }); marcar();
  const fecharMenu = () => { topo.classList.remove("mo"); hamb.setAttribute("aria-expanded", false); };
  hamb.addEventListener("click", () => { const a = !topo.classList.contains("mo"); topo.classList.toggle("mo", a); hamb.setAttribute("aria-expanded", a); });
  document.querySelectorAll(".menu a").forEach(a => a.addEventListener("click", fecharMenu));
  const dds = [...document.querySelectorAll(".dd")];
  const fecharDd = s => dds.forEach(d => { if (d !== s) { d.classList.remove("open"); d.querySelector("button").setAttribute("aria-expanded", false); } });
  dds.forEach(d => { const b = d.querySelector("button");
    b.addEventListener("click", e => { e.stopPropagation(); const a = !d.classList.contains("open"); fecharDd(d); d.classList.toggle("open", a); b.setAttribute("aria-expanded", a); }); });
  document.addEventListener("click", e => { if (!e.target.closest(".dd")) fecharDd(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { fecharDd(); fecharMenu(); } });
  const semMov = matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData;
  if (!semMov && "IntersectionObserver" in window) {
    const vo = new IntersectionObserver(es => es.forEach(x => { const v = x.target;
      if (x.isIntersecting) { if (!v.dataset.ok) { v.dataset.ok = 1; const n = v.dataset.v;
          v.innerHTML = `<source src="assets/video/${n}.webm" type="video/webm"><source src="assets/video/${n}.mp4" type="video/mp4">`; v.load(); }
        v.play().catch(() => {}); } else v.pause(); }), { rootMargin: "200px" });
    document.querySelectorAll("video[data-v]").forEach(v => vo.observe(v));
  }
}
