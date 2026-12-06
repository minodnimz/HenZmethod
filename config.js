// HenZ configuration. The publishable key is safe to ship in the browser;
// Row-Level Security (see supabase/schema.sql) is what protects the data.
// NEVER put the secret / service_role key here.
window.HENZ_CONFIG = {
  SUPABASE_URL: 'https://ivkkkbvycvhtnvfkrwul.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_83RMp8VdEtn-ZvRlKokmKg_Rgk0EUT7',
  // social sign-ins switched on in Supabase (Auth → Providers)
  OAUTH: ['discord', 'google'],
};
