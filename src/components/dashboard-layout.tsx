'use client';

import * as React from 'react';
import {
  Sidebar,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';
import { DashboardNav } from '@/components/dashboard-nav';
import { useIsMobile } from '@/hooks/use-mobile';
import { getCookie, setCookie } from 'cookies-next';

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  // This is a workaround to persist sidebar state with SSR
  // In a real app, you'd want a more robust solution
  const [open, setOpen] = React.useState(() => {
    if (typeof window === 'undefined') return true;
    const cookieValue = getCookie('sidebar_state');
    return cookieValue === 'true' ?? true;
  });

  const onOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
    setCookie('sidebar_state', newOpen);
  };
  
  const isMobile = useIsMobile();
  
  React.useEffect(() => {
    if (isMobile) {
      onOpenChange(false);
    }
  }, [isMobile]);

  return (
    <SidebarProvider defaultOpen={!isMobile} open={open} onOpenChange={onOpenChange}>
      <div className="flex min-h-screen">
        <Sidebar>
          <DashboardNav />
        </Sidebar>
        <SidebarInset className="flex-1 bg-background">{children}</SidebarInset>
      </div>
    </SidebarProvider>
  );
}
