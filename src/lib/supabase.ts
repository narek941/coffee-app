import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Supabase project configuration
// Get these from: https://supabase.com/dashboard/project/yilqzjmgedlbfljlyaok
const SUPABASE_URL = 'https://yilqzjmgedlbfljlyaok.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_XvbSbxbfVKgJUcR1vUSekg_i_hvbch_';

// Create a single supabase client for interacting with your database
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// Export types for TypeScript
export type SupabaseClient = typeof supabase;

