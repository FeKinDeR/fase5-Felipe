import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "agrotech_mensagens";

function loadMessages() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveMessages(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString("pt-BR");
  } catch {
    return iso;
  }
}

export default function Contato() {
  const [form, setForm] = useState({ nome: "", email: "", mensagem: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [messages, setMessages] = useState(() => loadMessages());

  const chars = useMemo(() => form.mensagem.length, [form.mensagem]);

  useEffect(() => {
    saveMessages(messages);
  }, [messages]);

  function onChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setStatus("");
  }

  function validate() {
    const next = {};
    if (!form.nome.trim()) next.nome = "Informe seu nome completo.";
    if (!form.email.trim()) next.email = "Informe seu e-mail.";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) next.email = "E-mail inválido.";
    if (!form.mensagem.trim()) next.mensagem = "Escreva uma mensagem.";
    if (form.mensagem.length > 500) next.mensagem = "Máximo de 500 caracteres.";
    return next;
  }

  function onSubmit(event) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;

    const id =
      (typeof crypto !== "undefined" && crypto.randomUUID && crypto.randomUUID()) || String(Date.now());

    const newItem = {
      id,
      nome: form.nome.trim(),
      email: form.email.trim(),
      mensagem: form.mensagem.trim(),
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [newItem, ...prev]);
    setStatus("Mensagem enviada e salva no histórico.");
    setForm({ nome: "", email: "", mensagem: "" });
  }

  function removeOne(id) {
    setMessages((prev) => prev.filter((item) => item.id !== id));
  }

  function clearAll() {
    setMessages([]);
    setStatus("Histórico limpo.");
  }

  return (
    <section className="page-shell">
      <div className="site-container contact-layout">
        <div className="page-heading premium-heading align-left compact-heading">
          <span className="section-kicker">CONTATO</span>
          <h1>Fale com a equipe</h1>
          <p>
            Envie dúvidas, sugestões ou comentários sobre o projeto. As mensagens ficam salvas localmente no navegador.
          </p>
        </div>

        <div className="contact-grid premium-contact-grid">
          <form className="contact-form card-panel" onSubmit={onSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="nome">Nome completo</label>
              <input
                id="nome"
                name="nome"
                type="text"
                placeholder="Digite seu nome completo"
                value={form.nome}
                onChange={onChange}
              />
              {errors.nome ? <div className="error-text">{errors.nome}</div> : null}
            </div>

            <div className="form-group">
              <label htmlFor="email">E-mail</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Digite seu e-mail"
                value={form.email}
                onChange={onChange}
              />
              {errors.email ? <div className="error-text">{errors.email}</div> : null}
            </div>

            <div className="form-group">
              <label htmlFor="mensagem">Mensagem</label>
              <textarea
                id="mensagem"
                name="mensagem"
                rows="6"
                maxLength={500}
                placeholder="Digite sua mensagem"
                value={form.mensagem}
                onChange={onChange}
              />
              <div className="form-helper">{chars}/500</div>
              {errors.mensagem ? <div className="error-text">{errors.mensagem}</div> : null}
            </div>

            <div className="contact-actions">
              <button type="submit" className="btn btn-primary button-reset">
                Enviar mensagem
              </button>
            </div>

            {status ? <p className="status-text">{status}</p> : null}
          </form>

          <aside className="contact-panel card-panel">
            <div className="contact-side-copy">
              <span className="tag-pill">Canal do projeto</span>
              <h3>Contato acadêmico</h3>
              <p>
                Para fins acadêmicos, você também pode usar o e-mail <strong>contato@fiapgrupo.com</strong>.
              </p>
              <p>
                As mensagens abaixo ficam armazenadas no navegador para demonstrar persistência local com React.
              </p>
            </div>

            <div className="history-header">
              <h3>Mensagens recebidas</h3>
              <button type="button" className="ghost-button" onClick={clearAll} disabled={messages.length === 0}>
                Limpar tudo
              </button>
            </div>

            {messages.length === 0 ? (
              <p className="empty-state">Ainda não há mensagens salvas.</p>
            ) : (
              <div className="history-list">
                {messages.map((item) => (
                  <article className="history-card" key={item.id}>
                    <div className="history-top">
                      <div>
                        <strong>{item.nome}</strong>
                        <div className="history-meta">{item.email}</div>
                        <div className="history-meta">{formatDate(item.createdAt)}</div>
                      </div>
                      <button type="button" className="ghost-button" onClick={() => removeOne(item.id)}>
                        Excluir
                      </button>
                    </div>
                    <p>{item.mensagem}</p>
                  </article>
                ))}
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
