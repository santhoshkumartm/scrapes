import { NextResponse } from 'next/server';
import { spawn } from 'child_process';
import path from 'path';

export async function POST(req) {
  try {
    // Get the request data
    const data = await req.json();
    const { imagePath } = data;
    
    if (!imagePath) {
      return NextResponse.json(
        { error: 'Missing required field: imagePath' },
        { status: 400 }
      );
    }
    
    // Get the absolute paths
    const projectRoot = process.cwd();
    const absoluteImagePath = path.join(projectRoot, imagePath);
    
    // Run the Python script
    const pythonProcess = spawn('python', [
      path.join(projectRoot, 'run_training.py'),
      absoluteImagePath
    ], {
      cwd: projectRoot,
      detached: true, // Run in background
      stdio: 'ignore'
    });
    
    // Unref the process to allow the Node.js event loop to exit
    pythonProcess.unref();
    
    return NextResponse.json({
      success: true,
      message: 'Training process started',
      imagePath
    });
    
  } catch (error) {
    console.error('Error starting training process:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
