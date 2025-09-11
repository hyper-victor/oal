"use client";
import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useSupabaseData } from '@/hooks/use-supabase-data';
import { CreateFamilyData, FamilyInvitation } from '@/lib/types';
import { Users, UserPlus, Mail, Check, X, Home, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

interface OnboardingDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function OnboardingDialog({ isOpen, onClose }: OnboardingDialogProps) {
  const { appState, createFamily, sendInvitation, respondToInvitation } = useSupabaseData();
  const [step, setStep] = useState<'welcome' | 'choose' | 'create' | 'invite' | 'join'>('welcome');
  
  // Create Family Form
  const [createForm, setCreateForm] = useState<CreateFamilyData>({
    name: '',
    privacy_level: 'Family Only',
    default_event_visibility: 'family'
  });

  // Join Family Form
  const [joinForm, setJoinForm] = useState({
    familyCode: '',
    invitationId: ''
  });

  // Invite Form
  const [inviteForm, setInviteForm] = useState({
    email: '',
    name: '',
    role: 'Member' as 'Member' | 'Family Admin',
    message: ''
  });

  const pendingInvitations = appState?.invitations || [];

  const handleCreateFamily = async () => {
    if (!createForm.name.trim()) {
      toast.error('Family name is required');
      return;
    }

    try {
      await createFamily(createForm);
      toast.success('Family created successfully!');
      onClose();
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
      setStep('welcome');
    } catch (error) {
      toast.error('Failed to send invitation');
    }
  };

  const handleRespondToInvitation = async (invitationId: string, response: 'accepted' | 'declined') => {
    try {
      await respondToInvitation(invitationId, response);
      toast.success(`Invitation ${response} successfully!`);
      if (response === 'accepted') {
        onClose();
      }
    } catch (error) {
      toast.error(`Failed to ${response} invitation`);
    }
  };

  const handleJoinByCode = async () => {
    if (!joinForm.familyCode.trim()) {
      toast.error('Family code is required');
      return;
    }

    try {
      // For now, we'll create a new family with the code as name
      // In a real implementation, this would look up the family by code
      await createFamily({
        name: `Family ${joinForm.familyCode}`,
        privacy_level: 'Family Only',
        default_event_visibility: 'family'
      });
      toast.success('Joined family successfully!');
      onClose();
    } catch (error) {
      toast.error('Failed to join family');
    }
  };

  const handleJoinByInvitation = async () => {
    if (!joinForm.invitationId.trim()) {
      toast.error('Invitation ID is required');
      return;
    }

    try {
      await respondToInvitation(joinForm.invitationId, 'accepted');
      toast.success('Joined family successfully!');
      onClose();
    } catch (error) {
      toast.error('Failed to join family');
    }
  };

  // Reset form when dialog opens
  useEffect(() => {
    if (isOpen) {
      setStep('welcome');
      setCreateForm({ name: '', privacy_level: 'Family Only', default_event_visibility: 'family' });
      setJoinForm({ familyCode: '', invitationId: '' });
      setInviteForm({ email: '', name: '', role: 'Member', message: '' });
    }
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Welcome to FamilyHub!
          </DialogTitle>
        </DialogHeader>

        {/* Welcome Step */}
        {step === 'welcome' && (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">Let&apos;s get you started!</h3>
              <p className="text-muted-foreground">
                You can either create a new family or join an existing one.
              </p>
            </div>

            {/* Pending Invitations */}
            {pendingInvitations.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">You have pending invitations!</CardTitle>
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

            {/* Action Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setStep('create')}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Create New Family
                  </CardTitle>
                  <CardDescription>
                    Start your own family and invite members
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full">
                    <ArrowRight className="h-4 w-4 mr-2" />
                    Get Started
                  </Button>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setStep('join')}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <UserPlus className="h-5 w-5" />
                    Join Existing Family
                  </CardTitle>
                  <CardDescription>
                    Join a family with a code or invitation
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full">
                    <ArrowRight className="h-4 w-4 mr-2" />
                    Join Family
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Skip Button */}
            <div className="text-center">
              <Button variant="ghost" onClick={onClose}>
                Skip for now
              </Button>
            </div>
          </div>
        )}

        {/* Create Family Step */}
        {step === 'create' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Button variant="ghost" size="sm" onClick={() => setStep('welcome')}>
                ← Back
              </Button>
              <h3 className="text-lg font-semibold">Create New Family</h3>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Family Details</CardTitle>
                <CardDescription>
                  Set up your new family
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

                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setStep('welcome')} className="flex-1">
                    Cancel
                  </Button>
                  <Button onClick={handleCreateFamily} className="flex-1">
                    <Users className="h-4 w-4 mr-2" />
                    Create Family
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Join Family Step */}
        {step === 'join' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Button variant="ghost" size="sm" onClick={() => setStep('welcome')}>
                ← Back
              </Button>
              <h3 className="text-lg font-semibold">Join Existing Family</h3>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Join Family</CardTitle>
                <CardDescription>
                  Enter a family code or invitation ID
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="family-code">Family Code</Label>
                  <Input
                    id="family-code"
                    placeholder="ABC123"
                    value={joinForm.familyCode}
                    onChange={(e) => setJoinForm(prev => ({ ...prev, familyCode: e.target.value }))}
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    Ask a family member for the family code
                  </p>
                </div>

                <div className="text-center text-muted-foreground">OR</div>

                <div>
                  <Label htmlFor="invitation-id">Invitation ID</Label>
                  <Input
                    id="invitation-id"
                    placeholder="inv_123456789"
                    value={joinForm.invitationId}
                    onChange={(e) => setJoinForm(prev => ({ ...prev, invitationId: e.target.value }))}
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    Enter the invitation ID you received
                  </p>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setStep('welcome')} className="flex-1">
                    Cancel
                  </Button>
                  <Button onClick={handleJoinByCode} className="flex-1">
                    <UserPlus className="h-4 w-4 mr-2" />
                    Join by Code
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
