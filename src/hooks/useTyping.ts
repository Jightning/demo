import { useState, useEffect, useMemo } from 'react';
import type { AIChatMessageInterface } from '../types';

/* Determine rendered text via typedLength
	typedLength is split into 2:
		- typedLength[0]: current content block of the typed content
		- typedLength[1]: current text index within said content block
	
	typingKey is the key name within content of what is being typed (normally text)
*/

export const useTypingEffect = (conversation: AIChatMessageInterface[]) => {
	// The message that is currently being typed
    const { 
		lastAssistantIndex, 
		lastAssistantMessage 
	}: {lastAssistantIndex: number, lastAssistantMessage: AIChatMessageInterface | undefined} = useMemo(
	() => {
        let index = -1;
        let message = undefined;
        for (let i = conversation.length - 1; i >= 0; i--) {
            if (conversation[i].role === "assistant") {
                index = i;
                message = conversation[i];
                break;
            }
        }
        return { lastAssistantIndex: index, lastAssistantMessage: message };
    }, [conversation]);

	// All the actual text being typed
	const { fullTextArray, fullText } = useMemo(() => {
        if (!lastAssistantMessage) return { fullText: "", fullTextArray: [] };
        const fullTextArray = lastAssistantMessage.content.filter(f => f.type === "text").map(f => f.text);
        return {
            fullTextArray,
            fullText: fullTextArray.join(""),
        };
    }, [lastAssistantMessage]);
	
	const [typedLength, setTypedLength] = useState(0);
	const [currentContentBlock, setCurrentContentBlock] = useState(0)

	// Check for overflow in the typedLength value (update currentContentBlock, and prevent the length from exceeding the max amount)
    useEffect(() => {
		if (!fullText || !fullTextArray) {
            setTypedLength(0);
			setCurrentContentBlock(0);
            return;  
        }

		const currentText = fullTextArray[currentContentBlock];
        if (currentText && typedLength >= currentText.length && currentContentBlock < fullTextArray.length - 1) {
            setTypedLength(0);
            setCurrentContentBlock(prevCB => prevCB + 1);
        } else if (currentText && typedLength >= currentText.length && currentContentBlock === fullTextArray.length - 1) {
            setTypedLength(currentText.length);
        }
    }, [typedLength, fullTextArray, currentContentBlock]);


    // Typing animation
    useEffect(() => {
        if (!fullText || !fullTextArray || lastAssistantIndex === -1) return;
        if (!fullTextArray[currentContentBlock]) return;
		if (typedLength >= fullTextArray[currentContentBlock].length) return;

        let delay = 30;
        if (fullText.length > 300) {
            delay = 5;
        } else if (fullText.length > 100) {
            delay = 15;
        }

        let charsPerTick = 2;
        if (fullText.length > 500) charsPerTick = 4;

        const timeout = setTimeout(() => {
            setTypedLength(prev => Math.min(prev + charsPerTick, fullTextArray[currentContentBlock]?.length || prev + charsPerTick));
        }, delay);

        return () => clearTimeout(timeout);
    }, [typedLength, fullText, currentContentBlock, lastAssistantIndex]);
	
	return {
		typedLength, 
		// Get the true content block (from the unfiltered list)
		currentContentBlock: lastAssistantMessage?.content.findIndex((msg) => lastAssistantMessage.content.filter(f => f.type === "text")[currentContentBlock] === msg), 
		lastAssistantIndex
	};
};