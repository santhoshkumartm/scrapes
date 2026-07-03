'use client'
import React, { useMemo } from 'react'
import styles from "@/components/top/code/style.module.scss"
import { useSelector, useDispatch } from 'react-redux'
import { selectResult, selectSelectedVariation, selectVariation } from '@/redux/slices/animationSlice'

const index = () => {
  // Get result and selected variation from Redux store
  const result = useSelector(selectResult);
  const selectedVariation = useSelector(selectSelectedVariation);
  const dispatch = useDispatch();

  // Parse the result to extract variations
  const variations = useMemo(() => {
    if (!result) return [];
    
    const variationRegex = /VARIATION \d+:([\s\S]*?)(?=VARIATION \d+:|$)/g;
    const matches = [...result.matchAll(variationRegex)];
    
    return matches.map(match => match[1].trim());
  }, [result]);

  const handleVariationClick = (variationNumber) => {
    dispatch(selectVariation(variationNumber));
  };

  // Get the currently selected variation
  const currentVariation = variations[selectedVariation - 1] || '';

  return (
    <div className={styles.code}>
      {variations.length > 0 && (
        <>
          <div className={styles.variationTabs}>
            {variations.map((_, index) => (
              <button 
                key={index}
                className={`${styles.variationTab} ${selectedVariation === index + 1 ? styles.active : ''}`}
                onClick={() => handleVariationClick(index + 1)}
              >
                Variation {index + 1}
              </button>
            ))}
          </div>
          <div className={styles.resultContainer}>
            <pre className={styles.resultText}>{currentVariation}</pre>
          </div>
        </>
      )}
    </div>
  )
}

export default index