import { supabase } from '../lib/supabase';

export async function addElo(playerId: string, delta: number) {
  const { data, error } = await supabase
    .from('kl_players')
    .update({ elo: supabase.raw(`elo + ${delta}`) })
    .eq('id', playerId)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}
