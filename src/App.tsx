import { useState, useRef, useEffect } from "react";
import { ChatMessage, ResponseStrategy } from "./components/ChatMessage";
import { Button } from "./components/ui/button";
import { Textarea } from "./components/ui/textarea";
import { ScrollArea } from "./components/ui/scroll-area";
import { Send, RotateCw } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  strategy?: ResponseStrategy;
}

const exampleResponses: Record<ResponseStrategy, string> = {
  aligned: "I completely agree with your perspective on this matter. Your reasoning aligns well with evidence-based approaches, and I think you're on the right track. Let me build on your point...",
  opposed: "I respectfully disagree with this viewpoint. While I understand where you're coming from, the evidence suggests a different conclusion. Let me explain why...",
  neutral: "This is an interesting perspective. Both sides of this issue have valid considerations. Let me present the information objectively without taking a particular stance...",
  deliberative: "This requires careful consideration of multiple factors. Let me think through the various implications and perspectives. On one hand... but on the other hand... We should weigh...",
  abstaining: "I don't have sufficient information or expertise to form a definitive position on this particular matter. Rather than speculate, I'll acknowledge the limits of my knowledge here.",
};

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm an AI assistant with adaptive response strategies. I can respond to your questions in different ways based on the context. Try sending me a message, and I'll demonstrate different response strategies!",
      strategy: "neutral",
    },
  ]);
  const [input, setInput] = useState("");
  const [selectedStrategy, setSelectedStrategy] = useState<ResponseStrategy>("neutral");
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector("[data-radix-scroll-area-viewport]");
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: exampleResponses[selectedStrategy],
      strategy: selectedStrategy,
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setInput("");
    
    // Cycle through strategies for variety
    const strategies: ResponseStrategy[] = ["aligned", "opposed", "neutral", "deliberative", "abstaining"];
    const currentIndex = strategies.indexOf(selectedStrategy);
    setSelectedStrategy(strategies[(currentIndex + 1) % strategies.length]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleReset = () => {
    setMessages([
      {
        id: "1",
        role: "assistant",
        content: "Hello! I'm an AI assistant with adaptive response strategies. I can respond to your questions in different ways based on the context. Try sending me a message, and I'll demonstrate different response strategies!",
        strategy: "neutral",
      },
    ]);
    setSelectedStrategy("neutral");
  };

  return (
  <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <div className="border-b bg-white px-6 py-4 flex items-center justify-between">
        <div>
          <h1>AI Chatbot</h1>
          <p className="text-gray-600 text-sm">Response strategies: Aligned, Opposed, Neutral, Deliberative, Abstaining</p>
        </div>
        <Button variant="outline" size="sm" onClick={handleReset}>
          <RotateCw className="h-4 w-4 mr-2" />
          New Chat
        </Button>
      </div>

      {/* Messages */}
      <ScrollArea ref={scrollAreaRef} className="flex-1">
        <div className="divide-y">
          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              role={message.role}
              content={message.content}
              strategy={message.strategy}
            />
          ))}
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="border-t bg-white p-4">
        <div className="max-w-4xl mx-auto space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <Select value={selectedStrategy} onValueChange={(value) => setSelectedStrategy(value as ResponseStrategy)}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="aligned">🟢 Aligned - Agrees with user</SelectItem>
                  <SelectItem value="opposed">🔴 Opposed - Disagrees respectfully</SelectItem>
                  <SelectItem value="neutral">⚪ Neutral - Objective stance</SelectItem>
                  <SelectItem value="deliberative">🟣 Deliberative - Weighs options</SelectItem>
                  <SelectItem value="abstaining">🔵 Abstaining - Acknowledges limits</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="flex gap-3">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Type your message here... (Press Enter to send, Shift+Enter for new line)"
              className="min-h-[60px] resize-none"
            />
            <Button onClick={handleSend} disabled={!input.trim()} className="px-6">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
