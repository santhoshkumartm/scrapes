import pandas as pd
import logging
from tqdm import tqdm
import requests

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def generate_question(row, model_name='mistral', max_retries=3):
    """Generate focused questions for the formatted HTML code"""
    ollama_url = "http://localhost:11434/api/generate"
    prompt = f"""Look at this HTML code and generate a question as if you are a beginner developer asking how to create something similar. 

The question should:
1. Be written in a conversational tone (like "Can you help me create...")
2. Describe the desired visual effect or functionality
3. Mention specific requirements (like rotation direction, timing, or animation effects)
4. Ask about implementation details (like which technologies to use)

Example questions:
- "Can you help me create a 3D cube rotation animation using HTML and CSS where the cube only rotates horizontally?"
- "I want to make a 3D cube that rotates vertically and pauses for 4 seconds whenever a face reaches the front. How can I achieve this with HTML, CSS and JavaScript?"

Here's the code to base your question on:
{row['formatted_html']}

Generate a single question in a similar style to the examples. Make it natural and conversational."""

    for attempt in range(max_retries):
        try:
            response = requests.post(
                ollama_url,
                json={
                    "model": "granite3.1-dense:2b",
                    "prompt": prompt,
                    "stream": False
                }
            )
            response.raise_for_status()
            return response.json()['response'].strip()
        except requests.exceptions.RequestException as e:
            logger.error(f"Attempt {attempt + 1} failed: {str(e)}")
            if attempt == max_retries - 1:
                logger.error("Max retries reached. Returning error message.")
                return "Error generating question"

def read_csv(file_path):
    """Read input CSV with formatted_html column"""
    try:
        return pd.read_csv(file_path)
    except Exception as e:
        logger.error(f"Error reading CSV: {str(e)}")
        return None

def save_csv(df, file_path):
    """Save DataFrame to CSV"""
    try:
        df.to_csv(file_path, index=False)
        logger.info(f"Successfully saved to {file_path}")
    except Exception as e:
        logger.error(f"Error saving CSV: {str(e)}")

def main(input_csv):
    """Main function to process CSV and generate questions"""
    logger.info("Starting question generation process...")
    
    df = read_csv(input_csv)
    if df is None:
        return
    
    tqdm.pandas()
    df['generated_questions'] = df.progress_apply(
        lambda row: generate_question(row), 
        axis=1
    )
    
    save_csv(df, input_csv)
    logger.info("Question generation complete!")

if __name__ == "__main__":
    main('input.csv')
