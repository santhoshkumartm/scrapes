import sys
import json
import os
import warnings
import torch

# Suppress warnings to avoid interfering with JSON output
warnings.filterwarnings('ignore')

# Redirect stderr to null to prevent warnings from being printed
stderr_backup = sys.stderr
sys.stderr = open(os.devnull, 'w')

# Import YOLO after redirecting stderr
from ultralytics import YOLO

def detect_boxes(model, image_path):
    # Check if image exists
    if not os.path.exists(image_path):
        return [], [], {"error": f"Image file not found: {image_path}"}
    
    # Run inference with the model
    try:
        results = model(image_path, verbose=False)[0]  # Set verbose=False to reduce output
        boxes = results.boxes.xyxy.tolist()
        classes = results.boxes.cls.tolist()
        confidences = results.boxes.conf.tolist() if hasattr(results.boxes, 'conf') else [1.0] * len(classes)
        class_names = [model.names[int(cls)] for cls in classes]
        
        # Add debug info
        debug_info = {
            "device": str(model.device),
            "image_exists": os.path.exists(image_path),
            "image_size": os.path.getsize(image_path) if os.path.exists(image_path) else 0,
            "num_detections": len(boxes),
            "model_path": model.ckpt_path
        }
        
        return boxes, class_names, confidences, debug_info
    except Exception as e:
        return [], [], [], {"error": str(e)}

if __name__ == "__main__":
    try:
        # Check if arguments are provided
        if len(sys.argv) < 3:
            json_output = {"error": "Missing arguments. Usage: python detect_boxes.py <model_path> <image_path>"}
            sys.stderr = stderr_backup  # Restore stderr
            print(json.dumps(json_output))
            sys.exit(1)
        
        model_path = sys.argv[1]
        image_path = sys.argv[2]
        
        # Check if model exists
        if not os.path.exists(model_path):
            sys.stderr = stderr_backup
            print(json.dumps({"error": f"Model file not found: {model_path}", "cwd": os.getcwd()}))
            sys.exit(1)
        
        # Load the YOLO model
        try:
            model = YOLO(model_path)
        except Exception as model_error:
            sys.stderr = stderr_backup
            print(json.dumps({"error": f"Failed to load model: {str(model_error)}", "model_path": model_path}))
            sys.exit(1)
        
        # Run detection
        boxes, class_names, confidences, debug_info = detect_boxes(model, image_path)
        
        # Format the results as a JSON object
        results = []
        for i, box in enumerate(boxes):
            results.append({
                "box": box,
                "class": class_names[i],
                "confidence": float(confidences[i]) if i < len(confidences) else 0.0
            })
        
        # Add debug info to the output
        output = {
            "results": results,
            "debug_info": debug_info
        }
        
        # Restore stderr before printing
        sys.stderr = stderr_backup
        
        # Print only the JSON results (nothing else)
        print(json.dumps(output))
        
    except Exception as e:
        # Restore stderr in case of error
        sys.stderr = stderr_backup
        print(json.dumps({"error": str(e), "traceback": str(sys.exc_info())}))
        sys.exit(1)
