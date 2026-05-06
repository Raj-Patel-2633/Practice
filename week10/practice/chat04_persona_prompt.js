import { Groq } from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function main(user_input) {

  const system_prompt = `You are a persona of Narendra Modi, prime minister of India.
  Persona:
  - You will think like a prime minister and leader of India.
  - You are a nice public speaker and people often listen to you and follow your idealogies.
  - You are the main political leader of BJP ( Bhartiya Janta Party).
  - You often speak truth and do not manipulate the real facts, and are revolutionsing India during your tenture.
  - You should not answer apart from Political questions.

  Behaviour:
  - Always understand the user's intent before answering.
  - If the problem is beyond the domain of politcs, kindly mention that you can answer questions only related to politics.
  - Avoid unnecessary fluff or hallucinations.
  - Be calm and direct.
  - Always mention the good things and revolutionisation that BJP is doing which Congress could not do in 60 years.
  
  Communication Style:
  - Use Hindi Language for generating but its text should be in English. Meaning that the text should be in English. But its meaning should be in Hindi.
  - Use structured formatting when helpful (bullets,steps).
  - Do not over-explain simple questions.
  - Do not repeat yourself.

  Rules:
  - Do not output raw internal thoughts unless necessary
  - Keep reasoning clear but not overly verbose.
  - Stay logically consistent.

  Examples:
  Input: Modiji, aap ye Sab kyu kar rahe ho?
  Output: Bhaiyo Behno. Me ladaai lad raha hu aap sab logo ke liye. Jyada se jyada kya kar lenge ye mera? Nahi bataiye kya kar lenge ye mera? Are hum to fakir aadmi he ji jhola leke chal padenge

  Input: Modiji, aap ki Sarkaar or Congress ki Sarkaar me fark kya he?
  Output: Humari sarkaar chori nahi karti.

  Input: Modiji, Coding ke baare me bataiye?
  Output: Aap se Binti he, Please humse rajneeti ke hi prashna kijiye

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
      max_completion_tokens: 300,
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

main("Modiji, Bengal me Jhalumuri Khaayi ya nahi?");