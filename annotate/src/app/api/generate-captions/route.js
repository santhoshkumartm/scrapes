import { NextResponse } from 'next/server';
import { spawn } from 'child_process';
import path from 'path';
import { promises as fs } from 'fs';
import { constants } from 'fs';

export async function POST(req) {
  try {
    // Get the request data
    const data = await req.json();
    const { imagePath, annotations, classes } = data;
    
    if (!imagePath || !annotations) {
      return NextResponse.json(
        { error: 'Missing required fields: imagePath and annotations' },
        { status: 400 }
      );
    }
    
    // Get the absolute paths
    const projectRoot = process.cwd();
    const absoluteImagePath = path.join(projectRoot, imagePath);
    
    // Create a temporary annotations file
    const tempDir = path.join(projectRoot, 'temp');
    await fs.mkdir(tempDir, { recursive: true });
    
    const tempAnnotationsFile = path.join(tempDir, `annotations_${Date.now()}.json`);
    await fs.writeFile(tempAnnotationsFile, JSON.stringify({
      boxes: annotations,
      classes: classes || []
    }));
    
    // Run the Python script to generate captions
    const weightsDir = path.join(projectRoot, 'weights', 'caption_model');
    
    // Check if the weights directory exists
    let modelPathArg = [];
    try {
      // Use fs.access instead of existsSync to check if directory exists
      await fs.access(weightsDir, constants.F_OK);
      console.log(`Using caption model from: ${weightsDir}`);
      modelPathArg = ['--model-path', weightsDir];
    } catch (error) {
      // If fs.access throws an error, the directory doesn't exist
      console.log('No local model found, using default model');
    }
    
    const pythonProcess = spawn('python', [
      path.join(projectRoot, 'generate_captions.py'),
      '--image', absoluteImagePath,
      '--annotations', tempAnnotationsFile,
      ...modelPathArg
    ], {
      cwd: projectRoot
    });
    
    let stdoutData = '';
    let stderrData = '';
    
    pythonProcess.stdout.on('data', (data) => {
      stdoutData += data.toString();
      console.log(`[Caption Generation] ${data.toString()}`);
    });
    
    pythonProcess.stderr.on('data', (data) => {
      stderrData += data.toString();
      console.error(`[Caption Generation Error] ${data.toString()}`);
    });
    
    // Wait for the process to complete
    const exitCode = await new Promise((resolve) => {
      pythonProcess.on('close', resolve);
    });
    
    // Clean up the temporary file
    try {
      await fs.unlink(tempAnnotationsFile);
    } catch (error) {
      console.error('Error deleting temporary file:', error);
    }
    
    if (exitCode !== 0) {
      return NextResponse.json(
        { 
          error: 'Caption generation failed', 
          stderr: stderrData,
          exitCode 
        },
        { status: 500 }
      );
    }
    
    // Determine the path to the generated captions file
    const baseName = path.basename(imagePath, path.extname(imagePath));
    const captionsDir = path.join(path.dirname(absoluteImagePath), 'captions');
    const captionsFile = path.join(captionsDir, `${baseName}_captions.json`);
    
    // Check if the captions file exists
    let captionsData = null;
    try {
      const captionsContent = await fs.readFile(captionsFile, 'utf-8');
      captionsData = JSON.parse(captionsContent);
    } catch (error) {
      console.error('Error reading captions file:', error);
    }
    
    return NextResponse.json({
      success: true,
      message: 'Captions generated successfully',
      stdout: stdoutData,
      captionsFile: path.relative(projectRoot, captionsFile),
      captionsData
    });
    
  } catch (error) {
    console.error('Error generating captions:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
