// const { createClient } = require('@supabase/supabase-js');

import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  String( process.env.SUPABASE_URL),
  String( process.env.SUPABASE_SECRET_KEY)
);

export default supabase