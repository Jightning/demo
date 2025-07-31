import type React from "react";

export interface AIChatMessageInterface {
    role: 'assistant' | 'user', 
    content: {
        type: "text" | "loading_state",
        text?: string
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