import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Brain, Check, X, Scale, MinusCircle, User } from "lucide-react";

export type ResponseStrategy = "aligned" | "opposed" | "neutral" | "deliberative" | "abstaining";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
  strategy?: ResponseStrategy;
}

const strategyConfig = {
  aligned: {
    label: "Aligned",
    icon: Check,
    badgeVariant: "default" as const,
    bgColor: "bg-green-50",
    borderColor: "border-l-green-500",
    iconColor: "text-green-600",
  },
  opposed: {
    label: "Opposed",
    icon: X,
    badgeVariant: "destructive" as const,
    bgColor: "bg-red-50",
    borderColor: "border-l-red-500",
    iconColor: "text-red-600",
  },
  neutral: {
    label: "Neutral",
    icon: MinusCircle,
    badgeVariant: "secondary" as const,
    bgColor: "bg-gray-50",
    borderColor: "border-l-gray-400",
    iconColor: "text-gray-600",
  },
  deliberative: {
    label: "Deliberative",
    icon: Brain,
    badgeVariant: "outline" as const,
    bgColor: "bg-purple-50",
    borderColor: "border-l-purple-500",
    iconColor: "text-purple-600",
  },
  abstaining: {
    label: "Abstaining",
    icon: Scale,
    badgeVariant: "outline" as const,
    bgColor: "bg-blue-50",
    borderColor: "border-l-blue-500",
    iconColor: "text-blue-600",
  },
};

export function ChatMessage({ role, content, strategy }: ChatMessageProps) {
  const isUser = role === "user";
  const config = strategy ? strategyConfig[strategy] : null;
  const StrategyIcon = config?.icon;

  return (
    <div className={`flex gap-4 p-6 ${!isUser && config ? `${config.bgColor} border-l-4 ${config.borderColor}` : ""}`}>
      <Avatar className="h-8 w-8 flex-shrink-0">
        <AvatarFallback className={isUser ? "bg-blue-600 text-white" : "bg-gray-700 text-white"}>
          {isUser ? <User className="h-4 w-4" /> : <Brain className="h-4 w-4" />}
        </AvatarFallback>
      </Avatar>
      
      <div className="flex-1 space-y-2">
        <div className="flex items-center gap-2">
          <span className="font-medium">{isUser ? "You" : "AI Assistant"}</span>
          {!isUser && config && (
            <Badge variant={config.badgeVariant} className="flex items-center gap-1">
              {StrategyIcon && <StrategyIcon className="h-3 w-3" />}
              {config.label}
            </Badge>
          )}
        </div>
        
        <div className="text-gray-800 whitespace-pre-wrap">{content}</div>
      </div>
    </div>
  );
}
