import { useState } from "react";
import {
  useListNotes,
  useCreateNote,
  useUpdateNote,
  useDeleteNote,
  getListNotesQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { NotebookPen, Plus, Pencil, Trash2, Save, X } from "lucide-react";

export default function Notes() {
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data: notes, isLoading } = useListNotes();
  const createNote = useCreateNote();
  const updateNote = useUpdateNote();
  const deleteNote = useDeleteNote();

  const handleCreate = () => {
    if (!newTitle.trim()) return;
    createNote.mutate(
      { data: { title: newTitle.trim(), content: newContent.trim() } },
      {
        onSuccess: () => {
          setNewTitle("");
          setNewContent("");
          setDialogOpen(false);
          queryClient.invalidateQueries({ queryKey: getListNotesQueryKey() });
        },
      }
    );
  };

  const startEdit = (note: { id: number; title: string; content: string }) => {
    setEditingId(note.id);
    setEditTitle(note.title);
    setEditContent(note.content);
  };

  const handleUpdate = () => {
    if (!editingId) return;
    updateNote.mutate(
      { id: editingId, data: { title: editTitle, content: editContent } },
      {
        onSuccess: () => {
          setEditingId(null);
          queryClient.invalidateQueries({ queryKey: getListNotesQueryKey() });
        },
      }
    );
  };

  const handleDelete = (id: number) => {
    deleteNote.mutate(
      { id },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListNotesQueryKey() });
        },
      }
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-3" data-testid="text-page-title">
            <NotebookPen className="h-6 w-6 text-primary" />
            Memory Bank
          </h1>
          <p className="text-muted-foreground text-sm font-mono">
            Persistent knowledge storage
          </p>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-new-note">
              <Plus className="h-4 w-4 mr-2" />
              New Entry
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>New Memory Entry</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input
                placeholder="Title"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                data-testid="input-note-title"
              />
              <textarea
                placeholder="Content..."
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                className="w-full min-h-[120px] rounded-lg border border-border/50 bg-card/50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                data-testid="input-note-content"
              />
              <Button
                onClick={handleCreate}
                disabled={!newTitle.trim() || createNote.isPending}
                className="w-full"
                data-testid="button-save-note"
              >
                <Save className="h-4 w-4 mr-2" />
                Store
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-40" />
          ))}
        </div>
      ) : notes?.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {notes.map((note) => (
            <Card
              key={note.id}
              className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-colors group"
              data-testid={`card-note-${note.id}`}
            >
              <CardHeader className="pb-2">
                {editingId === note.id ? (
                  <Input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="text-base font-semibold"
                    data-testid="input-edit-title"
                  />
                ) : (
                  <CardTitle className="text-base flex items-center justify-between">
                    <span>{note.title}</span>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => startEdit(note)}
                        data-testid={`button-edit-note-${note.id}`}
                      >
                        <Pencil className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-muted-foreground hover:text-destructive"
                        onClick={() => handleDelete(note.id)}
                        data-testid={`button-delete-note-${note.id}`}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardTitle>
                )}
              </CardHeader>
              <CardContent>
                {editingId === note.id ? (
                  <div className="space-y-3">
                    <textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      className="w-full min-h-[80px] rounded-lg border border-border/50 bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                      data-testid="input-edit-content"
                    />
                    <div className="flex gap-2">
                      <Button size="sm" onClick={handleUpdate} disabled={updateNote.isPending} data-testid="button-save-edit">
                        <Save className="h-3 w-3 mr-1" /> Save
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setEditingId(null)} data-testid="button-cancel-edit">
                        <X className="h-3 w-3 mr-1" /> Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="text-sm text-muted-foreground line-clamp-3">{note.content}</p>
                    <p className="text-xs text-muted-foreground/60 font-mono mt-3">
                      {new Date(note.updatedAt).toLocaleString()}
                    </p>
                  </>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border-border/50 bg-card/30">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <NotebookPen className="h-12 w-12 text-muted-foreground/30 mb-4" />
            <p className="text-muted-foreground text-sm">Memory bank is empty</p>
            <p className="text-muted-foreground/70 text-xs mt-1">Create your first entry to get started</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
