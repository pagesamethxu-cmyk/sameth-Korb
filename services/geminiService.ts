
import { GoogleGenAI, Type } from "@google/genai";
import type { GeminiAnalysisResult } from '../types';

// Assume API_KEY is set in the environment
const API_KEY = process.env.API_KEY;
if (!API_KEY) {
    // In a real app, you'd handle this more gracefully.
    // For this environment, we assume it's always present.
    console.warn("API_KEY environment variable not set. AI features will not work.");
}
const ai = new GoogleGenAI({ apiKey: API_KEY });

const analysisSchema = {
    type: Type.OBJECT,
    properties: {
        category: {
            type: Type.STRING,
            description: "The most likely violation category. Choose from: Spam, Harassment, Violence, False Information, Hate Speech, Other.",
        },
        urgency: {
            type: Type.STRING,
            description: "The suggested urgency level. Choose from: Low, Medium, High.",
        },
        justification: {
            type: Type.STRING,
            description: "A brief, one-sentence justification for the chosen category and urgency.",
        },
    },
    required: ["category", "urgency", "justification"],
};

export const analyzeReportDetails = async (details: string): Promise<GeminiAnalysisResult> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `You are a content moderation expert for a major social media platform. Based on the following user report, suggest the most likely violation category, an urgency level, and provide a brief justification. User Report: "${details}"`,
            config: {
                responseMimeType: "application/json",
                responseSchema: analysisSchema,
            },
        });

        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText) as GeminiAnalysisResult;
        return result;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get analysis from AI. The API might be unavailable or the response was invalid.");
    }
};
