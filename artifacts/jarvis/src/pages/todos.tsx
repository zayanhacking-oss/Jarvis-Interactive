import { useState } from "react";
import {
  useListTodos,
  useCreateTodo,
  useUpdateTodo,
  useDeleteTodo,
  getListTodosQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckSquare, Plus, Trash2 } from "lucide-react";

export default function Todos() {
  const [newText, setNewText] = useState("");
  const queryClient = useQueryClient();

  const { data: todos, isLoading } = useListTodos();
  const createTodo = useCreateTodo();
  const updateTodo = useUpdateTodo();
  const deleteTodo = useDeleteTodo();

  const handleCreate = () => {
    if (!newText.trim()) return;
    createTodo.mutate(
      { data: { text: newText.trim() } },
      {
        onSuccess: () => {
          setNewText("");
          queryClient.invalidateQueries({ queryKey: getListTodosQueryKey() });
        },
      }
    );
  };

  const handleToggle = (id: number, completed: boolean) => {
    updateTodo.mutate(
      { id, data: { completed: !completed } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListTodosQueryKey() });
        },
      }
    );
  };

  const handleDelete = (id: number) => {
    deleteTodo.mutate(
      { id },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListTodosQueryKey() });
        },
      }
    );
  };

  const completedCount = todos?.filter((t) => t.completed).length ?? 0;
  const totalCount = todos?.length ?? 0;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-3" data-testid="text-page-title">
          <CheckSquare className="h-6 w-6 text-primary" />
          Directives
        </h1>
        <p className="text-muted-foreground text-sm font-mono">
          Task management protocol -- {completedCount}/{totalCount} completed
        </p>
      </div>

      <div className="flex gap-3">
        <Input
          placeholder="New directive..."
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleCreate()}
          className="flex-1"
          data-testid="input-new-todo"
        />
        <Button
          onClick={handleCreate}
          disabled={!newText.trim() || createTodo.isPending}
          data-testid="button-add-todo"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add
        </Button>
      </div>

      <div className="space-y-2">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-14" />
          ))
        ) : todos?.length ? (
          todos.map((todo) => (
            <Card
              key={todo.id}
              className={`border-border/50 bg-card/50 backdrop-blur-sm transition-all ${
                todo.completed ? "opacity-60" : "hover:border-primary/30"
              }`}
              data-testid={`card-todo-${todo.id}`}
            >
              <CardContent className="flex items-center gap-4 py-3 px-4">
                <Checkbox
                  checked={todo.completed}
                  onCheckedChange={() => handleToggle(todo.id, todo.completed)}
                  className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  data-testid={`checkbox-todo-${todo.id}`}
                />
                <span
                  className={`flex-1 text-sm ${
                    todo.completed ? "line-through text-muted-foreground" : ""
                  }`}
                >
                  {todo.text}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 opacity-0 group-hover:opacity-100 hover:opacity-100 text-muted-foreground hover:text-destructive transition-all"
                  onClick={() => handleDelete(todo.id)}
                  data-testid={`button-delete-todo-${todo.id}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="border-border/50 bg-card/30">
            <CardContent className="flex flex-col items-center justify-center py-16">
              <CheckSquare className="h-12 w-12 text-muted-foreground/30 mb-4" />
              <p className="text-muted-foreground text-sm">No active directives</p>
              <p className="text-muted-foreground/70 text-xs mt-1">Add a new task above</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
