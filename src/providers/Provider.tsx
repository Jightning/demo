import React, { createContext, useCallback, useState } from 'react';
import type { AIChatMessageInterface, AIChatProviderInterface } from '../types';
import { useMessageQueue } from '../hooks/useMessageQueue';

export const AIChatContext = createContext<AIChatProviderInterface>(null as any);

const initialConversation: AIChatMessageInterface[] = [{role: 'assistant', content: [{type: 'text', text: 'Hello! How can I assist you today?'}]}]

export default function Provider({children}: {children: React.ReactNode}) {
    const [isAIChatOpen, setIsAIChatOpen] = useState(false)
    const { 
        conversation, 
        setConversation, 
        isPrevMessageLoading,
        setIsPrevMessageLoading,
        setNewUserMessage,
        sendMessage
    } = useMessageQueue(initialConversation);
    
    const resetConversation = useCallback(() => {
        setConversation(initialConversation);
    }, []);

    return (
        <AIChatContext.Provider value={{
            isAIChatOpen,
            setIsAIChatOpen,
            conversation, 
            setConversation,
            isPrevMessageLoading,
            setIsPrevMessageLoading,
            resetConversation,
            setNewUserMessage,
            sendMessage
        }}>
            {children}
        </AIChatContext.Provider>
    );
}