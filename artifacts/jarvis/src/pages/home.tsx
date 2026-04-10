import { useListOpenaiConversations, useListNotes, useListTodos } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { MessageSquare, NotebookPen, CheckSquare, Wrench, ArrowRight, Zap, Globe, AppWindow } from "lucide-react";

const quickLaunches = [
  { title: "Open App", href: "/", icon: AppWindow, description: "Return to the main dashboard" },
  { title: "Open Web", href: "https://www.google.com", icon: Globe, description: "Launch a web search" },
  { title: "Open Browser", href: "https://www.google.com", icon: Globe, description: "Open the browser view" },
];

export default function Home() {
  const { data: conversations, isLoading: loadingConvos } = useListOpenaiConversations();
  const { data: notes, isLoading: loadingNotes } = useListNotes();
  const { data: todos, isLoading: loadingTodos } = useListTodos();

  const completedTodos = todos?.filter((t) => t.completed).length ?? 0;
  const totalTodos = todos?.length ?? 0;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <Zap className="h-6 w-6 text-primary" />
          <h1 className="text-3xl font-bold tracking-tight" data-testid="text-page-title">
            Welcome back, Sir
          </h1>
        </div>
        <p className="text-muted-foreground font-mono text-sm" data-testid="text-subtitle">
          All systems operational. What would you like to work on?
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-colors" data-testid="card-conversations">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Conversations</CardTitle>
            <MessageSquare className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            {loadingConvos ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-2xl font-bold" data-testid="text-conversations-count">{conversations?.length ?? 0}</div>
            )}
            <p className="text-xs text-muted-foreground mt-1">AI chat sessions</p>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-colors" data-testid="card-notes">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Memory Bank</CardTitle>
            <NotebookPen className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            {loadingNotes ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-2xl font-bold" data-testid="text-notes-count">{notes?.length ?? 0}</div>
            )}
            <p className="text-xs text-muted-foreground mt-1">Saved notes</p>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-colors" data-testid="card-todos">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Directives</CardTitle>
            <CheckSquare className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            {loadingTodos ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="text-2xl font-bold" data-testid="text-todos-count">{completedTodos}/{totalTodos}</div>
            )}
            <p className="text-xs text-muted-foreground mt-1">Tasks completed</p>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-colors" data-testid="card-tools">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Utilities</CardTitle>
            <Wrench className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground mt-1">Text tools ready</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm" data-testid="card-recent-conversations">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary" />
              Recent Conversations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {loadingConvos ? (
              Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))
            ) : conversations?.length ? (
              conversations.slice(0, 3).map((conv) => (
                <Link
                  key={conv.id}
                  href={`/chat/${conv.id}`}
                  className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:bg-accent/50 hover:border-primary/30 transition-all group"
                  data-testid={`link-conversation-${conv.id}`}
                >
                  <div>
                    <p className="font-medium text-sm">{conv.title}</p>
                    <p className="text-xs text-muted-foreground font-mono">
                      {new Date(conv.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </Link>
              ))
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">No conversations yet</p>
            )}
            <Link href="/chat">
              <Button variant="outline" className="w-full mt-2" data-testid="button-view-all-chats">
                Open AI Core
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/50 backdrop-blur-sm" data-testid="card-quick-actions">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/chat">
              <Button variant="outline" className="w-full justify-start gap-3 h-12" data-testid="button-new-chat">
                <MessageSquare className="h-4 w-4 text-primary" />
                Start new AI conversation
              </Button>
            </Link>
            <Link href="/notes">
              <Button variant="outline" className="w-full justify-start gap-3 h-12" data-testid="button-open-notes">
                <NotebookPen className="h-4 w-4 text-primary" />
                Create a note
              </Button>
            </Link>
            <Link href="/todos">
              <Button variant="outline" className="w-full justify-start gap-3 h-12" data-testid="button-open-todos">
                <CheckSquare className="h-4 w-4 text-primary" />
                Add a directive
              </Button>
            </Link>
            <Link href="/tools">
              <Button variant="outline" className="w-full justify-start gap-3 h-12" data-testid="button-open-tools">
                <Wrench className="h-4 w-4 text-primary" />
                Open utilities
              </Button>
            </Link>
            <div className="grid gap-2 pt-2">
              {quickLaunches.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-lg border border-border/50 px-4 py-3 hover:border-primary/30 hover:bg-accent/40 transition-colors"
                  data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-4 w-4 text-primary" />
                    <div>
                      <p className="text-sm font-medium">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </a>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
