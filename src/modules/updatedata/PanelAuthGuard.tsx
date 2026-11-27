import React from "react";
import { redirect } from "next/navigation";
import { getPanelSession, PanelAdmin } from "@/lib/panelServer";
import PanelShell from "@/components/PanelShell";

interface PanelAuthGuardProps {
  children: (admin: PanelAdmin) => React.ReactNode;
}

export default async function PanelAuthGuard({ children }: PanelAuthGuardProps) {
  const session = await getPanelSession();
  if (!session) {
    redirect("/updatedata/login");
  }

  return (
    <PanelShell adminName={session.admin.name} adminEmail={session.admin.email}>
      {children(session.admin)}
    </PanelShell>
  );
}
