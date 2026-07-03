import { NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import { exec } from 'child_process';
import path from 'path';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('image');
    
    if (!file) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }
    
    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    
    // Create temp directory if it doesn't exist
    const tempDir = path.join(process.cwd(), 'public', 'temp');
    
    // Save image to temp directory
    const imagePath = path.join(tempDir, `image_${Date.now()}.jpg`);
    await writeFile(imagePath, buffer);
    
    // Path to the YOLO model
    const modelPath = path.join(process.cwd(), 'public', 'models', 'best.pt');
    
    // Execute the Python script with model path and image path
    const scriptPath = path.join(process.cwd(), 'detect_boxes.py');
    const command = `python ${scriptPath} ${modelPath} ${imagePath}`;
    
    return new Promise((resolve) => {
      exec(command, (error, stdout, stderr) => {
        if (error) {
          console.error(`Error executing Python script: ${error.message}`);
          resolve(NextResponse.json({ error: error.message }, { status: 500 }));
          return;
        }
        
        if (stderr && stderr.trim() !== '') {
          console.error(`stderr output: ${stderr}`);
        }
        
        // Log the raw output for debugging
        console.log('Raw output from Python script:', stdout);
        
        try {
          // Clean the output - remove any non-JSON content
          const jsonStartIndex = stdout.indexOf('{');
          const jsonEndIndex = stdout.lastIndexOf('}') + 1;
          
          if (jsonStartIndex >= 0 && jsonEndIndex > jsonStartIndex) {
            const jsonContent = stdout.substring(jsonStartIndex, jsonEndIndex);
            const outputData = JSON.parse(jsonContent);
            
            // Check if there's an error in the output
            if (outputData.error) {
              resolve(NextResponse.json({ error: outputData.error }, { status: 500 }));
              return;
            }
            
            // Return the results and debug info
            resolve(NextResponse.json({
              results: outputData.results || [],
              debug_info: outputData.debug_info || {}
            }));
          } else {
            throw new Error('No valid JSON found in output');
          }
        } catch (parseError) {
          console.error('Error parsing JSON:', parseError);
          resolve(NextResponse.json({ 
            error: 'Invalid output from detection script',
            details: parseError.message,
            stdout: stdout
          }, { status: 500 }));
        }
      });
    });
  } catch (error) {
    console.error('Error processing request:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
