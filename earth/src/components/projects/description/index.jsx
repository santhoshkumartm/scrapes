import React from 'react'
import styles from "@/components/projects/description/style.module.scss"

const index = ({data,selectedProject}) => {

  const crop = (string, maxLength) => {
    return string.substring(0, maxLength);
}

  return (
    <div className={styles.descriptions}>
      {
        data.map((item,index) => {
          const {title,description} = item;
          return (
            <div key={index} className={styles.description} style={{clipPath:selectedProject === index ? "inset(0 0 0)" : "inset(50% 0 50%"}}>
                <p>{crop(title,9)}</p>
                <p>{description}</p>
            </div>
          )
        })
      }
    </div>
  )
}

export default index