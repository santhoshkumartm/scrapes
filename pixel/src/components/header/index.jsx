import React from 'react'
import styles from "@/components/header/style.module.scss"

const index = ({menuActive,setMenuActive}) => {
  return (
    <div className={styles.header}>
        <div onClick={() => setMenuActive(!menuActive)} className={`${styles.burger}  ${menuActive? styles.burgerAcive :""}`} >

        </div>
    </div>
  )
}

export default index