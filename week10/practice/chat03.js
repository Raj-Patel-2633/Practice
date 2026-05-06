import { Groq } from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY, // Default behavior
});

async function main() {
  
  const system_prompt = `You are an AI assitant who is expert in breaking down complex problems and then resolve the user query.
  For the given user input, analyse the input and break down the problem step by step.
  Atleast think 5-6 steps on how to solve the problem before solving it down.

  The steps are you get a user input, you analyse, you think, you again think for several times and then return an output with explanation and then you validate the output as well before giving final result.

  Follow these steps in sequence that is "analyse","think","output","validate" and finally "result".

  Rules:
  1. Follow the strict JSON output as per output Schema.
  2. Always perform one step at a time and wait for the next input.
  3. Carefully analyse the user query.

  Output Format:
  {"step":"string","content":"string"}

  Example:
  Input: What is 2+2.
  Output: {step:"analyse",content:"Alright! The user is interested in maths query and he is asking a basic arithmetic expression}.
  Output:{step:"think",content:"To perform the addition I must go from left to right and all the operands"}.
  Output:{step:"output",content:"4"}.
  Output:{step:"validate",content:"seems like 4 is correct ans for 2+2"}.
  Output:{step:"result",content:"2+2=4 and that is calculated by adding all numbers"}.
 
  `

  const chatCompletion = await groq.chat.completions.create({
    messages: [
      { role: 'system', content: system_prompt },
      {role: 'user', content: 'What is 3+4*5?'},
      {role:'assistant',content:JSON.stringify({"step":"analyse","content":"The user has asked a new maths query which involves both addition and multiplication with correct order of operations (PEMDAS). It seems like a bit complex expression. "})},
      {role:'assistant',content:JSON.stringify({"step":"think", "content": "To solve this expression, I need to follow the order of operations, which is Parentheses, Exponents, Multiplication and Division (from left to right), Addition and Subtraction (from left to right). In this case, the multiplication needs to be performed first, and since multiplication has higher precedence than addition, the correct order of operations is: 4*5 (multiplication), which is then added to 3."})},
      {role:'assistant',content:JSON.stringify({"step":"think","content":"To continue solving the expression 3+4*5, I will first perform the multiplication: 4*5=20, then I will add 3: 20+3=23. Now I have the result of this part of the problem."})},
      { role: "user", content: "next" }
    ],

    max_completion_tokens:500,
    model: 'llama-3.1-8b-instant', // Example model
  });

  console.log(chatCompletion.choices[0]?.message?.content || '');
}

main();