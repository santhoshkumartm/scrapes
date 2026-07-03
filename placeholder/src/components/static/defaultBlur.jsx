import React from 'react'
import Image from 'next/image'
import styles from "@/components/style.module.scss"

const defaultBlur = ({src}) => {
  return (
    <div className={styles.container}>
        <p>Blur</p>
        <div className={styles.imageContainer}>
            <Image 
            src={src}
            fill
            alt="Picture"
            placeholder="blur"
            />
        </div>
    </div>
  )
}

export default defaultBlur