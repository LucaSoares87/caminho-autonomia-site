export default function LgpdPage() {
  return (
    <main className="container" style={{ paddingBottom: 24 }}>
      <section className="card">
        <h1 className="h1">Política de Privacidade (LGPD)</h1>
        <p className="p">
          Coletamos o mínimo necessário para contato e participação no piloto. Não solicitamos dados sensíveis no site.
        </p>
        <hr />
        <h2>O que coletamos</h2>
        <ul>
          <li>Nome, telefone e cidade, além do perfil (família/agente/CRAS/parceiro).</li>
        </ul>
        <h2>Finalidade</h2>
        <ul>
          <li>Contato para participação no piloto e comunicação do projeto.</li>
        </ul>
        <h2>Direitos do titular</h2>
        <p className="p">Você pode solicitar correção ou exclusão dos seus dados de contato.</p>
      </section>
    </main>
  );
}
