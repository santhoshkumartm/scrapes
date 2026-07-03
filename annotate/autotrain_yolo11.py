"""
Auto-train YOLOv11 on missing UI elements via OpenRouter.

Requirements:
  pip install ultralytics openai pillow transformers torch

Usage:
  python autotrain_yolo11.py --image imgs/onenote.png --weights yolov11.pt --api_key YOUR_KEY --epochs 5
"""
import os
import json
import base64
import argparse
import cv2
import numpy as np
import time
import torch
from torchvision.transforms import ToPILImage
from openai import OpenAI
from ultralytics import YOLO
from PIL import Image

# Import caption model functions from utils
from util.utils import get_caption_model_processor, get_parsed_content_icon


def detect_boxes(model, image_path):
    results = model(image_path)[0]
    boxes = results.boxes.xyxy.tolist()
    classes = results.boxes.cls.tolist()
    class_names = [model.names[int(cls)] for cls in classes]
    
    # Return both boxes and their class names
    return boxes, class_names


def get_missing_boxes(client, base_url, image_path, detected_boxes):
    with open(image_path, 'rb') as f:
        img_b64 = base64.b64encode(f.read()).decode()
    
    # Create a summary of detected boxes to send to the model
    detected_summary = []
    for i, box in enumerate(detected_boxes):
        x1, y1, x2, y2 = box
        detected_summary.append(f"Box {i+1}: [{x1:.1f}, {y1:.1f}, {x2:.1f}, {y2:.1f}]")
    
    detected_text = "\n".join(detected_summary)
    
    system_prompt = (
        f"You are an expert UI element detector. YOLO has already detected these UI elements:\n{detected_text}\n\n"
        f"Analyze this UI screenshot and identify any missing UI elements that YOLO failed to detect. find all elements in the ui, like sometimes a button have icon and text both, so carefully identify separately thats important. analyze coordinates make make it more precise like the example detected coords."
        f"For each missing element, identify its specific type (button, input, logo, dropdown, icon, text, etc.) "
        f"Return a JSON array of objects with format: [{{'coordinates': [x1, y1, x2, y2], 'element_type': 'button'}}, ...] "
        f"Be specific about the element type - use terms like 'button', 'input', 'logo', 'radio', 'dropdown', 'text', 'icon', etc. "
        f"If no missing elements, return an empty array []."
    )
    
    # Format messages
    messages = [
        {'role': 'system', 'content': system_prompt},
        {'role': 'user', 'content': f'data:image/png;base64,{img_b64}'}
    ]
    
    # Print image size for debugging
    print(f"Image size: {len(img_b64)} bytes")
    
    try:
        # Try with the model that worked in openRouter.py
        resp = client.chat.completions.create(
            model="google/gemini-2.0-flash-exp:free",
            messages=messages
        )
        
        # Print full response for debugging
        print("Full response object:", resp)
        
        # Get content
        raw = resp.choices[0].message.content.strip()
        print("\n--- OPENROUTER RESPONSE CONTENT ---")
        print(raw)
        print("\n--- END OF RESPONSE CONTENT ---")
        
        # Try to parse the response as JSON
        try:
            # First attempt to extract JSON if it's embedded in text
            if "```json" in raw and "```" in raw:
                json_str = raw.split("```json")[1].split("```")[0].strip()
                missing_elements = json.loads(json_str)
            elif "```" in raw:
                json_str = raw.split("```")[1].split("```")[0].strip()
                missing_elements = json.loads(json_str)
            else:
                # Direct parse attempt
                missing_elements = json.loads(raw)
            
            # Convert the new format to the expected format for backward compatibility
            missing_boxes = []
            element_types = []
            
            if isinstance(missing_elements, list):
                for element in missing_elements:
                    if isinstance(element, dict) and 'coordinates' in element and 'element_type' in element:
                        missing_boxes.append(element['coordinates'])
                        element_types.append(element['element_type'])
                    elif isinstance(element, list) and len(element) == 4:  # Handle old format if returned
                        missing_boxes.append(element)
                        element_types.append('unknown')  # Default type if not specified
            elif isinstance(missing_elements, dict) and 'missing_elements' in missing_elements:
                # Handle possible nested format
                for element in missing_elements['missing_elements']:
                    if isinstance(element, dict) and 'coordinates' in element and 'element_type' in element:
                        missing_boxes.append(element['coordinates'])
                        element_types.append(element['element_type'])
            
            return missing_boxes, element_types
                    
        except json.JSONDecodeError:
            print("Failed to parse JSON response")
            return [], []
            
    except Exception as e:
        print(f"Error calling OpenRouter API: {e}")
        return [], []


def generate_captions(image_path, boxes, caption_model_processor):
    """
    Generate captions for UI elements using the caption model
    
    Args:
        image_path: Path to the image
        boxes: List of bounding boxes in [x1, y1, x2, y2] format
        caption_model_processor: Caption model processor from utils
        
    Returns:
        List of captions for each bounding box
    """
    # Load image
    image = cv2.imread(image_path)
    image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
    
    # Convert absolute coordinates to relative coordinates
    h, w, _ = image.shape
    relative_boxes = []
    for box in boxes:
        x1, y1, x2, y2 = box
        relative_boxes.append([x1/w, y1/h, x2/w, y2/h])
    
    # Generate captions using the get_parsed_content_icon function
    captions = get_parsed_content_icon(
        filtered_boxes=relative_boxes,
        starting_idx=0,  # Start from the first box
        image_source=image,
        caption_model_processor=caption_model_processor,
        prompt="This UI element is",
        batch_size=32  # Increased batch size to match Gradio demo
    )
    
    # If some captions failed to generate, fill with placeholders
    if len(captions) < len(boxes):
        captions.extend(["UI element"] * (len(boxes) - len(captions)))
    
    return captions


def convert_to_yolo_labels(image_path, boxes, class_names=None):
    # writes fine_labels/<basename>.txt in YOLO format
    img = Image.open(image_path); w,h = img.size
    base = os.path.splitext(os.path.basename(image_path))[0]
    
    # Write to the data/train/labels directory
    labels_dir = os.path.join("data", "train", "labels")
    os.makedirs(labels_dir, exist_ok=True)
    
    # Create class name to index mapping from data.yaml
    class_map = {}
    try:
        with open("data/data.yaml", 'r') as f:
            for line in f:
                if line.startswith("names:"):
                    # Extract the list part from the line
                    names_str = line.split("names:")[1].strip()
                    # Convert the string representation to a Python list
                    import ast
                    names_list = ast.literal_eval(names_str)
                    
                    # Create mapping from name to index
                    class_map = {name.lower(): i for i, name in enumerate(names_list)}
                    print(f"Loaded {len(names_list)} classes from data.yaml: {class_map}")
                    break
    except Exception as e:
        print(f"Error loading class names from data.yaml: {e}")
        # Default class map if we can't load from file
        class_map = {
            'button': 0, 'dropdown': 1, 'icon': 2, 'image': 3, 
            'input': 4, 'logo': 5, 'text': 6
        }
    
    # Write to the labels file
    label_file = os.path.join(labels_dir, f"{base}.txt")
    with open(label_file, "w") as f:
        for i, (x1, y1, x2, y2) in enumerate(boxes):
            xc, yc = ((x1+x2)/2)/w, ((y1+y2)/2)/h
            bw, bh = (x2-x1)/w, (y2-y1)/h
            
            # Determine class index
            class_idx = 0  # Default to 'button'
            if class_names and i < len(class_names):
                class_name = class_names[i].lower()
                if class_name in class_map:
                    class_idx = class_map[class_name]
                    print(f"Using class index {class_idx} for {class_name}")
                else:
                    print(f"Warning: Unknown class '{class_name}', using default class index 0")
            
            f.write(f"{class_idx} {xc:.6f} {yc:.6f} {bw:.6f} {bh:.6f}\n")
    
    print(f"Wrote labels to {label_file}")
    return label_file


def fine_tune_yolo(model, image_path, all_boxes, all_classes, epochs):
    # Convert combined boxes to YOLO format and write to data/train/labels
    label_file = convert_to_yolo_labels(image_path, all_boxes, all_classes)
    
    # Use the data.yaml file instead of a dictionary
    data_yaml = os.path.abspath("data/data.yaml")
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
    import subprocess
    try:
        # Run the command and capture output
        process = subprocess.run(cmd, check=True, text=True, capture_output=True)
        print("Training completed successfully!")
        print(process.stdout)
    except subprocess.CalledProcessError as e:
        print(f"Training failed with error code {e.returncode}")
        print(e.stderr)
    except Exception as e:
        print(f"An error occurred: {e}")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--image', required=True)
    parser.add_argument('--weights', default='runs/detect/train27/weights/best.pt')
    parser.add_argument('--api_key', default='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')
    parser.add_argument('--base_url', default='https://openrouter.ai/api/v1')
    parser.add_argument('--epochs', type=int, default=5)
    parser.add_argument('--caption_model', default='florence2')
    parser.add_argument('--caption_model_path', default='weights/icon_caption_florence')
    args = parser.parse_args()

    client = OpenAI(base_url=args.base_url, api_key=args.api_key)
    model = YOLO(args.weights)
    
    # Initialize caption model processor
    print(f"Initializing caption model: {args.caption_model}")
    caption_model_processor = get_caption_model_processor(
        model_name=args.caption_model,
        model_name_or_path=args.caption_model_path
    )
    
    # Get YOLO detections with class names
    detected_boxes, detected_classes = detect_boxes(model, args.image)
    print(f"YOLO detected {len(detected_boxes)} elements:", detected_boxes)
    
    # Get missing elements from OpenRouter
    missing_boxes, element_types = get_missing_boxes(client, args.base_url, args.image, detected_boxes)
    print(f"OpenRouter found {len(missing_boxes)} missing elements:", missing_boxes)
    print(f"Element types identified: {element_types}")
    
    # Combine both sets of boxes
    all_boxes = detected_boxes + missing_boxes
    print(f"Combined total: {len(all_boxes)} elements")
    
    # Generate captions for all boxes
    print("Generating captions for all UI elements...")
    captions = generate_captions(args.image, all_boxes, caption_model_processor)
    
    # Create a dictionary mapping boxes to captions
    box_captions = []
    for i, (box, caption) in enumerate(zip(all_boxes, captions)):
        if i < len(detected_boxes):
            # For detected boxes, use the actual class name
            box_type = detected_classes[i]
            element_type = "detected_" + box_type  # Add prefix to distinguish from missing elements
                    
        box_captions.append({
            "box": box,
            "caption": caption,
            "type": box_type,
            "element_type": element_type
        })
    
    # Save the combined annotations with captions to a JSON file
    base = os.path.splitext(os.path.basename(args.image))[0]
    os.makedirs("annotations", exist_ok=True)
    with open(f"annotations/{base}_combined_with_captions.json", "w") as f:
        json.dump({
            "yolo_detections": detected_boxes,
            "yolo_classes": detected_classes,
            "openrouter_additions": missing_boxes,
            "element_types": element_types,
            "combined": all_boxes,
            "box_captions": box_captions
        }, f, indent=2)
    
    print(f"Saved annotations with captions to annotations/{base}_combined_with_captions.json")
    
    # Prepare combined class list for all boxes
    all_classes = []
    
    # Add detected classes
    all_classes.extend(detected_classes)
    
    # Add missing element types
    for i, _ in enumerate(missing_boxes):
        if i < len(element_types):
            all_classes.append(element_types[i])
        else:
            all_classes.append("button")  # Default to button if no type available
    
    print(f"Combined class names: {all_classes}")
    
    # Fine-tune YOLO on the combined annotations
    if missing_boxes:
        print(f"Fine-tuning YOLO with {len(all_boxes)} total annotations")
        fine_tune_yolo(model, args.image, all_boxes, all_classes, args.epochs)
    else:
        print("No missing boxes detected → no fine-tuning needed.")


if __name__ == '__main__':
    main()
