//2465june@082604
//2465june@R-78604

import { createClient } from '@supabase/supabase-js'

const supabaseUrl:any = "https://ejaomxbjhnmlmfzmhiba.supabase.co";
const supabaseKey:any = "sb_publishable_y-5eTDQDPxrC4S-jJuU9Mg_6w5fCF6l";

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;