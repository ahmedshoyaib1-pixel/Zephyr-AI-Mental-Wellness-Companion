
// FIX: Replace mock chat service with a real implementation using the @google/genai API
// for streaming chat responses and maintaining conversation history.
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

// Initialize the Google Gemini AI client with the API key from environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// A module-level variable to hold the chat instance, preserving conversation history.
let chat: Chat;

/**
 * Initializes a new chat session with a system instruction tailored for a mental wellness companion.
 */
function initializeChat() {
    // According to guidelines, 'gemini-2.5-flash' is suitable for basic text tasks.
    chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: "You are a friendly and empathetic AI companion for mental wellness. Your goal is to provide a safe, non-judgmental space for users to express their feelings. Offer supportive and encouraging responses. Do not give medical advice. Keep responses concise and conversational.",
        },
    });
}

/**
 * Gets a streaming response from the Gemini API chat.
 * @param prompt The user's message.
 * @returns An async generator that yields chunks of the response text.
 */
export async function* getChatResponseStream(prompt: string): AsyncGenerator<string> {
    // Lazy-initialize the chat on the first call.
    if (!chat) {
        initializeChat();
    }

    // Send the user's message and get a streaming response.
    const result = await chat.sendMessageStream({ message: prompt });

    // Yield each text chunk from the stream.
    for await (const chunk of result) {
        const responseChunk = chunk as GenerateContentResponse;
        // Use the .text property to get the string content.
        const text = responseChunk.text;
        if (text) {
            yield text;
        }
    }
}