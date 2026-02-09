import WaitlistForm from "@/components/WaitlistForm";

export default function HomePage() {
  return (
    <main className="container" style={{ paddingBottom: 24 }}>
      <section className="card">
        <span className="badge">Pernambuco • Baixa renda • Acessível</span>
        <h1 className="h1">Economize nas contas, acesse benefícios e transforme isso em metas.</h1>
        <p className="p">
          O <strong>Caminho da Autonomia</strong> é um super-app social que ajuda famílias a encontrar benefícios
          (Tarifa Social, isenções, BPC, ID Jovem), receber mentoria financeira e converter economia em objetivos
          como <strong>Casa Própria</strong>.
        </p>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 10 }}>
          <a className="btn btn-primary" href="#waitlist">Participar do piloto</a>
          <a className="btn btn-ghost" href="/edital">Ver plano para edital</a>
        </div>

        <hr />

        <div className="grid grid-2">
          <div className="kpi">
            <strong>Buscador de Benefícios</strong>
            <p className="p">Varre fontes oficiais e recomenda o que você tem direito, com checklist e passo a passo.</p>
            <div className="small">Fontes: Diário Oficial, Neoenergia, Compesa e portais oficiais.</div>
          </div>
          <div className="kpi">
            <strong>Mentoria Financeira (IA)</strong>
            <p className="p">Identifica vazamentos de dinheiro e sugere ajustes simples, com linguagem clara.</p>
            <div className="small">Funciona em modo leve e com suporte a voz no app.</div>
          </div>
          <div className="kpi">
            <strong>Metas: Casa Própria</strong>
            <p className="p">Transforma economia recorrente em plano de metas com microaportes e rotina.</p>
            <div className="small">Primeiro: reserva de emergência. Depois: entrada e documentação.</div>
          </div>
          <div className="kpi">
            <strong>Baixo consumo + acessível</strong>
            <p className="p">Interface minimalista, textos curtos, offline-first e opção de comandos de voz.</p>
            <div className="small">Pensado para celulares simples e internet limitada.</div>
          </div>
        </div>
      </section>

      <section className="card" style={{ marginTop: 14 }}>
        <h2 style={{ margin: 0 }}>Impacto que o edital consegue medir</h2>
        <p className="p">
          Medimos resultado em renda disponível, ativação de benefícios e aumento de autonomia financeira.
        </p>
        <div className="grid grid-2">
          <div className="kpi"><strong>+ Renda disponível</strong><div className="small">Economia mensal estimada por família (R$) e comprovada.</div></div>
          <div className="kpi"><strong>Ativação de benefícios</strong><div className="small">% de usuários que concluem adesão via checklist.</div></div>
          <div className="kpi"><strong>Redução de juros/multas</strong><div className="small">Menos inadimplência em contas essenciais.</div></div>
          <div className="kpi"><strong>Metas e poupança</strong><div className="small">% que mantém meta ativa por 90 dias.</div></div>
        </div>
      </section>

      <section id="waitlist" className="card" style={{ marginTop: 14 }}>
        <h2 style={{ margin: 0 }}>Quero participar do piloto</h2>
        <p className="p">Se você é família, agente comunitário, CRAS ou parceiro, deixe seu contato.</p>
        <WaitlistForm />
      </section>
    </main>
  );
}
