// Please install OpenAI SDK first: `npm install openai`

// import OpenAI from "openai";
const OpenAI = require('openai');

const openai = new OpenAI({
        baseURL: 'https://api.deepseek.com',
        apiKey: 'sk-c77fc7a9153e46079ba1d297575bccdf'
});

async function main() {
  const completion = await openai.chat.completions.create({
    messages: [{ role: "system", content: "You are a helpful assistant." }],
    model: "deepseek-chat",
  });

  console.log(completion.choices[0].message.content);
}

main();