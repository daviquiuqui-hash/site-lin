/* Certidões e consultas: ícone no topo, ao lado de "Fale com a LIN", que abre
   um painel lateral. Funciona em todas as páginas; links "#consultas" também abrem. */
{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const GRUPOS = [
    ["Federal", [["Certidão negativa federal", "Receita Federal e PGFN", "https://servicos.receitafederal.gov.br/servico/certidoes/"],
                 ["Consulta CNPJ", "Comprovante de inscrição", "https://solucoes.receita.fazenda.gov.br/servicos/cnpjreva/cnpjreva_solicitacao.asp"]]],
    ["Trabalhista", [["Certidão do FGTS", "Caixa (CRF)", "https://consulta-crf.caixa.gov.br/consultacrf/pages/consultaEmpregador.jsf"],
                     ["CNDT", "Débitos trabalhistas (TST)", "https://cndt-certidao.tst.jus.br/"]]],
    ["Estadual e Junta", [["Sintegra", "Inscrição estadual", "http://www.sintegra.gov.br/"],
                          ["Certidão simplificada", "JUCEES, com gov.br", "https://www.simplifica.es.gov.br/certidao-online/"]]],
    ["Judicial", [["Falência e recuperação", "TJES", "https://sistemas.tjes.jus.br/certidao-negativa/index?tela=emitir"],
                  ["Justiça Federal", "TRF2 (ES e RJ)", "https://certidoes.trf2.jus.br/certidoes/"],
                  ["Consulta consolidada", "TCU, CNJ, CEIS e CNEP", "https://certidoes-apf.apps.tcu.gov.br/"],
                  ["Protestos", "CENPROT", "https://www.pesquisaprotesto.com.br/"]]]
  ];
  /* Certidão estadual: 27 UFs. [sigla, nome, região, [[rótulo, url]], observação] */
  const UFS = [["AC", "Acre", "Norte", [["SEFAZ", "https://www.ac.gov.br/servico/certidao-negativa-de-debito-sefaz"], ["PGE (dívida ativa)", "https://www.ac.gov.br/servico/certidao-negativa-de-debitos-pge"]], "SEFAZ e PGE emitem em separado."], ["AL", "Alagoas", "Nordeste", [["SEFAZ", "https://contribuinte.sefaz.al.gov.br/certidao/#/"]], "Dívida ativa: certidão da PGE-AL."], ["AP", "Amapá", "Norte", [["SEFAZ", "https://www.sefaz.ap.gov.br/"]], "Certidão conjunta SEFAZ e PGE, no menu de serviços."], ["AM", "Amazonas", "Norte", [["Com inscrição estadual", "https://sistemas.sefaz.am.gov.br/GAE/mnt/dividaAtiva/certidaoNegativa/emitirCertidaoNegativaContPortal.do"], ["Sem inscrição estadual", "https://sistemas.sefaz.am.gov.br/GAE/mnt/dividaAtiva/certidaoNegativa/emitirCertidaoNegativaNaoContPortal.do"]], ""], ["BA", "Bahia", "Nordeste", [["SEFAZ", "https://servicos.sefaz.ba.gov.br/sistemas/DSCRE/Modulos/Publico/EmissaoCertidao.aspx"]], ""], ["CE", "Ceará", "Nordeste", [["SEFAZ", "https://servicos.ce.gov.br/servicos/914"]], "Pelo portal Ceará Digital."], ["DF", "Distrito Federal", "Centro-Oeste", [["Receita DF", "https://ww1.receita.fazenda.df.gov.br/cidadao/certidoes/Certidao"]], ""], ["ES", "Espírito Santo", "Sudeste", [["Agência Virtual SEFAZ", "https://app.sefaz.es.gov.br/AgenciaVirtual/"], ["Orientações", "https://sefaz.es.gov.br/orientacoes-de-certidoes"]], ""], ["GO", "Goiás", "Centro-Oeste", [["Economia e PGE", "https://www.go.gov.br/servicos-digitais/procuradoria/emitir-certidao/consulta-emissao-certidao"]], "Certidão única, pelo Portal Expresso."], ["MA", "Maranhão", "Nordeste", [["SEFAZ", "https://sistemas1.sefaz.ma.gov.br/certidoes/jsp/emissaoCertidaoNegativa/emissaoCertidaoNegativa.jsf"]], ""], ["MT", "Mato Grosso", "Centro-Oeste", [["SEFAZ e PGE", "https://www.sefaz.mt.gov.br/cnd/certidao/servlet/ServletRotdAberto?origem=60"]], "CND conjunta."], ["MS", "Mato Grosso do Sul", "Centro-Oeste", [["SEFAZ", "https://servicos.efazenda.ms.gov.br/pndfis/home/emissao"]], ""], ["MG", "Minas Gerais", "Sudeste", [["SEF (CDT)", "https://cdt.fazenda.mg.gov.br/"]], "Login gov.br prata ou ouro, ou certificado digital."], ["PA", "Pará", "Norte", [["SEFA", "https://app.sefa.pa.gov.br/emissao-certidao/"]], ""], ["PB", "Paraíba", "Nordeste", [["SEFAZ", "https://www.sefaz.pb.gov.br/servirtual/certidoes/emissao-de-certidao-de-debitos-empresa"]], ""], ["PR", "Paraná", "Sul", [["Receita Estadual", "https://cdwfazenda.paas.pr.gov.br/cdwportal/certidao/automatica"]], "Inclui dívida ativa."], ["PE", "Pernambuco", "Nordeste", [["SEFAZ", "https://efisco.sefaz.pe.gov.br/sfi_trb_gpf/PREmitirCertidaoNegativaNarrativaDebitoFiscal"]], "Login gov.br."], ["PI", "Piauí", "Nordeste", [["SEFAZ", "https://pidigital.pi.gov.br/app/catalog/financas-e-pagamentos/obter-certidao-negativa-de-debitos-do-estado-piaui"]], "Pelo portal PI Digital."], ["RJ", "Rio de Janeiro", "Sudeste", [["SEFAZ", "https://portal.fazenda.rj.gov.br/fisco-facil/emissao-de-certidao-de-regularidade-fiscal/"], ["PGE", "https://pge.rj.gov.br/divida-ativa/certidao-de-regularidade-fiscal"]], "Certidão conjunta Fazenda e PGE desde nov/2026."], ["RN", "Rio Grande do Norte", "Nordeste", [["SET e PGE", "https://uvt2.set.rn.gov.br/#/services/certidao-negativa/emitir"]], "Certidão conjunta."], ["RS", "Rio Grande do Sul", "Sul", [["Receita Estadual", "https://www.sefaz.rs.gov.br/sat/CertidaoSitFiscalSolic.aspx"]], ""], ["RO", "Rondônia", "Norte", [["SEFIN", "https://portalcontribuinte.sefin.ro.gov.br/Publico/certidaoNegativa.jsp"], ["PGE (dívida ativa)", "https://portaldocidadao.ro.gov.br/Servico/Detalhes?id=580838c1-27b0-4986-c6b1-08dd3703ad7b"]], ""], ["RR", "Roraima", "Norte", [["SEFAZ", "https://www.sefaz.rr.gov.br/"]], "No menu de serviços da SEFAZ."], ["SC", "Santa Catarina", "Sul", [["SEF", "https://sat.sef.sc.gov.br/tax.NET/Sat.CtaCte.Web/SolicitacaoCnd.aspx"]], ""], ["SP", "São Paulo", "Sudeste", [["Fazenda e PGE", "https://www4.fazenda.sp.gov.br/SIDEB/CertidaoNegativaDebitos"]], "Certidão única desde out/2026. Login gov.br prata ou ouro."], ["SE", "Sergipe", "Nordeste", [["SEFAZ", "https://www.sefaz.se.gov.br/SitePages/emissao_certidao_negativa.aspx"]], ""], ["TO", "Tocantins", "Norte", [["SEFAZ", "https://www.sefaz.to.gov.br/cnd/com.cnd.hecwbcnd01"]], ""]];
  const REG = ["Todas", "Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul"];
  const ICONE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H6a1 1 0 00-1 1v16a1 1 0 001 1h12a1 1 0 001-1V8z"/><path d="M14 3v5h5M8.5 13l2.2 2.2L15.5 10.5"/></svg>';

  /* Botão no topo */
  const fale = document.querySelector(".menu .btn");
  const bt = document.createElement("button");
  bt.type = "button"; bt.className = "cert-b"; bt.title = "Certidões e consultas";
  bt.setAttribute("aria-label", "Certidões e consultas"); bt.setAttribute("aria-controls", "cert"); bt.setAttribute("aria-expanded", "false");
  bt.innerHTML = ICONE + "<span>Certidões</span>";
  if (fale) fale.before(bt); else document.querySelector(".menu")?.append(bt);

  /* Painel */
  const p = document.createElement("aside");
  p.className = "cert"; p.id = "cert"; p.setAttribute("role", "dialog"); p.setAttribute("aria-label", "Certidões e consultas");
  p.innerHTML = `<div class="cert-h"><div><b>Certidões e consultas</b><span>Num clique, direto nos sites oficiais</span></div><button class="cx-x" type="button" aria-label="Fechar">×</button></div>
  <div class="cert-b-">
    ${GRUPOS.map(([g, it]) => `<h3>${esc(g)}</h3><ul class="cert-l">${it.map(([n, s, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}<span>${esc(s)}</span></a></li>`).join("")}</ul>`).join("")}
    <h3>Certidão negativa estadual <small>27 estados</small></h3>
    <input class="cert-q" type="search" placeholder="Filtrar: ES, Minas, Bahia…" autocomplete="off" aria-label="Filtrar estado">
    <div class="cert-r" role="group" aria-label="Região">${REG.map(r => `<button type="button" aria-pressed="${r === "Todas"}" data-r="${r}">${r}</button>`).join("")}</div>
    <ul class="cert-uf"></ul>
    <p class="cert-v" hidden>Nenhum estado encontrado.</p>
    <p class="cert-n">Endereços conferidos em dezembro de 2026. Se algum link falhar, fale com a gente.</p>
  </div>`;
  const fundo = document.createElement("div"); fundo.className = "cert-f";
  document.body.append(fundo, p);

  let reg = "Todas";
  const sem = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const q = p.querySelector(".cert-q"), lista = p.querySelector(".cert-uf"), chips = p.querySelector(".cert-r");
  function pintar() {
    const s = sem(q.value.trim());
    const vis = UFS.filter(([sg, nm, rg]) => (reg === "Todas" || rg === reg) && (!s || sem(sg) === s || sem(nm).includes(s) || (s.length > 2 && sem(sg).includes(s))));
    lista.innerHTML = vis.map(([sg, nm, , links, obs]) => `<li><span class="sig">${esc(sg)}</span><div><b>${esc(nm)}</b>${
      links.map(([r, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(r)} ↗</a>`).join("")}${obs ? `<small>${esc(obs)}</small>` : ""}</div></li>`).join("");
    p.querySelector(".cert-v").hidden = vis.length > 0;
  }
  chips.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; reg = b.dataset.r;
    chips.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); pintar(); });
  q.addEventListener("input", pintar);
  pintar();

  const abrir = a => { p.classList.toggle("on", a); fundo.classList.toggle("on", a); bt.setAttribute("aria-expanded", a);
    document.documentElement.style.overflow = a ? "hidden" : "";
    if (a) { document.getElementById("topo")?.classList.remove("mo"); setTimeout(() => p.querySelector(".cx-x").focus(), 50); } };
  bt.addEventListener("click", () => abrir(!p.classList.contains("on")));
  p.querySelector(".cx-x").addEventListener("click", () => { abrir(false); bt.focus(); });
  fundo.addEventListener("click", () => abrir(false));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && p.classList.contains("on")) abrir(false); });
  document.addEventListener("click", e => { const a = e.target.closest('a[href$="#consultas"]'); if (a) { e.preventDefault(); abrir(true); } });
  if (location.hash === "#consultas") abrir(true);
}
