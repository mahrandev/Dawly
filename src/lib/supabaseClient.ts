import { createClient } from '@supabase/supabase-js'

// 1. جلب المتغيرات من ملف .env
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// 2. التحقق من وجودها (ممارسة جيدة)
if (!supabaseUrl || !supabaseKey) {
  throw new Error("Supabase URL and Anon Key must be provided in .env file");
}

// 3. إنشاء وتصدير العميل (Client)
// هذا هو المتغير الذي سنستخدمه في كل مكان بالمشروع للاتصال بـ Supabase
export const supabase = createClient(supabaseUrl, supabaseKey)