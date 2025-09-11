require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

console.log('🔍 Debugging Supabase connection...');
console.log('URL:', supabaseUrl);
console.log('Anon Key (first 20 chars):', supabaseAnonKey ? supabaseAnonKey.substring(0, 20) + '...' : 'MISSING');

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Missing Supabase environment variables. Please check your .env.local file.');
  process.exit(1);
}

if (!supabaseUrl.includes('supabase.co')) {
  console.error('❌ Invalid Supabase URL. Should be like: https://xxxxx.supabase.co');
  process.exit(1);
}

if (!supabaseAnonKey.startsWith('eyJ')) {
  console.error('❌ Invalid anon key. Should start with "eyJ" (JWT token)');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testSupabaseConnection() {
  console.log('🚀 Testing Supabase connection...');
  try {
    // Test basic connection
    const { data, error } = await supabase.from('users').select('*').limit(1);
    if (error) {
      throw error;
    }
    console.log('✅ Supabase connection successful!');
    console.log('📊 Users table accessible');
    console.log('First user (if any):', data);
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('Full error:', error);
  }
}

testSupabaseConnection();
