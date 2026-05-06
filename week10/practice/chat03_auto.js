import { Groq } from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function main(user_input) {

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
  Output:{step:"think",content:"To perform the addition I must go from left to right and all the operands"},
  Output:{step:"output",content:"4"}
  Output:{step:"validate",content:"seems like 4 is correct ans for 2+2"}
  Output:{step:"result",content:"2+2=4 and that is calculated by adding all numbers"}
 
  `

  const my_messages = [
    { role: "system", content: system_prompt },
    { role: "user", content: user_input },
  ];

  let safetyCounter = 0;

  while (true) {
    if (safetyCounter > 10) {
      console.log("Stopped: too many iterations");
      break;
    }

    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      max_completion_tokens: 100,
      messages: my_messages,
    });

    const raw = response.choices[0]?.message?.content || "";
    const match = raw.match(/\{[\s\S]*?\}/);

    if (!match) {
      console.log("No JSON found:");
      console.log(raw);
      break;
    }

    let parsed_response;
    try {
      parsed_response = JSON.parse(match[0]);
    } catch (err) {
      console.log("Invalid JSON, stopping...");
      console.log(raw);
      break;
    }

    console.log(`[${parsed_response.step}]`, parsed_response.content);

    my_messages.push({
      role: "assistant",
      content: JSON.stringify(parsed_response),
    });

    if (parsed_response.step === "result") {
      console.log("\nFinal Answer:", parsed_response.content);
      break;
    }

    my_messages.push({ role: "user", content: "next" });

    safetyCounter++;
  }
}

main("What is Greater? 9.8 or 9.11?");