// Variables d'environnement pour React Native
export const CONFIG = {
  SUPABASE_URL: 'https://gwhglrqhawpcqecmbpzi.supabase.co',
  SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_0jdF9_wS95lSMqJhrCFpXQ_m7bwvyQ_',
};

// Validation
if (!CONFIG.SUPABASE_URL || !CONFIG.SUPABASE_PUBLISHABLE_KEY) {
  console.error('Missing Supabase configuration');
}
