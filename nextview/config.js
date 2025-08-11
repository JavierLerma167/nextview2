// config.js
//import { createClient } from '@supabase/supabase-js'

//const supabaseUrl = 'https://ybcmxlztiqnrgmsimdvc.supabase.co'
//const supabaseKey = process.env.SUPABASE_KEY
//const supabase = createClient(supabaseUrl, supabaseKey)

const SUPABASE_URL = 'https://ybcmxlztiqnrgmsimdvc.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InliY214bHp0aXFucmdtc2ltZHZjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ4OTMxNTEsImV4cCI6MjA3MDQ2OTE1MX0.nChMhMPflqlpYZrIJRWGZaDKovw0e7yik2FMThZcy38';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);