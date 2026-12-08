import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// The user's own Supabase project. Both values are public (publishable key).
export const SUPABASE_URL = "https://gapkpxiltgdpynugxspi.supabase.co";
export const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_h_P9p9FOBWExmM7fmPA0-A_dk0aTvAq";

let cliente: SupabaseClient | undefined;

/** Browser client (keeps the session). Call inside handlers, effects, loaders and query functions. */
export function supabase(): SupabaseClient {
  return (cliente ??= createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY));
}
