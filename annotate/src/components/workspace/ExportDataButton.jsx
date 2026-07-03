import React from 'react';

/**
 * Component for exporting annotations and images to the YOLO training data format
 * Saves the current image to src/data/train/images and annotations to src/data/train/labels
 */
const ExportDataButton = ({ 
  file, 
  annotations, 
  yoloDetections, 
  originalDimensions 
}) => {
  // Class mapping based on data.yaml
  const classMap = {
    'button': 0,
    'dropdown': 1,
    'icon': 2,
    'image': 3,
    'input': 4,
    'logo': 5,
    'text': 6
  };

  // Function to convert annotations to YOLO format
  const convertToYoloFormat = (annotations) => {
    return annotations.map(annotation => {
      // Extract the class name from the label (remove confidence if present)
      let className = annotation.label.split(' ')[0].toLowerCase();
      
      // Get class ID from the map, default to 0 if not found
      const classId = classMap[className] !== undefined ? classMap[className] : 0;
      
      // Calculate normalized center coordinates and dimensions
      const centerX = (annotation.x + annotation.width / 2) / originalDimensions.width;
      const centerY = (annotation.y + annotation.height / 2) / originalDimensions.height;
      const normalizedWidth = annotation.width / originalDimensions.width;
      const normalizedHeight = annotation.height / originalDimensions.height;
      
      // Format: class_id center_x center_y width height
      return `${classId} ${centerX.toFixed(6)} ${centerY.toFixed(6)} ${normalizedWidth.toFixed(6)} ${normalizedHeight.toFixed(6)}`;
    });
  };

  // Generate captions and save to JSON
  const generateAndSaveCaptions = async (imagePath, annotationBoxes, classNames) => {
    try {
      console.log('Generating captions...');
      
      // Prepare data for the caption generation API
      const captionData = {
        imagePath,
        annotations: annotationBoxes,
        classes: classNames
      };
      
      // Send the data to the existing caption generation API
      const captionResponse = await fetch('/api/generate-captions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(captionData),
      });
      
      if (!captionResponse.ok) {
        console.error('Caption generation error:', await captionResponse.text());
        return { success: false };
      }
      
      const result = await captionResponse.json();
      console.log('Caption saved to:', result.captionPath);
      
      return result;
    } catch (error) {
      console.error('Error with captions:', error);
      // Continue with export even if caption generation fails
      return { success: false };
    }
  };

  // Handle the export process
  const handleExport = async () => {
    if (!file || (!annotations.length && !yoloDetections.length)) {
      alert('No image or annotations to export');
      return;
    }

    try {
      console.log('Starting export process...');
      
      // Generate a filename based on current timestamp
      const timestamp = new Date().getTime();
      const filename = `annotation_${timestamp}`;
      
      // Convert annotations to YOLO format
      const userAnnotations = convertToYoloFormat(annotations);
      const yoloAnnotations = convertToYoloFormat(yoloDetections);
      
      // Combine all annotations
      const allAnnotations = [...userAnnotations, ...yoloAnnotations];
      
      // Create the annotation text content
      const annotationText = allAnnotations.join('\n');
      
      console.log('Annotations to export:', annotationText);
      console.log('Original dimensions used for normalization:', originalDimensions);
      
      // Fetch the image as a blob
      const response = await fetch(file);
      const imageBlob = await response.blob();
      
      // Create FormData to send to the server
      const formData = new FormData();
      formData.append('image', imageBlob, `${filename}.png`);
      formData.append('annotations', annotationText);
      formData.append('filename', filename);
      
      console.log('Sending data to server...');
      
      // Send data to the server endpoint
      const exportResponse = await fetch('/api/export-data', {
        method: 'POST',
        body: formData,
      });
      
      if (!exportResponse.ok) {
        const errorText = await exportResponse.text();
        console.error('Server error response:', errorText);
        throw new Error(`Server error: ${exportResponse.status} ${exportResponse.statusText}`);
      }
      
      const exportResult = await exportResponse.json();
      console.log('Server response:', exportResult);
      
      if (exportResult.success) {
        // Prepare annotation boxes for caption generation
        const annotationBoxes = [
          ...annotations.map(ann => [ann.x, ann.y, ann.x + ann.width, ann.y + ann.height]),
          ...yoloDetections.map(ann => [ann.x, ann.y, ann.x + ann.width, ann.y + ann.height])
        ];
        
        // Prepare class names for caption generation
        const classNames = [
          ...annotations.map(ann => ann.label.split(' ')[0].toLowerCase()),
          ...yoloDetections.map(ann => ann.label.split(' ')[0].toLowerCase())
        ];
        
        // Generate and save captions
        await generateAndSaveCaptions(exportResult.imagePath, annotationBoxes, classNames);
        
        alert(`Successfully exported to ${exportResult.imagePath} and ${exportResult.labelPath}`);
        
        // Run the Python training script after successful export
        console.log('Starting YOLO training...');
        
        // Call the API to run the Python script
        try {
          const trainingResponse = await fetch('/api/run-training', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              imagePath: exportResult.imagePath
            }),
          });
          
          if (trainingResponse.ok) {
            const trainingResult = await trainingResponse.json();
            console.log('Training process started:', trainingResult);
            alert('YOLO training process started!');
          } else {
            console.error('Error starting training:', await trainingResponse.text());
          }
        } catch (trainingError) {
          console.error('Error starting training:', trainingError);
        }
      } else {
        alert(`Export failed: ${exportResult.error}`);
      }
      
    } catch (error) {
      console.error('Error exporting data:', error);
      alert(`Export failed: ${error.message}`);
    }
  };

  return (
    <button 
      onClick={handleExport}
      className='px-4 py-2 rounded bg-green-500 hover:bg-green-600 text-white'
      disabled={!file || (!annotations.length && !yoloDetections.length)}
    >
      Export for Training
    </button>
  );
};

export default ExportDataButton;