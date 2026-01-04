
import { GoogleGenAI, Type } from "@google/genai";
import { BusinessData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getBusinessInsights = async (data: BusinessData) => {
  const prompt = `
    Analyze the following business data for "Hop In Express":
    Sales: ${JSON.stringify(data.sales)}
    Expenses: ${JSON.stringify(data.expenses)}
    Purchases: ${JSON.stringify(data.purchases)}
    Salaries: ${JSON.stringify(data.salaries)}
    Inventory: ${JSON.stringify(data.inventory)}

    Please provide a concise summary including:
    1. Total Profit/Loss estimate for the current period.
    2. Top performing sales categories.
    3. Major expense warnings.
    4. Inventory restock recommendations (items below minStock).
    5. A short strategic advice for the shop owner.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.8,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return "Could not generate insights at this moment. Please check your data and try again.";
  }
};
