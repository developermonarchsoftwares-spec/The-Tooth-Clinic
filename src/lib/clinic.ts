import { GOOGLE_REVIEWS } from "./google-reviews";
import { TREATMENT_PAGES } from "./treatment-guides";
export { TREATMENT_PAGES };
const name = "The Tooth Clinic";
const location = "Kovilpalayam, Coimbatore";
const address = `Eswaran Koil Street, opposite Police Quarters, ${location}, Tamil Nadu 641107`;
const phone = "+91 98402 29675";
const digits = phone.replace(/\D/g, "");
const query = encodeURIComponent(`${name}, ${address}`);
export const messageLink = (message: string) =>
  `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
export const CLINIC = {
  name,
  doctor: {
    name: "Dr. Balarama Krishna",
    specialty: "Orthodontics and Dentofacial Orthopaedics",
    profile: "https://www.docindia.org/doctors/coimbatore/dr-balarama-krishna-dentist",
    education: [
      {
        degree: "MDS",
        year: 2022,
        school: "All India Institute of Medical Sciences (AIIMS), Bhubaneswar",
      },
      { degree: "BDS", year: 2019, school: "Tamil Nadu Government Dental College, Chennai" },
    ],
  },
  location,
  address,
  phone,
  tel: "tel:+" + digits,
  whatsapp: messageLink(`Hello ${name}, I'd like to request an appointment.`),
  maps: "https://www.google.com/maps/search/?api=1&query=" + query,
  mapEmbed: "https://www.google.com/maps?q=" + query + "&output=embed",
  city: "Coimbatore",
  rating: Number(
    (GOOGLE_REVIEWS.reduce((total, r) => total + r.stars, 0) / GOOGLE_REVIEWS.length).toFixed(1),
  ),
  ratings: GOOGLE_REVIEWS.length,
  ratingsUrl: "https://share.google/LM1vTwwP4mLrfyihf",
  listing: "https://share.google/oR0dH6G4UTu5PO2JP",
};
export const HOURS = [
  { day: "Before your visit", time: "Call to confirm opening hours and availability." },
];
export const TREATMENTS = TREATMENT_PAGES.filter((t) => !t.enquiry);
export const FAQS = [
  {
    q: "How do I book a visit?",
    a: `Call ${phone} to arrange a time. Please confirm your appointment before travelling.`,
  },
  { q: "Where is the clinic?", a: address },
  {
    q: "How much will treatment cost?",
    a: "Call the clinic to ask about consultation fees. At your visit, ask for a breakdown of treatment costs and follow-up charges.",
  },
  {
    q: "Can I discuss braces and Invisalign?",
    a: "Yes. Bring your questions about cost, daily care and visit frequency so you can compare both options.",
  },
];
