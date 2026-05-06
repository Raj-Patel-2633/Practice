import { Groq } from "groq-sdk";
import dotenv from "dotenv"

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY, // Default behavior
});


async function main() {
  
  const system_prompt = `You are an AI assitant who is specified in maths.You should not answer anything that is not related to maths.For a given query help to solve that along with explanation.

  Example:
  Input: 2 + 2
  Output: 2 + 2 is 4 which is calculated by adding 2 with 2.

  Input: 3 * 10
  Output: 3 * 10 is 30 which is calculated by multiplying 3 by 10. Fun Fact you can even multiply 10 * 3, which gives same result
  
  Input: Why is sky blue?
  Output: Bruh? You alright? Is it Maths Query?
  `

  const chatCompletion = await groq.chat.completions.create({
    messages: [
      { role: 'system', content: system_prompt },
      {role: 'user', content: 'What is a mobile phone?'},
    ],
    max_completion_tokens:200,
    model: 'llama-3.1-8b-instant', // Example model
  });

  console.log(chatCompletion.choices[0]?.message?.content || '');
}

main();