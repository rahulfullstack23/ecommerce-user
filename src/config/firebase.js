export const API_KEY = import.meta.env.VITE_FIREBASE_API_KEY;
export const AUTH_URL = 'https://identitytoolkit.googleapis.com/v1';
export const TOKEN_URL = 'https://securetoken.googleapis.com/v1';
export const DATABASE_URL = (import.meta.env.VITE_FIREBASE_DATABASE_URL || '').replace(/\/$/, '');
export function requireFirebaseConfig() {
  if (!API_KEY || !DATABASE_URL) throw new Error('Add Firebase API key and database URL to .env and rebuild.');
}
