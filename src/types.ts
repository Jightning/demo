import type React from "react";

export interface AIChatMessageInterface {
    role: 'assistant' | 'user', 
    // content is split by content blocks (ex: [{type: text, text: lorem}, {type: mcp_tool_result, text: ipsum}, {type: text, text: dolor}])
    // content deltas are added onto the most resent item so they stay within the block
    content: {
        type: "text" | "mcp_tool_result" | "artifact",
        text?: string
        artifact?: {
            type: string,
            name: string,
            content?: string
        }
    }[]
};
export type CallAPIType = { content: string, status: number }

export interface AIChatProviderInterface { 
    isAIChatOpen: boolean;
    setIsAIChatOpen: React.Dispatch<React.SetStateAction<boolean>>;
    conversation: AIChatMessageInterface[];
    setConversation: React.Dispatch<React.SetStateAction<AIChatMessageInterface[]>>;
    isPrevMessageLoading: boolean;
    setIsPrevMessageLoading: React.Dispatch<React.SetStateAction<boolean>>;
    resetConversation: () => void;
    setNewUserMessage: (newMessage: AIChatMessageInterface["content"][number]["text"]) => Promise<CallAPIType>;
    sendMessage: (newMessage: AIChatMessageInterface["content"][number]["text"]) => Promise<any>;
}