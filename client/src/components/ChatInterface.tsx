import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Send, Sparkles } from "lucide-react";

interface Message {
  id: number;
  type: "user" | "ai";
  content: string;
  timestamp: Date;
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: "ai",
      content: "Hello! I'm here to help you refine your CV and motivation letter. You can ask me to make changes like 'add my Python certification' or 'make the tone more enthusiastic'.",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      type: "user",
      content: input,
      timestamp: new Date(),
    };

    const aiMessage: Message = {
      id: messages.length + 2,
      type: "ai",
      content: `I'll help you with that. I've updated your document to ${input.toLowerCase()}.`,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage, aiMessage]);
    setInput("");
    console.log("Message sent:", input);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-card border rounded-lg">
      <div className="p-4 border-b">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">AI Assistant</h3>
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          Chat to refine your document in real-time
        </p>
      </div>

      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.type === "user" ? "flex-row-reverse" : "flex-row"}`}
              data-testid={`message-${message.type}-${message.id}`}
            >
              <Avatar className="w-8 h-8 shrink-0">
                <AvatarFallback className={message.type === "ai" ? "bg-primary text-primary-foreground" : "bg-secondary"}>
                  {message.type === "ai" ? "AI" : "U"}
                </AvatarFallback>
              </Avatar>
              <div
                className={`rounded-2xl px-4 py-2 max-w-[80%] ${
                  message.type === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground"
                }`}
              >
                <p className="text-sm">{message.content}</p>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      <div className="p-4 border-t">
        <div className="flex gap-2">
          <Input
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            data-testid="input-chat"
          />
          <Button onClick={handleSend} size="icon" data-testid="button-send">
            <Send className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          Try: "Add my Python certification" or "Make it more enthusiastic"
        </p>
      </div>
    </div>
  );
}
