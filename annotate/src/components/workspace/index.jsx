import React, { useRef, useEffect, useState } from 'react'
import Image from 'next/image'
import AnnotationBox from './AnnotationBox'
import ExportDataButton from './ExportDataButton'

const index = ({file}) => {
  const imageRef = useRef(null);
  const containerRef = useRef(null);
  const labelInputRef = useRef(null);
  const [originalDimensions, setOriginalDimensions] = useState({ width: 0, height: 0 });
  const [isAnnotationMode, setIsAnnotationMode] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startPoint, setStartPoint] = useState({ x: 0, y: 0 });
  const [endPoint, setEndPoint] = useState({ x: 0, y: 0 });
  const [annotations, setAnnotations] = useState([]);
  const [yoloDetections, setYoloDetections] = useState([]);
  const [tempAnnotation, setTempAnnotation] = useState(null);
  const [showLabelInput, setShowLabelInput] = useState(false);
  const [labelInputPosition, setLabelInputPosition] = useState({ x: 0, y: 0 });
  
  // Get original image dimensions when file changes and process with YOLO
  useEffect(() => {
    if (file) {
      const img = new window.Image();
      img.onload = () => {
        const dimensions = {
          width: img.naturalWidth,
          height: img.naturalHeight
        };
        console.log('Original image dimensions:', dimensions);
        setOriginalDimensions(dimensions);
        
        // Process the image with YOLO model
        processImageWithYolo(file);
      };
      img.src = file;
    }
  }, [file]);
  
  // Function to send the image to the YOLO model API
  const processImageWithYolo = async (imageUrl) => {
    try {
      console.log('Sending image to YOLO model...');
      
      // Fetch the image as a blob
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      
      // Create a FormData object and append the image
      const formData = new FormData();
      formData.append('image', blob, 'image.jpg');
      
      // Send the image to the API
      const apiResponse = await fetch('/api/detect', {
        method: 'POST',
        body: formData,
      });
      
      const data = await apiResponse.json();
      
      if (data.error) {
        console.error('Error from API:', data.error);
        return;
      }
      
      // Log the debug info to help troubleshoot
      if (data.debug_info) {
        console.log('YOLO Debug Info:', data.debug_info);
      }
      
      // Log the raw results from the Python script
      console.log('YOLO detection results:', data.results);
      
      // Format the results for better readability and convert to annotation format
      if (data.results && data.results.length > 0) {
        // Get the current image display dimensions
        const displayedRect = imageRef.current.getBoundingClientRect();
        const displayedWidth = displayedRect.width;
        const displayedHeight = displayedRect.height;
        
        // For YOLO detections, we need to be careful with the coordinate conversion
        // YOLO returns coordinates in the original image space [x1, y1, x2, y2]
        // We need to convert these to the displayed image space
        
        // Get the actual dimensions of the image element as it's displayed
        const imageElement = imageRef.current;
        const imageBounds = imageElement.getBoundingClientRect();
        
        // The Next.js Image component maintains aspect ratio and centers the image
        // We need to determine the actual displayed size and position
        const displayedImageWidth = imageBounds.width;
        const displayedImageHeight = imageBounds.height;
        
        console.log('Image element bounds:', {
          width: displayedImageWidth,
          height: displayedImageHeight,
          top: imageBounds.top,
          left: imageBounds.left
        });
        
        // Calculate the scale factors between original and displayed image
        // YOLO model might be using a different reference size than our original image
        // Based on the YOLO results, we can see coordinates up to ~1853 x 916
        // Let's use these as reference if they're larger than our detected image size
        
        // Find the maximum coordinates in the YOLO results to determine the reference size
        let maxX = 0, maxY = 0;
        data.results.forEach(result => {
          const [x1, y1, x2, y2] = result.box;
          maxX = Math.max(maxX, x2);
          maxY = Math.max(maxY, y2);
        });
        
        // Use the larger of our detected image size or the max coordinates as reference
        const referenceWidth = Math.max(originalDimensions.width, maxX);
        const referenceHeight = Math.max(originalDimensions.height, maxY);
        
        console.log('Reference dimensions for YOLO:', {
          width: referenceWidth,
          height: referenceHeight,
          maxDetectedX: maxX,
          maxDetectedY: maxY
        });
        
        // Calculate scaling based on how the image is displayed (maintaining aspect ratio)
        const originalAspectRatio = referenceWidth / referenceHeight;
        const displayAspectRatio = displayedImageWidth / displayedImageHeight;
        
        let scaleX, scaleY;
        let offsetX = 0, offsetY = 0;
        
        if (originalAspectRatio > displayAspectRatio) {
          // Image is wider than the container (letterboxed)
          scaleX = displayedImageWidth / referenceWidth;
          scaleY = scaleX; // Maintain aspect ratio
          // Calculate vertical offset (letterboxing)
          const expectedHeight = displayedImageWidth / originalAspectRatio;
          offsetY = (displayedImageHeight - expectedHeight) / 2;
        } else {
          // Image is taller than the container (pillarboxed)
          scaleY = displayedImageHeight / referenceHeight;
          scaleX = scaleY; // Maintain aspect ratio
          // Calculate horizontal offset (pillarboxing)
          const expectedWidth = displayedImageHeight * originalAspectRatio;
          offsetX = (displayedImageWidth - expectedWidth) / 2;
        }
        
        console.log('Image scaling factors:', { 
          referenceWidth,
          referenceHeight,
          displayedImageWidth,
          displayedImageHeight,
          scaleX, 
          scaleY, 
          offsetX, 
          offsetY 
        });
        
        // Convert YOLO detections to annotation format
        const detections = data.results.map((result, index) => {
          const [x1, y1, x2, y2] = result.box;
          
          // Calculate displayed coordinates with proper scaling and offset
          const displayedX = Math.round(x1 * scaleX + offsetX);
          const displayedY = Math.round(y1 * scaleY + offsetY);
          const displayedWidth = Math.round((x2 - x1) * scaleX);
          const displayedHeight = Math.round((y2 - y1) * scaleY);
          
          // Log the conversion for this specific detection
          console.log(`Coordinate conversion for detection ${index + 1}:`);
          console.log(`  Original: [${x1}, ${y1}, ${x2}, ${y2}]`);
          console.log(`  Displayed: [${displayedX}, ${displayedY}, ${displayedX + displayedWidth}, ${displayedY + displayedHeight}]`);
          
          console.log(`Detection ${index + 1}:`);
          console.log(`  Class: ${result.class}`);
          console.log(`  Confidence: ${(result.confidence * 100).toFixed(2)}%`);
          console.log(`  Box: [${x1.toFixed(2)}, ${y1.toFixed(2)}, ${x2.toFixed(2)}, ${y2.toFixed(2)}]`);
          console.log(`  Width: ${(x2 - x1).toFixed(2)}, Height: ${(y2 - y1).toFixed(2)}`);
          console.log(`  Displayed: [${displayedX.toFixed(2)}, ${displayedY.toFixed(2)}, ${displayedWidth.toFixed(2)}, ${displayedHeight.toFixed(2)}]`);
          
          return {
            // Original image coordinates
            x: x1,
            y: y1,
            width: x2 - x1,
            height: y2 - y1,
            right: x2,
            bottom: y2,
            // Displayed coordinates for rendering
            displayedX,
            displayedY,
            displayedWidth,
            displayedHeight,
            // Label from YOLO detection
            label: `${result.class} (${(result.confidence * 100).toFixed(0)}%)`
          };
        });
        
        // Set the YOLO detections state
        setYoloDetections(detections);
      } else {
        console.log('No objects detected in the image.');
        setYoloDetections([]);
        if (data.debug_info) {
          console.log('Check the debug info above for potential issues.');
        }
      }
    } catch (error) {
      console.error('Error processing image with YOLO:', error);
      setYoloDetections([]);
    }
  };

  const handleMouseDown = (e) => {
    if (!isAnnotationMode) return;
    
    // Prevent default behavior
    e.preventDefault();
    
    const rect = imageRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setIsDragging(true);
    setStartPoint({ x, y });
    setEndPoint({ x, y });
  };

  const handleMouseMove = (e) => {
    if (!isAnnotationMode || !isDragging) return;
    
    const rect = imageRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setEndPoint({ x, y });
  };

  const handleMouseUp = (e) => {
    if (!isAnnotationMode || !isDragging) return;
    
    setIsDragging(false);
    
    // Calculate the bounding box in displayed coordinates
    const displayedRect = imageRef.current.getBoundingClientRect();
    const displayedWidth = displayedRect.width;
    const displayedHeight = displayedRect.height;
    
    // Calculate displayed box dimensions
    const displayedX = Math.min(startPoint.x, endPoint.x);
    const displayedY = Math.min(startPoint.y, endPoint.y);
    const displayedBoxWidth = Math.abs(endPoint.x - startPoint.x);
    const displayedBoxHeight = Math.abs(endPoint.y - startPoint.y);
    
    // Skip if the box is too small (likely an accidental click)
    if (displayedBoxWidth < 5 || displayedBoxHeight < 5) return;
    
    // Calculate pillarboxing/letterboxing offsets
    const originalAspectRatio = originalDimensions.width / originalDimensions.height;
    const displayAspectRatio = displayedWidth / displayedHeight;
    
    let offsetX = 0, offsetY = 0;
    let scaleX, scaleY;
    
    if (originalAspectRatio > displayAspectRatio) {
      // Image is wider than the container (letterboxed)
      scaleX = displayedWidth / originalDimensions.width;
      scaleY = scaleX;
      const expectedHeight = displayedWidth / originalAspectRatio;
      offsetY = (displayedHeight - expectedHeight) / 2;
    } else {
      // Image is taller than the container (pillarboxed)
      scaleY = displayedHeight / originalDimensions.height;
      scaleX = scaleY;
      const expectedWidth = displayedHeight * originalAspectRatio;
      offsetX = (displayedWidth - expectedWidth) / 2;
    }
    
    console.log('Annotation scaling factors:', { 
      originalAspectRatio,
      displayAspectRatio,
      displayedWidth,
      displayedHeight,
      scaleX, 
      scaleY, 
      offsetX, 
      offsetY 
    });
    
    // Adjust displayed coordinates to account for pillarboxing/letterboxing
    const adjustedDisplayedX = displayedX - offsetX;
    const adjustedDisplayedY = displayedY - offsetY;
    
    // Calculate the bounding box in original image coordinates
    const startX = adjustedDisplayedX / scaleX;
    const startY = adjustedDisplayedY / scaleY;
    const endX = (adjustedDisplayedX + displayedBoxWidth) / scaleX;
    const endY = (adjustedDisplayedY + displayedBoxHeight) / scaleY;
    
    // Calculate width and height in original coordinates
    const width = endX - startX;
    const height = endY - startY;
    
    // Create the new annotation with adjusted coordinates
    const newAnnotation = {
      // Original image coordinates
      x: startX,
      y: startY,
      width,
      height,
      right: endX,
      bottom: endY,
      // Displayed coordinates for rendering
      displayedX,
      displayedY,
      displayedWidth: displayedBoxWidth,
      displayedHeight: displayedBoxHeight,
      // Default label (will be updated)
      label: ''
    };
    
    console.log('Annotation coordinates:', {
      displayed: { x: displayedX, y: displayedY, width: displayedBoxWidth, height: displayedBoxHeight },
      adjusted: { x: adjustedDisplayedX, y: adjustedDisplayedY },
      original: { x: startX, y: startY, width, height }
    });
    
    // Store as temporary annotation until label is provided
    setTempAnnotation(newAnnotation);
    
    // Position the label input near the box
    setLabelInputPosition({
      x: displayedX + displayedBoxWidth / 2,
      y: displayedY + displayedBoxHeight + 10 // Position below the box
    });
    
    // Show the label input
    setShowLabelInput(true);
    
    // Focus the input after it renders
    setTimeout(() => {
      if (labelInputRef.current) {
        labelInputRef.current.focus();
      }
    }, 10);
    
    // Log the temporary annotation
    console.log('Created annotation box, waiting for label:', newAnnotation);
  };

  const toggleAnnotationMode = () => {
    setIsAnnotationMode(!isAnnotationMode);
    console.log('Annotation mode:', !isAnnotationMode ? 'enabled' : 'disabled');
  };
  
  const clearAnnotations = () => {
    setAnnotations([]);
    console.log('All annotations cleared');
  };
  
  const clearYoloDetections = () => {
    setYoloDetections([]);
    console.log('All YOLO detections cleared');
  };
  
  const handleLabelSubmit = (e) => {
    e.preventDefault();
    if (!tempAnnotation) return;
    
    const label = labelInputRef.current.value.trim();
    
    // Add the labeled annotation to the list
    const labeledAnnotation = { ...tempAnnotation, label };
    setAnnotations(prevAnnotations => [...prevAnnotations, labeledAnnotation]);
    
    // Log the final annotation with label
    console.log('Added annotation with label:', labeledAnnotation);
    
    // Reset the temporary state
    setTempAnnotation(null);
    setShowLabelInput(false);
    labelInputRef.current.value = '';
  };
  
  const handleLabelCancel = () => {
    // Reset the temporary state without adding the annotation
    setTempAnnotation(null);
    setShowLabelInput(false);
    labelInputRef.current.value = '';
    console.log('Annotation canceled');
  };
    
  return (
    <div className='relative flex flex-col h-full w-full'>
      <div className='p-5 flex text-white bg-[#252525] gap-4'>
        <button 
          onClick={toggleAnnotationMode}
          className={`px-4 py-2 rounded ${isAnnotationMode ? 'bg-blue-500' : 'bg-gray-700'}`}
        >
          {isAnnotationMode ? 'Annotation Mode: ON' : 'Annotation Mode: OFF'}
        </button>
        
        <button 
          onClick={clearAnnotations}
          className='px-4 py-2 rounded bg-red-500 hover:bg-red-600'
          disabled={annotations.length === 0}
        >
          Clear Annotations
        </button>
        
        <button 
          onClick={clearYoloDetections}
          className='px-4 py-2 rounded bg-yellow-500 hover:bg-yellow-600'
          disabled={yoloDetections.length === 0}
        >
          Clear YOLO Detections
        </button>
        
        <ExportDataButton 
          file={file}
          annotations={annotations}
          yoloDetections={yoloDetections}
          originalDimensions={originalDimensions}
        />
        
        <div className='ml-auto px-4 py-2'>
          Annotations: {annotations.length} | YOLO Detections: {yoloDetections.length}
        </div>
      </div>
      
      <div className='relative flex-grow bg-[#252525]'>
        {file && (
          <div 
            className='relative h-full w-full'
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <Image 
              ref={imageRef} 
              src={file} 
              alt='uploaded preview' 
              fill 
              className='object-contain'
              unoptimized={true} // To ensure we get the actual image dimensions
              draggable={false} // Prevent image dragging
            />
            
            {/* Show all saved annotations */}
            {annotations.map((box, index) => (
              <AnnotationBox 
                key={`annotation-${index}`} 
                box={box} 
                index={index} 
              />
            ))}
            
            {/* Show YOLO detections */}
            {yoloDetections.map((box, index) => (
              <AnnotationBox 
                key={`yolo-${index}`} 
                box={box} 
                index={annotations.length + index} 
              />
            ))}
            
            {/* Show the bounding box while dragging */}
            {isAnnotationMode && isDragging && (
              <div 
                className='absolute border-2 border-blue-500 bg-blue-500 bg-opacity-20 pointer-events-none'
                style={{
                  left: `${Math.min(startPoint.x, endPoint.x)}px`,
                  top: `${Math.min(startPoint.y, endPoint.y)}px`,
                  width: `${Math.abs(endPoint.x - startPoint.x)}px`,
                  height: `${Math.abs(endPoint.y - startPoint.y)}px`,
                }}
              />
            )}
            
            {/* Label input that appears after drawing a box */}
            {showLabelInput && (
              <div 
                className='absolute z-10'
                style={{
                  left: `${labelInputPosition.x}px`,
                  top: `${labelInputPosition.y}px`,
                  transform: 'translateX(-50%)'
                }}
              >
                <form onSubmit={handleLabelSubmit} className='bg-white rounded shadow-lg p-2'>
                  <div className='text-sm font-medium text-gray-700 mb-1'>Enter label for this annotation:</div>
                  <div className='flex'>
                    <input
                      ref={labelInputRef}
                      type='text'
                      className='border border-gray-300 rounded px-2 py-1 text-sm w-full'
                      placeholder='Label name'
                      autoFocus
                    />
                    <button 
                      type='submit'
                      className='ml-2 px-3 py-1 bg-blue-500 text-white rounded text-sm'
                    >
                      Save
                    </button>
                    <button 
                      type='button'
                      onClick={handleLabelCancel}
                      className='ml-1 px-3 py-1 bg-gray-500 text-white rounded text-sm'
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}   

export default index