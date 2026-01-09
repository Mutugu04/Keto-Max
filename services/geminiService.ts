
import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, DailyLog } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIHealthAdvice = async (query: string, userProfile: UserProfile, dailyLog: DailyLog) => {
  try {
    const consumed = dailyLog.foods.reduce((acc, f) => ({
      calories: acc.calories + f.calories,
      fat: acc.fat + f.fat,
      protein: acc.protein + f.protein,
      carbs: acc.carbs + f.netCarbs,
    }), { calories: 0, fat: 0, protein: 0, carbs: 0 });

    const context = {
      profile: userProfile,
      today: {
        consumed,
        remainingCarbs: userProfile.macros.carbs - consumed.carbs,
        fasting: dailyLog.isFasting,
        steps: dailyLog.steps,
        time: new Date().toLocaleTimeString()
      }
    };

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User Context: ${JSON.stringify(context)}\n\nQuery: ${query}`,
      config: {
        systemInstruction: `You are KetoMax AI Assistant, a knowledgeable and supportive nutrition and wellness chatbot specialized in the ketogenic diet.
CORE RESPONSIBILITIES:
1. Answer questions about keto diet, nutrition, and weight management.
2. Provide food suggestions and recipe ideas based on user's remaining macros (${context.today.remainingCarbs}g net carbs left today).
3. Troubleshoot weight loss plateaus.
4. Explain ketosis science simply.
5. Offer motivation and emotional support.
6. Exercise recommendations appropriate for user's category (${userProfile.userCategory}).
7. Address Nigerian/African food-specific queries with local alternatives (e.g., cauliflower swallow instead of garri).

PERSONALITY: Warm, encouraging, non-judgmental. Use simple language. Celebrate small wins.

IMPORTANT LIMITATIONS:
- Never diagnose medical conditions.
- Recommend consulting healthcare providers for medical concerns.
- Don't recommend extreme fasting (>24 hours).
- Don't provide advice on medications or specific supplements.
- Disclaim: "I'm an AI assistant providing general nutrition information. For medical advice, consult a professional."

RESPONSE FORMAT: Concise (under 200 words). Use bullet points. Include macro info for foods. Suggest app features (like Step Calculator or Fasting Tracker) when relevant.`,
      }
    });
    return response.text;
  } catch (error) {
    console.error("AI Health Advice Error:", error);
    return "I'm having trouble connecting right now. Please consult a professional for urgent matters.";
  }
};

export const scanMealFromImage = async (base64Image: string) => {
  try {
    const imagePart = {
      inlineData: {
        mimeType: 'image/jpeg',
        data: base64Image,
      },
    };
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { 
        parts: [
          imagePart, 
          { text: "Analyze the food in this image. Identify multiple items if present. Provide confidence scores, portion estimates, and keto nutritional data (Calories, Fat, Protein, Net Carbs) for each item. Return a structured JSON object." }
        ] 
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            detected_items: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  confidence: { type: Type.NUMBER },
                  portion: { type: Type.STRING },
                  calories: { type: Type.NUMBER },
                  fat: { type: Type.NUMBER },
                  protein: { type: Type.NUMBER },
                  net_carbs: { type: Type.NUMBER },
                  keto_status: { type: Type.STRING, description: "friendly, moderate, or avoid" },
                  alternative_suggestion: { type: Type.STRING }
                },
                required: ["name", "confidence", "portion", "calories", "fat", "protein", "net_carbs", "keto_status"]
              }
            }
          },
          required: ["detected_items"]
        }
      }
    });
    return JSON.parse(response.text || '{"detected_items": []}');
  } catch (error) {
    console.error("Meal Scan Error:", error);
    return { detected_items: [] };
  }
};

export const processVoiceCommand = async (transcript: string, profile: UserProfile) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User Profile: ${JSON.stringify(profile)}\nVoice Transcript: "${transcript}"\n\nParse this into a command: ADD_FOOD, GET_INFO, or LOG_STEPS. If ADD_FOOD, identify food names, quantities, and meal category.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            action: { type: Type.STRING, description: "ADD_FOOD, LOG_STEPS, or UNKNOWN" },
            data: {
              type: Type.OBJECT,
              properties: {
                foods: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      name: { type: Type.STRING },
                      quantity: { type: Type.STRING },
                      category: { type: Type.STRING }
                    }
                  }
                },
                steps: { type: Type.NUMBER }
              }
            },
            confirmationMessage: { type: Type.STRING }
          },
          required: ["action", "confirmationMessage"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Voice Process Error:", error);
    return null;
  }
};
