import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="page-shell not-found-shell">
      <div className="site-container not-found-card card-panel">
        <span className="section-kicker">ERRO 404</span>
        <h1>Página não encontrada</h1>
        <p>O conteúdo que você tentou acessar não existe ou foi movido.</p>
        <Link to="/" className="btn btn-primary">
          Voltar para o início
        </Link>
      </div>
    </section>
  );
}
