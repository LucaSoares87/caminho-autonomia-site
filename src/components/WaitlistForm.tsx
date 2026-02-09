"use client";

import { useState } from "react";
import { waitlistSchema, type WaitlistInput } from "@/lib/validators";

export default function WaitlistForm() {
  const [form, setForm] = useState<WaitlistInput>({
    name: "",
    phone: "",
    city: "",
    role: "familia",
    consent: true
  });
  const [err, setErr] = useState<Record<string, string>>({});

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr({});

    const parsed = waitlistSchema.safeParse(form);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      parsed.error.issues.forEach((i) => {
        const k = String(i.path[0] ?? "form");
        next[k] = i.message;
      });
      setErr(next);
      return;
    }

    const res = await fetch("/api/waitlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    if (!res.ok) {
      setErr({ form: "Não foi possível enviar agora. Tente novamente." });
      return;
    }

    window.location.href = "/obrigado";
  }

  return (
    <form onSubmit={submit} className="grid" style={{ gap: 10 }}>
      {err.form && <div className="err">{err.form}</div>}

      <div>
        <label><strong>Nome</strong></label>
        <input className="input" value={form.name} onChange={(e)=>setForm({...form, name: e.target.value})} />
        {err.name && <div className="err">{err.name}</div>}
      </div>

      <div className="grid grid-2">
        <div>
          <label><strong>Telefone (DDD)</strong></label>
          <input className="input" value={form.phone} onChange={(e)=>setForm({...form, phone: e.target.value})} />
          {err.phone && <div className="err">{err.phone}</div>}
        </div>
        <div>
          <label><strong>Cidade (PE)</strong></label>
          <input className="input" value={form.city} onChange={(e)=>setForm({...form, city: e.target.value})} />
          {err.city && <div className="err">{err.city}</div>}
        </div>
      </div>

      <div>
        <label><strong>Você é:</strong></label>
        <select className="select" value={form.role} onChange={(e)=>setForm({...form, role: e.target.value as any})}>
          <option value="familia">Família / cidadão</option>
          <option value="agente">Agente comunitário</option>
          <option value="cras">CRAS / Assistência Social</option>
          <option value="parceiro">Associação / ONG / Parceiro</option>
          <option value="outro">Outro</option>
        </select>
      </div>

      <label style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <input type="checkbox" checked={form.consent} onChange={(e)=>setForm({...form, consent: e.target.checked as any})}/>
        <span className="small">Eu aceito a Política de Privacidade (LGPD) e autorizo contato sobre o piloto.</span>
      </label>
      {err.consent && <div className="err">{err.consent}</div>}

      <button className="btn btn-primary" type="submit">Quero participar do piloto</button>
      <p className="small" style={{ margin: 0 }}>
        Ao enviar, você aceita nossa <a href="/lgpd"><u>Política de Privacidade</u></a>.
      </p>
    </form>
  );
}
