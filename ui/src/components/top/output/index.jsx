'use client'
import React, { useEffect, useRef, useState } from 'react'
import styles from "@/components/top/output/style.module.scss"
import { useSelector } from 'react-redux'
import { selectResult, selectSelectedVariation } from '@/redux/slices/animationSlice'

const index = () => {
  const result = useSelector(selectResult);
  const selectedVariation = useSelector(selectSelectedVariation);
  const [iframeContent, setIframeContent] = useState('');

  // Parse the result to extract HTML, CSS, and JS for the selected variation
  useEffect(() => {
    if (!result) return;
    
    try {
      // Extract the selected variation content
      const variationRegex = /VARIATION \d+:([\s\S]*?)(?=VARIATION \d+:|$)/g;
      const matches = [...result.matchAll(variationRegex)];
      
      if (matches.length === 0 || !matches[selectedVariation - 1]) return;
      
      const content = matches[selectedVariation - 1][1].trim();
      
      // Extract HTML, CSS, and JS
      const htmlMatch = content.match(/html:"([\s\S]*?)"/);
      const cssMatch = content.match(/css: "([\s\S]*?)"/);
      const jsMatch = content.match(/js: "([\s\S]*?)"/);
      
      const html = htmlMatch ? htmlMatch[1] : '';
      const css = cssMatch ? cssMatch[1] : '';
      const js = jsMatch && jsMatch[1] !== "none" ? jsMatch[1] : '';
      
      // Create the full HTML document as a string
      const fullHtml = `
        <!DOCTYPE html>
        <html>
          <head>
            <style>${css}</style>
          </head>
          <body>
            ${html}
            ${js ? `<script>${js}</script>` : ''}
          </body>
        </html>
      `;
      
      // Set the iframe content using srcdoc
      setIframeContent(fullHtml);
    } catch (error) {
      console.error('Error preparing animation content:', error);
    }
  }, [result, selectedVariation]);

  return (
    <div className={styles.output}>
      <iframe 
        srcDoc={iframeContent}
        className={styles.previewFrame} 
        title="Animation Preview"
        sandbox="allow-scripts"
      />
    </div>
  )
}

export default index