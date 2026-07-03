// JavaScript version of the OpenRouter API call

// API key for OpenRouter
const apiKey = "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";

// Single user input variable containing all requirements
const userInput = "I need a 3D animation for my photography portfolio website . I want elegant, professional transitions with a artistic feel using images. Please use smooth 3D rotation effects. i want feel the happy emotion when i see the animation, i want animation that should be using images, if that 3d it should be more creative and feels good.";

// Function to make the API call
async function generateAnimation(userInput) {
  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
        "HTTP-Referer": "https://openrouter.ai", // Optional. Site URL for rankings on openrouter.ai
        "X-Title": "OpenRouter" // Optional. Site title for rankings on openrouter.ai
      },
      body: JSON.stringify({
        model: "qwen/qwq-32b:free",
        // model: "google/gemini-2.0-pro-exp-02-05:free",
        //model:"deepseek/deepseek-r1:free",
        messages: [
          {
            "role": "system",
            "content": `You are a helpful assistant specialized in creating web-based 3D visualizations and animations. 

Based on the user's request, provide 5 DIFFERENT VARIATIONS of code solutions. Each variation MUST be visually appealing and aesthetically pleasing.

DO NOT include explanations. Focus ONLY on providing working, visually impressive code.

For each variation, follow this format:

VARIATION 1:
html:"<div class=\"divContainerId\">
  <!-- Your HTML code here -->
</div>"

css: ".divContainerId {
  /* Your CSS code here */
}"

js: "// Your JavaScript code here, or 'none' if no JS is needed"

VARIATION 2:
html:"<div class=\"divContainerId\">
  <!-- Different HTML approach -->
</div>"

css: ".divContainerId {
  /* Different CSS approach */
}"

js: "// Different JS approach, or 'none' if no JS is needed"

... and so on for all 5 variations.

Make sure all HTML content is wrapped in a div with class 'divContainerId'. All CSS should target elements within this container. Each variation should use a different visual style or animation technique that matches the requested emotional feel and animation type. Stay focused on the user's request without adding any extra commentary.`
          },
          {
            "role": "user",
            "content": userInput
          }
        ]
      })
    });

    const data = await response.json();
    console.log(data.choices[0].message.content);
    return data.choices[0].message.content;
  } catch (error) {
    console.error("Error:", error);
    return null;
  }
}

generateAnimation(userInput);
