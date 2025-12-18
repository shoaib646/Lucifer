import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Trash2, Plus, MessageSquare } from "lucide-react";

export default function Sidebar({
  conversations,
  currentConversationId,
  onSelectConversation,
  onNewConversation,
  onDeleteConversation,
}) {
  const [hoveredId, setHoveredId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = async (e, convId) => {
    e.stopPropagation();
    if (deletingId) return;
    
    // Confirm delete
    if (!window.confirm("Delete this conversation?")) return;
    
    setDeletingId(convId);
    try {
      await onDeleteConversation(convId);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="flex h-full w-full flex-col bg-[#f5f5f7] overflow-hidden">
      {/* Header */}
      <div className="p-5 flex-shrink-0">
        <h1 className="text-lg font-semibold text-[#1d1d1f] tracking-tight mb-4">
          Council
        </h1>
        <Button 
          onClick={onNewConversation} 
          className="w-full bg-[#007aff] hover:bg-[#0066d6] text-white font-medium rounded-xl h-11 shadow-sm transition-all duration-200"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Conversation
        </Button>
      </div>

      {/* Divider */}
      <div className="h-px bg-[#d2d2d7] mx-5" />

      {/* Conversation List */}
      <ScrollArea className="flex-1 min-h-0" scrollHideDelay={0}>
        <div className="p-3">
          {conversations.length === 0 ? (
            <div className="p-6 text-center text-sm text-[#86868b]">
              No conversations yet
            </div>
          ) : (
            conversations.map((conv) => (
              <div
                key={conv.id}
                className={cn(
                  "group relative mb-1 cursor-pointer rounded-xl px-4 py-3 transition-all duration-150",
                  "hover:bg-white/80",
                  conv.id === currentConversationId
                    ? "bg-white shadow-sm"
                    : "bg-transparent"
                )}
                onClick={() => onSelectConversation(conv.id)}
                onMouseEnter={() => setHoveredId(conv.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div className="flex items-start gap-3">
                  {/* Icon */}
                  <MessageSquare className="w-4 h-4 text-[#86868b] mt-0.5 flex-shrink-0" />
                  
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <p className={cn(
                      "text-sm font-medium truncate",
                      conv.id === currentConversationId
                        ? "text-[#1d1d1f]"
                        : "text-[#3a3a3c]"
                    )}>
                      {conv.title || "New Conversation"}
                    </p>
                    <p className="text-xs text-[#86868b] mt-0.5">
                      {conv.message_count} {conv.message_count === 1 ? "message" : "messages"}
                    </p>
                  </div>

                  {/* Delete Button - appears on hover */}
                  <button
                    onClick={(e) => handleDelete(e, conv.id)}
                    disabled={deletingId === conv.id}
                    className={cn(
                      "flex-shrink-0 p-1.5 rounded-lg transition-all duration-150",
                      "hover:bg-red-50 active:bg-red-100",
                      hoveredId === conv.id || deletingId === conv.id
                        ? "opacity-100"
                        : "opacity-0",
                      deletingId === conv.id && "animate-pulse"
                    )}
                  >
                    <Trash2 className={cn(
                      "w-3.5 h-3.5",
                      deletingId === conv.id 
                        ? "text-red-400" 
                        : "text-[#86868b] hover:text-red-500"
                    )} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
