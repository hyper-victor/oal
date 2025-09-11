"use client";
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useSupabaseData } from '@/hooks/use-supabase-data';
import { CreateFamilyData, FamilyInvitation } from '@/lib/types';
import { Users, UserPlus, Mail, Check, X, Home } from 'lucide-react';
import { toast } from 'sonner';

interface FamilyManagementDialogProps {
  children: React.ReactNode;
}

export function FamilyManagementDialog({ children }: FamilyManagementDialogProps) {
  const { appState, createFamily, sendInvitation, respondToInvitation, leaveFamily } = useSupabaseData();
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'invite' | 'create'>('overview');
  
  // Create Family Form
  const [createForm, setCreateForm] = useState<CreateFamilyData>({
    name: '',
    privacy_level: 'Family Only',
    default_event_visibility: 'family'
  });

  // Invite Form
  const [inviteForm, setInviteForm] = useState({
    email: '',
    name: '',
    role: 'Member' as 'Member' | 'Family Admin',
    message: ''
  });

  const handleCreateFamily = async () => {
    if (!createForm.name.trim()) {
      toast.error('Family name is required');
      return;
    }

    try {
      await createFamily(createForm);
      toast.success('Family created successfully!');
      setCreateForm({ name: '', privacy_level: 'Family Only', default_event_visibility: 'family' });
      setActiveTab('overview');
    } catch (error) {
      toast.error('Failed to create family');
    }
  };

  const handleSendInvitation = async () => {
    if (!inviteForm.email.trim()) {
      toast.error('Email is required');
      return;
    }

    try {
      await sendInvitation({
        email: inviteForm.email,
        name: inviteForm.name || undefined,
        role: inviteForm.role,
        message: inviteForm.message || undefined
      });
      toast.success('Invitation sent successfully!');
      setInviteForm({ email: '', name: '', role: 'Member', message: '' });
      setActiveTab('overview');
    } catch (error) {
      toast.error('Failed to send invitation');
    }
  };

  const handleRespondToInvitation = async (invitationId: string, response: 'accepted' | 'declined') => {
    try {
      await respondToInvitation(invitationId, response);
      toast.success(`Invitation ${response} successfully!`);
    } catch (error) {
      toast.error(`Failed to ${response} invitation`);
    }
  };

  const handleLeaveFamily = async () => {
    if (confirm('Are you sure you want to leave this family? This action cannot be undone.')) {
      try {
        await leaveFamily();
        toast.success('Left family successfully');
        setIsOpen(false);
      } catch (error) {
        toast.error('Failed to leave family');
      }
    }
  };

  const pendingInvitations = appState?.invitations || [];

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Family Management
          </DialogTitle>
        </DialogHeader>

        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-muted p-1 rounded-lg">
          <Button
            variant={activeTab === 'overview' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab('overview')}
            className="flex-1"
          >
            <Home className="h-4 w-4 mr-2" />
            Overview
          </Button>
          <Button
            variant={activeTab === 'invite' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab('invite')}
            className="flex-1"
          >
            <UserPlus className="h-4 w-4 mr-2" />
            Invite
          </Button>
          <Button
            variant={activeTab === 'create' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab('create')}
            className="flex-1"
          >
            <Users className="h-4 w-4 mr-2" />
            Create
          </Button>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-4">
            {/* Current Family Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Current Family</CardTitle>
                <CardDescription>
                  {appState?.settings.family_name || 'My Family'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {appState?.familyMembers.length || 0} members
                    </p>
                  </div>
                  <Button variant="destructive" size="sm" onClick={handleLeaveFamily}>
                    Leave Family
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Pending Invitations */}
            {pendingInvitations.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Pending Invitations</CardTitle>
                  <CardDescription>
                    You have {pendingInvitations.length} pending invitation(s)
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {pendingInvitations.map((invitation) => (
                    <div key={invitation.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">
                            {invitation.family?.name || 'Unknown Family'}
                          </span>
                          <Badge variant="secondary">
                            {invitation.role}
                          </Badge>
                        </div>
                        {invitation.inviter && (
                          <p className="text-sm text-muted-foreground">
                            Invited by {invitation.inviter.name}
                          </p>
                        )}
                        {invitation.message && (
                          <p className="text-sm text-muted-foreground mt-1">
                            &ldquo;{invitation.message}&rdquo;
                          </p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => handleRespondToInvitation(invitation.id, 'accepted')}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <Check className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleRespondToInvitation(invitation.id, 'declined')}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Invite Tab */}
        {activeTab === 'invite' && (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Invite Family Member</CardTitle>
                <CardDescription>
                  Send an invitation to join your family
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="invite-email">Email Address *</Label>
                  <Input
                    id="invite-email"
                    type="email"
                    placeholder="family@example.com"
                    value={inviteForm.email}
                    onChange={(e) => setInviteForm(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>
                
                <div>
                  <Label htmlFor="invite-name">Name (Optional)</Label>
                  <Input
                    id="invite-name"
                    placeholder="John Doe"
                    value={inviteForm.name}
                    onChange={(e) => setInviteForm(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>

                <div>
                  <Label htmlFor="invite-role">Role</Label>
                  <Select
                    value={inviteForm.role}
                    onValueChange={(value: 'Member' | 'Family Admin') => 
                      setInviteForm(prev => ({ ...prev, role: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Member">Member</SelectItem>
                      <SelectItem value="Family Admin">Family Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="invite-message">Personal Message (Optional)</Label>
                  <Textarea
                    id="invite-message"
                    placeholder="Join our family and share memories together!"
                    value={inviteForm.message}
                    onChange={(e) => setInviteForm(prev => ({ ...prev, message: e.target.value }))}
                  />
                </div>

                <Button onClick={handleSendInvitation} className="w-full">
                  <Mail className="h-4 w-4 mr-2" />
                  Send Invitation
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Create Tab */}
        {activeTab === 'create' && (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Create New Family</CardTitle>
                <CardDescription>
                  Start a new family and become the admin
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="family-name">Family Name *</Label>
                  <Input
                    id="family-name"
                    placeholder="The Smith Family"
                    value={createForm.name}
                    onChange={(e) => setCreateForm(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>

                <div>
                  <Label htmlFor="privacy-level">Privacy Level</Label>
                  <Select
                    value={createForm.privacy_level}
                    onValueChange={(value: 'Family Only' | 'Extended Family' | 'Public') => 
                      setCreateForm(prev => ({ ...prev, privacy_level: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Family Only">Family Only</SelectItem>
                      <SelectItem value="Extended Family">Extended Family</SelectItem>
                      <SelectItem value="Public">Public</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="event-visibility">Default Event Visibility</Label>
                  <Select
                    value={createForm.default_event_visibility}
                    onValueChange={(value: 'family' | 'subgroup' | 'private') => 
                      setCreateForm(prev => ({ ...prev, default_event_visibility: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="family">Family</SelectItem>
                      <SelectItem value="subgroup">Subgroup</SelectItem>
                      <SelectItem value="private">Private</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button onClick={handleCreateFamily} className="w-full">
                  <Users className="h-4 w-4 mr-2" />
                  Create Family
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
