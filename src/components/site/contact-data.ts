// Coordonnées de l'entreprise — à remplacer par les vraies valeurs.
export const PHONE_DISPLAY = "+212 600-000000";
export const PHONE_TEL = "+212600000000";
export const WHATSAPP_NUMBER = "212600000000";
export const EMAIL = "contact@allservicespro.ma";

export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
