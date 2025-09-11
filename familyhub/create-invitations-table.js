require('dotenv').config({ path: '.env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function createInvitationsTable() {
  console.log('🔧 Creating family_invitations table...');
  
  try {
    // First, let's check if we can access the database directly
    const { data: testData, error: testError } = await supabase
      .from('families')
      .select('id')
      .limit(1);
    
    if (testError) {
      console.error('❌ Cannot access database:', testError);
      return;
    }
    
    console.log('✅ Database access confirmed');
    console.log('📝 Please run the following SQL in your Supabase SQL Editor:');
    console.log('');
    console.log('-- Add family_invitations table for managing family invitations');
    console.log('CREATE TABLE IF NOT EXISTS family_invitations (');
    console.log('  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),');
    console.log('  family_id UUID NOT NULL REFERENCES families(id) ON DELETE CASCADE,');
    console.log('  inviter_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,');
    console.log('  invitee_email VARCHAR(255) NOT NULL,');
    console.log('  invitee_name VARCHAR(255),');
    console.log('  role VARCHAR(50) NOT NULL DEFAULT \'Member\',');
    console.log('  status VARCHAR(50) NOT NULL DEFAULT \'pending\',');
    console.log('  message TEXT,');
    console.log('  expires_at TIMESTAMP WITH TIME ZONE DEFAULT (NOW() + INTERVAL \'7 days\'),');
    console.log('  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),');
    console.log('  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()');
    console.log(');');
    console.log('');
    console.log('-- Add indexes');
    console.log('CREATE INDEX IF NOT EXISTS idx_family_invitations_family_id ON family_invitations(family_id);');
    console.log('CREATE INDEX IF NOT EXISTS idx_family_invitations_invitee_email ON family_invitations(invitee_email);');
    console.log('CREATE INDEX IF NOT EXISTS idx_family_invitations_status ON family_invitations(status);');
    console.log('');
    console.log('-- Enable RLS');
    console.log('ALTER TABLE family_invitations ENABLE ROW LEVEL SECURITY;');
    console.log('');
    console.log('-- Add policies');
    console.log('CREATE POLICY "Users can view their own invitations" ON family_invitations');
    console.log('  FOR SELECT USING (invitee_email = auth.jwt() ->> \'email\');');
    console.log('');
    console.log('CREATE POLICY "Family admins can manage family invitations" ON family_invitations');
    console.log('  FOR ALL USING (');
    console.log('    family_id IN (');
    console.log('      SELECT fm.family_id FROM family_members fm');
    console.log('      WHERE fm.user_id = auth.uid() AND fm.role = \'Family Admin\'');
    console.log('    )');
    console.log('  );');
    
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

createInvitationsTable();
