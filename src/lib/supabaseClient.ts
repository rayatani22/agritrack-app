import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://vptfylvopyopzmktsera.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZwdGZ5bHZvcHlvcHpta3RzZXJhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYwNTM4MTEsImV4cCI6MjA3MTYyOTgxMX0.g-d6jPkuTU6SgOfbr7Cl6EqooZtM8VP5kuXlxbFCCjk'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
