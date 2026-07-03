import os
import requests
import json

# OpenRouter API key - replace with your actual key
OPENROUTER_API_KEY = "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"

# OpenRouter API endpoint
OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions"

# Define the models to use
MODEL_1 = "deepseek/deepseek-r1-0528-qwen3-8b:free"  # First prompt creator
MODEL_2 = "qwen/qwen3-14b:free"  # Second prompt creator
MODEL_3 = "microsoft/phi-4-reasoning-plus:free"  # Final prompt synthesizer

def call_openrouter_api(model, prompt, system_message=""):
    """Call the OpenRouter API with the specified model and prompt."""
    headers = {
        "Authorization": f"Bearer {OPENROUTER_API_KEY}",
        "Content-Type": "application/json"
    }
    
    messages = []
    if system_message:
        messages.append({"role": "system", "content": system_message})
    messages.append({"role": "user", "content": prompt})
    
    data = {
        "model": model,
        "messages": messages
    }
    
    try:
        response = requests.post(OPENROUTER_API_URL, headers=headers, json=data)
        response.raise_for_status()
        result = response.json()
        return result["choices"][0]["message"]["content"]
    except Exception as e:
        print(f"Error calling OpenRouter API: {e}")
        return f"Error: {e}"

def get_user_requirements():
    """Get requirements from the user."""
    print("\n=== System Prompt Generator ===\n")
    print("Please describe what kind of system prompt you need.")
    print("Include details about:")
    print("- The purpose of the AI assistant")
    print("- The persona it should adopt")
    print("- Any specific instructions or constraints")
    print("- The target audience or use case\n")
    
    return input("Your requirements: ")

def main():
    # Get user requirements
    user_requirements = get_user_requirements()
    
    print("\n[1/3] Generating first system prompt...")
    
    # First model creates a system prompt
    system_message_1 = "You are an expert system prompt engineer. Create a high-quality system prompt based on the user's requirements. Only output the system prompt text, no explanations or greetings. The prompt should be well-structured and follow best practices."
    prompt_1 = call_openrouter_api(
        MODEL_1, 
        f"Create a system prompt based on these requirements: {user_requirements}",
        system_message_1
    )
    
    print("\n[2/3] Generating second system prompt...")
    
    # Second model creates another system prompt
    system_message_2 = "You are an expert system prompt engineer with a focus on clarity and precision. Create a high-quality system prompt based on the user's requirements. Only output the system prompt text, no explanations or greetings. Make sure the prompt is clear, specific, and actionable."
    prompt_2 = call_openrouter_api(
        MODEL_2, 
        f"Create a system prompt based on these requirements: {user_requirements}",
        system_message_2
    )
    
    print("\n[3/3] Synthesizing final system prompt...")
    
    # Third model combines the two prompts
    system_message_3 = "You are a prompt synthesis expert. Your task is to analyze two system prompts created for the same purpose and combine them into a single, optimized system prompt. Only output the final system prompt text, no explanations or greetings. Make sure the final prompt incorporates the strengths of both input prompts."
    final_prompt = call_openrouter_api(
        MODEL_3, 
        f"Combine these two system prompts into a single, optimized system prompt:\n\nPROMPT 1:\n{prompt_1}\n\nPROMPT 2:\n{prompt_2}",
        system_message_3
    )
    
    print("\n=== Your Perfect System Prompt ===\n")
    print(final_prompt)
    
    # Save the prompt to a file for reference
    with open("final_system_prompt.txt", "w", encoding="utf-8") as f:
        f.write(final_prompt)
    print("\nThe complete system prompt has also been saved to 'final_system_prompt.txt'")

if __name__ == "__main__":
    main()
