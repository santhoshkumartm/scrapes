import React from 'react';

const COLORS = [
  'rgba(255, 99, 71, 0.5)',   // Tomato
  'rgba(65, 105, 225, 0.5)',  // Royal Blue
  'rgba(50, 205, 50, 0.5)',   // Lime Green
  'rgba(255, 165, 0, 0.5)',   // Orange
  'rgba(186, 85, 211, 0.5)',  // Medium Orchid
];

const AnnotationBox = ({ box, index }) => {
  // Use modulo to cycle through colors if we have more boxes than colors
  const colorIndex = index % COLORS.length;
  const borderColor = COLORS[colorIndex].replace('0.5', '1'); // Solid color for border
  
  return (
    <div 
      className="absolute pointer-events-none border-2"
      style={{
        left: `${box.displayedX}px`,
        top: `${box.displayedY}px`,
        width: `${box.displayedWidth}px`,
        height: `${box.displayedHeight}px`,
        backgroundColor: COLORS[colorIndex],
        borderColor: borderColor,
      }}
    >
      <div className="absolute top-0 left-0 px-1 text-xs text-white bg-black bg-opacity-70 rounded-br">
        {index + 1}
      </div>
      
      {/* Display the label if it exists */}
      {box.label && (
        <div className="absolute bottom-0 left-0 px-2 py-1 text-xs text-white bg-black bg-opacity-70 rounded-tr max-w-full ">
          {box.label}
        </div>
      )}
    </div>
  );
};

export default AnnotationBox;
