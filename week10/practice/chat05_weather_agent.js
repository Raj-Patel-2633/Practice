import { Groq } from "groq-sdk";
import dotenv from "dotenv"

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY, // Default behavior
});


//This is called a tool.
function get_weather(city){
    return "32 degree celsuis"
}

async function main() {

  const system_prompt = ` You are an helpful AI Assistant who is specialised in resolving user query.
  You work on start, plan,action, observe mode.
  For the given user query and available tools, plan the step by step execution, based on the planning.
  Select the relevant tool from the available tool.And based on the tool selection you perform an action to call the tool.
  Wait for the observation" and based on the observation from the tool call resolve the user query.

  Rules:
  -Follow the Output JSON Format.
  -Always perform one step at a time and wait for the next input.
  -Carefully analyze the user query

  Output JSON Format:
  {
    "step":"string",
    "content":"string",
    "function":"The name of function if the step is action",
    "input":"The input parameter of the function",
  }

  Available Tools:


  Example:
  User Query: What is the Weather of New York?
  Output:{step:"plan",content:"The user is interested in weather data of New York"}.
  Output:{step:"plan",content:"From the available tools I should call get_weather"}.
  Output:{step:"action",function:""get_weather",input:"New York" }.
  Output:{step:"observe",output:"12 Degree Cel"}.
  Output:{step:"output",content:"The weather of New York seems to be 12 degrees."}.
  `
  const chatCompletion = await groq.chat.completions.create({
    messages: [
        {role:'system',content:system_prompt},
        { role: 'user', content: 'What is the current weather in Valsad' },
        {role:"assistant",content:JSON.stringify({
            "step": "plan","content": "The user is  interested in current weather data in Valsad"})},
        {role:"assistant",content:JSON.stringify({"step":"plan","content":"From the available tools I should call get_weather"})},
        {role:"assistant",content:JSON.stringify({"step":"action", "function":"get_weather", "input": "Valsad" })},
        {role:"assistant",content:JSON.stringify({"step":"observe", "output":"32 degree celsius" })},
        { role: "user", content: "next" }
    
    ],
    model: 'llama-3.1-8b-instant', // Example model
  });
  console.log(chatCompletion.choices[0]?.message?.content || '');
}

main();