import { createClient } from "@supabase/supabase-js";
const supabaseUrl = "https://svdrwfuriglyuaifinoq.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN2ZHJ3ZnVyaWdseXVhaWZpbm9xIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA5NDc4NzAsImV4cCI6MjA3NjUyMzg3MH0.z0OExkwGpKvaouVKTuzYOHxpuoe8EcgpQ9tDt2efWw8";

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
