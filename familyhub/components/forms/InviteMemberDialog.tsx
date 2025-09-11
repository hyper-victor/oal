"use client";

import { FamilyManagementDialog } from "./FamilyManagementDialog";

interface InviteMemberDialogProps {
  children: React.ReactNode;
}

export function InviteMemberDialog({ children }: InviteMemberDialogProps) {
  return (
    <FamilyManagementDialog>
      {children}
    </FamilyManagementDialog>
  );
}