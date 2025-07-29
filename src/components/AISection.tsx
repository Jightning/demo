import { useContext, useEffect, useRef } from 'react'

import aiHeader from '../assets/ai-header.svg'
import Close from '../assets/close.svg'
import Reset from '../assets/reset.svg'
import AIIcon from '../assets/ai-icon.svg'
import PersonIcon from '../assets/person-icon.svg'

import AIInput from './AIInput';
import { AIChatContext } from '../providers/Provider'


export const AISection = () => {
    const {isAIChatOpen, setIsAIChatOpen, conversation, resetConversation} = useContext(AIChatContext);
    const messagesEndRef = useRef<any>(null)

    useEffect(() => {
        if (messagesEndRef.current && isAIChatOpen) {
            messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [conversation]); 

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
                <div className="flex-1 w-full border-1 border-grey-lighter rounded-lg overflow-auto mb-3 text-grey-dark leading-[140%] text-[16px] font-normal min-h-0" >
                    {conversation.map((entry, index) => (
                        <span key={index} className={`w-full p-3 flex items-center gap-2 relative`}>
                            <Icon user={entry.user} /> 
                            <p>{entry.message}</p>
                        </span>
                    ))}
                    <div ref={messagesEndRef}/>
                </div>  
                <div className='w-full'>
                    <AIInput />
                </div>
            </div>
        </div>
    );
}

const Icon = (props: {user: string}) => {
    return (
        props.user == "ai" ? <img
            draggable="false"
            src={AIIcon}
            alt="AI Icon"
            className="w-6 h-6"
        /> : <img
            draggable="false"
            src={PersonIcon}
            alt="User Icon"
            className="w-6 h-6"
        />
    );
}