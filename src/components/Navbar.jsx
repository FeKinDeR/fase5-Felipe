import { NavLink } from "react-router-dom";
import { useState } from "react";

const items = [
  { to: "/", label: "Início", end: true },
  { to: "/tecnologias", label: "Tecnologias" },
  { to: "/orgaos-e-iniciativas", label: "Iniciativas" },
  { to: "/sobre-nos", label: "Equipe" },
  { to: "/contato", label: "Contato" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="navbar">
      <div className="site-container navbar-inner">
        <NavLink to="/" className="brand" onClick={closeMenu}>
          <img src="/assets/img/logo.png" alt="Logo AgroTech" className="brand-logo" />
          <div>
            <strong>AgroTech</strong>
            <span>Tecnologia, dados e impacto no campo</span>
          </div>
        </NavLink>

        <button
          className="menu-toggle"
          type="button"
          aria-label="Abrir ou fechar menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          ☰
        </button>

        <nav className={`nav-menu ${open ? "is-open" : ""}`}>
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={closeMenu}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {item.label}
            </NavLink>
          ))}

          <a
            className="nav-cta"
            href="https://youtu.be/BvzWUTvvHSE"
            target="_blank"
            rel="noreferrer"
          >
            Ver apresentação
          </a>
        </nav>
      </div>
    </header>
  );
}
