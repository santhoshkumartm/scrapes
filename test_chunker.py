import os
import csv
from html_chunker import HTMLChunker

def extract_html_from_csv(csv_file):
    """Extract the first HTML code from the testdata.csv file"""
    with open(csv_file, 'r', encoding='utf-8') as file:
        reader = csv.reader(file)
        next(reader)  # Skip header
        first_row = next(reader)
        return first_row[0]  # The HTML is in the first column

def main():
    # Path to your testdata.csv
    testdata_path = 'testdata.csv'
    
    # Output CSV file
    output_csv = 'chunked_output.csv'
    
    # Extract HTML from testdata.csv
    html_content = extract_html_from_csv(testdata_path)
    
    # Process HTML
    chunker = HTMLChunker(html_content, output_csv)
    success = chunker.process()
    
    if success:
        print(f"HTML chunking completed successfully. Results saved to {output_csv}")
        
        # Display a sample of the output
        with open(output_csv, 'r', encoding='utf-8') as file:
            reader = csv.reader(file)
            header = next(reader)
            print("\nSample of chunked output:")
            print(f"{header[0]:<20} | {header[1]:<15} | {header[2]:<5} | {header[3]}")
            print("-" * 90)
            
            # Show first 10 rows
            for i, row in enumerate(reader):
                if i >= 10:
                    break
                content = row[0]
                if len(content) > 20:
                    content = content[:17] + "..."
                print(f"{content:<20} | {row[1]:<15} | {row[2]:<5} | {row[3][:50]}")
            
            # Count chunks by level
            file.seek(0)
            next(reader)  # Skip header
            chunks_by_level = {}
            for row in reader:
                level = row[2]
                if level in chunks_by_level:
                    chunks_by_level[level] += 1
                else:
                    chunks_by_level[level] = 1
            
            print("\nChunks by level:")
            for level in sorted(chunks_by_level.keys()):
                print(f"Level {level}: {chunks_by_level[level]} chunks")
            
            print(f"\nTotal chunks: {sum(chunks_by_level.values())}")
    else:
        print("HTML chunking failed. Please check the input and try again.")

if __name__ == "__main__":
    main()
