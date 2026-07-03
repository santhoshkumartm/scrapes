/**
 * DBSCAN (Density-Based Spatial Clustering of Applications with Noise)
 * Implementation for SVG element clustering based on spatial proximity
 */

/**
 * Extract position data from SVG elements
 * @param {Element} element - SVG DOM element
 * @returns {Object|null} - Position data with x, y coordinates or null if position can't be determined
 */
export const extractElementPosition = (element) => {
  if (!element || element.nodeType !== 1) return null;

  const tagName = element.tagName.toLowerCase();
  let x = 0, y = 0, width = 0, height = 0;

  try {
    switch (tagName) {
      case 'rect':
        x = parseFloat(element.getAttribute('x') || 0);
        y = parseFloat(element.getAttribute('y') || 0);
        width = parseFloat(element.getAttribute('width') || 0);
        height = parseFloat(element.getAttribute('height') || 0);
        return { 
          x: x + width / 2, 
          y: y + height / 2,
          width,
          height,
          element 
        };

      case 'circle':
        x = parseFloat(element.getAttribute('cx') || 0);
        y = parseFloat(element.getAttribute('cy') || 0);
        const r = parseFloat(element.getAttribute('r') || 0);
        return { 
          x, 
          y,
          width: r * 2,
          height: r * 2,
          element 
        };

      case 'ellipse':
        x = parseFloat(element.getAttribute('cx') || 0);
        y = parseFloat(element.getAttribute('cy') || 0);
        const rx = parseFloat(element.getAttribute('rx') || 0);
        const ry = parseFloat(element.getAttribute('ry') || 0);
        return { 
          x, 
          y,
          width: rx * 2,
          height: ry * 2,
          element 
        };

      case 'line':
        const x1 = parseFloat(element.getAttribute('x1') || 0);
        const y1 = parseFloat(element.getAttribute('y1') || 0);
        const x2 = parseFloat(element.getAttribute('x2') || 0);
        const y2 = parseFloat(element.getAttribute('y2') || 0);
        return { 
          x: (x1 + x2) / 2, 
          y: (y1 + y2) / 2,
          width: Math.abs(x2 - x1),
          height: Math.abs(y2 - y1),
          element 
        };

      case 'polyline':
      case 'polygon':
        const points = element.getAttribute('points')?.trim().split(/\s+|,/) || [];
        if (points.length < 2) return null;
        
        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        for (let i = 0; i < points.length; i += 2) {
          const px = parseFloat(points[i]);
          const py = parseFloat(points[i + 1]);
          if (!isNaN(px) && !isNaN(py)) {
            minX = Math.min(minX, px);
            minY = Math.min(minY, py);
            maxX = Math.max(maxX, px);
            maxY = Math.max(maxY, py);
          }
        }
        
        return { 
          x: (minX + maxX) / 2, 
          y: (minY + maxY) / 2,
          width: maxX - minX,
          height: maxY - minY,
          element 
        };

      case 'path':
        // For paths, we need to use getBBox() which is only available in browser
        try {
          if (typeof element.getBBox === 'function') {
            const bbox = element.getBBox();
            return { 
              x: bbox.x + bbox.width / 2, 
              y: bbox.y + bbox.height / 2,
              width: bbox.width,
              height: bbox.height,
              element 
            };
          } else {
            // Fallback for when getBBox is not available
            // This is a very rough approximation
            console.warn("getBBox not available for path element, using approximation");
            return {
              x: 0,
              y: 0,
              width: 10,
              height: 10,
              element
            };
          }
        } catch (e) {
          console.error("Error getting bounding box for path:", e);
          return null;
        }

      case 'text':
        x = parseFloat(element.getAttribute('x') || 0);
        y = parseFloat(element.getAttribute('y') || 0);
        // For text, we'll use getBBox() if available to get dimensions
        try {
          if (typeof element.getBBox === 'function') {
            const bbox = element.getBBox();
            width = bbox.width;
            height = bbox.height;
          } else {
            // If getBBox fails, use a default size
            width = 10;
            height = 10;
          }
        } catch (e) {
          // If getBBox fails, use a default size
          width = 10;
          height = 10;
        }
        return { 
          x, 
          y,
          width,
          height,
          element 
        };

      case 'g':
        // For groups, we need to calculate the center based on children
        try {
          if (typeof element.getBBox === 'function') {
            const bbox = element.getBBox();
            return { 
              x: bbox.x + bbox.width / 2, 
              y: bbox.y + bbox.height / 2,
              width: bbox.width,
              height: bbox.height,
              element 
            };
          } else {
            // If getBBox is not available, try to calculate from children
            let childPositions = [];
            for (let i = 0; i < element.children.length; i++) {
              const childPos = extractElementPosition(element.children[i]);
              if (childPos) {
                childPositions.push(childPos);
              }
            }
            
            if (childPositions.length > 0) {
              let sumX = 0, sumY = 0, minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
              
              childPositions.forEach(pos => {
                sumX += pos.x;
                sumY += pos.y;
                minX = Math.min(minX, pos.x - pos.width/2);
                minY = Math.min(minY, pos.y - pos.height/2);
                maxX = Math.max(maxX, pos.x + pos.width/2);
                maxY = Math.max(maxY, pos.y + pos.height/2);
              });
              
              return {
                x: sumX / childPositions.length,
                y: sumY / childPositions.length,
                width: maxX - minX,
                height: maxY - minY,
                element
              };
            } else {
              console.warn("No children with positions in group element");
              return null;
            }
          }
        } catch (e) {
          console.error("Error calculating group position:", e);
          return null;
        }

      default:
        // For other elements, try getBBox if available
        try {
          if (typeof element.getBBox === 'function') {
            const bbox = element.getBBox();
            return { 
              x: bbox.x + bbox.width / 2, 
              y: bbox.y + bbox.height / 2,
              width: bbox.width,
              height: bbox.height,
              element 
            };
          } else {
            console.warn(`No position extraction method for element type: ${tagName}`);
            return null;
          }
        } catch (e) {
          console.error(`Error getting position for ${tagName}:`, e);
          return null;
        }
    }
  } catch (error) {
    console.error(`Error extracting position for ${tagName}:`, error);
    return null;
  }
};

/**
 * Calculate Euclidean distance between two points
 * @param {Object} p1 - First point with x, y coordinates
 * @param {Object} p2 - Second point with x, y coordinates
 * @returns {number} - Distance between points
 */
const calculateDistance = (p1, p2) => {
  return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
};

/**
 * Find all neighbors within epsilon distance
 * @param {Array} points - Array of points
 * @param {number} pointIndex - Index of the current point
 * @param {number} epsilon - Maximum distance to be considered a neighbor
 * @returns {Array} - Array of indices of neighboring points
 */
const getNeighbors = (points, pointIndex, epsilon) => {
  const neighbors = [];
  
  for (let i = 0; i < points.length; i++) {
    if (i === pointIndex) continue;
    
    const distance = calculateDistance(points[pointIndex], points[i]);
    if (distance <= epsilon) {
      neighbors.push(i);
    }
  }
  
  return neighbors;
};

/**
 * Expand cluster by adding all density-connected points
 * @param {Array} points - Array of points
 * @param {number} pointIndex - Index of the current point
 * @param {Array} neighbors - Array of indices of neighboring points
 * @param {Array} cluster - Current cluster being built
 * @param {Array} visited - Array of visited point indices
 * @param {number} epsilon - Maximum distance to be considered a neighbor
 * @param {number} minPoints - Minimum number of points required to form a dense region
 */
const expandCluster = (points, pointIndex, neighbors, cluster, visited, epsilon, minPoints) => {
  cluster.push(pointIndex);
  visited[pointIndex] = true;
  
  let i = 0;
  while (i < neighbors.length) {
    const currentPoint = neighbors[i];
    
    if (!visited[currentPoint]) {
      visited[currentPoint] = true;
      
      const currentNeighbors = getNeighbors(points, currentPoint, epsilon);
      if (currentNeighbors.length >= minPoints) {
        neighbors = [...neighbors, ...currentNeighbors.filter(p => !neighbors.includes(p))];
      }
    }
    
    if (!cluster.includes(currentPoint)) {
      cluster.push(currentPoint);
    }
    
    i++;
  }
};

/**
 * DBSCAN algorithm implementation
 * @param {Array} points - Array of points with x, y coordinates
 * @param {number} epsilon - Maximum distance to be considered a neighbor
 * @param {number} minPoints - Minimum number of points required to form a dense region
 * @returns {Array} - Array of clusters, each containing indices of points
 */
export const dbscan = (points, epsilon, minPoints) => {
  const clusters = [];
  const visited = Array(points.length).fill(false);
  const noise = [];
  
  for (let i = 0; i < points.length; i++) {
    if (visited[i]) continue;
    
    const neighbors = getNeighbors(points, i, epsilon);
    
    if (neighbors.length < minPoints) {
      noise.push(i);
      visited[i] = true;
      continue;
    }
    
    const cluster = [];
    expandCluster(points, i, neighbors, cluster, visited, epsilon, minPoints);
    clusters.push(cluster);
  }
  
  // Add noise points as individual clusters
  noise.forEach(pointIndex => {
    clusters.push([pointIndex]);
  });
  
  return clusters;
};

/**
 * Group SVG elements based on DBSCAN clustering
 * @param {Element} svgRoot - Root SVG element
 * @param {number} epsilon - Maximum distance to be considered a neighbor
 * @param {number} minPoints - Minimum number of points required to form a dense region
 * @returns {Object} - SVG root with grouped elements and cluster information
 */
export const groupElementsByProximity = (svgRoot, epsilon = 20, minPoints = 2) => {
  // Extract all elements and their positions
  const elements = [];
  const positions = [];
  
  console.log("Starting to extract element positions...");
  
  // Walk through all elements in the SVG
  const walkTree = (elem, callback) => {
    if (elem.nodeType === 1) { // Element node
      callback(elem);
      for (let i = 0; i < elem.childNodes.length; i++) {
        walkTree(elem.childNodes[i], callback);
      }
    }
  };
  
  // Collect all elements that can be positioned
  walkTree(svgRoot, (elem) => {
    // Skip the root SVG element itself
    if (elem === svgRoot) return;
    
    // Skip existing groups for now (we'll handle them differently)
    if (elem.tagName.toLowerCase() === 'g') return;
    
    try {
      const position = extractElementPosition(elem);
      if (position) {
        elements.push(elem);
        positions.push(position);
      }
    } catch (error) {
      console.error("Error extracting position for element:", elem, error);
    }
  });
  
  console.log(`Found ${elements.length} positionable elements`);
  
  if (elements.length === 0) {
    console.warn("No positionable elements found in SVG");
    return { 
      svgRoot,
      clusters: [],
      clusterGroups: [],
      ungroupedElements: []
    };
  }
  
  // Run DBSCAN to cluster elements
  console.log("Running DBSCAN with epsilon:", epsilon, "minPoints:", minPoints);
  const clusters = dbscan(positions, epsilon, minPoints);
  console.log("DBSCAN results:", clusters);
  
  // Create groups based on clusters
  const clusterGroups = [];
  const processedElements = new Set();
  
  try {
    clusters.forEach((cluster, clusterIndex) => {
      // Skip clusters with only one element
      if (cluster.length <= 1) {
        console.log(`Cluster ${clusterIndex} has only ${cluster.length} element(s), skipping`);
        return;
      }
      
      console.log(`Processing cluster ${clusterIndex} with ${cluster.length} elements`);
      
      try {
        // Create a new group element
        const group = svgRoot.ownerDocument.createElementNS("http://www.w3.org/2000/svg", "g");
        group.setAttribute('data-cluster-id', `cluster_${clusterIndex}`);
        
        // Add elements to the group
        cluster.forEach(pointIndex => {
          const element = elements[pointIndex];
          if (!element) {
            console.warn(`Element at index ${pointIndex} is undefined`);
            return;
          }
          
          processedElements.add(element);
          
          try {
            // Clone the element to avoid reference issues
            const clone = element.cloneNode(true);
            group.appendChild(clone);
            
            // Mark the original element for removal
            element.setAttribute('data-to-remove', 'true');
          } catch (error) {
            console.error("Error cloning or appending element:", error);
          }
        });
        
        // Add the group to the SVG root
        svgRoot.appendChild(group);
        clusterGroups.push({
          group,
          elements: cluster.map(idx => elements[idx]).filter(Boolean),
          positions: cluster.map(idx => positions[idx]).filter(Boolean)
        });
      } catch (error) {
        console.error(`Error processing cluster ${clusterIndex}:`, error);
      }
    });
    
    // Remove the original elements that were grouped
    try {
      const elementsToRemove = Array.from(svgRoot.querySelectorAll('[data-to-remove="true"]'));
      console.log(`Removing ${elementsToRemove.length} original elements`);
      
      elementsToRemove.forEach(elem => {
        if (elem && elem.parentNode) {
          elem.parentNode.removeChild(elem);
        }
      });
    } catch (error) {
      console.error("Error removing original elements:", error);
    }
  } catch (error) {
    console.error("Error during cluster processing:", error);
  }
  
  console.log(`Created ${clusterGroups.length} cluster groups`);
  
  return {
    svgRoot,
    clusters,
    clusterGroups,
    ungroupedElements: elements.filter(elem => !processedElements.has(elem))
  };
};

    }
  };
  
  // Collect all elements that can be positioned
  walkTree(svgRoot, (elem) => {
    // Skip the root SVG element itself
    if (elem === svgRoot) return;
    
    // Skip existing groups for now (we'll handle them differently)
    if (elem.tagName.toLowerCase() === 'g') return;
    
    try {
      const position = extractElementPosition(elem);
      if (position) {
        elements.push(elem);
        positions.push(position);
      }
    } catch (error) {
      console.error("Error extracting position for element:", elem, error);
    }
  });
  
  console.log(`Found ${elements.length} positionable elements`);
  
  if (elements.length === 0) {
    console.warn("No positionable elements found in SVG");
    return { 
      svgRoot,
      clusters: [],
      clusterGroups: [],
      ungroupedElements: []
    };
  }
  
  // Run DBSCAN to cluster elements
  console.log("Running DBSCAN with epsilon:", epsilon, "minPoints:", minPoints);
  const clusters = dbscan(positions, epsilon, minPoints);
  console.log("DBSCAN results:", clusters);
  
  // Create groups based on clusters
  const clusterGroups = [];
  const processedElements = new Set();
  
  try {
    clusters.forEach((cluster, clusterIndex) => {
      // Skip clusters with only one element
      if (cluster.length <= 1) {
        console.log(`Cluster ${clusterIndex} has only ${cluster.length} element(s), skipping`);
        return;
      }
      
      console.log(`Processing cluster ${clusterIndex} with ${cluster.length} elements`);
      
      try {
        // Create a new group element
        const group = svgRoot.ownerDocument.createElementNS("http://www.w3.org/2000/svg", "g");
        group.setAttribute('data-cluster-id', `cluster_${clusterIndex}`);
        
        // Add elements to the group
        cluster.forEach(pointIndex => {
          const element = elements[pointIndex];
          if (!element) {
            console.warn(`Element at index ${pointIndex} is undefined`);
            return;
          }
          
          processedElements.add(element);
          
          try {
            // Clone the element to avoid reference issues
            const clone = element.cloneNode(true);
            group.appendChild(clone);
            
            // Mark the original element for removal
            element.setAttribute('data-to-remove', 'true');
          } catch (error) {
            console.error("Error cloning or appending element:", error);
          }
        });
        
        // Add the group to the SVG root
        svgRoot.appendChild(group);
        clusterGroups.push({
          group,
          elements: cluster.map(idx => elements[idx]).filter(Boolean),
          positions: cluster.map(idx => positions[idx]).filter(Boolean)
        });
      } catch (error) {
        console.error(`Error processing cluster ${clusterIndex}:`, error);
      }
    });
    
    // Remove the original elements that were grouped
    try {
      const elementsToRemove = Array.from(svgRoot.querySelectorAll('[data-to-remove="true"]'));
      console.log(`Removing ${elementsToRemove.length} original elements`);
      
      elementsToRemove.forEach(elem => {
        if (elem && elem.parentNode) {
          elem.parentNode.removeChild(elem);
        }
      });
    } catch (error) {
      console.error("Error removing original elements:", error);
    }
  } catch (error) {
    console.error("Error during cluster processing:", error);
  }
  
  console.log(`Created ${clusterGroups.length} cluster groups`);
  
  return {
    svgRoot,
    clusters,
    clusterGroups,
    ungroupedElements: elements.filter(elem => !processedElements.has(elem))
  };
};
