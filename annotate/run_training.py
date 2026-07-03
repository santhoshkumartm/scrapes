"""
Simple script to run YOLO training after annotations are saved.
This script is meant to be called directly after exporting annotations.
"""

import os
import sys
import subprocess
from ultralytics import YOLO

def run_training(image_path, model_path='public/models/best.pt', epochs=5):
    """
    Run YOLO training on the exported annotations.
    
    Args:
        image_path: Path to the exported image
        model_path: Path to the YOLO model weights
        epochs: Number of training epochs
    """
    print(f"Starting YOLO training for {image_path}")
    
    # Load the model to get its path
    model = YOLO(model_path)
    
    # Use the data.yaml file
    data_yaml = os.path.abspath("src/data/data.yaml")
    model_path = os.path.abspath(model.ckpt_path)  # Get absolute path to model weights
    
    # Prepare the YOLO CLI command
    cmd = [
        "yolo",
        "task=detect", 
        f"batch=8",  # Smaller batch size to avoid memory issues
        "mode=train", 
        f"model={model_path}", 
        f"data={data_yaml}", 
        f"epochs={epochs}", 
        "imgsz=800", 
        "plots=True",
    ]
    
    print("\nRunning YOLO training with command:")
    print(" ".join(cmd))
    print("\nThis may take some time. Please be patient...\n")
    
    # Run the command
    subprocess.run(cmd)

if __name__ == "__main__":
    # If called directly, use the command line arguments
    if len(sys.argv) > 1:
        image_path = sys.argv[1]
        model_path = sys.argv[2] if len(sys.argv) > 2 else 'public/models/best.pt'
        epochs = int(sys.argv[3]) if len(sys.argv) > 3 else 5
        run_training(image_path, model_path, epochs)
    else:
        print("Usage: python run_training.py <image_path> [model_path] [epochs]")
