"""
Script to generate captions for annotations and save them in JSON format.
This script is meant to be called before saving annotations to the data folder.
"""

import os
import json
import argparse
import sys
from PIL import Image
import torch
import numpy as np
from transformers import AutoProcessor, AutoModelForCausalLM

def load_caption_model():
    """
    Load a caption model for generating captions for UI elements.
    
    Returns:
        The loaded model and processor
    """
    try:
        # Use the specific model from weights directory
        model_path = os.path.join(os.getcwd(), "weights", "icon_caption_florence")
        
        print(f"Loading caption model from: {model_path}")
        
        # Use the correct model class for the Florence model
        from transformers import AutoProcessor, AutoModelForCausalLM
        
        # Check if the model directory exists
        if not os.path.exists(model_path):
            print(f"Model directory not found: {model_path}")
            return None, None
        
        # Follow the exact approach used in OmniParser
        device = "cuda" if torch.cuda.is_available() else "cpu"
        
        try:
            # Try to load the processor from the original model
            print("Loading processor from microsoft/Florence-2-base")
            processor = AutoProcessor.from_pretrained("microsoft/Florence-2-base", trust_remote_code=True)
        except Exception as e:
            print(f"Error loading processor from microsoft/Florence-2-base: {e}")
            print("Attempting to load processor from local path")
            # Try to load from local path as fallback
            try:
                processor = AutoProcessor.from_pretrained(model_path, trust_remote_code=True)
            except Exception as e2:
                print(f"Error loading processor from local path: {e2}")
                return None, None
        
        try:
            # Load the model with appropriate dtype
            if device == 'cpu':
                model = AutoModelForCausalLM.from_pretrained(model_path, torch_dtype=torch.float32, trust_remote_code=True)
            else:
                model = AutoModelForCausalLM.from_pretrained(model_path, torch_dtype=torch.float16, trust_remote_code=True)
            
            # Move model to the appropriate device
            model = model.to(device)
        except Exception as e:
            print(f"Error loading model: {e}")
            return None, None
            
        return model, processor
    except Exception as e:
        print(f"Error loading caption model: {e}")
        return None, None

def save_captions_to_json(image_path, annotations, captions, class_names=None, box_captions=None):
    """
    Save annotations and captions to a JSON file.
    
    Args:
        image_path: Path to the image
        annotations: List of bounding boxes [x1, y1, x2, y2]
        captions: List of captions for each annotation
        class_names: List of class names for the annotations
        box_captions: List of dictionaries with box, caption, type, and element_type
        
    Returns:
        Path to the saved JSON file
    """
    # Create the output directory if it doesn't exist
    output_dir = os.path.join(os.path.dirname(image_path), "captions")
    os.makedirs(output_dir, exist_ok=True)
    
    # Create the output filename
    base_name = os.path.splitext(os.path.basename(image_path))[0]
    output_path = os.path.join(output_dir, f"{base_name}_captions.json")
    
    # Prepare the data to save
    if box_captions:
        # Use the box_captions format from autotrain_yolo11.py
        data = {
            "image_path": image_path,
            "box_captions": box_captions
        }
    else:
        # Use the original format
        data = {
            "image_path": image_path,
            "annotations": []
        }
        
        for i, (box, caption) in enumerate(zip(annotations, captions)):
            class_name = class_names[i] if class_names and i < len(class_names) else "unknown"
            data["annotations"].append({
                "box": box,
                "caption": caption,
                "class": class_name
            })
    
    # Save the data to a JSON file
    with open(output_path, "w") as f:
        json.dump(data, f, indent=2)
    
    print(f"Saved captions to {output_path}")
    return output_path

def main():
    parser = argparse.ArgumentParser(description="Generate captions for annotations")
    parser.add_argument("--image", required=True, help="Path to the image")
    parser.add_argument("--annotations", required=True, help="Path to the annotations file")
    args = parser.parse_args()
    
    # Check if the image exists
    if not os.path.exists(args.image):
        print(f"Image file not found: {args.image}")
        return
    
    # Check if the annotations file exists
    if not os.path.exists(args.annotations):
        print(f"Annotations file not found: {args.annotations}")
        return
    
    # Read the annotations from the file
    with open(args.annotations, "r") as f:
        annotations_data = json.load(f)
    
    annotations = annotations_data.get("boxes", [])
    class_names = annotations_data.get("classes", [])
    
    if not annotations:
        print("No annotations found in the file")
        return
    
    # Load the caption model
    model, processor = load_caption_model()
    
    print("Generating captions for all UI elements...")
    
    # Load the full image once
    try:
        image = Image.open(args.image)
        # Convert to RGB to ensure compatibility
        image = image.convert("RGB")
        image_np = np.array(image)  # Keep as numpy array for cropping
    except Exception as e:
        print(f"Error opening image: {e}")
        return
    
    # Generate captions for each annotation
    captions = []
    
    # Check if model was loaded successfully
    if model is None or processor is None:
        print("Caption model could not be loaded. Using class names as captions.")
        # Fallback to using class names as captions
        for i, box in enumerate(annotations):
            class_name = class_names[i] if class_names and i < len(class_names) else "unknown"
            caption = f"UI element of type {class_name}"
            captions.append(caption)
    else:
        # Model loaded successfully, use it to generate captions
        device = model.device
        
        # Set the prompt based on model type
        prompt = "<CAPTION>" if "florence" in str(model.config.name_or_path).lower() else "The image shows"
        
        # Process batches of images for efficiency
        batch_size = 16  # Adjust based on your GPU memory
        cropped_images = []
        
        # First, crop all the regions
        for i, box in enumerate(annotations):
            try:
                # Extract box coordinates
                x1, y1, x2, y2 = [int(coord) for coord in box]
                
                # Crop the region from the image
                cropped_region = image.crop((x1, y1, x2, y2))
                # Resize to a standard size (64x64 as used in OmniParser)
                cropped_region = cropped_region.resize((64, 64))
                cropped_images.append(cropped_region)
            except Exception as e:
                print(f"Error cropping box {i}: {e}")
                cropped_images.append(None)
        
        # Process images in batches
        for i in range(0, len(cropped_images), batch_size):
            batch = [img for img in cropped_images[i:i+batch_size] if img is not None]
            if not batch:
                continue
            
            try:
                # Process the batch with the model
                with torch.inference_mode():
                    # Prepare inputs - match OmniParser's approach
                    if device.type == "cuda":
                        inputs = processor(images=batch, text=[prompt]*len(batch), return_tensors="pt", do_resize=False).to(device=device, dtype=torch.float16)
                    else:
                        inputs = processor(images=batch, text=[prompt]*len(batch), return_tensors="pt").to(device=device)
                    
                    # Generate captions
                    if 'florence' in str(model.config.name_or_path).lower():
                        generated_ids = model.generate(
                            input_ids=inputs["input_ids"],
                            pixel_values=inputs["pixel_values"],
                            max_new_tokens=20,
                            num_beams=1, 
                            do_sample=False
                        )
                    else:
                        generated_ids = model.generate(
                            **inputs, 
                            max_length=100, 
                            num_beams=5, 
                            no_repeat_ngram_size=2, 
                            early_stopping=True, 
                            num_return_sequences=1
                        )
                    
                    # Decode the generated text
                    generated_text = processor.batch_decode(generated_ids, skip_special_tokens=True)
                    generated_text = [gen.strip() for gen in generated_text]
                    
                    # Add captions for this batch
                    for j, caption in enumerate(generated_text):
                        idx = i + j
                        if idx < len(annotations):
                            captions.append(caption)
            except Exception as e:
                print(f"Error processing batch starting at index {i}: {e}")
                # Add placeholder captions for the failed batch
                for j in range(min(batch_size, len(cropped_images) - i)):
                    idx = i + j
                    if idx < len(annotations) and len(captions) < idx + 1:
                        class_name = class_names[idx] if class_names and idx < len(class_names) else "unknown"
                        captions.append(f"UI element of type {class_name}")
        
        # If we have fewer captions than annotations, fill in the missing ones
        while len(captions) < len(annotations):
            idx = len(captions)
            class_name = class_names[idx] if class_names and idx < len(class_names) else "unknown"
            captions.append(f"UI element of type {class_name}")
    
    # Create a dictionary mapping boxes to captions
    box_captions = []
    for i, (box, caption) in enumerate(zip(annotations, captions)):
        class_name = class_names[i] if class_names and i < len(class_names) else "unknown"
        box_type = class_name
        element_type = "detected_" + box_type
        
        box_captions.append({
            "box": box,
            "caption": caption,
            "type": box_type,
            # "element_type": element_type
        })
    
    # Save the captions to a JSON file
    save_captions_to_json(args.image, annotations, captions, class_names, box_captions)

if __name__ == "__main__":
    main()
