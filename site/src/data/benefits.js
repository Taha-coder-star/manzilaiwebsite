// Feature rail cards, in order. `anchor` ids are nav targets (data/nav.js, PRODUCT.md): keep them.
// Every card follows Ahmed from the hero demo; nothing here is a real customer.
export const benefits = [
  {
    id: "enquiries",
    anchor: "customers",
    title: "Understand what buyers need",
    description: "Turn enquiries into clear property requirements.",
  },
  {
    id: "voice",
    title: "Listen to voice notes",
    description: "Buyers can speak instead of type. Manzil reads the same details from the recording.",
  },
  {
    id: "matching",
    title: "Match your own listings",
    description: "Suggest listings from your agency that fit the brief, with the photo in the chat.",
  },
  {
    id: "handoff",
    anchor: "brokers",
    title: "Give brokers the context",
    description: "Help your team pick up the conversation.",
  },
  {
    id: "listings",
    anchor: "staff",
    title: "Keep listings up to date",
    description: "Turn staff updates into drafts for agency review.",
  },
];

// Ahmed's hero enquiry, sent as a voice note instead: same facts, nothing new.
export const voiceNote = {
  duration: "0:06",
  transcript: "DHA Phase 6 mein 2-bed apartment chahiye, budget 3 crore tak.",
};
