import React from 'react'
import styles from "./style.module.css"
const index = ({index,title,setMdoel}) => {
  return (
    <div className={styles.project} onMouseEnter={()=>{setMdoel({active:true,index:index})}} onMouseLeave={()=>{setMdoel({active:false,index:index})}}>
        <h2>{title}</h2>
        <p>Something Cooked</p>
    </div>
  )
}

export default index