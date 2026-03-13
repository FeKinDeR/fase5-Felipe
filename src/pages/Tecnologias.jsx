export default function Tecnologias() {
  const tecnologias = [
    {
      icon: "📡",
      titulo: "Internet das Coisas (IoT)",
      destaque: "Monitoramento contínuo",
      descricao:
        "Sensores conectados permitem acompanhar temperatura, umidade, irrigação e condições do solo em tempo real."
    },
    {
      icon: "🚁",
      titulo: "Drones no campo",
      destaque: "Visão aérea estratégica",
      descricao:
        "Drones ajudam no mapeamento de áreas, identificação de falhas na plantação e análise visual com mais rapidez."
    },
    {
      icon: "🤖",
      titulo: "Inteligência Artificial",
      destaque: "Decisão orientada por dados",
      descricao:
        "A IA apoia previsões, identificação de padrões e decisões mais rápidas com base em dados coletados no campo."
    },
    {
      icon: "📊",
      titulo: "Big Data agrícola",
      destaque: "Mais previsibilidade",
      descricao:
        "Grandes volumes de informação podem ser organizados para melhorar produtividade, logística e planejamento rural."
    },
    {
      icon: "⚙️",
      titulo: "Automação agrícola",
      destaque: "Operação mais eficiente",
      descricao:
        "Máquinas e processos automatizados reduzem falhas operacionais, aumentam eficiência e otimizam recursos."
    },
    {
      icon: "🌱",
      titulo: "Agricultura de precisão",
      destaque: "Uso racional de insumos",
      descricao:
        "Tecnologias aplicadas por área, cultura e necessidade tornam a produção mais inteligente e sustentável."
    }
  ];

  return (
    <section className="tech-page">
      <div className="site-container">

        <div className="tech-hero">
          <span className="section-tag">Tecnologias</span>

          <h1>Inovação aplicada ao agronegócio</h1>

          <p>
            O uso de tecnologia no campo fortalece a produtividade,
            reduz desperdícios e torna a gestão rural mais moderna,
            precisa e sustentável.
          </p>
        </div>

        <div className="tech-grid-modern">
          {tecnologias.map((item) => (
            <article className="tech-card-modern" key={item.titulo}>

              <div className="tech-card-top">
                <div className="tech-icon">
                  {item.icon}
                </div>

                <span className="tech-badge">
                  {item.destaque}
                </span>
              </div>

              <h3>{item.titulo}</h3>

              <p>{item.descricao}</p>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}