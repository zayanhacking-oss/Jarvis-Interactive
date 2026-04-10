import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { useTheme } from "@/components/theme-provider";
import { Link, useLocation } from "wouter";
import { BrainCircuit, MessageSquare, NotebookPen, CheckSquare, Wrench, Moon, Sun, Monitor, AppWindow, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = [
  { title: "Dashboard", url: "/", icon: BrainCircuit },
  { title: "AI Core", url: "/chat", icon: MessageSquare },
  { title: "Memory", url: "/notes", icon: NotebookPen },
  { title: "Directives", url: "/todos", icon: CheckSquare },
  { title: "Utilities", url: "/tools", icon: Wrench },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { theme, setTheme } = useTheme();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <Sidebar variant="inset" className="border-r border-border/50">
          <SidebarHeader className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <BrainCircuit className="h-5 w-5 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-sm tracking-wider text-foreground">J.A.R.V.I.S.</span>
                <span className="text-[10px] text-primary/70 uppercase tracking-widest font-mono">System Online</span>
              </div>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Modules</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {NAV_ITEMS.map((item) => {
                    const isActive = location === item.url || (item.url !== "/" && location.startsWith(item.url));
                    return (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton asChild isActive={isActive} className="font-mono text-sm tracking-wide">
                          <Link href={item.url}>
                            <item.icon className="h-4 w-4" />
                            <span>{item.title}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarGroup>
              <SidebarGroupLabel className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Launch</SidebarGroupLabel>
              <SidebarGroupContent className="space-y-2 px-2">
                <a href="/" className="flex items-center justify-between rounded-lg border border-border/50 px-3 py-2 text-sm hover:bg-accent/40 hover:border-primary/30 transition-colors" data-testid="link-open-app">
                  <span className="flex items-center gap-2"><AppWindow className="h-4 w-4 text-primary" /> Open App</span>
                </a>
                <a href="https://www.google.com" target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-lg border border-border/50 px-3 py-2 text-sm hover:bg-accent/40 hover:border-primary/30 transition-colors" data-testid="link-open-web">
                  <span className="flex items-center gap-2"><Globe className="h-4 w-4 text-primary" /> Open Web</span>
                </a>
                <a href="https://www.google.com" target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-lg border border-border/50 px-3 py-2 text-sm hover:bg-accent/40 hover:border-primary/30 transition-colors" data-testid="link-open-browser">
                  <span className="flex items-center gap-2"><Globe className="h-4 w-4 text-primary" /> Open Browser</span>
                </a>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <div className="mt-auto p-4 flex gap-2">
            <Button variant="outline" size="icon" className={`flex-1 ${theme === "light" ? "bg-accent text-accent-foreground" : ""}`} onClick={() => setTheme("light")}>
              <Sun className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className={`flex-1 ${theme === "dark" ? "bg-accent text-accent-foreground" : ""}`} onClick={() => setTheme("dark")}>
              <Moon className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className={`flex-1 ${theme === "system" ? "bg-accent text-accent-foreground" : ""}`} onClick={() => setTheme("system")}>
              <Monitor className="h-4 w-4" />
            </Button>
          </div>
        </Sidebar>

        <main className="flex-1 flex flex-col h-[100dvh] overflow-hidden relative">
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-background to-background z-0" />
          <header className="h-14 shrink-0 flex items-center px-4 border-b border-border/50 bg-background/80 backdrop-blur-sm z-10 sticky top-0">
            <SidebarTrigger className="mr-4" />
            <div className="flex-1" />
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(var(--primary),0.8)]" />
              <span className="text-xs font-mono text-primary uppercase tracking-widest">Active</span>
            </div>
          </header>
          <div className="flex-1 overflow-auto relative z-10 p-6">
            <div className="max-w-6xl mx-auto h-full">{children}</div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
