export default function EditalPage() {
  return (
    <main className="container" style={{ paddingBottom: 24 }}>
      <section className="card">
        <h1 className="h1">Página técnica para edital</h1>
        <p className="p">
          Esta página resume execução, governança, arquitetura e métricas do projeto Caminho da Autonomia.
        </p>

        <hr />

        <h2>Justificativa social</h2>
        <p className="p">
          O projeto aumenta a renda disponível de famílias vulneráveis em Pernambuco ao reduzir barreiras de acesso
          a benefícios, isenções e tarifas sociais, transformando informação pública em ação guiada (checklists,
          documentação e encaminhamento). Ao combinar mentoria financeira e metas, promove autonomia e planejamento.
        </p>

        <h2>Arquitetura (MVP)</h2>
        <ul>
          <li><strong>App:</strong> React Native (modo leve, offline-first).</li>
          <li><strong>API:</strong> FastAPI + Postgres + Redis (fila e cache).</li>
          <li><strong>Busca:</strong> indexação de fontes oficiais + regras versionadas.</li>
          <li><strong>IA:</strong> heurísticas + LLM opcional, com auditoria e transparência.</li>
        </ul>

        <h2>Cronograma (12 meses)</h2>
        <ol>
          <li>M1–M2: pesquisa de campo + design acessível + protótipo</li>
          <li>M3–M4: MVP (busca + checklist + metas)</li>
          <li>M5–M6: piloto com CRAS/associações + iteração</li>
          <li>M7–M8: motor de atualização (Diário Oficial/concessionárias) + governança</li>
          <li>M9–M10: escala regional + observabilidade + segurança</li>
          <li>M11–M12: relatório de impacto + sustentabilidade</li>
        </ol>

        <h2>KPIs</h2>
        <ul>
          <li>Economia média mensal por família (R$) e tempo até “primeira economia”.</li>
          <li>% de ativação de benefícios (conclusão do fluxo guiado).</li>
          <li>Redução de multas/juros em contas essenciais.</li>
          <li>Retenção 30/90 dias e % de metas ativas.</li>
        </ul>

        <h2>LGPD e ética</h2>
        <ul>
          <li>Minimização de dados e consentimento granular.</li>
          <li>Logs de auditoria de recomendações e fontes.</li>
          <li>Separação entre dados pessoais e base de benefícios.</li>
        </ul>
      </section>
    </main>
  );
}
