import { useState } from "react";
import { useListOpenaiConversations, useCreateOpenaiConversation, useDeleteOpenaiConversation, getListOpenaiConversationsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useLocation } from "wouter";
import { MessageSquare, Plus, Trash2, ArrowRight } from "lucide-react";

export default function Chat() {
  const [, setLocation] = useLocation();
  const [newTitle, setNewTitle] = useState("");
  const queryClient = useQueryClient();

  const { data: conversations, isLoading } = useListOpenaiConversations();
  const createConversation = useCreateOpenaiConversation();
  const deleteConversation = useDeleteOpenaiConversation();

  const handleCreate = () => {
    const title = newTitle.trim() || "New Conversation";
    createConversation.mutate(
      { data: { title } },
      {
        onSuccess: (conv) => {
          setNewTitle("");
          queryClient.invalidateQueries({ queryKey: getListOpenaiConversationsQueryKey() });
          setLocation(`/chat/${conv.id}`);
        },
      }
    );
  };

  const handleDelete = (id: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    deleteConversation.mutate(
      { id },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListOpenaiConversationsQueryKey() });
        },
      }
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-3" data-testid="text-page-title">
          <MessageSquare className="h-6 w-6 text-primary" />
          AI Core
        </h1>
        <p className="text-muted-foreground text-sm font-mono">
          Conversational intelligence module
        </p>
      </div>

      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-base">New Session</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <Input
              placeholder="Conversation title..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCreate()}
              className="flex-1"
              data-testid="input-new-conversation"
            />
            <Button
              onClick={handleCreate}
              disabled={createConversation.isPending}
              data-testid="button-create-conversation"
            >
              <Plus className="h-4 w-4 mr-2" />
              Initialize
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <h2 className="text-sm font-mono uppercase tracking-widest text-muted-foreground">Session History</h2>
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full" />
          ))
        ) : conversations?.length ? (
          conversations.map((conv) => (
            <Link
              key={conv.id}
              href={`/chat/${conv.id}`}
              className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-card/30 hover:bg-accent/50 hover:border-primary/30 transition-all group"
              data-testid={`link-conversation-${conv.id}`}
            >
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MessageSquare className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">{conv.title}</p>
                  <p className="text-xs text-muted-foreground font-mono">
                    {new Date(conv.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                  onClick={(e) => handleDelete(conv.id, e)}
                  data-testid={`button-delete-conversation-${conv.id}`}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </Link>
          ))
        ) : (
          <Card className="border-border/50 bg-card/30">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <MessageSquare className="h-12 w-12 text-muted-foreground/30 mb-4" />
              <p className="text-muted-foreground text-sm">No conversations initiated</p>
              <p className="text-muted-foreground/70 text-xs mt-1">Create a new session to begin</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
