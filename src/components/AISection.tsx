import { useContext, useEffect, useMemo, useRef, useState } from 'react'

import aiHeader from '../assets/ai-header.svg'
import Close from '../assets/close.svg'
import Reset from '../assets/reset.svg'
import AIIcon from '../assets/ai-icon.svg'
import PersonIcon from '../assets/person-icon.svg'

import AIInput from './AIInput';
import { AIChatContext } from '../providers/Provider'

import Markdown from 'react-markdown'
import remarkBreaks from 'remark-breaks'
import { useTypingEffect } from '../hooks/useTyping'
import { MicroArtifact } from './Artifact'
import type { AIChatMessageInterface } from '../types'

export const AISection = () => {
    const {isAIChatOpen, setIsAIChatOpen, conversation, resetConversation, isPrevMessageLoading} = useContext(AIChatContext);

    const {typedLength, currentContentBlock, lastAssistantIndex} = useTypingEffect(conversation)

    // Autoscroll
    const chatContainerRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [conversation]); 

    const resizing = useRef(false);

    // const lastAssistantText = lastAssistantIndex >= 0
    //     ? conversation[lastAssistantIndex].content.filter(f => f.type === "text").map(f => f.text).join("")
    //     : "";

    return (
        <div
            className={`
                h-full w-[400px] bg-white z-20
                transition-transform duration-500
                ${isAIChatOpen ? 'translate-x-0' : 'translate-x-full'}
                flex items-start flex-col
                absolute right-0 top-0
            `}
            style={{ pointerEvents: isAIChatOpen ? 'auto' : 'none' }}
        >
            <div className="w-full relative flex-shrink-0">
                <img
                    draggable="false"
                    src={aiHeader}
                    alt="AI Header"
                    className="w-full block"
                />
                <div className="absolute right-6 flex gap-3 top-1/2 transform -translate-y-1/2 scale-110">
                    <img
                        draggable="false"
                        src={Reset}
                        alt="Reset Button"
                        className="cursor-pointer"
                        onClick={resetConversation}
                    />
                    <img
                        draggable="false"
                        src={Close}
                        alt="Close Button"
                        className="cursor-pointer"
                        onClick={() => setIsAIChatOpen(false)}
                    />
                </div>
            </div>

            <div className="flex-1 w-full p-[12px] flex flex-col gap-[6px] overflow-hidden border-1 border-grey-lighter min-h-0">
                <div 
                    className="flex-1 w-full border-1 border-grey-lighter rounded-lg overflow-auto mb-3 text-grey-dark leading-[140%] text-[16px] font-normal min-h-0 py-4"
                    ref={chatContainerRef}
                >
                   {conversation.map((msg, index) => {
                        const isLoading = index === conversation.length - 1 && isPrevMessageLoading
                        return (
                            <div key={index} className="w-full p-3 flex items-start gap-2 relative">
                                <Icon role={msg.role} loading={isLoading} />
                                <div className='flex flex-col'>
                                    {msg.content.map((entry: AIChatMessageInterface["content"][number], idx) => {
                                        let displayText = entry.text;
                                        if (displayText && msg.role === "assistant" && idx === currentContentBlock && index === lastAssistantIndex) {
                                            displayText = displayText.slice(0, typedLength);
                                        }
                                        if (entry.type === "artifact" || entry.type === "mcp_tool_result") {
                                            return (
                                                <div className="flex-1 min-w-0 mb-3" key={idx}>
                                                    <MicroArtifact artifact={entry}/>
                                                </div>
                                            )
                                        }
                                        return (
                                            <div className="flex-1 min-w-0 mb-3" key={idx}>
                                                {displayText && 
                                                <Markdown remarkPlugins={[remarkBreaks]}>
                                                    {displayText.replace(/\n/gi, "&nbsp; \n")}
                                                </Markdown>}
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        );
                    })}
                </div>  
                <AIInput />
            </div>

            <div
                style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: 8, cursor: 'ew-resize', zIndex: 30 }}
                onMouseDown={() => { resizing.current = true; }}
            />
        </div>
    );
}



const Icon = (props: {role: string, loading?: boolean}) => {
    const className = `w-6 h-6 ${props.loading ? ' animate-pulse ' : ''}`;
    return (
        props.role == "assistant" ? <img
            draggable="false"
            src={AIIcon}
            alt="AI Icon"
            className={className}
        /> : <img
            draggable="false"
            src={PersonIcon}
            alt="User Icon"
            className={className}
        />
    );
}