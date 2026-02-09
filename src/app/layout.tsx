import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Caminho da Autonomia — Educação Financeira e Cidadania em Pernambuco",
  description:
    "Super-app social: encontra benefícios automaticamente, oferece mentoria financeira com IA e transforma economia em metas como Casa Própria. Baixo consumo de dados, acessível e LGPD by design.",
  openGraph: {
    title: "Caminho da Autonomia",
    description:
      "Benefícios + mentoria financeira + metas (Casa Própria). Feito para a realidade da baixa renda em Pernambuco.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
