const deepseekApiKey = "sk-c77fc7a9153e46079ba1d297575bccdf";

export async function chat(userInput) {
  try {
    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${deepseekApiKey}`
      },
      body: JSON.stringify({
        model: "deepseek-reasoner", // DeepSeek-R1 model
        max_tokens: 8192,
        stream: true,
        messages: [
          {
            "role": "system",
            "content": `You are a helpful assistant and expert in svg. analyze the svg and animte those elements, based on the object what they looks like, some times the id name should be mistaken so just identify is there is any printer looks like object or element and there is paper also top of the printer just animate the paper comes top of the printer and gets inside the printer and printing and comes dowwn the another port of the printer. all the paer and printer lements inside the svg just animate those.  use animate tag.`
          },
          {
            "role": "user",
            "content": userInput
          }
        ]
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("API Error:", response.status, errorText);
      throw new Error(`API request failed: ${response.status} ${errorText}`);
    }

    // const responseText = await response.text(); // Get raw response
    // console.log("Raw API Response:", responseText); // Log it

    // const data = JSON.parse(responseText); 
    // return data.choices[0].message.content;

    const reader = response.body.getReader();
    let fullResponse = "";
  
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
  
      // Convert chunk to string and split by new lines (DeepSeek uses 'data:' format)
      const chunk = new TextDecoder().decode(value);
      const lines = chunk.split("\n");
  
      for (const line of lines) {
        if (line.trim() === "data: [DONE]") {
          continue; // Ignore the final [DONE] signal
        }
      
        if (line.startsWith("data: ")) {
          try {
            // Parse each JSON chunk
            const jsonChunk = JSON.parse(line.replace("data: ", ""));
            if (jsonChunk.choices && jsonChunk.choices[0].delta.content) {
              fullResponse += jsonChunk.choices[0].delta.content;
            }
          } catch (err) {
            console.error("Error parsing JSON chunk:", err, line);
          }
        }
      }
    }
    console.log("Full API Response:", fullResponse);
    return fullResponse; // Returns the fully combined response
  } catch (error) {
    console.error("Error:", error);
    return null;
  }
}
