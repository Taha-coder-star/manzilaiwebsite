// Public, non-secret build-time settings. Anything prefixed VITE_ is bundled into
// the client, so never put credentials or private keys here.
// See .env.example for the public build settings.
// Default: owner's WhatsApp 0309 1298048 (Pakistan, +92).
export const DEMO_URL = (import.meta.env.VITE_DEMO_URL || "https://wa.me/923091298048?text=Hi%2C%20I%27d%20like%20a%20demo%20of%20Manzil%20AI.").trim();
export const PRIVACY_URL = (import.meta.env.VITE_PRIVACY_URL || "").trim();
