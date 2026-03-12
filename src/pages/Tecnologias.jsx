const items = [
  {
    img: "/assets/img/tecnologias_1.avif",
    alt: "Drone agrícola",
    title: "Drones agrícolas",
    desc: "Usados para mapeamento aéreo, monitoramento de talhões e pulverização de precisão.",
  },
  {
    img: "/assets/img/tecnologias_2.webp",
    alt: "Sensores IoT",
    title: "IoT e sensores",
    desc: "Coletam dados do clima, solo e irrigação em tempo real para apoiar decisões operacionais.",
  },
  {
    img: "/assets/img/tecnologias_3.webp",
    alt: "Inteligência artificial no campo",
    title: "Inteligência artificial",
    desc: "Analisa padrões, prevê resultados e ajuda a reduzir custos com mais previsibilidade.",
  },
];

const stages = [
  "Coleta de dados em campo",
  "Análise e interpretação",
  "Tomada de decisão",
  "Ação rápida e precisa",
];

export default function Tecnologias() {
  return (
    <section className="page-shell">
      <div className="site-container">
        <div className="page-heading premium-heading">
          <span className="section-kicker">INOVAÇÃO</span>
          <h1>Principais tecnologias do agronegócio</h1>
          <p>
            Ferramentas digitais tornam a produção mais eficiente, rastreável e sustentável em todas as etapas da operação.
          </p>
        </div>

        <div className="card-grid three-cols">
          {items.map((item) => (
            <article className="feature-card tech-card-pro" key={item.title}>
              <img src={item.img} alt={item.alt} />
              <div className="feature-card-body">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="process-panel">
          <div>
            <span className="section-kicker">FLUXO DE VALOR</span>
            <h2 className="section-title">Como a tecnologia melhora a operação rural</h2>
          </div>

          <div className="timeline-steps">
            {stages.map((item, index) => (
              <article className="timeline-step" key={item}>
                <strong>{String(index + 1).padStart(2, "0")}</strong>
                <span>{item}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
