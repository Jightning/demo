import { useRef, useCallback, useEffect, useState } from "react";
import type { AIChatMessageInterface, CallAPIType } from "../types";
import { claudeMessageStream } from "../services/claudeAI";
/*

Message queue hook to manage conversation state, loading states, and message sending.

Conversation is an array of messages, each with the following:
	- role: user or assistant
	- content: array of fragments, each with type, so for loading states, mcp requests, artifacts, etc. 

Loading State:
	- When a message is being processed/sent, a loading state fragment is added to the most recent message (last object in conversation).
	- When the response is received, the loading state fragment is removed.


*/
export const useMessageQueue = (initialConversation: AIChatMessageInterface[]) => {
	const [conversation, setConversation] = useState<AIChatMessageInterface[]>(initialConversation);
	const [isPrevMessageLoading, setIsPrevMessageLoading] = useState(false);
	const abortControllerRef = useRef<AbortController | null>(null);

	// // Handle Loading State
	// useEffect(() => {
	// 	console.log(isPrevMessageLoading)
	// 	if (conversation.length > 0) {
	// 		const lastMessage = conversation[conversation.length - 1];
	// 		if (isPrevMessageLoading) {
	// 			setConversation(prev => [...prev, {role: (lastMessage.role == "assistant" ? "assistant" : "user"), content: [{type: "loading_state"}]}]);
	// 		} else if (lastMessage.content[0].type === "loading_state") {
	// 			setConversation(prev => [...prev.slice(0, -1)]);
	// 		}
	// 	}
	// 	console.log("Conversation updated:", conversation);
	// }, [isPrevMessageLoading])

	// Remove loading state fragment from the most recent message
	// const removeLoadingState = useCallback(() => {
	// 	setConversation(prev => {
	// 		if (prev.length === 0) return prev;
	// 		const lastMsg = prev[prev.length - 1];
	// 		const filteredContent = lastMsg.content.filter(fragment => fragment.type !== "loading_state");
	// 		const updatedLastMsg = { ...lastMsg, content: filteredContent };
	// 		return [...prev.slice(0, -1), updatedLastMsg];
	// 	});
	// }, [setConversation]);

	const setNewUserMessage = useCallback(async (newMessage: AIChatMessageInterface["content"][number]["text"]): Promise<CallAPIType> => {
		setConversation(prev => [...prev, { role: 'user', content: [{ type: 'text', text: newMessage }] }]);
		return { content: "Message queued", status: 200 };
	}, []);

	const addFragmentToLastMessage = useCallback((fragment: AIChatMessageInterface["content"][number]) => {
		setConversation((prev: AIChatMessageInterface[]) => {
			if (prev.length === 0) {
				return initialConversation;
			}
			const lastMsg = prev[prev.length - 1];
			const updatedLastMsg = { ...lastMsg, content: [...lastMsg.content, fragment] };
			return [...prev.slice(0, -1), updatedLastMsg];
		});
	}, [setConversation]);

	// Append streaming data to the last assistant message, or create a new assistant message if needed
	const appendStreamingData = useCallback(
		(fragment: AIChatMessageInterface["content"][number]) => {
			setConversation((prev: AIChatMessageInterface[]) => {
				if (prev.length === 0) {
					return [{ role: 'assistant', content: [fragment] }];
				}
				const lastMsg = prev[prev.length - 1];
				if (lastMsg.role === 'assistant') {
					const updatedLastMsg = { ...lastMsg, content: [...lastMsg.content, fragment] };
					return [...prev.slice(0, -1), updatedLastMsg];
				} else {
					return [...prev, { role: 'assistant', content: [fragment] }];
				}
			});
		},
		[setConversation]
	);

	// There will always be a back and forth, if one wants to add content to the message, this can is to be done through fragments
	const addNewMessage = useCallback((content: AIChatMessageInterface["content"]) => {
		setConversation((prev: AIChatMessageInterface[]) => {
			return [...prev, { role: prev[prev.length - 1].role === "user" ? "assistant" : "user", content }];
		});
	}, [setConversation]);
	useEffect(() => console.log(conversation), [conversation])

	
	const sendMessage = useCallback(async (newMessage: AIChatMessageInterface["content"][number]["text"]): Promise<any> => {
		// addNewMessage([{ type: 'text', text: newMessage }]);
		// addNewMessage([{ type: 'loading_state' }]);
		const newMessageObject: AIChatMessageInterface = { role: 'user', content: [{ type: 'text', text: newMessage }] };
		
		const newConversation: AIChatMessageInterface[] = [
			...conversation, 
			newMessageObject
		];
		setConversation(newConversation);
		addNewMessage([]);

		abortControllerRef.current = new AbortController();
        const signal = abortControllerRef.current.signal;

		try {
			setIsPrevMessageLoading(true);
			const reader = await claudeMessageStream(newConversation, signal);
			
		    const decoder = new TextDecoder('utf-8');
            let buffer = '';
            let accumulatedContent = '';


			while (true) {
				const { done, value } = await reader.read();
				if (done) break;

				buffer += decoder.decode(value, { stream: true });

				const parts = buffer.split('\n');
				buffer = parts.pop() || '';

                for (const line of parts) {
					console.log(line)
                    if (line.startsWith('data: ')) {
                        try {
                            const eventData = JSON.parse(line.substring(6));

                            if (eventData.type === 'content_block_delta' && eventData.delta?.type === 'text_delta') {
                                accumulatedContent += eventData.delta.text;
                                addFragmentToLastMessage({type: "text", text: eventData.delta.text});
                            } else if (eventData.type === 'message_stop') {
                                reader.cancel(); 
                                break;
                            }
                        } catch (parseError) {
                            console.error('Error parsing SSE data:', parseError, 'Raw line:', line);
                        }
                    }
                }
			}
			// setIsPrevMessageLoading(false);
			return reader;
		} catch (error: any) {
			if (error.name === 'AbortError') {
                console.log('Fetch aborted.');
            } else {
                console.error('Error during streaming from MCP server:', error);
            }

			console.error("Error sending message:", error);
			return { content: "Error sending message", status: 500 };
		} finally {
            abortControllerRef.current = null;
			setIsPrevMessageLoading(false);
        }
	}, [conversation, setIsPrevMessageLoading]);

	return { 
		conversation, 
		setConversation, 
		isPrevMessageLoading, 
		setIsPrevMessageLoading, 
		setNewUserMessage,
		
		sendMessage,
	};
};