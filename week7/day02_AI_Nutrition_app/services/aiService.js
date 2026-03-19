const axios = require("axios");

// Groq AI client
const aiClient = axios.create({
  baseURL: "https://api.groq.com/openai/v1",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
  },
});

/**
 * Generate a personalised meal plan using AI.
 */
const generateMealPlan = async (healthProfile, preferences = {}) => {
  const prompt = buildMealPlanPrompt(healthProfile, preferences);

  const response = await aiClient.post("/chat/completions", {
    model: "llama-3.1-8b-instant",
    messages: [
      {
        role: "system",
        content:
          "You are a certified nutritionist AI. Return meal plans strictly as JSON.",
      },
      { role: "user", content: prompt },
    ],
    temperature: 0.7,
  });

  const content = response.data.choices[0].message.content;

// Extract JSON safely
const firstBrace = content.indexOf("{");
const lastBrace = content.lastIndexOf("}");

if (firstBrace === -1 || lastBrace === -1) {
  throw new Error("AI response does not contain valid JSON");
}

const jsonString = content.substring(firstBrace, lastBrace + 1);

return JSON.parse(jsonString);
};

/**
 * Analyse nutrition logs using AI.
 */
const analyzeNutritionWithAI = async (logs, period = "week") => {
  const summary = logs.map((log) => ({
    date: log.date,
    calories: log.totalCalories,
    protein: log.totalProtein,
    carbs: log.totalCarbs,
    fat: log.totalFat,
  }));

  const response = await aiClient.post("/chat/completions", {
    model: "llama-3.1-8b-instant",
    messages: [
      {
        role: "system",
        content: "You are a nutrition analysis expert. Be concise and actionable.",
      },
      {
        role: "user",
        content: `Analyse this ${period} nutrition data and provide insights and recommendations:\n${JSON.stringify(
          summary,
          null,
          2
        )}`,
      },
    ],
    temperature: 0.5,
  });

  return response.data.choices[0].message.content;
};

const buildMealPlanPrompt = (healthProfile, preferences) => {
  const {
    age,
    gender,
    weightKg,
    heightCm,
    activityLevel,
    dietaryGoal,
    dietaryRestrictions = [],
    allergies = [],
  } = healthProfile;

  return `
Create a 7-day meal plan for a ${age}-year-old ${gender} weighing ${weightKg}kg, 
height ${heightCm}cm, activity level: ${activityLevel}, goal: ${dietaryGoal}.
Dietary restrictions: ${dietaryRestrictions.join(", ") || "none"}.
Allergies: ${allergies.join(", ") || "none"}.
Additional preferences: ${JSON.stringify(preferences)}.

Return ONLY a valid JSON object in this shape:
{
  "title": "...",
  "startDate": "YYYY-MM-DD",
  "endDate": "YYYY-MM-DD",
  "dailyCalorieTarget": 0,
  "meals": {
    "breakfast": [{ "name": "...", "calories": 0, "protein": 0, "carbs": 0, "fat": 0, "ingredients": [] }],
    "lunch":     [...],
    "dinner":    [...],
    "snacks":    [...]
  },
  "aiPromptUsed": "..."
}
`.trim();
};

module.exports = { generateMealPlan, analyzeNutritionWithAI };