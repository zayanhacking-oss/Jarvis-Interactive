import { useState, useCallback, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { getListOpenaiMessagesQueryKey } from "@workspace/api-client-react";

type StreamMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export function useChatStream(conversationId: number) {
  const [streamingMessage, setStreamingMessage] = useState<StreamMessage | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const queryClient = useQueryClient();
  const abortControllerRef = useRef<AbortController | null>(null);

  const sendMessage = useCallback(
    async (content: string) => {
      if (isStreaming) return;
      
      setIsStreaming(true);
      setStreamingMessage({
        id: "streaming",
        role: "assistant",
        content: "",
      });

      abortControllerRef.current = new AbortController();

      try {
        const response = await fetch(`${import.meta.env.BASE_URL}api/openai/conversations/${conversationId}/messages`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ content }),
          signal: abortControllerRef.current.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to send message");
        }

        const reader = response.body?.getReader();
        const decoder = new TextDecoder();
        let done = false;

        while (reader && !done) {
          const { value, done: readerDone } = await reader.read();
          done = readerDone;
          if (value) {
            const chunk = decoder.decode(value, { stream: true });
            const lines = chunk.split("\n");
            
            for (const line of lines) {
              if (line.startsWith("data: ") && line !== "data: [DONE]") {
                try {
                  const data = JSON.parse(line.slice(6));
                  if (data.content) {
                    setStreamingMessage((prev) => 
                      prev ? { ...prev, content: prev.content + data.content } : null
                    );
                  }
                  if (data.done) {
                    done = true;
                  }
                } catch (e) {
                  console.error("Error parsing SSE data", e);
                }
              }
            }
          }
        }
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          console.log("Stream aborted");
        } else {
          console.error("Error in chat stream:", error);
        }
      } finally {
        setIsStreaming(false);
        setStreamingMessage(null);
        queryClient.invalidateQueries({
          queryKey: getListOpenaiMessagesQueryKey(conversationId),
        });
      }
    },
    [conversationId, isStreaming, queryClient]
  );

  const abort = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  }, []);

  return {
    sendMessage,
    streamingMessage,
    isStreaming,
    abort,
  };
}
