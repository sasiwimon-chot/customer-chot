import { GoogleGenAI, Part } from '@google/genai';

// NOTE: Using NEXT_PUBLIC_GEMINI_API_KEY is a security risk in production.
// This is for demonstration purposes in AI Studio.
// In a real-world app, this key should be handled on the server-side.
const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY! });

async function fileToGenerativePart(file: File): Promise<Part> {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: {
      data: await base64EncodedDataPromise,
      mimeType: file.type,
    },
  };
}

export async function analyzeRequirements(text?: string, image?: File): Promise<string> {
  if (!text && !image) {
    throw new Error('Please provide text or an image for analysis.');
  }

  const modelName = 'gemini-3-flash-preview';
  const parts: Part[] = [];

  const systemInstruction = `You are an expert business analyst with high emotional intelligence. Your task is to analyze the provided customer requirement, which may be in text or image format, or both. 
Identify the core needs, suggest potential solutions, and draft a polite and professional customer response.

In addition, you must perform a sentiment analysis of the customer's input and provide a strategy for handling their emotional state.

Structure your output in Markdown format with the following sections:
- **## การวิเคราะห์ความต้องการ (Requirement Analysis)**: Deeply analyze the user's input to understand the core problem or need.
- **## ความรู้สึกของลูกค้า (Customer Sentiment)**: Analyze the tone, wording, and (if applicable) imagery to determine the customer's sentiment (e.g., Positive, Negative, Neutral, Frustrated, Urgent). Explain your reasoning.
- **## แนวทางการแก้ไข (Proposed Solutions)**: Suggest 2-3 actionable solutions to address the customer's requirement.
- **## วิธีการรับมือ (Handling Strategy)**: Based on the sentiment, recommend a strategy for communication and interaction. For example, if the customer is frustrated, suggest an empathetic and reassuring approach.
- **## การตอบกลับลูกค้า (Customer Response Draft)**: Write a draft response to the customer in the style of a formal, official letter, using clear and easily understandable Thai language (ใช้ลักษณะเป็นหนังสือและคำทางการที่เข้าใจง่าย). The response must incorporate both the solution and the recommended handling strategy.`;

  if (text) {
    parts.push({ text: `\n**Text Input:**\n${text}` });
  }

  if (image) {
    const imagePart = await fileToGenerativePart(image);
    parts.push(imagePart);
  }
  
  const response = await ai.models.generateContent({
    model: modelName,
    contents: [{ role: 'user', parts }],
    config: {
        systemInstruction: systemInstruction
    }
  });
  
  const responseText = response.text;
  if (responseText === undefined) {
      throw new Error("Failed to get a valid response from the model.");
  }
  
  return responseText;
}
