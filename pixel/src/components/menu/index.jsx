import React from 'react'
import styles from "@/components/menu/style.module.scss"
import { motion } from 'framer-motion'

const opacity={
    initial:{
        opacity:0
    },
    open:{
        opacity:1
    },
    exit:{
        opacity:0
    }
}

const index = ({menuActive}) => {
    
  return (
    <motion.div className={styles.menu} variants={opacity} initial="initial" animate={menuActive?"open":"exit"}>
        <div className={styles.menuList}>
            <p >Home</p>
            <p>About</p>
            <p>Services</p>
            <p>Contact</p>
        </div>
        
    </motion.div>
  )
}

export default index