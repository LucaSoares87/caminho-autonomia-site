export default function Footer() {
  return (
    <footer style={{ padding: "18px 0" }}>
      <div className="container">
        <div className="card">
          <div className="grid" style={{ gap: 8 }}>
            <strong>Caminho da Autonomia</strong>
            <div className="small">
              Projeto social-tecnológico para educação financeira e acesso a direitos em Pernambuco.
            </div>
            <div className="small">
              © {new Date().getFullYear()} — Transparência, Acessibilidade e LGPD by design.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
