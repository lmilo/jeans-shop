// Número de ejemplo: la landing es un caso de diseño, no un comercio real.
export const WHATSAPP_NUMBER = "573000000000";
export const DEFAULT_WHATSAPP_MESSAGE =
  "Hola, quiero ver las fotos de la colección actual.";

export const buildWhatsAppLink = (
  message: string = DEFAULT_WHATSAPP_MESSAGE,
  number: string = WHATSAPP_NUMBER,
): string => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

export const BRAND_LINKS = {
  instagram: "https://www.instagram.com/",
  whatsappChannel: "https://whatsapp.com/",
  googleMaps: "https://www.google.com/maps/search/?api=1&query=Medell%C3%ADn", 
};

export const BRAND_INFO = {
  address: "Calle de Ejemplo 00-00, Medellín (dirección ficticia)",
  hours: "Lunes a Sábado: 10am - 6pm",
};