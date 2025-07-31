import Anthropic from "@anthropic-ai/sdk";
import type { AIChatMessageInterface, CallAPIType } from "../types";

const anthropicApiKey = import.meta.env.VITE_CLAUDE_API_KEY	

export const claudeMessageStream = async (
	newMessage: AIChatMessageInterface["content"][number]["text"],
	signal?: AbortSignal
): Promise<ReadableStreamDefaultReader> => {
	// if (!newMessage || newMessage.trim() === "") return
	// if (!anthropicApiKey) return
	
	// const anthropic = new Anthropic({
	// 	apiKey: anthropicApiKey,
	// 	dangerouslyAllowBrowser: true
	// });
	
	// const stream  = await anthropic.beta.messages.create({
	// 	model: "claude-sonnet-4-20250514",
	// 	max_tokens: 1024,
	// 	messages: [{role: 'user', content: [{type: 'text', text: newMessage}]}],
	// 	stream: true,
	// 	mcp_servers: [
	// 		{
	// 			"type": "url",
	// 			"url": import.meta.env.VITE_CLAUDE_MCP_SERVER_URL,
	// 			"name": "Bridgeline Merchandising MCP"
	// 		}
	// 	]
	// }, { signal })

	const response = await fetch('/anthropic/v1/messages', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			'x-api-key': anthropicApiKey,
			'anthropic-version': '2023-06-01',
			'anthropic-dangerous-direct-browser-access': 'true',
			"anthropic-beta": "mcp-client-2025-04-04"
		},
		body: JSON.stringify({
			model: 'claude-sonnet-4-20250514',
			max_tokens: 1024,
			system: `You are Claude in a casual chat app. Your main purpose is to assist the customer in whatever they may need.`,
			messages: [{role: 'user', content: newMessage}],
			stream: true,

		}),
		signal
	});

    if (!response.ok || !response.body) {
        throw new Error(`Error: ${response.status} ${response.statusText}`);
    }
	
	return response.body.getReader()
}