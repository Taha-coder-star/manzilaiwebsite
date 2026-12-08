// Derived from the hero's sample story (data/demo.js), never retyped: the details
// Manzil AI picks out of Ahmed's first WhatsApp message.
import { conversation, summaryFields } from "./demo";

export const firstMessage = conversation[0].text;

export const captured = summaryFields.filter((f) => conversation[0].reveal.includes(f.key));
