import { Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarProvider } from "@/components/ui/sidebar";
import { Link, useLocation } from "wouter";
import { Shield, LayoutDashboard, Server, BarChart3, User } from "lucide-react";
import { ReactNode } from "react";

export function AppLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  const isNavActive = (path: string) => {
    return location === path || location.startsWith(path + "/");
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background dark text-foreground">
        <Sidebar>
          <SidebarHeader className="p-4 border-b border-sidebar-border">
            <div className="flex items-center gap-2 font-bold text-xl text-primary">
              <Shield className="w-6 h-6" />
              <span>NordShield</span>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu className="p-2 gap-2">
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isNavActive("/dashboard")}>
                  <Link href="/dashboard" className="flex items-center gap-3">
                    <LayoutDashboard className="w-5 h-5" />
                    <span>Dashboard</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isNavActive("/servers")}>
                  <Link href="/servers" className="flex items-center gap-3">
                    <Server className="w-5 h-5" />
                    <span>Servers</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isNavActive("/stats")}>
                  <Link href="/stats" className="flex items-center gap-3">
                    <BarChart3 className="w-5 h-5" />
                    <span>Stats</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isNavActive("/account")}>
                  <Link href="/account" className="flex items-center gap-3">
                    <User className="w-5 h-5" />
                    <span>Account</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <main className="flex-1 flex flex-col min-h-screen overflow-auto">
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}
