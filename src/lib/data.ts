import { Instagram, Mail, MessageCircle } from "lucide-react";
import type { Profile } from "./types";
import { makeWhatsAppLink } from "./utils";

export const profile: Profile = {
  name: "Wladyanne Melgaço",
  role: "Fisioterapeuta",
  bio: "Atendimento humanizado, foco em qualidade de vida e bem-estar. 👵🏼👴🏽",
  cover: "/cover.png",
  avatar: "/avatar.png",
  contacts: [
    { label: "Instagram", href: "https://instagram.com/wladyfisio", icon: Instagram },
    { label: "WhatsApp", href: makeWhatsAppLink("+55 85 99901-8228", "Olá! Vim pelo seu Link de contato."), icon: MessageCircle },
    { label: "E‑mail", href: "mailto:wladyannekellen@gmail.com", icon: Mail },
  ],
  pix: {
    key: "gabrielnfl13@gmail.com",
    qrImage: "/pix-qr.jpg",
  },
};