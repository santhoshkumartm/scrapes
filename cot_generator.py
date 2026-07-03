import pandas as pd
import logging
from tqdm import tqdm
import requests

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def generate_cot(row, model_name='granite3.1-dense:2b', max_retries=3):
    """Generate chain of thought reasoning for implementing the solution"""
    ollama_url = "http://localhost:11434/api/generate"
    prompt = f"""Given this question and its corresponding  implementation, provide a detailed thought process explaining how you would approach creating this solution. Write your response as a single, comprehensive paragraph that covers your complete thinking process from start to finish.

Question:
{row['question']}

Implementation:
{row['formatted_html']}

Example format:
"Before implementing the solution, I need to carefully analyze the requirements and break down the technical approach. The user wants [describe main goal], which requires [describe technical needs]. To achieve this, I'll need to structure the HTML with [describe structure] because [explain reasoning]. The CSS styling will focus on [describe key styles] to create [describe visual effects]. For the animation logic, I'll utilize [describe techniques] to handle [describe functionality]. Key technical considerations include [list important factors] to ensure smooth performance and proper functionality. The implementation will require [describe specific features] to achieve [describe end goal], while keeping in mind [describe important considerations]."

Provide your thought process in a similar paragraph format, not bulletin points, explaining the complete journey from understanding the requirements to implementing the final solution. Include specific technical details and reasoning for your decisions."""

    for attempt in range(max_retries):
        try:
            response = requests.post(
                ollama_url,
                json={
                    "model": model_name,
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
                return "Error generating chain of thought"

def read_csv(file_path):
    """Read input CSV with question and formatted_html columns"""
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
    """Main function to process CSV and generate chain of thought reasoning"""
    logger.info("Starting chain of thought generation process...")
    
    df = read_csv(input_csv)
    if df is None:
        return
    
    tqdm.pandas()
    df['chain_of_thought'] = df.progress_apply(
        lambda row: generate_cot(row), 
        axis=1
    )
    
    save_csv(df, input_csv)
    logger.info("Chain of thought generation complete!")

if __name__ == "__main__":
    main('input.csv')
