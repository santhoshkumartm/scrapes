import Image from "next/image";
import React from 'react'
import styles from "@/app/componenets/gallery/style.module.scss"
import { motion } from 'framer-motion';

const index = ({handle,mousePosition}) => {
    const {x,y} = mousePosition
  return (
    <div className={styles.gallery}>
        <div className={styles.imageContainer}>
            <Image 
                src={`/images/${handle}/background.jpg`}
                fill
                alt="background"
            />
        </div>
        <motion.div className={styles.vignette} style={{x:x,y:y}}>
            <Image  
                src={`/images/${handle}/1.jpg`}
                fill
                alt="background"
            />
        </motion.div>
    </div>
  )
}

export default index