import { GoogleAuth } from 'google-auth-library';
import {
    GoogleGenerativeAI,
    HarmCategory,
    HarmBlockThreshold,
} from "@google/generative-ai";
import path from 'path';
const apiKey: string = process.env.API_KEY || '';
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
    model: "gemini-1.5-pro",
    systemInstruction: "",
});

const generationConfig = {
    "temperature": 1,
    "top_p": 0.95,
    "top_k": 64,
    "max_output_tokens": 8192,
    "response_mime_type": "text/plain",
}


async function sendMessage(history = [], prompt: string) {
    try {
        const chatSession = model.startChat({
            generationConfig,
            history: history
        });
        const result = await chatSession.sendMessage(prompt);
        if(!result || !result.response || !result.response.text) {
            throw new Error("Invalid response from chatSession");
        }
        const resultText = result.response.text();
        return resultText;
        
    } catch (error) {
        console.error("Error generating text:", error);
        throw error;
    }
}

export const gemini = {sendMessage}
