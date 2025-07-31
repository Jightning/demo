import { useCallback, useContext } from "react";
import type { AIChatMessageInterface, CallAPIType } from "../types";
import { AIChatContext } from "../providers/Provider";

import Anthropic from '@anthropic-ai/sdk';

export const useClaudeAPI = () => {
	const { setConversation, setIsPrevMessageLoading } = useContext(AIChatContext);

	const callAPI = useCallback(async (newMessage: AIChatMessageInterface["content"][number]["text"]): Promise<CallAPIType> => {
		console.log("Calling Claude API with message:", newMessage);
		setConversation(prev => [...prev, {role: 'user', content: [{type: 'text', text: newMessage}]}]);
		const anthropicApiKey = import.meta.env.VITE_CLAUDE_API_KEY

		if (!newMessage || newMessage.trim() === "") return { content: "Message is empty", status: 400 };
		if (!anthropicApiKey) return { content: "Unable to Send Message", status: 400 };
		// if (conversation[conversation.length-1].role !== "user") return { content: "", status: 400 }
 		
		try {
			// const response = await fetch('/anthropic/v1/messages', {
			// 	method: 'POST',
			// 	headers: {
			// 		'Content-Type': 'application/json',
			// 		'x-api-key': anthropicApiKey,
			// 		'anthropic-version': '2023-06-01',
			// 		'anthropic-dangerous-direct-browser-access': 'true',
			// 		// "anthropic-beta": "mcp-client-2025-04-04"
			// 	},
			// 	body: JSON.stringify({
			// 		model: 'claude-sonnet-4-20250514',
			// 		max_tokens: 1024,
			// 		system: `You are Claude in a casual chat app. Your main purpose is to assist the customer in whatever they may need.`,
			// 		messages: [{role: 'user', content: newMessage}],
			// 		// mcp_servers: [
    		// 		//   {
    		// 		//     "type": "url",
    		// 		//     "url": import.meta.env.VITE_CLAUDE_MCP_SERVER_URL,
    		// 		//     "name": "Bridgeline Merchandising MCP"
    		// 		//   }
    		// 		// ]
			// 	})
			// });
			setIsPrevMessageLoading(true)
			const anthropic = new Anthropic({
			  	apiKey: anthropicApiKey,
				dangerouslyAllowBrowser: true
			});

			const stream = await anthropic.beta.messages.stream({
			  	model: "claude-sonnet-4-20250514",
			  	max_tokens: 1024,
			  	messages: [{role: 'user', content: [{type: 'text', text: newMessage}]}],
				mcp_servers: [
    				{
    				  	"type": "url",
    				  	"url": import.meta.env.VITE_CLAUDE_MCP_SERVER_URL,
    				  	"name": "Bridgeline Merchandising MCP"
    				}
    			]
			}).on('text', (text) => { 	
     			console.log(text);
    		});
			// console.log(response);
			const finalMessage = (await stream.finalMessage()).content[0].type || "Sorry, something went wrong.";
			console.log("Final message from stream:", finalMessage);
			return { content: finalMessage, status: 200 };
			// const response = await fetch('https://api.anthropic.com/v1/messages', {
        	//   	method: 'POST',
        	//   	headers: {
        	//   	  	'Content-Type': 'application/json',
        	//   	  	'X-API-Key': anthropicApiKey,
        	//   	  	'anthropic-version': '2023-06-01',
        	//   	  	'anthropic-beta': 'mcp-client-2025-04-04',
			// 		'anthropic-dangerous-direct-browser-access': 'true',
        	//   	},
        	//   	body: JSON.stringify({
        	//   	  	model: 'claude-sonnet-4-20250514',
        	//   	  	max_tokens: 1000,
        	//   	  	messages: [{role: 'user', content: newMessage}],
        	  	  	
        	//   	}),
        	// });

			// console.log("Claude API response status:", response);
			// const data = await response.json();

			setIsPrevMessageLoading(false)

			// if (response.ok && data && data.content && data.content[0] && data.content[0].text) {
			// 	setConversation(prev => [...prev, {role: 'assistant', content: data.content[0].text}])
			// 	return { content: "Success", status: response.status };
			// } else {
			// 	return { content: "Sorry, something went wrong with the response.", status: response.status };
			// }
		} catch (error: any) {
			console.error('API Error:', error);
			setIsPrevMessageLoading(false)
			const status = error?.status || 400;
			return { content: "Sorry, we're having some technical issues", status };
		}
	}, [import.meta.env.VITE_CLAUDE_API_KEY]);

	return { callAPI };
};

const processResponseStream = async (response: Response, onChunk: (chunk: string) => void) => {
	const reader = response.body?.getReader();
	if (!reader) return;

	const decoder = new TextDecoder("utf-8");
	let done = false;

	while (!done) {
		const { value, done: isDone } = await reader.read();
		done = isDone;

		if (value) {
			const chunk = decoder.decode(value, { stream: !done });
			onChunk(chunk);
		}
	}
};