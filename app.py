import pandas as pd

# Load the dataset again
new_file_path = "test.csv"
df_new = pd.read_csv(new_file_path, encoding="ISO-8859-1")

# Function to format the answer column
def format_answer(row):
    cot = row["cot"].strip()
    html = row["html"].strip()
    css = row["css"].strip()
    js = row["js"].strip()

    # Append "####" after cot
    answer = f"{cot} ####\n\nhtml:\n{html}\n\ncss:\n{css}"
    
    # Include js only if it's not "none"
    if js.lower() != "none":
        answer += f"\n\njs:\n{js}"

    return answer

# Apply formatting to create the answer column
df_new["answer"] = df_new.apply(format_answer, axis=1)

# Keep only the required columns: question and formatted answer
df_final_new = df_new[["question", "answer"]]

# Save the formatted dataset
formatted_new_file_path = "generate.csv"
df_final_new.to_csv(formatted_new_file_path, index=False, encoding="utf-8")

# Return the formatted file path
formatted_new_file_path
