import { Link } from "react-router-dom";

const metrics = [
  { value: "24h", label: "monitoramento contínuo" },
  { value: "+Dados", label: "decisões mais precisas" },
  { value: "-Desperdício", label: "uso inteligente de recursos" },
  { value: "+Sustentável", label: "produção com mais controle" },
];

const pillars = [
  {
    title: "Drones e visão aérea",
    text: "Mapeamento rápido da lavoura, identificação de falhas e apoio à agricultura de precisão.",
  },
  {
    title: "IoT e sensores",
    text: "Leitura de solo, clima e irrigação em tempo real para decisões mais rápidas e seguras.",
  },
  {
    title: "Inteligência artificial",
    text: "Análise de dados históricos para prever safras, reduzir riscos e otimizar a operação.",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero hero-premium">
        <div className="site-container hero-grid hero-grid-premium">
          <div className="hero-content">
            <span className="eyebrow">AGROTECH • INOVAÇÃO APLICADA AO CAMPO</span>
            <h1>O futuro do agronegócio começa com tecnologia, dados e decisões inteligentes.</h1>
            <p>
              Nosso projeto apresenta como soluções digitais transformam a produção agrícola,
              aumentam a eficiência, reduzem desperdícios e fortalecem um modelo mais moderno,
              competitivo e sustentável para o campo.
            </p>

            <div className="hero-actions">
              <Link to="/tecnologias" className="btn btn-primary">
                Explorar tecnologias
              </Link>
              <Link to="/orgaos-e-iniciativas" className="btn btn-secondary">
                Ver iniciativas
              </Link>
            </div>

            <div className="hero-metrics">
              {metrics.map((item) => (
                <article className="metric-card" key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </article>
              ))}
            </div>
          </div>

          <div className="hero-visual-panel">
            <div className="hero-card hero-image-main">
              <img src="/assets/img/intro.jpg" alt="Plantação moderna com tecnologia" />
            </div>
            <div className="hero-float-card">
              <span className="section-kicker">EM FOCO</span>
              <h3>Agricultura orientada por dados</h3>
              <p>
                Monitoramento, automação e previsibilidade tornam a operação rural mais eficiente e estratégica.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="site-container section-heading-row">
          <div>
            <span className="section-kicker">PILARES DO PROJETO</span>
            <h2 className="section-title">Três frentes que impulsionam o agro moderno</h2>
          </div>
          <p className="section-lead">
            Tecnologia no campo não significa apenas inovação visual, mas ganho real de produtividade,
            rastreabilidade e sustentabilidade.
          </p>
        </div>

        <div className="site-container card-grid three-cols">
          {pillars.map((item) => (
            <article className="feature-card glass-card" key={item.title}>
              <div className="card-badge">0{pillars.indexOf(item) + 1}</div>
              <div className="feature-card-body">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block alt-surface">
        <div className="site-container spotlight-grid">
          <div className="card-panel spotlight-copy">
            <span className="section-kicker">VISÃO ESTRATÉGICA</span>
            <h2>Tecnologia como ponte entre produtividade e impacto social</h2>
            <p>
              Quando a produção rural se torna mais eficiente, também cresce a capacidade de abastecimento,
              planejamento logístico e segurança alimentar. O uso inteligente de recursos reduz perdas e amplia resultados.
            </p>
            <p>
              Nosso trabalho conecta agronegócio, inovação e iniciativas que ajudam a combater a fome,
              mostrando como a tecnologia pode gerar valor econômico e social ao mesmo tempo.
            </p>
          </div>

          <div className="gallery-stack premium-gallery">
            <article className="mini-card">
              <img src="/assets/img/soja.jpg" alt="Soja" />
              <span>Soja com gestão de dados</span>
            </article>
            <article className="mini-card">
              <img src="/assets/img/milho.jpg" alt="Milho" />
              <span>Milho com mais previsibilidade</span>
            </article>
            <article className="mini-card">
              <img src="/assets/img/cafe.jpg" alt="Café" />
              <span>Café com rastreabilidade</span>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
