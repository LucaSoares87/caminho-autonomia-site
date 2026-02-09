# Caminho da Autonomia — Website (Next.js)

Site leve e pronto para edital: landing page + página técnica (/edital) + LGPD + Termos + formulário de interesse (waitlist).

## Rodar local
```bash
npm install
npm run dev
```

## Publicar (Vercel) — sem servidor
1) Crie uma conta na Vercel
2) Clique em **New Project**
3) Importe este projeto (GitHub/GitLab) ou faça upload
4) Deploy

A Vercel vai gerar um link público automaticamente (ex.: https://seu-projeto.vercel.app).

## Publicar (Netlify)
- Build command: `npm run build`
- Publish directory: `.next` (recomendado usar Vercel para Next.js) ou usar `next export` (se virar site 100% estático)

## Integração do formulário
A rota `/api/waitlist` já valida os dados. Para salvar:
- Google Sheets via webhook
- Airtable
- Email (SMTP)

