import { z } from "zod";

export const waitlistSchema = z.object({
  name: z.string().min(3, "Informe seu nome completo."),
  phone: z.string().min(10, "Informe seu telefone com DDD."),
  city: z.string().min(2, "Informe sua cidade."),
  role: z.enum(["familia", "agente", "cras", "parceiro", "outro"]),
  consent: z.literal(true, { errorMap: () => ({ message: "Você precisa aceitar a política de privacidade." }) })
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;
