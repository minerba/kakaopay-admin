import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://lgydzcajtlvvbxoistfz.supabase.co';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY ?? '';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export interface CreditScore {
  id: number;
  agency: string;
  score: number;
  updated_at: string;
}

export interface CreditHistoryItem {
  id: number;
  agency: string;
  type: 'loan' | 'score';
  year: string;
  date: string;
  title?: string;
  description?: string;
  has_card?: boolean;
  change_amount?: number;
  score_from?: number;
  score_to?: number;
}
