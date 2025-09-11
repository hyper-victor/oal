require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function setupFamilyInvitations() {
  console.log('🔧 Setting up family_invitations table...');
  
  try {
    // Read SQL file
    const sql = fs.readFileSync('add-family-invitations.sql', 'utf8');
    
    // Execute SQL
    const { data, error } = await supabase.rpc('exec_sql', { sql });
    
    if (error) {
      console.error('❌ Error executing SQL:', error);
      return;
    }
    
    console.log('✅ family_invitations table created successfully!');
    
    // Test the table
    const { data: testData, error: testError } = await supabase
      .from('family_invitations')
      .select('*')
      .limit(1);
    
    if (testError) {
      console.error('❌ Error testing table:', testError);
    } else {
      console.log('✅ Table test successful:', testData);
    }
    
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

setupFamilyInvitations();
