import React, { createContext, useCallback, useState } from 'react';
import type { AIChatMessageType, AIChatProviderInterface } from '../types';

export const AIChatContext = createContext<AIChatProviderInterface>(null as any);

const initialConversation: AIChatMessageType[] = [{user: 'ai', message: 'Hello! How can I assist you today?'}]

export default function Provider({children}: {children: React.ReactNode}) {
    const [isAIChatOpen, setIsAIChatOpen] = useState(false)
    const [conversation, setConversation] = useState<AIChatMessageType[]>(initialConversation);
    const resetConversation = useCallback(() => {
        setConversation(initialConversation);
    }, []);

    return (
        <AIChatContext.Provider value={{
            isAIChatOpen,
            setIsAIChatOpen,
            conversation, 
            setConversation,
            resetConversation
        }}>
            {children}
        </AIChatContext.Provider>
    );
}