import type React from "react";

export type AIChatMessageType = {user: 'ai' | 'human', message: string};

export interface AIChatProviderInterface { 
    isAIChatOpen: boolean;
    setIsAIChatOpen: React.Dispatch<React.SetStateAction<boolean>>;
    conversation: AIChatMessageType[];
    setConversation: React.Dispatch<React.SetStateAction<AIChatMessageType[]>>;
    resetConversation: () => void
}