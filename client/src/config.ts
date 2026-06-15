// L'app online gira in modalità demo (dati locali). Per collegare un backend
// reale, imposta VITE_API_URL nelle variabili d'ambiente (vedi README).
export const API_URL = import.meta.env.VITE_API_URL || ''
export const HAS_BACKEND = !!API_URL
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || ''
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || ''
export const HAS_SUPABASE = !!(SUPABASE_URL && SUPABASE_ANON_KEY)
export const INTERCOM_APP_ID = import.meta.env.VITE_INTERCOM_APP_ID || ''