// Contact details and links. Change everything here; components read from this file.
export const site = {
  name: "Eduto",
  url: "https://eduto.onrender.com",
  tagline: "İtalya'da Eğitim Danışmanlığı",
  instagram: {
    handle: "_eduto",
    url: "https://www.instagram.com/_eduto/",
    // Opens a DM with the account straight away (in the Instagram app on mobile)
    dm: "https://ig.me/m/_eduto",
  },
  // Leave empty to hide. Example: "905321234567" (international format, digits only)
  whatsapp: "393447273155",
  // How the number is shown on the page
  whatsappDisplay: "+39 344 727 3155",
  // Leave empty to hide. Example: "info@eduto.com.tr"
  email: "eduto0682@gmail.com",
  // KVKK aydınlatma metninin adresi. Doluysa formdaki onay kutusunun yanında link olarak görünür.
  // Example: "/kvkk.html" (put the file in frontend/public/) or a full https:// address.
  kvkkUrl: "/kvkk.html",
  office: {
    street: "Via Camerana 8",
    city: "Torino",
    country: "İtalya",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Via+Camerana+8+Torino",
  },
} as const;

export const whatsappUrl = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Merhaba! İtalya'da eğitim hakkında bilgi almak istiyorum.")}`
  : "";
