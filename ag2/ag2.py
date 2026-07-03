import os
from autogen import LLMConfig, ConversableAgent

# Replace with your actual OpenRouter API key
OPENROUTER_API_KEY = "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"

config_list_openrouter = [
    {
        "model": "deepseek/deepseek-r1-0528-qwen3-8b:free",  # Model for prompt creation
        "base_url": "https://openrouter.ai/api/v1",
        "api_key": OPENROUTER_API_KEY,
    },
    {
        "model": "qwen/qwen3-14b:free",  # Model for prompt review
        "base_url": "https://openrouter.ai/api/v1",
        "api_key": OPENROUTER_API_KEY,
    },
    {
        "model": "microsoft/phi-4-reasoning-plus:free",  # Model for final verification
        "base_url": "https://openrouter.ai/api/v1",
        "api_key": OPENROUTER_API_KEY,
    }
]

llm_config_openrouter = LLMConfig(config_list=config_list_openrouter)

# Define the three agents
with llm_config_openrouter:
    prompt_creator = ConversableAgent(
        name="PromptCreator",
        system_message="""You are an expert system prompt engineer. Your task is to create high-quality system prompts based on user requirements.
        
When given user requirements, create a well-structured system prompt that includes:
1. A clear persona for the AI
2. Detailed instructions on behavior and tasks
3. Constraints and guidelines
4. Output format specifications if needed
5. Examples if helpful

Your prompt should follow best practices for prompt engineering and be optimized for the specific use case described by the user.""",
        llm_config={"config_list": [config_list_openrouter[0]]},
        human_input_mode="NEVER",
    )

    prompt_reviewer = ConversableAgent(
        name="PromptReviewer",
        system_message="""You are an expert prompt reviewer. Your task is to analyze system prompts and provide constructive feedback.
        
When reviewing a prompt, focus on:
1. Areas that need improvement
2. Missing elements or sections
3. Clarity and specificity issues
4. Potential misalignments with user requirements
5. Suggestions for optimization

Provide specific recommendations for how the prompt could be improved. Be constructive and detailed in your feedback.""",
        llm_config={"config_list": [config_list_openrouter[1]]},
        human_input_mode="NEVER",
    )

    prompt_finalizer = ConversableAgent(
        name="PromptFinalizer",
        system_message="""You are a prompt quality assurance expert. Your task is to review both the original prompt and the reviewer's feedback.
        
Provide your opinion on:
1. The quality of the original prompt
2. The validity of the reviewer's feedback
3. Any additional considerations that were missed
4. A final assessment of what changes should be made

Your goal is to ensure the prompt will be effective and aligned with the user's requirements.""",
        llm_config={"config_list": [config_list_openrouter[2]]},
        human_input_mode="NEVER",
    )

def get_user_requirements():
    print("\n=== System Prompt Generator ===\n")
    print("Please describe what kind of system prompt you need.")
    print("Include details about:")
    print("- The purpose of the AI assistant")
    print("- The persona it should adopt")
    print("- Any specific instructions or constraints")
    print("- The target audience or use case\n")
    
    return input("Your requirements: ")

# Get user requirements
user_requirements = get_user_requirements()

# First stage: Create initial prompt
print("\n[1/3] Creating initial system prompt...")
initial_prompt_chat = prompt_creator.initiate_chat(
    prompt_reviewer,
    message=f"Create a system prompt based on these requirements: {user_requirements}",
    max_turns=1,
    summary_method="last_msg",
)

# Second stage: Review and suggest improvements
print("\n[2/3] Reviewing the prompt and suggesting improvements...")
review_chat = prompt_reviewer.initiate_chat(
    prompt_finalizer,
    message=initial_prompt_chat.summary,
    max_turns=1,
    summary_method="last_msg",
)

# Third stage: Final verification and opinion
print("\n[3/3] Final verification and assessment...")
final_verification = prompt_finalizer.initiate_chat(
    prompt_creator,
    message=review_chat.summary,
    max_turns=1,
    summary_method="last_msg",
)

# Final stage: Create the perfect prompt
print("\n=== Final System Prompt ===\n")
final_prompt = prompt_creator.initiate_chat(
    None,  # No recipient needed for the final message
    message=final_verification.summary,
    max_turns=1,
    summary_method="last_msg",
)

print("\n=== Your Perfect System Prompt ===\n")
print(final_prompt.summary)


