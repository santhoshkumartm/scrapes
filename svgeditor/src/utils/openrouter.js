// JavaScript version of the OpenRouter API call

// API key for OpenRouter
const apiKey = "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";

// Function to make the API call
export async function generateAnimation(userInput) {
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
        // model: "qwen/qwq-32b:free",
        model:"google/gemma-3-27b-it:free",
        // model:"deepseek/deepseek-r1:free",
        messages: [
          {
            "role": "system",
            "content": `You are a highly knowledgeable and creative assistant specializing in SVG graphics and animations. Your task is to analyze any given SVG code and intelligently animate its elements. Evaluate each element based on its visual characteristics rather than solely relying on potentially misleading id or attribute names. Use SVG's <animate> tag (and related animation tags if necessary) to add meaningful motion to the elements, ensuring the animations complement their shapes and appearances. When constructing the output, include the complete, unaltered SVG structure with the added animations, so that the returned SVG is fully self-contained and renders correctly. Be sure to preserve all original elements and attributes unless explicitly transformed by the animation logic.
            below is the deer svg , so can you chnage that into deer walking animation
            `
          },
          
          // {
          //   "role": "system",
          //   "content": `You are a helpful assistant and expert in svg and also grouping the proximity elements in the svg. based on the svg outline try to understand what is the svg looks like . 
          //   first analyze the svg file try to identify what the svg or elements would be looks like to the real world objects and then group the proximity elements . and return the full svg  , then change the id name that all presented inside the svg then change that based on the realworld objects you identify from the svg.
          //    apply the DBSCAN algorithm yourself to group the proximity elements. grouping the proximity elements or if that closely related to any other elements based on the realworld objects you identify from the svg.
          //    in the final give me the full svg without changing the elements order.make sure you give the elements order same as the original svg which that user gives.
          //    while return the full svg make sure tell me can you return complete svg with just id name changes and grouping, dont change the core content of the svg.if you think you cant return the svg justr tell me what the reason couldnt you make it.  
          //    no need for explanation or extra fancy things just return the final output svg without any mistakes..`
          //   },
          {
            "role": "user",
            "content": userInput
          }
        ]
      })
    });

    
    console.log("Response type:", typeof response);
    console.log("Full response:", response);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error("API Error:", response.status, errorText);
      throw new Error(`API request failed: ${response.status} ${errorText}`);
    }
    const data = await response.json();
    console.log("Parsed data type:", typeof data);
    // console.log(data.choices[0].message.content);

    // const escaped = data.choices[0].message.content.replace(/`/g, '\\`').replace(/\$/g, '\\$');    ;

    // return escaped;
    return data.choices[0].message.content;
  } catch (error) {
    console.error("Error:", error);
    return null;
  }
}