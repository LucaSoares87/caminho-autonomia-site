export default function Navbar() {
  return (
    <header style={{ padding: "14px 0" }}>
      <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <a href="/" className="badge" aria-label="Ir para a página inicial">
          Caminho da Autonomia
        </a>
        <nav style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <a className="small" href="/edital">Para editais</a>
          <a className="small" href="/lgpd">LGPD</a>
          <a className="small" href="/termos">Termos</a>
          <a className="btn btn-ghost" href="#waitlist">Participar do piloto</a>
        </nav>
      </div>
    </header>
  );
}
