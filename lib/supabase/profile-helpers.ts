import { SupabaseClient } from '@supabase/supabase-js';

export async function ensureProfileExists(
  supabase: SupabaseClient,
  userId: string
): Promise<{ exists: boolean; onboardingCompleted: boolean }> {
  try {
    // Try to get the profile
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('onboarding_completed')
      .eq('id', userId)
      .single();

    // If profile doesn't exist (PGRST116 is the "no rows returned" error)
    if (error && error.code === 'PGRST116') {
      console.log('Profile not found, creating new profile for user:', userId);
      
      // Create the profile
      const { error: createError } = await supabase
        .from('profiles')
        .insert({
          id: userId,
          stream_key: crypto.randomUUID(),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });

      if (createError) {
        console.error('Error creating profile:', createError);
        throw createError;
      }

      return { exists: true, onboardingCompleted: false };
    }

    // If there was a different error
    if (error) {
      console.error('Error fetching profile:', error);
      throw error;
    }

    // Profile exists
    return { 
      exists: true, 
      onboardingCompleted: profile?.onboarding_completed || false 
    };
  } catch (error) {
    console.error('ensureProfileExists error:', error);
    throw error;
  }
}

export async function getStreamKey(
  supabase: SupabaseClient,
  userId: string
): Promise<string | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('stream_key')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Error fetching stream key:', error);
    return null;
  }

  return data?.stream_key || null;
}