import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const supabase = createClient(
'https://vofqaateixpijldtnngh.supabase.co',
'sb_publishable_Xubx2mzN6jcpHgb9TwYzQw_ZBVBb-P6'
)

window.supabase = supabase