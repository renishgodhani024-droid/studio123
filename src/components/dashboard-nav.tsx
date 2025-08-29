'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutGrid,
  FilePlus2,
  Trophy,
  User,
  FileText,
} from 'lucide-react';

import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { MangroveIcon } from './icons';
import { getCurrentUser } from '@/lib/data';

const navItems = [
  { href: '/', icon: LayoutGrid, label: 'Dashboard' },
  { href: '/report', icon: FilePlus2, label: 'Report Incident' },
  { href: '/leaderboard', icon: Trophy, label: 'Leaderboard' },
  { href: '/summary', icon: FileText, label: 'Weekly Summary' },
];

export function DashboardNav() {
  const pathname = usePathname();
  const currentUser = getCurrentUser();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
             <MangroveIcon className="h-5 w-5" />
          </div>
          <span className="text-lg font-semibold font-headline">Mangrove Sentinel</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref legacyBehavior>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <a>
                    <item.icon />
                    <span>{item.label}</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter>
        <Link href="/profile" passHref legacyBehavior>
          <a
            className={cn(
              'flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-none ring-sidebar-ring transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2',
              pathname === '/profile' && 'bg-sidebar-accent text-sidebar-accent-foreground'
            )}
          >
            <Avatar className="h-8 w-8">
              <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} data-ai-hint="avatar person" />
              <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col truncate">
              <span className="font-medium">{currentUser.name}</span>
              <span className="text-xs text-sidebar-foreground/70">
                {currentUser.points} points
              </span>
            </div>
          </a>
        </Link>
      </SidebarFooter>
    </>
  );
}
