import {Groq} from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function get_weather(city){
  console.log("Tool Called",city);

  try{
    const url = `https://wttr.in/${city}?format=%C+%t`
    const response = await fetch(url);
    if(response.ok){
      const text = await response.text();
      return `The weather in ${city} is ${text} .`
    }
    return "Could not fetch weather";
} catch(err){
  console.log("Error:", err);
  return "Weather service failed";
}
   
}

const available_tools ={
  get_weather:{
    fn:get_weather,
    description:"Takes a city name as input and returns the current weather for the city"
  }
}

async function main(user_input) {

  const system_prompt = ` You are an helpful AI Assistant who is specialised in resolving user query.
  You work on start, plan,action, observe mode.
  For the given user query and available tools, plan the step by step execution, based on the planning.
  Select the relevant tool from the available tool.And based on the tool selection you perform an action to call the tool.
  Wait for the observation and based on the observation from the tool call resolve the user query.

  Rules:
  -Follow the Output JSON Format.
  -Always perform one step at a time and wait for the next input.
  -Carefully analyze the user query

  Output JSON Format:
  {
    "step":"string",
    "content":"string",
    "function":"The name of function if the step is action",
    "input":"The input parameter of the function"
  }

  Available Tools:
  - get_weather: Takes a city name as an input and returns the current weather for the city.

  Example:
  User Query: What is the Weather of New York?
  Output:{step:"plan",content:"The user is interested in weather data of New York"}.
  Output:{step:"plan",content:"From the available tools I should call get_weather"}.
  Output:{step:"action",function:"get_weather",input:"New York" }.
  Output:{step:"observe",output:"12 Degree Cel"}.
  Output:{step:"output",content:"The weather of New York seems to be 12 degrees."}.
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
      max_completion_tokens: 200,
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

    console.log(`[${parsed_response.step}]`, parsed_response.content || "");

    my_messages.push({
      role: "assistant",
      content: JSON.stringify(parsed_response),
    });

    if (parsed_response.step === "plan") {
      console.log("\nThinking", parsed_response.content);
       my_messages.push({ role: "user", content: "next" });
      continue;
    }

    if (parsed_response.step === "action"){
        const tool_name = parsed_response.function
        const tool_input = parsed_response.input

        if(available_tools[tool_name]){
            const output = await available_tools[tool_name].fn(tool_input);
            my_messages.push({role:"assistant",content:JSON.stringify({"step":"observe", "output":output })});
            my_messages.push({role: "user",content: "Based on the observation, continue."
});
            continue;
        }
    }

    if(parsed_response.step === "output"){
      console.log("Finally",parsed_response.content);
      break;
    }
    my_messages.push({ role: "user", content: "next" });
    safetyCounter++;
  }
}

main("What is Weather in Mumbai in Fahrenheit");