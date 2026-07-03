import React from 'react' 
import {getPlaiceholder} from "plaiceholder"
import Image from 'next/image'
import styles from "@/components/style.module.scss"
import fs from "node:fs/promises"

const blur = async({src}) => {
const buffer = await fs.readFile(`./public${src}`)
  const {base64} = await getPlaiceholder(buffer)
  return (
    <div className={styles.container}>
        <p>Blur</p>
        <div className={styles.imageContainer}>
            <Image 
            src={src}
            fill
            alt="Picture"
            placeholder="blur"
            blurDataURL={base64}
            />
        </div>
    </div>
  )
}

export default blur