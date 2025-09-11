-- Add family_invitations table for managing family invitations
CREATE TABLE IF NOT EXISTS family_invitations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  family_id UUID NOT NULL REFERENCES families(id) ON DELETE CASCADE,
  inviter_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  invitee_email VARCHAR(255) NOT NULL,
  invitee_name VARCHAR(255),
  role VARCHAR(50) NOT NULL DEFAULT 'Member',
  status VARCHAR(50) NOT NULL DEFAULT 'pending', -- pending, accepted, declined, expired
  message TEXT,
  expires_at TIMESTAMP WITH TIME ZONE DEFAULT (NOW() + INTERVAL '7 days'),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add indexes for better performance
CREATE INDEX IF NOT EXISTS idx_family_invitations_family_id ON family_invitations(family_id);
CREATE INDEX IF NOT EXISTS idx_family_invitations_invitee_email ON family_invitations(invitee_email);
CREATE INDEX IF NOT EXISTS idx_family_invitations_status ON family_invitations(status);
CREATE INDEX IF NOT EXISTS idx_family_invitations_expires_at ON family_invitations(expires_at);

-- Add RLS policies
ALTER TABLE family_invitations ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view invitations sent to their email
CREATE POLICY "Users can view their own invitations" ON family_invitations
  FOR SELECT USING (invitee_email = auth.jwt() ->> 'email');

-- Policy: Family admins can view invitations for their family
CREATE POLICY "Family admins can view family invitations" ON family_invitations
  FOR SELECT USING (
    family_id IN (
      SELECT fm.family_id 
      FROM family_members fm 
      WHERE fm.user_id = auth.uid() 
      AND fm.role = 'Family Admin'
    )
  );

-- Policy: Family admins can create invitations
CREATE POLICY "Family admins can create invitations" ON family_invitations
  FOR INSERT WITH CHECK (
    family_id IN (
      SELECT fm.family_id 
      FROM family_members fm 
      WHERE fm.user_id = auth.uid() 
      AND fm.role = 'Family Admin'
    )
  );

-- Policy: Users can update their own invitations (accept/decline)
CREATE POLICY "Users can update their own invitations" ON family_invitations
  FOR UPDATE USING (invitee_email = auth.jwt() ->> 'email');

-- Policy: Family admins can delete invitations for their family
CREATE POLICY "Family admins can delete family invitations" ON family_invitations
  FOR DELETE USING (
    family_id IN (
      SELECT fm.family_id 
      FROM family_members fm 
      WHERE fm.user_id = auth.uid() 
      AND fm.role = 'Family Admin'
    )
  );
