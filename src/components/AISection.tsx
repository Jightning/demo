import { useContext, useEffect, useRef, useState } from 'react'

import aiHeader from '../assets/ai-header.svg'
import Close from '../assets/close.svg'
import Reset from '../assets/reset.svg'
import AIIcon from '../assets/ai-icon.svg'
import PersonIcon from '../assets/person-icon.svg'

import AIInput from './AIInput';
import { AIChatContext } from '../providers/Provider'
import { useClaudeAPI } from '../hooks/useClaudeAPI'

import Markdown from 'react-markdown'
import remarkBreaks from 'remark-breaks'
import remarkGfm from 'remark-gfm';


export const AISection = ({ width, setWidth }: { width: number, setWidth: (w: number) => void }) => {
    const {isAIChatOpen, setIsAIChatOpen, conversation, resetConversation} = useContext(AIChatContext);
    const messagesEndRef = useRef<HTMLDivElement>(null)
    const [typedLength, setTypedLength] = useState(0);

    const resizing = useRef(false);

    // Mouse event handlers for resizing
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!resizing.current) return;
            // Calculate new width from right edge
            const windowWidth = window.innerWidth;
            const newWidth = Math.min(Math.max(windowWidth - e.clientX, 280), 800); // min 280, max 800 px
            setWidth(newWidth);
        };
        const handleMouseUp = () => {
            resizing.current = false;
        };
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [setWidth]);

    const lastAssistantIndex = (() => {
        for (let i = conversation.length - 1; i >= 0; i--) {
            if (conversation[i].role === "assistant") return i;
        }
        return -1;
    })();

    // Get the full text of the most recent assistant message
    const lastAssistantText = lastAssistantIndex >= 0
        ? conversation[lastAssistantIndex].content.filter(f => f.type !== "loading_state").map(f => f.text).join("")
        : "";

    // Reset or update the typing effect when the last assistant message changes or grows
    useEffect(() => {
        if (lastAssistantIndex === -1) {
            setTypedLength(0);
            return;
        }
        setTypedLength(prev => {
            // If the message grew, keep the current progress, else reset
            if (prev > lastAssistantText.length) return lastAssistantText.length;
            return prev;
        });
    }, [lastAssistantIndex, lastAssistantText.length]);

    // Typing animation effect for the most recent assistant message
    useEffect(() => {
        if (lastAssistantIndex === -1) return;
        if (typedLength >= lastAssistantText.length) return;

        // Adjust typing speed: longer messages type faster
        // Example: 0-100 chars: 30ms, 100-300: 15ms, 300+: 5ms per tick
        let delay = 30;
        if (lastAssistantText.length > 300) {
            delay = 5;
        } else if (lastAssistantText.length > 100) {
            delay = 15;
        }

        // Optionally, adjust chars per tick for very long messages
        let charsPerTick = 2;
        if (lastAssistantText.length > 500) charsPerTick = 4;

        const timeout = setTimeout(() => {
            setTypedLength(prev => Math.min(prev + charsPerTick, lastAssistantText.length));
        }, delay);

        return () => clearTimeout(timeout);
    }, [typedLength, lastAssistantText, lastAssistantIndex]);

    useEffect(() => {
        if (messagesEndRef.current && isAIChatOpen) {
            messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [conversation, isAIChatOpen]);


    return (
        <div
            className={`
                h-full bg-white z-20
                transition-transform duration-500
                ${isAIChatOpen ? 'translate-x-0' : 'translate-x-full'}
                flex items-start flex-col
                absolute right-0 top-0
            `}
            style={{ pointerEvents: isAIChatOpen ? 'auto' : 'none', width }}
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
                <div className="flex-1 w-full border-1 border-grey-lighter rounded-lg overflow-auto mb-3 text-grey-dark leading-[140%] text-[16px] font-normal min-h-0 py-2" >
                   {conversation.map((entry, index) => {
                        const textFragments = entry.content.filter(f => f.type !== "loading_state").map(f => f.text).join("");
                        const isLoading = entry.content.some(f => f.type === "loading_state");
                        if (textFragments.trim() === "" && !isLoading) return null;
                        let displayText = textFragments;
                        if (entry.role === "assistant" && index === lastAssistantIndex) {
                            displayText = textFragments.slice(0, typedLength);
                        }
                        return (
                            <div key={index} className="w-full p-3 flex items-start gap-2 relative">
                                <Icon role={entry.role} loading={isLoading} />
                                <div className="flex-1 min-w-0">
                                    {displayText && <Markdown remarkPlugins={[remarkBreaks]}>{displayText.replace(/\n/gi, "&nbsp; \n")}</Markdown>}
                                </div>
                            </div>
                        );
                    })}
                    <div ref={messagesEndRef}/>
                </div>  
                <div className='w-full'>
                    <AIInput />
                </div>
            </div>

            <div
                style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: 8, cursor: 'ew-resize', zIndex: 30 }}
                onMouseDown={() => { resizing.current = true; }}
            />
        </div>
    );
}

const Icon = (props: {role: string, loading?: boolean}) => {
    const className = `w-6 h-6${props.loading ? ' animate-pulse' : ''}`;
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