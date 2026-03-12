const links = [
  {
    href: "https://www.fao.org/brasil/pt/",
    img: "https://images.sympla.com.br/631dfcf13b638-xs.png",
    alt: "FAO Brasil",
    title: "FAO Brasil",
    desc: "Atuação internacional em alimentação, agricultura e combate à insegurança alimentar.",
    tag: "Organização internacional",
  },
  {
    href: "https://www.mds.gov.br/",
    img: "https://www.ipea.gov.br/acessooportunidades/project/4_ted_mds_2024-2026/featured_logo_mds_huf4996e116b1c7a79d7a28c82dc801fd0_317143_720x0_resize_lanczos_2.png",
    alt: "Ministério do Desenvolvimento Social",
    title: "Ministério do Desenvolvimento Social",
    desc: "Coordena políticas de assistência social, renda e combate à fome no Brasil.",
    tag: "Política pública",
  },
  {
    href: "https://www-fao-org.translate.goog/fsnforum/resources/reports-and-briefs/fome-zero-zero-hunger-program-brazilian-experience?_x_tr_sl=en&_x_tr_tl=pt&_x_tr_hl=pt&_x_tr_pto=sge",
    img: "https://upload.wikimedia.org/wikipedia/commons/a/a7/Logo_Fome_Zero.svg",
    alt: "Programa Fome Zero",
    title: "Programa Fome Zero",
    desc: "Referência histórica no enfrentamento à fome e na ampliação da segurança alimentar.",
    tag: "Iniciativa nacional",
  },
  {
    href: "https://biblioteca.ibge.gov.br/index.php/biblioteca-catalogo?view=detalhes&id=2102084",
    img: "https://agenciadenoticias.ibge.gov.br/images/agenciadenoticias/estatisticas_sociais/2025_10/PNAD-seg-alimentar_HOME_RobertoDziuraJr-AEN.jpg",
    alt: "IBGE segurança alimentar",
    title: "IBGE e Segurança Alimentar",
    desc: "Dados e estudos que ajudam a entender o cenário alimentar e social do país.",
    tag: "Dados e indicadores",
  },
];

export default function OrgaosEIniciativas() {
  return (
    <section className="page-shell">
      <div className="site-container">
        <div className="page-heading premium-heading">
          <span className="section-kicker">IMPACTO SOCIAL</span>
          <h1>Órgãos e iniciativas contra a fome</h1>
          <p>
            Referências que conectam produção agrícola, políticas públicas, monitoramento social e segurança alimentar.
          </p>
        </div>

        <div className="card-grid two-cols">
          {links.map((item) => (
            <a className="resource-card premium-resource" key={item.title} href={item.href} target="_blank" rel="noreferrer">
              <div className="resource-card-top">
                <span className="tag-pill">{item.tag}</span>
              </div>
              <div className="resource-logo-wrap">
                <img src={item.img} alt={item.alt} className="resource-logo" />
              </div>
              <div className="resource-card-body">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
