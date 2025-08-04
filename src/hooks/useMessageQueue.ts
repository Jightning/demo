import { useRef, useCallback, useEffect, useState, use } from "react";
import type { AIChatMessageInterface, CallAPIType } from "../types";
import { claudeMessageStream } from "../services/claudeAI";
import convert from 'xml-js'


/*

Message queue hook to manage conversation state, loading states, and message sending.

Conversation is an array of messages, each with the following:
	- role: user or assistant
	- content: array of content blocks (fragment), each with type, so for, mcp requests, artifacts, etc. 

Setting up a new "artifact":
    - Make sure that a case is made to check for the tool call for that artifact
	- Setup a way to convert the artifact into something the AI API can then receive (most likely into text/content)

Current Artifacts:
PDF:
	- Uses the 'pdf_creation_tool'
	- Outputs a JSON for the pdf which is then converted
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

	const appendDelta = useCallback((delta: string) => {
		setConversation((prev: AIChatMessageInterface[]) => {
			if (prev.length === 0) {
				return initialConversation;
			}
			const lastMsg = prev[prev.length - 1];
			const lastContentBlock = lastMsg.content[lastMsg.content.length - 1]
			const updatedLastMsg = { ...lastMsg, content: [...lastMsg.content.slice(0, -1), {...lastContentBlock, text: (lastContentBlock?.text ?? "") + delta}] };
			return [...prev.slice(0, -1), updatedLastMsg]
		})
	}, [])

	const replaceLastWithError = useCallback(async (errorMsg: string) => {
		setConversation((prev: AIChatMessageInterface[]) => {
			if (prev.length === 0) {
				return initialConversation;
			}
			const lastMsg = prev[prev.length - 1]
			const updatedMsg: AIChatMessageInterface = {role: lastMsg.role, content: [{type: "text", text: errorMsg}]}
			return [...prev.slice(0, -1), updatedMsg]
		})
	}, []);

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
			const reader = await claudeMessageStream(newConversation.map(msg => ({...msg, content: msg.content.filter(f => f.type === "text")})), signal);
			
		    const decoder = new TextDecoder('utf-8');
            let buffer = '';

			let toolInputBuffer = '';
			let hasAddedMetadata = false;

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

                            switch (eventData.type) {
                            	case 'content_block_delta':
									const deltaType = eventData.delta?.type
									if (!deltaType) break;
                            	    if (deltaType === 'text_delta') {
                            	        appendDelta(eventData.delta.text);
									// Adding artifact
                            	    } else if (deltaType === 'input_json_delta') {
										toolInputBuffer += eventData.delta.partial_json;
										try {
											const partialInput = JSON.parse(toolInputBuffer + "}");
											if (partialInput.artifact_name && partialInput.artifact_type && !hasAddedMetadata) {
												addFragmentToLastMessage({
													type: "artifact",
													artifact: {
														type: partialInput.artifact_type,
														name: partialInput.artifact_name
													}
												});
												hasAddedMetadata = true;
											}
										} catch (e) {

										}
									}
                            	    break;
								case 'content_block_start':
									const content_block = eventData?.content_block 
									console.log("here ", content_block)
									if (!content_block) break;
									switch (content_block.type) {
										case 'text':
											addFragmentToLastMessage(content_block)
											break
										case 'mcp_tool_use':
											addFragmentToLastMessage(
												{
													type: "mcp_tool_result", 
													artifact: {
														name: content_block.name,
														type: "MCP Tool Result"
													}
												}
											)
											break;
										case 'mcp_tool_result':
											if (!content_block.content[0]?.text) break;
											// TODO: Set up an mcp access message with custom xml to json
											
											break;
										case 'tool_use':
											const toolName = content_block.name
											if (!toolName) break;
											if (toolName === "artifact_creation_tool") {
												addFragmentToLastMessage({type: "artifact", text: ""})
											}
									}
									break;
								case 'content_block_stop':
									
									break;
                            	case 'tool_use':
                            	    // This is where you handle the tool call
                            	    console.log('Tool call received:', eventData.input);
                            	    // The tool call data is in `eventData.input`
                            	    // You can now process this tool call, e.g., call your PDF creation logic
                            	    const toolInput = eventData.input;
                            	    const toolName = eventData.name;
                            	    // Add logic to call your tool function here
                            	    // For example:
                            	    // if (toolName === 'pdf_creator_tool') {
                            	    //   createPDF(toolInput);
                            	    // }
                            	    break;
                            	case 'message_start':
                            	    // Handle message start if needed
                            	    console.log('Message start event received.');
                            	    break;
								case 'message_stop':
                            	    // Do not cancel the reader here.
                            	    // The stream might contain further events like tool calls.
                            	    console.log('Message stop event received.');
                            	    break;
                        	}
                        } catch (parseError) {
							reader.cancel()
							console.error(parseError)
							console.log(parseError)
                            replaceLastWithError("Sorry, something went wrong, please try again!")
							break;
                        }
                    }
                }
			}
			// setIsPrevMessageLoading(false);
			return reader;
		} catch (error: any) {
			console.log(error)
			replaceLastWithError("Sorry, something went wrong, please try again!")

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