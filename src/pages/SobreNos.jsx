const membros = [
  {
    nome: "Felipe",
    img: "/assets/img/felipe.jpg",
    alt: "Foto de Felipe",
    href: "https://www.instagram.com/devfelipekinder/",
    texto:
      "Atua com visão empreendedora, desenvolvimento full stack e interesse forte em cibersegurança e inovação.",
  },
  
];

const values = [
  "Inovação com propósito",
  "Clareza na comunicação",
  "Colaboração entre áreas",
  "Tecnologia com impacto social",
];

export default function SobreNos() {
  return (
    <section className="page-shell">
      <div className="site-container">
        <div className="page-heading premium-heading">
          <span className="section-kicker">GRUPO 09</span>
          <h1>Sobre o projeto e a equipe</h1>
          <p>
            Unimos tecnologia, pesquisa e visão de negócio para mostrar como o agro pode evoluir com inovação aplicada.
          </p>
        </div>

        <div className="about-hero-grid">
          <div className="card-panel about-feature">
            <h3>Nossa missão</h3>
            <p>
              Demonstrar como soluções tecnológicas podem elevar a produtividade rural,
              reduzir desperdícios e fortalecer a segurança alimentar no Brasil.
            </p>
          </div>

          <div className="card-panel about-feature">
            <h3>Nossa visão</h3>
            <p>
              Contribuir para um agronegócio mais moderno, eficiente e orientado por dados,
              aproximando inovação e impacto positivo na sociedade.
            </p>
          </div>
        </div>

        <div className="values-panel">
          {values.map((value) => (
            <article className="value-chip" key={value}>
              {value}
            </article>
          ))}
        </div>

        <div className="card-grid members-grid">
          {membros.map((membro) => {
            const content = (
              <article className="member-card premium-member-card">
                <img src={membro.img} alt={membro.alt} />
                <div className="member-card-body">
                  <h3>{membro.nome}</h3>
                  <p>{membro.texto}</p>
                </div>
              </article>
            );

            return membro.href ? (
              <a key={membro.nome} href={membro.href} target="_blank" rel="noreferrer" className="member-link">
                {content}
              </a>
            ) : (
              <div key={membro.nome}>{content}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
