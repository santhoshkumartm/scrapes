import formidable from 'formidable';
import { promises as fs } from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';

// Helper function to parse form data with formidable
const parseForm = async (req) => {
  const form = formidable({
    keepExtensions: true,
    multiples: true,
  });

  return new Promise((resolve, reject) => {
    form.parse(req, (err, fields, files) => {
      if (err) return reject(err);
      resolve({ fields, files });
    });
  });
};

// In App Router, we use POST handler function
export async function POST(req) {
  try {
    // Convert the request to a Node.js readable stream
    const reqClone = req.clone();
    const buffer = await reqClone.arrayBuffer();
    const nodeStream = new ReadableStream({
      start(controller) {
        controller.enqueue(Buffer.from(buffer));
        controller.close();
      }
    });

    // Get the form data from the request body
    const formData = await req.formData();
    
    // Extract the data from formData
    const imageFile = formData.get('image');
    const annotations = formData.get('annotations');
    const filename = formData.get('filename');
    const saveImageOnly = formData.get('saveImageOnly') === 'true';
    const saveAnnotationsOnly = formData.get('saveAnnotationsOnly') === 'true';
    
    // Define paths for saving
    const imageDir = path.join(process.cwd(), 'src', 'data', 'train', 'images');
    const labelDir = path.join(process.cwd(), 'src', 'data', 'train', 'labels');
    
    // Ensure directories exist
    await fs.mkdir(imageDir, { recursive: true });
    await fs.mkdir(labelDir, { recursive: true });
    
    // Define file paths
    const imagePath = path.join(imageDir, `${filename}.png`);
    const labelPath = path.join(labelDir, `${filename}.txt`);
    
    // Handle image-only save
    if (saveImageOnly) {
      if (!imageFile || !filename) {
        return NextResponse.json(
          { error: 'Missing required fields for image save' },
          { status: 400 }
        );
      }
      
      // Convert the file to a buffer
      const imageBuffer = Buffer.from(await imageFile.arrayBuffer());
      
      // Write the image file
      await fs.writeFile(imagePath, imageBuffer);
      
      // Return success response
      return NextResponse.json({
        success: true,
        imagePath: `src/data/train/images/${filename}.png`,
        message: 'Image saved successfully'
      });
    }
    
    // Handle annotations-only save
    if (saveAnnotationsOnly) {
      if (!annotations || !filename) {
        return NextResponse.json(
          { error: 'Missing required fields for annotations save' },
          { status: 400 }
        );
      }
      
      // Write the annotations file
      await fs.writeFile(labelPath, annotations);
      
      // Return success response
      return NextResponse.json({
        success: true,
        labelPath: `src/data/train/labels/${filename}.txt`,
        message: 'Annotations saved successfully'
      });
    }
    
    // Handle full save (both image and annotations)
    if (!imageFile || !annotations || !filename) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // Convert the file to a buffer
    const imageBuffer = Buffer.from(await imageFile.arrayBuffer());
    
    // Write the image file
    await fs.writeFile(imagePath, imageBuffer);
    
    // Write the annotations file
    await fs.writeFile(labelPath, annotations);
    
    // Return success response
    return NextResponse.json({
      success: true,
      imagePath: `src/data/train/images/${filename}.png`,
      labelPath: `src/data/train/labels/${filename}.txt`,
      message: 'Image and annotations saved successfully'
    });
    
  } catch (error) {
    console.error('Error handling file upload:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
