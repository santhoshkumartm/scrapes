import pandas as pd
import logging
from tqdm import tqdm
import requests

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def generate_score(row, model_name='granite3.1-dense:2b', max_retries=3):
    """Generate a score for the code implementation"""
    ollama_url = "http://localhost:11434/api/generate"
    prompt = f"""Analyze this code implementation and provide a single score between 1-10. Consider:
- Code structure and organization
- CSS styling and visual effects
- Animation and interactivity
- Performance and optimization

Question:
{row['question']}

Implementation:
{row['formatted_html']}

Respond with ONLY a single number between 1-10, nothing else."""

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
            score = response.json()['response'].strip()
            # Ensure we get a valid number between 1-10
            try:
                score = float(score)
                if 1 <= score <= 10:
                    return score
                else:
                    return 5  # Default score if out of range
            except ValueError:
                return 5  # Default score if not a number
        except requests.exceptions.RequestException as e:
            logger.error(f"Attempt {attempt + 1} failed: {str(e)}")
            if attempt == max_retries - 1:
                logger.error("Max retries reached. Returning default score.")
                return 5

def read_csv(file_path):
    """Read input CSV with required columns"""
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
    """Main function to process CSV and generate scores"""
    logger.info("Starting code scoring process...")
    
    df = read_csv(input_csv)
    if df is None:
        return
    
    tqdm.pandas()
    # Generate scores
    df['code_score'] = df.progress_apply(
        lambda row: generate_score(row), 
        axis=1
    )
    
    save_csv(df, input_csv)
    logger.info("Code scoring complete!")

if __name__ == "__main__":
    main('output.csv')
