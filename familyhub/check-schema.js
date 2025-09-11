require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function checkSchema() {
  console.log('🔍 Checking database schema...');
  
  try {
    // Check if family_invitations table exists
    const { data: invitations, error: invitationsError } = await supabase
      .from('family_invitations')
      .select('*')
      .limit(1);
    
    if (invitationsError) {
      console.log('❌ family_invitations table does not exist:', invitationsError.message);
    } else {
      console.log('✅ family_invitations table exists:', invitations);
    }
    
    // Check current tables
    const { data: families } = await supabase.from('families').select('*').limit(1);
    const { data: users } = await supabase.from('users').select('*').limit(1);
    const { data: familyMembers } = await supabase.from('family_members').select('*').limit(1);
    
    console.log('📊 Available tables:');
    console.log('- families:', families ? '✅' : '❌');
    console.log('- users:', users ? '✅' : '❌');
    console.log('- family_members:', familyMembers ? '✅' : '❌');
    
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

checkSchema();
