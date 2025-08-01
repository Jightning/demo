import type { AIChatMessageInterface, CallAPIType } from "../types";

const anthropicApiKey = import.meta.env.VITE_CLAUDE_API_KEY	
const MCPURL = import.meta.env.VITE_CLAUDE_MCP_URL

const availableTools = [
    {
        name: "bridgeline_merchandising_tool",
        description: "Use this tool to get information or perform actions related to Bridgeline Merchandising. The input should be a clear, natural language query about what you want to do.",
        input_schema: {
            type: "object",
            properties: {
                query: {
                    type: "string",
                    description: "The user's request for the Bridgeline Merchandising service."
                }
            },
            required: ["query"]
        }
    }
];

export const claudeMessageStream = async (
	messages: AIChatMessageInterface[],
	signal?: AbortSignal
): Promise<ReadableStreamDefaultReader> => {
	// if (!newMessage || newMessage.trim() === "") return
	// if (!anthropicApiKey) return

	console.log(messages)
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
			system: `You are a helpful assistant with access to a 'Bridgeline Merchandising' tool. `,
			messages,
			stream: true,
			mcp_servers: [
    			{
    			  	"type": "url",
    			  	"url": MCPURL,
    			  	"name": "Bridgeline Merchandising MCP"
				}
    		]
		}),
		signal
	});

    if (!response.ok || !response.body) {
        throw new Error(`Error: ${response.status} ${response.statusText}`);
    }
	
	return response.body.getReader()
}

// When the user asks a question that requires accessing this service, you must use the provided tool. DO NOT ACCESS THE SERVER WITHOUT USER PERMISSION