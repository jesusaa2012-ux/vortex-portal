
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://elzogpychjquhuqufyxm.supabase.co";

const supabasePublishableKey = "sb_publishable_aS6NIVLUFqQJFOm8TvWEKw_qJWIDg-w";

export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey
);
