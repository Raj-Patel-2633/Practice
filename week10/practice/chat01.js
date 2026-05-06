import { Groq } from "groq-sdk";
import dotenv from "dotenv"

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY, // Default behavior
});

async function main() {
  const chatCompletion = await groq.chat.completions.create({
    messages: [{ role: 'user', content: 'Why is the sky blue' }],
    max_completion_tokens:20,
    model: 'llama-3.1-8b-instant', // Example model
  });
  console.log(chatCompletion.choices[0]?.message?.content || '');
}

main();